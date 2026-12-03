import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Persistent rate limiting via Supabase DB
async function checkRateLimit(req: Request, functionName: string, maxRequests: number, windowMinutes: number): Promise<boolean> {
  const clientIP = req.headers.get('cf-connecting-ip') ||
                   req.headers.get('x-real-ip') ||
                   req.headers.get('x-forwarded-for')?.split(',').at(-1)?.trim() ||
                   'unknown';
  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );
    const { data, error } = await supabase.rpc('check_rate_limit', {
      p_function_name: functionName,
      p_client_ip: clientIP,
      p_max_requests: maxRequests,
      p_window_minutes: windowMinutes,
    });
    if (error) {
      console.error('Rate limit check error:', error.message);
      return true;
    }
    return data === true;
  } catch (e) {
    console.error('Rate limit exception:', e);
    return true;
  }
}

// Input validation limits
const MAX_NAME = 100;
const MAX_PHONE = 30;
const MAX_EMAIL = 255;
const MAX_SHORT = 200;
const MAX_MESSAGE = 2000;

// Short forms on /auto and /ozone also notify the owner by email (Gmail connector).
const EMAIL_SOURCES = ['quick_auto', 'quick_ozone'];
const OWNER_EMAIL = 'sairus454@gmail.com';
const GMAIL_GATEWAY = 'https://connector-gateway.lovable.dev/google_mail/gmail/v1';

const b64 = (s: string) =>
  btoa(Array.from(new TextEncoder().encode(s), (b) => String.fromCharCode(b)).join(''));
const mimeHeader = (v: string) => (/^[\x00-\x7F]*$/.test(v) ? v : `=?UTF-8?B?${b64(v)}?=`);
const stripCrlf = (v: string) => v.replace(/[\r\n]+/g, ' ');

async function sendOwnerEmail(subject: string, body: string): Promise<boolean> {
  const lovableKey = Deno.env.get('LOVABLE_API_KEY');
  const gmailKey = Deno.env.get('GOOGLE_MAIL_API_KEY');
  if (!lovableKey || !gmailKey) {
    console.error('Missing Gmail connector credentials');
    return false;
  }
  const raw = b64([
    `To: ${OWNER_EMAIL}`,
    `Subject: ${mimeHeader(stripCrlf(subject))}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset="UTF-8"',
    '',
    body,
  ].join('\r\n')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  try {
    const res = await fetch(`${GMAIL_GATEWAY}/users/me/messages/send`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${lovableKey}`,
        'X-Connection-Api-Key': gmailKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ raw }),
    });
    if (!res.ok) {
      console.error(`Gmail send failed [${res.status}]: ${await res.text()}`);
      return false;
    }
    return true;
  } catch (e) {
    console.error('Gmail send exception:', e);
    return false;
  }
}

function sanitize(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

interface FormData {
  name: string;
  phone: string;
  email?: string;
  service?: string;
  message?: string;
  date?: string;
  time?: string;
  city?: string;
  village?: string;
  address?: string;
  postalCode?: string;
  paymentType?: string;
  prioritySameDay?: boolean;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  // Persistent rate limit: 5 requests per 10 minutes
  const allowed = await checkRateLimit(req, 'send-telegram', 5, 10);
  if (!allowed) {
    return new Response(
      JSON.stringify({ error: 'Too many requests. Please try again in 10 minutes.' }),
      { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  try {
    const TELEGRAM_BOT_TOKEN = Deno.env.get('TELEGRAM_BOT_TOKEN');
    const TELEGRAM_CHAT_ID = Deno.env.get('TELEGRAM_CHAT_ID');

    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
      console.error('Missing Telegram credentials');
      return new Response(
        JSON.stringify({ error: 'Server configuration error' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const raw = await req.json();

    // Honeypot check - if filled, it's a bot
    if (raw.website) {
      return new Response(
        JSON.stringify({ success: true }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Validate and sanitize inputs
    const formData: FormData = {
      name: sanitize(raw.name, MAX_NAME),
      phone: sanitize(raw.phone, MAX_PHONE),
      email: sanitize(raw.email, MAX_EMAIL),
      service: sanitize(raw.service, MAX_SHORT),
      message: sanitize(raw.message, MAX_MESSAGE),
      date: sanitize(raw.date, MAX_SHORT),
      time: sanitize(raw.time, MAX_SHORT),
      city: sanitize(raw.city, MAX_SHORT),
      village: sanitize(raw.village, MAX_SHORT),
      address: sanitize(raw.address, MAX_SHORT),
      postalCode: sanitize(raw.postalCode, 20),
      paymentType: sanitize(raw.paymentType, 20),
      prioritySameDay: raw.priority_same_day === true || raw.prioritySameDay === true,
    };

    if (!formData.name || !formData.phone) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Save lead to DB first so it is never lost
    const ALLOWED_SOURCES = ['contact', 'quick_order', 'manager_estimate', 'chat', 'carpet', ...EMAIL_SOURCES];
    const source = ALLOWED_SOURCES.includes(raw.source) ? raw.source : 'contact';
    // Lead origin, so the admin can count real clients from Google Ads per page.
    const TRAFFIC_SOURCES = ['google_ads', 'google_organic', 'other_search', 'other_ads', 'utm', 'social', 'referral', 'direct'];
    const trafficSource = TRAFFIC_SOURCES.includes(raw.traffic_source) ? raw.traffic_source : null;
    const rawPath = sanitize(raw.page_path, 200);
    const pagePath = /^\/[A-Za-z0-9\-_/]*$/.test(rawPath) ? rawPath : null;
    const utmCampaign = sanitize(raw.utm_campaign, 150) || null;
    try {
      const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
      const { error: dbErr } = await db.from('leads').insert({
        source,
        name: formData.name,
        phone: formData.phone,
        email: formData.email || null,
        service: formData.service || null,
        message: formData.message || null,
        city: [formData.city, formData.village].filter(Boolean).join(', ') || null,
        address: [formData.address, formData.postalCode].filter(Boolean).join(', ') || null,
        preferred_date: formData.date || null,
        preferred_time: formData.time || null,
        payment_type: formData.paymentType || null,
        page_path: pagePath,
        traffic_source: trafficSource,
        utm_campaign: utmCampaign,
      });
      if (dbErr) console.error('Lead insert error:', dbErr.message);
    } catch (e) {
      console.error('Lead insert exception:', e);
    }

    const pt = (formData.paymentType || '').toLowerCase();
    const isFaktura = pt.includes('faktura') || pt.includes('фактура');
    const isCash = pt.includes('gotówka') || pt.includes('наличн') || pt.includes('готівк') || pt.includes('cash');
    const isBlik = pt.includes('blik');
    const paymentTypeLabel = isFaktura && isBlik ? '🧾📱 Фактура + BLIK' :
                             isFaktura && isCash ? '🧾💵 Фактура + наличные' :
                             isFaktura ? '🧾 Фактура с переводом' :
                             isBlik ? '📱 BLIK' :
                             isCash ? '💵 Наличные' : formData.paymentType || '';

    // Use HTML parse_mode (safer than Markdown — only requires escaping <, >, &)
    const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    const lines = [
      '🔔 <b>Новая заявка с сайта!</b>',
      '',
      formData.prioritySameDay ? '⚡ <b>ПРИОРИТЕТ:</b> выезд в день обращения (≥50 м²)' : null,
      `👤 <b>Имя:</b> ${esc(formData.name)}`,
      `📞 <b>Телефон:</b> ${esc(formData.phone)}`,
    ].filter(Boolean) as string[];
    if (formData.email) lines.push(`📧 <b>Email:</b> ${esc(formData.email)}`);
    if (formData.service) lines.push(`🛠 <b>Услуга:</b> ${esc(formData.service)}`);
    if (formData.city) lines.push(`🏙 <b>Город:</b> ${esc(formData.city)}`);
    if (formData.village) lines.push(`🏘 <b>Село:</b> ${esc(formData.village)}`);
    if (formData.address) lines.push(`📍 <b>Адрес:</b> ${esc(formData.address)}`);
    if (formData.postalCode) lines.push(`📮 <b>Почтовый код:</b> ${esc(formData.postalCode)}`);
    if (formData.date) lines.push(`📅 <b>Дата:</b> ${esc(formData.date)}`);
    if (formData.time) lines.push(`🕐 <b>Время:</b> ${esc(formData.time)}`);
    if (paymentTypeLabel) lines.push(`💳 <b>Оплата:</b> ${esc(paymentTypeLabel)}`);
    if (formData.message) lines.push(`💬 <b>Сообщение:</b> ${esc(formData.message)}`);
    if (trafficSource || pagePath) {
      const label = trafficSource === 'google_ads' ? '📣 Реклама Google' : trafficSource === 'google_organic' ? '🔎 Поиск Google' : trafficSource || '';
      lines.push(`🧭 <b>Откуда:</b> ${esc([label, pagePath].filter(Boolean).join(' · '))}`);
    }

    const message = lines.join('\n');

    let emailSent = false;
    if (EMAIL_SOURCES.includes(source)) {
      const emailLines = [
        'Новая заявка с сайта masterclean1885.com',
        '',
        `Услуга: ${formData.service || '-'}`,
        `Имя: ${formData.name}`,
        `Телефон: ${formData.phone}`,
        `Желаемая дата: ${formData.date || '-'}`,
        '',
        'Заявка также сохранена в админке: https://masterclean1885.com/admin/leads',
      ];
      emailSent = await sendOwnerEmail(
        `Заявка: ${formData.service || 'сайт'} — ${formData.name}, ${formData.phone}`,
        emailLines.join('\r\n'),
      );
    }

    const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

    const telegramResponse = await fetch(telegramUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: 'HTML',
      }),
    });

    const telegramResult = await telegramResponse.json();

    if (!telegramResponse.ok) {
      console.error('Telegram API error:', telegramResult);
      if (emailSent) {
        return new Response(
          JSON.stringify({ success: true }),
          { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      return new Response(
        JSON.stringify({ error: 'Failed to send message' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
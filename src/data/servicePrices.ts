/**
 * Единый источник цен для химчистки мебели, матрасов и кожаной мебели.
 *
 * Базовые (вроцлавские) цены хранятся здесь как fallback, а актуальные значения
 * подтягиваются из таблицы Supabase `prices` (service_key -> price_value).
 * Благодаря этому поднять/опустить цены можно в одном месте — в базе,
 * без правок в компонентах и калькуляторах.
 */
import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

export const BASE_SERVICE_PRICES: Record<string, number> = {
  // Мебель (Вроцлав/Смолец: −15% с 07.12.2026, округлено до 5)
  pouf: 40,
  chair: 25,
  chairSeat: 20,
  chairWithBack: 25,
  chairConference: 40,
  chairSwivel: 45,
  armchair: 70,
  pillow: 15,
  sofa2: 160,
  sofa3: 185,
  sofaCorner: 240,
  sofaCornerLarge: 290,
  kitchenCorner: 160,
  carseat: 60,
  stroller: 75,
  // Матрасы и кровати (Вроцлав/Смолец: −15% с 07.12.2026)
  mattressSingle: 130,
  mattressDouble: 195,
  mattressSingleDry: 130,
  mattressDoubleDry: 195,
  mattressSingleDry2: 195,
  mattressDoubleDry2: 295,
  bedHeadboard: 95,
  bedFrame: 95,
  bedHeadboardM: 95,
  bedFrameM: 95,
  // Кожаная мебель (без изменений)
  leatherPouf: 60,
  leatherChair: 60,
  leatherChairSwivel: 85,
  leatherArmchair: 105,
  leatherPillow: 25,
  leatherSofa2: 185,
  leatherSofa3: 230,
  leatherSofaCorner: 290,
};

/**
 * Базовые цены тканевой мебели и матрасов для городов вне группы Вроцлава
 * (до городской наценки). Снижение 2026-12-07 (−15%) и повышение диванов
 * 2026-11-23 действуют только во Вроцлаве/Смольце — остальные города
 * считаются от прежней базы.
 */
export const REGIONAL_BASE_PRICES: Record<string, number> = {
  pouf: 45,
  chair: 30,
  chairSeat: 25,
  chairWithBack: 30,
  chairConference: 45,
  chairSwivel: 55,
  armchair: 85,
  pillow: 15,
  sofa2: 165,
  sofa3: 190,
  sofaCorner: 240,
  sofaCornerLarge: 295,
  kitchenCorner: 190,
  carseat: 70,
  stroller: 90,
  mattressSingle: 150,
  mattressDouble: 230,
  mattressSingleDry: 150,
  mattressDoubleDry: 230,
  mattressSingleDry2: 230,
  mattressDoubleDry2: 345,
  bedHeadboard: 110,
  bedFrame: 110,
  bedHeadboardM: 110,
  bedFrameM: 110,
};

/** База позиции для города: вне группы Вроцлава мебель и матрасы берут прежнюю базу. */
export const cityBasePrice = (id: string, price: number, isWroclawGroup: boolean): number =>
  isWroclawGroup ? price : REGIONAL_BASE_PRICES[id] ?? price;

export type ServicePriceKey = keyof typeof BASE_SERVICE_PRICES;

const PRICES_EVENT = 'mc_service_prices_updated';
const CACHE_KEY = 'mc_service_prices_v1';

let overrides: Record<string, number> = {};
let loaded = false;

// Мгновенно поднимаем последние известные цены из sessionStorage,
// чтобы не мигать старыми значениями до ответа базы.
try {
  const cached = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem(CACHE_KEY) : null;
  if (cached) overrides = JSON.parse(cached) || {};
} catch {
  overrides = {};
}

/** Цена услуги: значение из базы, иначе базовое значение из кода. */
export const servicePrice = (key: string): number =>
  overrides[key] ?? BASE_SERVICE_PRICES[key] ?? 0;

/** Загружает цены из Supabase (один раз за сессию приложения). */
export async function loadServicePrices(force = false): Promise<void> {
  if (loaded && !force) return;
  loaded = true;
  try {
    const { data, error } = await supabase.from('prices').select('service_key, price_value');
    if (error || !data?.length) return;
    const next: Record<string, number> = {};
    for (const row of data) {
      const value = Number(row.price_value);
      if (row.service_key && Number.isFinite(value) && value >= 0) {
        next[row.service_key] = value;
      }
    }
    if (!Object.keys(next).length) return;
    overrides = next;
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify(next));
    } catch {
      /* ignore quota errors */
    }
    window.dispatchEvent(new Event(PRICES_EVENT));
  } catch {
    /* цены останутся базовыми */
  }
}

/**
 * Подписка на обновление цен. Возвращает версию — меняется после загрузки цен
 * из базы, что заставляет дерево перерисоваться с актуальными значениями.
 */
export function useServicePrices(): number {
  const [version, setVersion] = useState(0);
  useEffect(() => {
    let active = true;
    const onUpdate = () => active && setVersion(v => v + 1);
    window.addEventListener(PRICES_EVENT, onUpdate);
    void loadServicePrices();
    return () => {
      active = false;
      window.removeEventListener(PRICES_EVENT, onUpdate);
    };
  }, []);
  return version;
}

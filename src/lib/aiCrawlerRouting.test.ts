// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest';
import middleware from '../../middleware';
import { BOT_AGENTS } from '../../supabase/functions/seo-prerender/crawlerAgents';

const agents = ['OAI-SearchBot/1.3', 'ChatGPT-User/1.0', 'PerplexityBot/1.0', 'Perplexity-User/1.0'];
const paths = ['/pranie-kanap', '/pranie-materacy', '/floor-cleaning'];
afterEach(() => vi.unstubAllGlobals());
describe('AI receives own public page content without stale caching', () => {
  for (const agent of agents) for (const prefix of ['', '/ru', '/en', '/uk']) for (const path of paths) {
    it(`${agent}: ${prefix}${path}`, async () => {
      const html = `<main><h1>${prefix}${path}</h1><p>Complete service information</p></main>`;
      const fetchMock = vi.fn().mockResolvedValue(new Response(html));
      vi.stubGlobal('fetch', fetchMock);
      const response = await middleware(new Request(`https://masterclean1885.com${prefix}${path}`, { headers: { 'user-agent': agent } }));
      const target = new URL(fetchMock.mock.calls[0][0]);
      expect(target.searchParams.get('path')).toBe(`${prefix}${path}`);
      expect(target.searchParams.get('_prerender')).toBe('1');
      expect(fetchMock.mock.calls[0][1].headers['user-agent']).toBe(agent);
      expect(await response?.text()).toBe(html);
      expect(response?.headers.get('cache-control')).toBe('no-store');
      expect(response?.headers.get('vary')).toBe('User-Agent');
      expect(BOT_AGENTS.test(agent)).toBe(true);
    });
  }
  it.each([302, 500, 503])('does not report an empty SPA shell as success after renderer status %s', async status => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('', { status })));
    const response = await middleware(new Request('https://masterclean1885.com/pranie-kanap', { headers: { 'user-agent': agents[0] } }));
    expect(response?.status).toBe(503);
    expect(response?.headers.get('retry-after')).toBe('60');
  });
  it('asks AI to retry when the renderer is unreachable', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('unreachable')));
    const response = await middleware(new Request('https://masterclean1885.com/pranie-kanap', { headers: { 'user-agent': agents[0] } }));
    expect(response?.status).toBe(503);
  });
  it('leaves ordinary visitors and static files on their normal path', async () => {
    const fetchMock = vi.fn(); vi.stubGlobal('fetch', fetchMock);
    expect(await middleware(new Request('https://masterclean1885.com/pranie-kanap'))).toBeUndefined();
    expect(await middleware(new Request('https://masterclean1885.com/llms.txt', { headers: { 'user-agent': agents[0] } }))).toBeUndefined();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

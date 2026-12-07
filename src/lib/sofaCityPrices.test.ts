import { describe, it, expect } from 'vitest';
import { BASE_SERVICE_PRICES, cityBasePrice } from '@/data/servicePrices';
import { computeEstimate, SERVICES_MENU } from './chatbot-pricing';

// Mirrors useCity.applyPrice for cities outside the Wrocław group.
const markup = (p: number) => Math.ceil(Math.round(p * 1.1 * 100) / 100 / 5) * 5;
const SOFAS = ['sofa2', 'sofa3', 'sofaCorner', 'sofaCornerLarge'] as const;
const MATTRESSES = ['mattressSingle', 'mattressDouble', 'mattressSingleDry2', 'mattressDoubleDry2'] as const;

describe('furniture and mattress prices −15% only in Wrocław and Smolec (Dec 2026)', () => {
  it('Wrocław/Smolec fabric sofas cost 160 / 185 / 240 / 290 zł', () => {
    expect(SOFAS.map((id) => cityBasePrice(id, BASE_SERVICE_PRICES[id], true))).toEqual([160, 185, 240, 290]);
  });

  it('Wrocław/Smolec armchair 70 zł and pouf 40 zł', () => {
    expect([BASE_SERVICE_PRICES.armchair, BASE_SERVICE_PRICES.pouf]).toEqual([70, 40]);
  });

  it('Wrocław/Smolec mattresses cost 130 / 195 / 195 / 295 zł', () => {
    expect(MATTRESSES.map((id) => cityBasePrice(id, BASE_SERVICE_PRICES[id], true))).toEqual([130, 195, 195, 295]);
  });

  it('furniture-base cities (e.g. Legnica) keep sofas 165 / 190 / 240 / 295 zł and mattresses 150 / 230 / 230 / 345 zł', () => {
    expect(SOFAS.map((id) => cityBasePrice(id, BASE_SERVICE_PRICES[id], false))).toEqual([165, 190, 240, 295]);
    expect(MATTRESSES.map((id) => cityBasePrice(id, BASE_SERVICE_PRICES[id], false))).toEqual([150, 230, 230, 345]);
    expect(cityBasePrice('armchair', BASE_SERVICE_PRICES.armchair, false)).toBe(85);
  });

  it('other cities (e.g. Opole) keep sofas 185 / 210 / 265 / 325 zł', () => {
    expect(SOFAS.map((id) => markup(cityBasePrice(id, BASE_SERVICE_PRICES[id], false)))).toEqual([185, 210, 265, 325]);
  });

  it('leather furniture is unchanged: sofas 185 / 230 / 290 zł, armchair 105 zł', () => {
    expect([BASE_SERVICE_PRICES.leatherSofa2, BASE_SERVICE_PRICES.leatherSofa3, BASE_SERVICE_PRICES.leatherSofaCorner, BASE_SERVICE_PRICES.leatherArmchair]).toEqual([185, 230, 290, 105]);
    expect(cityBasePrice('leatherSofa2', 185, false)).toBe(185);
  });

  it('chat quick estimate: 2-seat sofa 160 zł in Wrocław, unchanged in Opole', () => {
    const furniture = SERVICES_MENU.find((s) => s.key === 'furniture')!;
    expect(computeEstimate(furniture, 2, 'Wrocław').max).toBe(160);
    expect(computeEstimate(furniture, 2, 'Opole').max).toBe(markup(170));
  });

  it('chat quick estimate: 1 mattress 130–195 zł in Wrocław, 150–230 zł in Legnica', () => {
    const mattress = SERVICES_MENU.find((s) => s.key === 'mattress')!;
    expect(computeEstimate(mattress, 1, 'Wrocław')).toMatchObject({ min: 130, max: 195 });
    expect(computeEstimate(mattress, 1, 'Legnica')).toMatchObject({ min: 150, max: 230 });
  });
});

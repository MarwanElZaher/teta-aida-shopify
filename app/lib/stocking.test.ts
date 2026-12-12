import {describe, expect, it} from 'vitest';
import {
  STOCKING_OFFERS,
  STOCKING_PAIRING_HANDLES,
  getStockingOffer,
  pick,
  type Bi,
} from './stocking';

/** Every bilingual string reachable from a value, with its path. */
function bilinguals(value: unknown, path = ''): [string, Bi][] {
  if (value && typeof value === 'object' && 'en' in value && 'ar' in value) {
    return [[path, value as Bi]];
  }
  if (Array.isArray(value)) return value.flatMap((v, i) => bilinguals(v, `${path}[${i}]`));
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => bilinguals(v, path ? `${path}.${k}` : k));
  }
  return [];
}

describe('Ramadan stocking offers (Guides 03/04/19)', () => {
  it('lists the seven offers in the fixed collection order', () => {
    expect(STOCKING_OFFERS.map((o) => o.handle)).toEqual([
      'ramadan-signature-box',
      'olive-lovers-box',
      'lemon-lovers-box',
      'turnip-lovers-box',
      'olive-duo',
      'lemon-duo',
      'turnip-duo',
    ]);
  });

  it('renames the legacy four-jar boxes to Family Stock', () => {
    expect(getStockingOffer('olive-lovers-box')?.title).toEqual({
      en: 'Olive Family Stock',
      ar: 'تشكيلة خزين الزيتون للعيلة',
    });
  });

  it('gives four jars to the collection and family stocks and two to each duo', () => {
    expect(STOCKING_OFFERS.map((o) => o.jars)).toEqual([4, 4, 4, 4, 2, 2, 2]);
  });

  it('keeps each composition equal to its jar count', () => {
    for (const offer of STOCKING_OFFERS) {
      const total = offer.inside.reduce((sum, item) => sum + item.qty, 0);
      expect(total, offer.handle).toBe(offer.jars);
    }
  });

  it('has three "why this box works" bullets per offer', () => {
    for (const offer of STOCKING_OFFERS) expect(offer.why, offer.handle).toHaveLength(3);
  });

  it('fills every string in both languages', () => {
    for (const offer of STOCKING_OFFERS) {
      for (const [path, text] of bilinguals(offer)) {
        expect(text.en.trim(), `${offer.handle}.${path}.en`).not.toBe('');
        expect(text.ar.trim(), `${offer.handle}.${path}.ar`).not.toBe('');
      }
    }
  });

  it('never uses banned wording', () => {
    const all = JSON.stringify(STOCKING_OFFERS);
    expect(all).not.toMatch(/معجون/);
    expect(all).not.toMatch(/cheapest|أرخص/i);
  });

  it('pairs each offer with one known cheese product', () => {
    for (const offer of STOCKING_OFFERS) {
      expect(STOCKING_PAIRING_HANDLES, offer.handle).toContain(offer.pairing.handle);
    }
  });

  it('returns undefined for handles outside the stocking set', () => {
    expect(getStockingOffer('signature-box')).toBeUndefined();
  });

  it('picks the Arabic text for AR and English otherwise', () => {
    const text = {en: 'Shop Now', ar: 'تسوّقوا الآن'};
    expect(pick(text, 'AR')).toBe('تسوّقوا الآن');
    expect(pick(text, 'EN')).toBe('Shop Now');
  });
});

describe('Ramadan collection query', () => {
  it('fetches exactly the seven stocking handles', async () => {
    const {readFileSync} = await import('node:fs');
    const src = readFileSync(
      new URL('../routes/($locale).collections.ramadan-collections.tsx', import.meta.url),
      'utf8',
    );
    const handles = [...src.matchAll(/product\(handle: "([^"]+)"\)/g)].map((m) => m[1]);
    expect(handles).toEqual(STOCKING_OFFERS.map((o) => o.handle));
  });
});

import {describe, expect, it} from 'vitest';
import {RAMADAN_STOCKING_PATH, getSeason, withSeasonalMenuItem} from './season';

const menu = [
  {id: 'home', title: 'Home', url: '/'},
  {id: 'bundles', title: 'Bundles', url: '/collections/bundles'},
  {id: 'all', title: 'Shop All', url: '/collections/all'},
];

describe('seasonal configuration', () => {
  it('drives every pre-Ramadan surface from one phase', () => {
    const s = getSeason('pre-ramadan');
    expect(s?.path).toBe(RAMADAN_STOCKING_PATH);
    expect(s?.announcement.en).toBe('Prepare Your Ramadan Table — Explore Ramadan Stocking Bundles');
    expect(s?.announcement.ar).toBe('جهّزوا خزين رمضان مع تيتا عايدة');
    expect(s?.heroCta).toEqual({en: 'Explore Ramadan Stocking Bundles', ar: 'اكتشفوا تشكيلات خزين رمضان'});
    expect(s?.menuLabel).toEqual({en: 'Ramadan Stocking Collections', ar: 'خزين رمضان'});
    expect(s?.homeSlotHandle).toBe('ramadan-signature-box');
  });

  it('turns every seasonal surface off in the evergreen phase (rollback)', () => {
    expect(getSeason('evergreen')).toBeNull();
  });

  it('puts the seasonal item first after Home', () => {
    const out = withSeasonalMenuItem(menu, getSeason('pre-ramadan'), 'EN');
    expect(out.map((i) => i.url)).toEqual(['/', RAMADAN_STOCKING_PATH, '/collections/bundles', '/collections/all']);
    expect(out[1].title).toBe('Ramadan Stocking Collections');
  });

  it('uses the Arabic label for the Arabic menu', () => {
    expect(withSeasonalMenuItem(menu, getSeason('pre-ramadan'), 'AR')[1].title).toBe('خزين رمضان');
  });

  it('does not add a second seasonal link if Shopify already sends one', () => {
    const withLink = [...menu, {id: 'r', title: 'Ramadan', url: `https://teta3ayda.com${RAMADAN_STOCKING_PATH}`}];
    const out = withSeasonalMenuItem(withLink, getSeason('pre-ramadan'), 'EN');
    expect(out.filter((i) => i.url?.includes(RAMADAN_STOCKING_PATH))).toHaveLength(1);
  });

  it('removes a stale seasonal link when the season is off', () => {
    const withLink = [...menu, {id: 'r', title: 'Ramadan', url: RAMADAN_STOCKING_PATH}];
    expect(withSeasonalMenuItem(withLink, null, 'EN').map((i) => i.url)).toEqual(menu.map((i) => i.url));
  });

  it('leaves the menu unchanged and in order when the season is off', () => {
    expect(withSeasonalMenuItem(menu, null, 'EN')).toEqual(menu);
  });
});

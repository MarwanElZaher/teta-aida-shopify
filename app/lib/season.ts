import {pick, type Bi, type Lang} from './stocking';

/**
 * Shared seasonal configuration (V4.2 Guides 01, 02 and 22).
 *
 * One phase drives the announcement bar, hero CTA, menu item and homepage
 * slot 1 together, so a season switches (or rolls back) in one change.
 * Ramadan Moments and Eid are later releases (R3) and are not defined yet.
 *
 * To roll back to the year-round site, set SEASON_PHASE to 'evergreen'.
 */
export type SeasonPhase = 'pre-ramadan' | 'evergreen';

export const SEASON_PHASE: SeasonPhase = 'pre-ramadan';

export const RAMADAN_STOCKING_PATH = '/collections/ramadan-collections';

export type Season = {
  phase: SeasonPhase;
  /** Destination without the locale prefix. */
  path: string;
  announcement: Bi;
  heroCta: Bi;
  menuLabel: Bi;
  /** Product placed first among the homepage bundles. */
  homeSlotHandle: string;
  homeSlot: {title: Bi; description: Bi; label: Bi; cta: Bi};
  sectionCta: Bi;
};

const PRE_RAMADAN: Season = {
  phase: 'pre-ramadan',
  path: RAMADAN_STOCKING_PATH,
  announcement: {
    en: 'Prepare Your Ramadan Table — Explore Ramadan Stocking Bundles',
    ar: 'جهّزوا خزين رمضان مع تيتا عايدة',
  },
  heroCta: {en: 'Explore Ramadan Stocking Bundles', ar: 'اكتشفوا تشكيلات خزين رمضان'},
  menuLabel: {en: 'Ramadan Stocking Collections', ar: 'خزين رمضان'},
  homeSlotHandle: 'ramadan-signature-box',
  homeSlot: {
    title: {en: 'Ramadan Stocking Bundle', ar: 'تشكيلة خزين رمضان'},
    description: {
      en: 'Our most-loved pickles, ready for your Ramadan table.',
      ar: 'نكهاتنا اللي بتحبوها، جاهزة لسفرة رمضان.',
    },
    label: {en: 'Ramadan Stocking', ar: 'خزين رمضان'},
    cta: {en: 'View Selection', ar: 'شوفوا التشكيلة'},
  },
  sectionCta: {en: 'Explore Ramadan Stocking Collections', ar: 'كل تشكيلات خزين رمضان'},
};

export function getSeason(phase: SeasonPhase = SEASON_PHASE): Season | null {
  return phase === 'pre-ramadan' ? PRE_RAMADAN : null;
}

type MenuItemLike = {id: string; title: string; url?: string | null};

const isSeasonalLink = (item: MenuItemLike) => (item.url || '').includes(RAMADAN_STOCKING_PATH);
const isHomeLink = (item: MenuItemLike) => {
  const url = item.url || '';
  return url === '/' || /^https?:\/\/[^/]+\/?$/.test(url);
};

/**
 * Places the seasonal link first after Home (Guide 02 menu order), or
 * removes it when no season is active, so the menu can't advertise an
 * ended season.
 */
export function withSeasonalMenuItem<T extends MenuItemLike>(
  items: readonly T[],
  season: Season | null,
  language: Lang,
): T[] {
  const rest = items.filter((i) => !isSeasonalLink(i));
  if (!season) return rest;

  const existing = items.find(isSeasonalLink);
  const seasonal = {
    ...(existing ?? items[0] ?? {}),
    id: existing?.id ?? 'gid://shopify/MenuItem/seasonal',
    title: pick(season.menuLabel, language),
    url: season.path,
    items: [],
    type: 'HTTP',
    resourceId: null,
    tags: [],
  } as unknown as T;

  const homeIndex = rest.findIndex(isHomeLink);
  const at = homeIndex === -1 ? 0 : homeIndex + 1;
  return [...rest.slice(0, at), seasonal, ...rest.slice(at)];
}

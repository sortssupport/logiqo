/** Central AdSense configuration. Ads stay inactive until a real client ID is supplied. */

const client =
  (import.meta.env.VITE_ADSENSE_CLIENT_ID as string | undefined)?.trim() ||
  (import.meta.env.VITE_ADSENSE_CLIENT as string | undefined)?.trim() ||
  '';

export const ADS_ENABLED = Boolean(client && /^ca-pub-\d+$/.test(client));

export const ADSENSE_CLIENT = client;

export type AdSlotKey =
  | 'header'
  | 'homepageHero'
  | 'homepageMid'
  | 'homepageBottom'
  | 'gamesTop'
  | 'gamesMid'
  | 'gamesBottom'
  | 'gameTop'
  | 'gameBottom'
  | 'gameSidebar'
  | 'categoryTop'
  | 'categoryMid'
  | 'inContent'
  | 'footer';

const slotEnv: Record<AdSlotKey, string | undefined> = {
  header: import.meta.env.VITE_ADSENSE_SLOT_HEADER,
  homepageHero: import.meta.env.VITE_ADSENSE_SLOT_HOME_HERO,
  homepageMid: import.meta.env.VITE_ADSENSE_SLOT_HOME_MID,
  homepageBottom: import.meta.env.VITE_ADSENSE_SLOT_HOME_BOTTOM,
  gamesTop: import.meta.env.VITE_ADSENSE_SLOT_GAMES_TOP,
  gamesMid: import.meta.env.VITE_ADSENSE_SLOT_GAMES_MID,
  gamesBottom: import.meta.env.VITE_ADSENSE_SLOT_GAMES_BOTTOM,
  gameTop: import.meta.env.VITE_ADSENSE_SLOT_GAME_TOP,
  gameBottom: import.meta.env.VITE_ADSENSE_SLOT_GAME_BOTTOM,
  gameSidebar: import.meta.env.VITE_ADSENSE_SLOT_GAME_SIDEBAR,
  categoryTop: import.meta.env.VITE_ADSENSE_SLOT_CATEGORY_TOP,
  categoryMid: import.meta.env.VITE_ADSENSE_SLOT_CATEGORY_MID,
  inContent: import.meta.env.VITE_ADSENSE_SLOT_IN_CONTENT,
  footer: import.meta.env.VITE_ADSENSE_SLOT_FOOTER,
};

export function getAdSlot(key: AdSlotKey): string | null {
  const id = slotEnv[key]?.trim();
  return id || null;
}

/** Consent cookie name (first-party). Not used for game scores. */
export const CONSENT_COOKIE = 'logiqo_ad_consent';

export const CONSENT_MAX_AGE_DAYS = 180;

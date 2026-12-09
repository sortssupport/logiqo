import { CONSENT_COOKIE, CONSENT_MAX_AGE_DAYS } from './config';

export type ConsentState = 'unknown' | 'accepted' | 'declined';

function readCookie(name: string): string | null {
  const parts = document.cookie.split(';');
  for (const part of parts) {
    const [k, ...rest] = part.trim().split('=');
    if (k === name) return decodeURIComponent(rest.join('='));
  }
  return null;
}

function writeCookie(name: string, value: string, days: number) {
  const maxAge = days * 24 * 60 * 60;
  document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${maxAge}; SameSite=Lax`;
}

export function getConsent(): ConsentState {
  const v = readCookie(CONSENT_COOKIE);
  if (v === 'accepted' || v === 'declined') return v;
  return 'unknown';
}

export function setConsent(state: 'accepted' | 'declined') {
  writeCookie(CONSENT_COOKIE, state, CONSENT_MAX_AGE_DAYS);
}

/** Rough region heuristic for showing a consent prompt (EEA/UK-style locales). */
export function likelyNeedsConsent(): boolean {
  const lang = (navigator.language || '').toLowerCase();
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  const euTz =
    /Europe\/|Atlantic\/Reykjavik|Atlantic\/Canary|Atlantic\/Madeira|Atlantic\/Azores|Indian\/Mayotte|Indian\/Reunion/.test(
      tz,
    );
  const euLang = /^(de|fr|es|it|nl|pl|pt|sv|da|fi|no|nb|nn|cs|sk|hu|ro|bg|hr|sl|et|lv|lt|el|ga|mt|cy|is|lb|eu|ca|gl)(-|$)/.test(
    lang,
  );
  const uk = lang.startsWith('en-gb') || tz === 'Europe/London';
  return euTz || euLang || uk;
}

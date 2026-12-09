import { useEffect, useRef } from 'react';
import { ADS_ENABLED, ADSENSE_CLIENT, getAdSlot, type AdSlotKey } from './config';
import { getConsent } from './consent';

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

let scriptPromise: Promise<void> | null = null;

function loadAdSenseScript(): Promise<void> {
  if (!ADS_ENABLED) return Promise.resolve();
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-adsense]');
    if (existing) {
      resolve();
      return;
    }
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
    s.crossOrigin = 'anonymous';
    s.dataset.adsense = '1';
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('AdSense script failed'));
    document.head.appendChild(s);
  });
  return scriptPromise;
}

export function AdUnit({
  slot,
  format = 'auto',
  className = '',
  minHeight = 90,
}: {
  slot: AdSlotKey;
  format?: 'auto' | 'rectangle' | 'horizontal' | 'vertical';
  className?: string;
  minHeight?: number;
}) {
  const ref = useRef<HTMLModElement>(null);
  const pushed = useRef(false);
  const slotId = getAdSlot(slot);
  const consent = typeof document !== 'undefined' ? getConsent() : 'unknown';
  const canShow = ADS_ENABLED && Boolean(slotId) && consent !== 'declined';

  useEffect(() => {
    if (!canShow || !slotId || pushed.current) return;
    let cancelled = false;
    loadAdSenseScript()
      .then(() => {
        if (cancelled || pushed.current || !ref.current) return;
        try {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
          pushed.current = true;
        } catch {
          /* ignore duplicate push in StrictMode */
        }
      })
      .catch(() => {
        /* keep reserved space */
      });
    return () => {
      cancelled = true;
    };
  }, [canShow, slotId]);

  return (
    <aside
      className={`ad-unit ${className}`}
      aria-label="Advertisement"
      data-ad-slot={slot}
      style={{ minHeight }}
    >
      <span className="ad-label">Advertisement</span>
      {canShow && slotId ? (
        <ins
          ref={ref}
          className="adsbygoogle"
          style={{ display: 'block', minHeight }}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={slotId}
          data-ad-format={format}
          data-full-width-responsive="true"
        />
      ) : (
        <div className="ad-placeholder" style={{ minHeight: minHeight - 22 }} aria-hidden />
      )}
    </aside>
  );
}

export function ResponsiveAd(props: { slot: AdSlotKey; className?: string }) {
  return <AdUnit {...props} format="auto" minHeight={100} />;
}

export function HeaderAd() {
  return <AdUnit slot="header" className="ad-header" minHeight={90} />;
}

export function HomepageAd({ position }: { position: 'hero' | 'mid' | 'bottom' }) {
  const slot = position === 'hero' ? 'homepageHero' : position === 'mid' ? 'homepageMid' : 'homepageBottom';
  return <AdUnit slot={slot} className={`ad-home ad-home-${position}`} minHeight={position === 'mid' ? 120 : 100} />;
}

export function GamePageAd({ position }: { position: 'top' | 'bottom' | 'sidebar' }) {
  const slot = position === 'top' ? 'gameTop' : position === 'bottom' ? 'gameBottom' : 'gameSidebar';
  return (
    <AdUnit
      slot={slot}
      className={`ad-game ad-game-${position}`}
      minHeight={position === 'sidebar' ? 250 : 100}
      format={position === 'sidebar' ? 'vertical' : 'auto'}
    />
  );
}

export function SidebarAd() {
  return <GamePageAd position="sidebar" />;
}

export function FooterAd() {
  return <AdUnit slot="footer" className="ad-footer" minHeight={90} />;
}

export function InContentAd() {
  return <AdUnit slot="inContent" className="ad-incontent" minHeight={100} />;
}

export function GamesListAd({ position }: { position: 'top' | 'mid' | 'bottom' }) {
  const slot = position === 'top' ? 'gamesTop' : position === 'mid' ? 'gamesMid' : 'gamesBottom';
  return <AdUnit slot={slot} className={`ad-games ad-games-${position}`} minHeight={100} />;
}

export function CategoryAd({ position }: { position: 'top' | 'mid' }) {
  const slot = position === 'top' ? 'categoryTop' : 'categoryMid';
  return <AdUnit slot={slot} className={`ad-category ad-category-${position}`} minHeight={100} />;
}

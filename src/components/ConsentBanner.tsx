import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ADS_ENABLED } from '../ads/config';
import { getConsent, likelyNeedsConsent, setConsent, type ConsentState } from '../ads/consent';
import { Button } from './ui';

export function ConsentBanner() {
  const [state, setState] = useState<ConsentState>('unknown');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const current = getConsent();
    setState(current);
    if (!ADS_ENABLED) return;
    if (current === 'unknown' && likelyNeedsConsent()) setVisible(true);
  }, []);

  if (!visible || state !== 'unknown') return null;

  const accept = () => {
    setConsent('accepted');
    setState('accepted');
    setVisible(false);
    window.location.reload();
  };
  const decline = () => {
    setConsent('declined');
    setState('declined');
    setVisible(false);
  };

  return (
    <div className="consent-banner" role="dialog" aria-label="Cookie and advertising consent">
      <p>
        Logiqo can show Google ads when advertising is configured. Ads may use cookies and similar technologies. Read our{' '}
        <Link to="/privacy-policy/">Privacy Policy</Link>. You can accept advertising cookies or continue without personalized ads.
      </p>
      <div className="consent-actions">
        <Button variant="secondary" size="sm" onClick={decline}>
          Decline ads
        </Button>
        <Button variant="primary" size="sm" onClick={accept}>
          Accept
        </Button>
      </div>
    </div>
  );
}

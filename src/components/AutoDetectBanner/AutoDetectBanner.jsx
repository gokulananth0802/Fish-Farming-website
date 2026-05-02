import { useState, useEffect } from 'react';
import useLanguage from '../../hooks/useLanguage';
import './AutoDetectBanner.css';

/**
 * AutoDetectBanner — A sleek notification banner that appears once
 * when the app detects the user's browser language differs from the
 * current language.
 */
export default function AutoDetectBanner() {
  const { detectBrowserLanguage, switchLanguage, currentLang, t } = useLanguage();
  const [detectedLang, setDetectedLang] = useState(null);
  const [dismissed, setDismissed] = useState(false);
  const [switching, setSwitching] = useState(false);

  useEffect(() => {
    const wasDismissed = sessionStorage.getItem('lang_banner_dismissed');
    if (wasDismissed) {
      setDismissed(true);
      return;
    }

    const timer = setTimeout(() => {
      const detected = detectBrowserLanguage();
      if (detected) {
        setDetectedLang(detected);
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [detectBrowserLanguage]);

  if (!detectedLang || dismissed || detectedLang.code === currentLang) {
    return null;
  }

  const handleSwitch = async () => {
    setSwitching(true);
    await switchLanguage(detectedLang.code);
    sessionStorage.setItem('lang_banner_dismissed', 'true');
    setSwitching(false);
    setDismissed(true);
  };

  const handleDismiss = () => {
    sessionStorage.setItem('lang_banner_dismissed', 'true');
    setDismissed(true);
  };

  return (
    <div className="auto-detect-banner" role="alert">
      <div className="adb-content">
        <span className="adb-icon">🌐</span>
        <p className="adb-message">
          We detected your language as <strong>{detectedLang.nativeLabel}</strong> ({detectedLang.name}). Would you like to switch?
        </p>
        <div className="adb-actions">
          <button
            className="adb-btn adb-btn-switch"
            onClick={handleSwitch}
            disabled={switching}
          >
            {switching ? (
              <span className="adb-spinner" />
            ) : (
              `Yes, switch to ${detectedLang.nativeLabel}`
            )}
          </button>
          <button className="adb-btn adb-btn-dismiss" onClick={handleDismiss}>
            No, keep English
          </button>
        </div>
      </div>
      <button className="adb-close" onClick={handleDismiss} aria-label="Close banner">
        ✕
      </button>
    </div>
  );
}

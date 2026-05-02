import { useState, useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { LANGUAGES } from '../i18n/languageList';
import { loadFontsForLanguage } from '../i18n/fontLoader';
import { applyDirection } from '../i18n/rtlManager';
import { loadLanguage } from '../i18n/i18nConfig';

/**
 * Custom hook for managing language state across the app.
 * Provides current language, switching logic, font loading, and RTL support.
 */
export default function useLanguage() {
  const { i18n, t } = useTranslation();
  const [currentLang, setCurrentLang] = useState(i18n.language || 'en');
  const [isChanging, setIsChanging] = useState(false);

  // Sync state with i18n when language changes externally
  useEffect(() => {
    const handleLangChanged = (lng) => {
      setCurrentLang(lng);
    };
    i18n.on('languageChanged', handleLangChanged);
    return () => i18n.off('languageChanged', handleLangChanged);
  }, [i18n]);

  // Get the full language object for the current language
  const currentLanguage = LANGUAGES.find((l) => l.code === currentLang) || LANGUAGES[0];

  /**
   * Switch to a new language.
   * Handles font loading, RTL direction, and i18n change.
   */
  const switchLanguage = useCallback(
    async (langCode) => {
      if (langCode === currentLang || isChanging) return;

      setIsChanging(true);
      try {
        const langObj = LANGUAGES.find((l) => l.code === langCode);
        if (!langObj) {
          console.warn(`[useLanguage] Language "${langCode}" not found in LANGUAGES list.`);
          return;
        }

        // 1. Load appropriate fonts for the language
        loadFontsForLanguage(langCode);

        // 2. Apply RTL/LTR direction
        applyDirection(langCode);

        // 3. Load language bundle and switch (uses dynamic import)
        await loadLanguage(langCode);

        setCurrentLang(langCode);
      } catch (error) {
        console.error('[useLanguage] Failed to switch language:', error);
      } finally {
        setIsChanging(false);
      }
    },
    [currentLang, isChanging]
  );

  /**
   * Detect the user's browser language and return matching language object.
   * Returns null if no match found or already on the detected language.
   */
  const detectBrowserLanguage = useCallback(() => {
    const browserLangs = navigator.languages || [navigator.language || 'en'];

    for (const bl of browserLangs) {
      const code = bl.split('-')[0].toLowerCase();
      const match = LANGUAGES.find((l) => l.code === code);
      if (match && match.code !== currentLang) {
        return match;
      }
    }
    return null;
  }, [currentLang]);

  return {
    /** Current ISO language code */
    currentLang,
    /** Full language object (code, name, nativeLabel, script, direction, fontFamily) */
    currentLanguage,
    /** Whether a language switch is in progress */
    isChanging,
    /** Function to switch language by code */
    switchLanguage,
    /** Detect browser language — returns matching LANGUAGES entry or null */
    detectBrowserLanguage,
    /** Translation function shortcut */
    t,
    /** Full list of available languages */
    languages: LANGUAGES,
  };
}

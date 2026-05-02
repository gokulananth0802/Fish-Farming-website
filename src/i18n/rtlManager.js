import { LANGUAGES } from './languageList';

/**
 * Sets the document direction (ltr/rtl) based on the selected language.
 * Also toggles body classes for CSS targeting.
 */
export function applyDirection(langCode) {
  const lang = LANGUAGES.find((l) => l.code === langCode);
  const dir = lang?.direction || 'ltr';

  document.documentElement.setAttribute('dir', dir);
  document.documentElement.setAttribute('lang', langCode);

  if (dir === 'rtl') {
    document.body.classList.add('rtl-active');
    document.body.classList.remove('ltr-active');
  } else {
    document.body.classList.add('ltr-active');
    document.body.classList.remove('rtl-active');
  }
}

/**
 * Check if a given language code is RTL.
 */
export function isRTL(langCode) {
  const lang = LANGUAGES.find((l) => l.code === langCode);
  return lang?.direction === 'rtl';
}

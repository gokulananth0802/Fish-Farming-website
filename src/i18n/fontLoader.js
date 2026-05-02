import { LANGUAGES } from './languageList';

/**
 * Dynamically injects Google Fonts for a given language code.
 * Avoids duplicate injection by tracking loaded fonts.
 */
const loadedFonts = new Set();

export function loadFontsForLanguage(langCode) {
  const lang = LANGUAGES.find((l) => l.code === langCode);
  if (!lang || !lang.googleFontUrl) return;

  // Skip if already loaded
  if (loadedFonts.has(langCode)) return;

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = lang.googleFontUrl;
  link.setAttribute('data-lang-font', langCode);
  document.head.appendChild(link);

  loadedFonts.add(langCode);

  // Optionally set CSS custom property for the font family
  document.documentElement.style.setProperty(
    '--lang-font',
    `"${lang.fontFamily}", system-ui, sans-serif`
  );
}

import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import enJson from "./locales/en.json";

// Always start fresh with English — ignore any stale localStorage value
// Users can switch language from the dropdown after the page loads.
i18next.use(initReactI18next).init({
  defaultNS: "translation",
  fallbackLng: "en",
  lng: "en",
  resources: {
    en: { translation: enJson },
  },
  interpolation: {
    escapeValue: false,
  },
});

// Clear any stale language preference so the site always starts in English
localStorage.setItem("preferredLanguage", "en");

/**
 * Dynamically load a language bundle and switch to it.
 * @param {string} code - Language code (e.g., "ta", "hi")
 */
export async function loadLanguage(code) {
  if (code === "en") {
    i18next.changeLanguage("en");
    localStorage.setItem("preferredLanguage", "en");
    return;
  }

  try {
    // Dynamic import of the locale JSON
    const module = await import(`./locales/${code}.json`);
    const data = module.default || module;

    i18next.addResourceBundle(code, "translation", data, true, true);
    i18next.changeLanguage(code);
    localStorage.setItem("preferredLanguage", code);
  } catch (err) {
    console.error(`[i18n] Failed to load language: ${code}`, err);
    // Fall back to English
    i18next.changeLanguage("en");
  }
}

export default i18next;

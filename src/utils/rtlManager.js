/**
 * RTL Manager Utility
 * Handles right-to-left layout switching for Urdu, Kashmiri, Sindhi.
 */

const RTL_LANGUAGES = ["ur", "ks", "sd"];

/**
 * Check if a language code requires RTL layout.
 * @param {string} langCode
 * @returns {boolean}
 */
export function isRTL(langCode) {
  return RTL_LANGUAGES.includes(langCode);
}

/**
 * Apply RTL layout to the document.
 * @param {string} langCode - The current language code
 */
export function applyRTL(langCode) {
  document.documentElement.setAttribute("dir", "rtl");
  document.documentElement.setAttribute("lang", langCode);
  document.body.classList.add("rtl-active");
}

/**
 * Apply LTR layout to the document.
 */
export function applyLTR() {
  document.documentElement.setAttribute("dir", "ltr");
  document.body.classList.remove("rtl-active");
}

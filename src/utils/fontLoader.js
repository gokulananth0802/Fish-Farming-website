/**
 * Font Loader Utility
 * Dynamically loads Google Fonts for the selected language.
 */

/**
 * Load the appropriate font for a language.
 * @param {object} language - A language object from languageList.js
 */
export function loadFont(language) {
  if (!language || !language.googleFontUrl) {
    // English or unknown — use system font, reset body font
    document.body.style.fontFamily = "system-ui, -apple-system, sans-serif";
    return;
  }

  const linkId = "active-language-font";
  let linkEl = document.getElementById(linkId);

  if (linkEl) {
    // Update existing link tag
    linkEl.href = language.googleFontUrl;
  } else {
    // Create new link tag
    linkEl = document.createElement("link");
    linkEl.id = linkId;
    linkEl.rel = "stylesheet";
    linkEl.href = language.googleFontUrl;
    document.head.appendChild(linkEl);
  }

  // Apply font to body
  document.body.style.fontFamily = `'${language.fontFamily}', sans-serif`;
}

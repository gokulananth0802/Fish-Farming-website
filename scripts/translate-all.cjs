/**
 * Translate en.json to ALL 22 Indian languages.
 * Uses google-translate-api-x (free, no API key required).
 *
 * Usage: node scripts/translate-all.cjs
 */
const fs = require("fs");
const path = require("path");
const translate = require("google-translate-api-x");

// All target language codes (excluding "en")
const LANGUAGES = [
  { code: "hi",  googleCode: "hi"  },  // Hindi
  { code: "ta",  googleCode: "ta"  },  // Tamil  (already done, will skip)
  { code: "te",  googleCode: "te"  },  // Telugu
  { code: "kn",  googleCode: "kn"  },  // Kannada
  { code: "ml",  googleCode: "ml"  },  // Malayalam
  { code: "bn",  googleCode: "bn"  },  // Bengali
  { code: "mr",  googleCode: "mr"  },  // Marathi
  { code: "gu",  googleCode: "gu"  },  // Gujarati
  { code: "pa",  googleCode: "pa"  },  // Punjabi
  { code: "or",  googleCode: "or"  },  // Odia
  { code: "as",  googleCode: "as"  },  // Assamese
  { code: "ur",  googleCode: "ur"  },  // Urdu
  { code: "ks",  googleCode: "ks"  },  // Kashmiri
  { code: "sd",  googleCode: "sd"  },  // Sindhi
  { code: "kok", googleCode: "kok" },  // Konkani
  { code: "mai", googleCode: "mai" },  // Maithili
  { code: "sa",  googleCode: "sa"  },  // Sanskrit
  { code: "ne",  googleCode: "ne"  },  // Nepali
  { code: "brx", googleCode: "hi"  },  // Bodo → fallback to Hindi (not in Google)
  { code: "doi", googleCode: "doi" },  // Dogri
  { code: "mni", googleCode: "mni-Mtei" }, // Manipuri (Meitei)
  { code: "sat", googleCode: "sat" },  // Santali
];

const LOCALES_DIR = path.join(__dirname, "..", "src", "i18n", "locales");
const EN_PATH = path.join(LOCALES_DIR, "en.json");

// Read English source
const enData = JSON.parse(fs.readFileSync(EN_PATH, "utf-8"));

/**
 * Flatten a nested JSON object to dot-separated keys.
 * e.g. { a: { b: "hello" } } → [{ key: "a.b", value: "hello" }]
 */
function flatten(obj, prefix = "") {
  const entries = [];
  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "object" && value !== null && !Array.isArray(value)) {
      entries.push(...flatten(value, fullKey));
    } else if (typeof value === "string") {
      entries.push({ key: fullKey, value });
    }
  }
  return entries;
}

/**
 * Set a value in a nested object by dot-separated key path.
 */
function setNested(obj, keyPath, value) {
  const parts = keyPath.split(".");
  let current = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    if (!current[parts[i]] || typeof current[parts[i]] !== "object") {
      current[parts[i]] = {};
    }
    current = current[parts[i]];
  }
  current[parts[parts.length - 1]] = value;
}

/**
 * Translate a batch of strings to a target language.
 * Uses batch translation for efficiency.
 */
async function translateBatch(strings, targetLang) {
  if (strings.length === 0) return [];

  // google-translate-api-x supports array input
  try {
    const results = await translate(strings, { from: "en", to: targetLang });
    if (Array.isArray(results)) {
      return results.map(r => r.text);
    } else {
      return [results.text];
    }
  } catch (err) {
    console.error(`  ⚠ Batch translation failed for ${targetLang}: ${err.message}`);
    // Return originals on failure
    return strings;
  }
}

/**
 * Check if a string contains i18n interpolation tokens like {{count}}.
 * We need to preserve these tokens during translation.
 */
function hasInterpolation(str) {
  return /\{\{[^}]+\}\}/.test(str);
}

/**
 * Protect interpolation tokens before translation and restore after.
 */
function protectTokens(str) {
  const tokens = [];
  let idx = 0;
  const protected_ = str.replace(/\{\{[^}]+\}\}/g, (match) => {
    tokens.push(match);
    const placeholder = `XTOKEN${idx}X`;
    idx++;
    return placeholder;
  });
  return { protected: protected_, tokens };
}

function restoreTokens(str, tokens) {
  let result = str;
  tokens.forEach((token, idx) => {
    const placeholder = `XTOKEN${idx}X`;
    // Handle various translation quirks with spacing
    result = result.replace(new RegExp(`X\\s*TOKEN\\s*${idx}\\s*X`, "gi"), token);
    result = result.replace(new RegExp(placeholder, "gi"), token);
  });
  return result;
}

/**
 * Main: Translate en.json to a single target language.
 */
async function translateToLanguage(langCode, googleCode) {
  const targetFile = path.join(LOCALES_DIR, `${langCode}.json`);

  console.log(`\n🌐 Translating to ${langCode} (Google: ${googleCode})...`);

  const allEntries = flatten(enData);
  const totalKeys = allEntries.length;

  // Prepare strings for translation, protecting interpolation tokens
  const preparedEntries = allEntries.map(entry => {
    if (hasInterpolation(entry.value)) {
      const { protected: p, tokens } = protectTokens(entry.value);
      return { ...entry, toTranslate: p, tokens };
    }
    return { ...entry, toTranslate: entry.value, tokens: [] };
  });

  // Batch translate in chunks of 50
  const BATCH_SIZE = 50;
  const translatedValues = [];

  for (let i = 0; i < preparedEntries.length; i += BATCH_SIZE) {
    const batch = preparedEntries.slice(i, i + BATCH_SIZE);
    const stringsToTranslate = batch.map(e => e.toTranslate);

    process.stdout.write(`  Batch ${Math.floor(i / BATCH_SIZE) + 1}/${Math.ceil(preparedEntries.length / BATCH_SIZE)}...`);

    try {
      const translated = await translateBatch(stringsToTranslate, googleCode);
      // Restore tokens
      for (let j = 0; j < batch.length; j++) {
        const restored = restoreTokens(translated[j] || batch[j].value, batch[j].tokens);
        translatedValues.push(restored);
      }
      console.log(" ✓");
    } catch (err) {
      console.log(` ✗ (${err.message})`);
      // Fallback: use English
      batch.forEach(e => translatedValues.push(e.value));
    }

    // Small delay between batches to avoid rate limits
    if (i + BATCH_SIZE < preparedEntries.length) {
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }

  // Reconstruct the JSON object
  const result = {};
  allEntries.forEach((entry, idx) => {
    setNested(result, entry.key, translatedValues[idx]);
  });

  // Write to file
  fs.writeFileSync(targetFile, JSON.stringify(result, null, 2) + "\n", "utf-8");
  console.log(`  ✅ Written ${totalKeys} keys to ${langCode}.json`);
}

/**
 * Run for all languages, with Tamil skipped (already complete).
 */
async function main() {
  console.log("=".repeat(60));
  console.log("  SSRJ Farms — Full Locale Translation Script");
  console.log("  Source: en.json → 22 Indian languages");
  console.log("=".repeat(60));

  // Skip Tamil since it's already fully translated
  const toTranslate = LANGUAGES.filter(l => l.code !== "ta");

  for (const lang of toTranslate) {
    try {
      await translateToLanguage(lang.code, lang.googleCode);
    } catch (err) {
      console.error(`  ❌ Failed for ${lang.code}: ${err.message}`);
    }
    // Delay between languages to be respectful of the free API
    await new Promise(resolve => setTimeout(resolve, 2000));
  }

  console.log("\n" + "=".repeat(60));
  console.log("  ✅ ALL TRANSLATIONS COMPLETE!");
  console.log("=".repeat(60));
}

main().catch(console.error);

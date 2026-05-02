/**
 * Fix Konkani (kok) by translating from English → Hindi (same Devanagari script).
 * Konkani isn't supported by Google Translate, so Hindi is the closest match.
 */
const fs = require("fs");
const path = require("path");
const translate = require("google-translate-api-x");

const LOCALES_DIR = path.join(__dirname, "..", "src", "i18n", "locales");
const EN_PATH = path.join(LOCALES_DIR, "en.json");
const enData = JSON.parse(fs.readFileSync(EN_PATH, "utf-8"));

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
    result = result.replace(new RegExp(`X\\s*TOKEN\\s*${idx}\\s*X`, "gi"), token);
    result = result.replace(new RegExp(placeholder, "gi"), token);
  });
  return result;
}

async function main() {
  console.log("🌐 Translating Konkani (kok) using Hindi as proxy...");
  
  const allEntries = flatten(enData);
  const BATCH_SIZE = 50;
  const translatedValues = [];
  
  const preparedEntries = allEntries.map(entry => {
    const { protected: p, tokens } = protectTokens(entry.value);
    return { ...entry, toTranslate: p, tokens };
  });

  for (let i = 0; i < preparedEntries.length; i += BATCH_SIZE) {
    const batch = preparedEntries.slice(i, i + BATCH_SIZE);
    const strings = batch.map(e => e.toTranslate);
    
    process.stdout.write(`  Batch ${Math.floor(i / BATCH_SIZE) + 1}/${Math.ceil(preparedEntries.length / BATCH_SIZE)}...`);
    
    try {
      const results = await translate(strings, { from: "en", to: "hi" });
      const translated = Array.isArray(results) ? results.map(r => r.text) : [results.text];
      for (let j = 0; j < batch.length; j++) {
        translatedValues.push(restoreTokens(translated[j] || batch[j].value, batch[j].tokens));
      }
      console.log(" ✓");
    } catch (err) {
      console.log(` ✗ (${err.message})`);
      batch.forEach(e => translatedValues.push(e.value));
    }
    
    if (i + BATCH_SIZE < preparedEntries.length) {
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }
  
  const result = {};
  allEntries.forEach((entry, idx) => {
    setNested(result, entry.key, translatedValues[idx]);
  });
  
  const targetFile = path.join(LOCALES_DIR, "kok.json");
  fs.writeFileSync(targetFile, JSON.stringify(result, null, 2) + "\n", "utf-8");
  console.log("  ✅ Written kok.json (Konkani via Hindi proxy)");
}

main().catch(console.error);

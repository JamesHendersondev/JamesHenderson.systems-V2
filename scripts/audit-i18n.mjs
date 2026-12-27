import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const MESSAGES_ROOT = path.resolve(import.meta.dirname, "../messages");
const EN_DIR = path.join(MESSAGES_ROOT, "en");
const DE_DIR = path.join(MESSAGES_ROOT, "de");

const BRACKETED_JARGON = /\[[A-Z0-9_\s-]{2,}\]/;
const GERMAN_CHARS_IN_EN = /[äöüßÄÖÜ]/;
const GERMAN_WORDS_IN_EN = /\b(Projekte|Kontakt|Impressum|Datenschutz|Startseite|Notizen|Ablauf)\b/;

const flatten = (value, prefix = "", target = new Map()) => {
  if (typeof value === "string") {
    target.set(prefix, value);
    return target;
  }
  if (value !== null && typeof value === "object" && !Array.isArray(value)) {
    for (const [key, child] of Object.entries(value)) {
      const nextKey = prefix ? `${prefix}.${key}` : key;
      flatten(child, nextKey, target);
    }
    return target;
  }
  throw new Error(`Unsupported JSON value at key "${prefix}"`);
};

const listJsonFiles = (dir) =>
  readdirSync(dir)
    .filter((entry) => entry.endsWith(".json"))
    .toSorted();

const enFiles = listJsonFiles(EN_DIR);
const deFiles = listJsonFiles(DE_DIR);
const errors = [];

for (const file of enFiles) {
  if (!deFiles.includes(file)) {
    errors.push(`Missing German dictionary file: messages/de/${file}`);
  }
}
for (const file of deFiles) {
  if (!enFiles.includes(file)) {
    errors.push(`Missing English dictionary file: messages/en/${file}`);
  }
}

for (const file of enFiles) {
  if (!deFiles.includes(file)) {
    continue;
  }

  const enJson = JSON.parse(readFileSync(path.join(EN_DIR, file), "utf8"));
  const deJson = JSON.parse(readFileSync(path.join(DE_DIR, file), "utf8"));
  const enMap = flatten(enJson);
  const deMap = flatten(deJson);

  for (const [key, enValue] of enMap.entries()) {
    if (!deMap.has(key)) {
      errors.push(`Missing key in messages/de/${file}: ${key}`);
    }
    if (enValue.trim() === "") {
      errors.push(`Empty value in messages/en/${file}: ${key}`);
    }
    if (BRACKETED_JARGON.test(enValue)) {
      errors.push(`Bracketed placeholder in messages/en/${file}: ${key}`);
    }
    if (GERMAN_CHARS_IN_EN.test(enValue) || GERMAN_WORDS_IN_EN.test(enValue)) {
      errors.push(`Possible German leak in messages/en/${file}: ${key}`);
    }
  }

  for (const [key, deValue] of deMap.entries()) {
    if (!enMap.has(key)) {
      errors.push(`Missing key in messages/en/${file}: ${key}`);
    }
    if (deValue.trim() === "") {
      errors.push(`Empty value in messages/de/${file}: ${key}`);
    }
    if (BRACKETED_JARGON.test(deValue)) {
      errors.push(`Bracketed placeholder in messages/de/${file}: ${key}`);
    }
  }
}

if (errors.length > 0) {
  for (const error of errors) {
    process.stderr.write(`ERROR: ${error}\n`);
  }
  process.exit(1);
}

process.stdout.write(`i18n audit passed (${enFiles.length} namespaces verified across en/de).\n`);

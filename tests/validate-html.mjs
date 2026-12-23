import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const errors = [];
const ids = [...html.matchAll(/\\bid=["']([^"']+)["']/g)].map((match) => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicates.length) errors.push("Duplicate HTML IDs: " + [...new Set(duplicates)].join(", "));

const inlineScripts = [...html.matchAll(/<script(?![^>]*\\bsrc=)[^>]*>([\\s\\S]*?)<\\/script>/gi)]
  .map((match) => match[1])
  .filter((script) => script.trim());

if (!inlineScripts.length) errors.push("No inline application script found.");
for (let i = 0; i < inlineScripts.length; i++) {
  try {
    new Function(inlineScripts[i]);
  } catch (error) {
    errors.push("Inline script " + (i + 1) + " has a syntax error: " + error.message);
  }
}

for (const required of [
  'id="secure-account"',
  'id="signUpBtn"',
  'id="signInBtn"',
  'id="signOutBtn"',
  "supabase-js@2",
  "FREEMAX_SUPABASE_URL",
]) {
  if (!html.includes(required)) errors.push("Missing required account integration item: " + required);
}

if (errors.length) {
  console.error(errors.join("\\n"));
  process.exit(1);
}
console.log("FREEMAX HTML, IDs, inline JavaScript, and Supabase account integration checks passed.");

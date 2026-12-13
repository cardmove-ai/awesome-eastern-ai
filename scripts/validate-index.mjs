import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
const index = JSON.parse(fs.readFileSync(path.join(root, "index.json"), "utf8"));

const ids = new Set();
let errors = 0;

if (!Array.isArray(index.entries) || index.entries.length < 25) {
  console.error("FAIL: index.json must contain at least 25 entries.");
  process.exit(1);
}

for (const entry of index.entries) {
  if (!entry.id || !entry.name || !entry.repo || !entry.category) {
    console.error(`FAIL: incomplete entry: ${JSON.stringify(entry)}`);
    errors++;
    continue;
  }
  if (ids.has(entry.id)) {
    console.error(`FAIL: duplicate id "${entry.id}"`);
    errors++;
  }
  ids.add(entry.id);
  if (!entry.repo.startsWith("https://")) {
    console.error(`FAIL: non-HTTPS url for "${entry.id}": ${entry.repo}`);
    errors++;
  }
  if (!readme.includes(entry.repo)) {
    console.error(`FAIL: README.md is missing entry URL for "${entry.id}": ${entry.repo}`);
    errors++;
  }
}

console.log(`Validated ${index.entries.length} entries (${errors} errors).`);
if (errors > 0) process.exit(1);

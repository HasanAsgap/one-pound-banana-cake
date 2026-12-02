import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const bytes = readFileSync(join(here, "entry.txt"));
let text: string;
try {
  text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
} catch {
  throw new Error("entry.txt must be valid UTF-8 text");
}

if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry.txt must be 1-1000 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("entry.txt must not be whitespace-only");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");

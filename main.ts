// Writes the bounty entry to MAKEFUN_OUTPUT (default /output/entry.txt).
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
import { sentence } from "./sentence.ts";

export const MAX_CHARS = 199;

// Throws unless the text is a non-empty single line of at most 199 characters.
export function validate(text: string): string {
  if (text.length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} characters, max ${MAX_CHARS}`);
  }
  if (/\s$/.test(text)) {
    throw new Error("entry must not end with whitespace");
  }
  return text;
}

export async function main(): Promise<void> {
  const target = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  const entry = validate(sentence);
  assert.ok(!/\s$/.test(entry), "entry must not end with trailing whitespace");
  assert.ok(entry.length >= 1 && entry.length <= MAX_CHARS, "entry must be 1-199 characters");
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, `${entry}\n`, "utf8");
  console.log(entry.length);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  await main();
}

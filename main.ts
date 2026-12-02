// Pitch the 1 kg High-Protein Pizza — one-liner entry.
// Writes a single-line pitch to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "One kilo of pizza, 120 g of protein, zero guilt trip: a Greek-yoghurt and flour crust you knead in five minutes, smeared with passata, buried under 300 g of low-fat mozzarella and 200 g of shredded chicken, dotted with pepperoni-thin salami and spinach, then baked at 220°C until the edges blister and the cheese pulls like a dare — it's a whole pizza, it's dinner and tomorrow's lunch, and your macros never saw it coming.";

mkdirSync("/output", { recursive: true });

// Gate: the entry must be 1–600 characters of UTF-8 text, not only
// whitespace, and a single line — fail loudly rather than submit junk.
const length = [...PITCH].length;
if (length < 1 || length > 600) {
  throw new Error(`Pitch is ${length} characters; gate requires 1–600.`);
}
if (PITCH.includes("\n") || PITCH.trim() !== PITCH) {
  throw new Error("Pitch must be a single line with no surrounding whitespace.");
}

writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(PITCH);

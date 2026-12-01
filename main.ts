// Pitch the 1 kg High-Protein Pizza.
// main.ts writes the pizza pitch (593 characters) to /output/entry.txt.
// Node 22 stdlib only; deterministic; no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Dough that pulls its weight: 240 g flour kneaded with 180 g fat-free Greek yogurt and one egg, so the base alone carries 48 g of protein. Spread 120 g passata, add 120 g low-fat mozzarella and 100 g cottage cheese, then crown it with 140 g grilled chicken and 30 g Parmesan. Bake at 240°C for 12 minutes until the crust blisters and the cheese bubbles. That is 140 g of protein in the whole kilo — about 17 g in every one of eight slices, a full pizza night, not a sad diet slice. Crisp base, salty cheese, smoky chicken, from a home oven in under half an hour. Friday night, not a compromise.";

const MAX_CHARS = 600;

const length = [...ENTRY].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${length} characters)`);

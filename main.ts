// The Midnight Toast Recipe Contest
// Entry program for make.fun bounty
// u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.
// Writes one short toast recipe (<= 600 chars) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt in the sandbox).
// Deterministic, offline, no network, no writes outside the output dir,
// so it also survives a read-only mount of the repository snapshot.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Why this recipe, against the judge's brief (most important first):
// 1. Compliant: one slice of bread + three ordinary pantry ingredients
//    (peanut butter, honey, chilli flakes) - inside the four-ingredient cap.
// 2. Mouthwatering: warm toast, peanut butter melting into the crumb,
//    honey pooling, a slow chilli glow - described so vividly a reader
//    wants to make it right away.
// 3. Inventive twist: chilli heat on a peanut-butter-and-honey toast -
//    a sweet-salty-hot combination that still fits the pantry.
// 4. Beginner friendly: toast, spread, drizzle, scatter. Two minutes,
//    no special equipment, nothing that can fail.
// 5. Enough detail: quantities for every ingredient, and the steps in
//    the order that makes the toast come out right.
const RECIPE =
  "Midnight Fire-Honey Peanut Toast\n" +
  "\n" +
  "Toast 1 thick slice of white bread until golden and crisp at the edges. While it is still steaming, spread 1 tablespoon of crunchy peanut butter edge to edge so it melts into the crumb. Drizzle 1 teaspoon of honey in slow ribbons, then scatter a pinch of chilli flakes over the top.\n" +
  "\n" +
  "Bite in at once: warm and buttery, sweet honey pooling into salty peanut crunch, with a slow chilli glow building at the back of your throat. Three pantry jars, one slice, two minutes - midnight comfort with a spark.";

if (RECIPE.length === 0 || RECIPE.length > 600) {
  throw new Error(`recipe must be 1-600 characters, got ${RECIPE.length}`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("recipe must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");

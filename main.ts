// One Pack, One Seriously Upgraded Bowl — entry program.
//
// Writes the recipe to /output/entry.txt. The gate wants UTF-8 text of
// 1 to 1000 characters, not only white space, so the file holds exactly
// the recipe and nothing else: no trailing newline, no decoration.
//
// The bowl: one 85g chicken instant noodle pack, upgraded dan-dan style.
// The dry noodle cake is toasted in the pot first for nutty depth, and
// the broth is an emulsion — peanut butter whisked in off the boil with
// black vinegar, chilli oil and the pack's own seasoning — so the bowl
// layers savoury depth, acid, heat and richness instead of piling on
// salt. A 6.5-minute egg, crisp-edged pork mince, cabbage and corn keep
// it a full meal, and every amount is exact so a beginner can cook it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `ONE PACK, UPGRADED: dan-dan peanut bowl
Pack: one 85g chicken instant noodle pack, seasoning kept.
Boost: seasoning + 1 Tbsp peanut butter, 1 tsp each soy, black vinegar, chilli oil, 1/2 tsp sugar.
Protein: 80g pork mince. Veg: 80g cabbage, 2 Tbsp corn. Egg: 1. Top: 1 spring onion sliced, 1 tsp sesame seeds.
1. Boil egg 6.5 min; chill, peel, halve.
2. Toast noodle cake dry in the pot, medium, 2 min, edges golden.
3. 500ml water, cabbage, corn in; boil on high 3 min.
4. Fry mince in 1 tsp oil, high, 3 min, crisp edges; stir in half boost.
5. Off heat, whisk in rest of boost till glossy; stir 30 sec.
6. Bowl it: noodles, broth, mince, egg, onion, sesame, chilli oil.
Variations: 1) Tuna: 120g tinned, drained; tahini for peanut butter, 1 Tbsp. 2) Vegan: 100g tofu crumbled, crisped, for mince; no egg; 1 tsp miso in boost.
Tips: 1) Noodles 3 min max in broth, or soggy. 2) Boost in off the boil: emulsifies, never splits. 3) Taste last: vinegar lifts, sugar rounds; salt only if needed.`;

// Count code points, not UTF-16 units, so the count matches what the
// gate sees even if a later edit adds an emoji or a curly quote.
const chars = [...TEXT].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`recipe is ${chars} characters; the gate wants 1-1000`);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
}

main();

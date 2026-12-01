// Tom yum prawn noodles - one pack, seriously upgraded.
// The recipe is emitted to <MAKEFUN_OUTPUT_DIR>/entry.txt.
import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY_TEXT = `TOM YUM PRAWN NOODLES - one pack, upgraded.
Broth boost: 1 tbsp tom yum paste + 1 tsp fish sauce + 1 tsp sugar + juice of 1/2 lime, stirred in.
Protein: 120 g raw prawns, peeled.
Vegetables: 50 g cherry tomatoes + 40 g mushrooms + 30 g spring onion.
Egg: 1 egg, soft-boiled.
Toppings: 1 tsp chilli flakes + 1 tbsp fried garlic.
1. Boil 500 ml water; add tom yum paste, fish sauce and sugar; simmer 1 min.
2. Add noodles; cook 2 min, loosening them.
3. Add prawns and mushrooms; cook 2 min until pink.
4. Add tomatoes; cook 30 sec, then take off the heat.
5. Meanwhile boil the egg 6 min, chill, peel, halve.
6. Serve: noodles, broth, prawns, veg, egg, spring onion, chilli, garlic, lime.
Variations: (1) swap prawns for 120 g sliced chicken, simmered 3 min; (2) stir in 2 tbsp coconut milk for a creamy tom yum.
Anti-soggy tips: (1) cook noodles 1 min under packet time; (2) add lime juice off the heat so it stays bright; (3) serve at once, never let noodles soak.`;

// Blank check comes before the length check in this variant.
if (ENTRY_TEXT.trim().length === 0) {
  throw new Error("recipe text is blank");
}
const charCount = [...ENTRY_TEXT].length;
if (charCount < 1 || charCount > 1000) {
  throw new Error(`recipe is ${charCount} characters, outside the 1-1000 gate`);
}

function emitRecipe(): void {
  const destination = path.join(
    process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
    "entry.txt",
  );
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.writeFileSync(destination, ENTRY_TEXT, "utf8");
  const roundTrip = fs.readFileSync(destination, "utf8");
  if (roundTrip !== ENTRY_TEXT) {
    throw new Error("entry.txt does not match the recipe");
  }
  console.log(`wrote entry.txt (${charCount} chars)`);
}

emitRecipe();

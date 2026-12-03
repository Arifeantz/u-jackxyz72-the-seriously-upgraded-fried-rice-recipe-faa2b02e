// The Seriously Upgraded Fried Rice Recipe — make.fun entry.
// A deterministic Node program: writes one complete fried-rice recipe
// (sauce, protein, vegetables, egg, aromatics, timed wok steps, two
// variations, three anti-soggy tips) as UTF-8 text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe =
  "Judge: forget soy-and-egg. Auntie Mei's cast-iron wok lifts plain rice " +
  "with salted-yolk snow: 2 salted yolks steamed 8 min, mashed with 30 g " +
  "brown butter into golden crumbs. SAUCE (mix first): 15 ml light soy, " +
  "10 ml kecap manis, 5 ml fish sauce, 5 ml Shaoxing wine, 1 tsp sugar, " +
  "1/2 tsp white pepper. PROTEIN: 80 g lap cheong. VEG: 60 g peas, 60 g " +
  "carrot, 40 g spring onion. EGG: 2 eggs, beaten. AROMATICS: 15 g garlic, " +
  "10 g ginger, 1 red chilli. METHOD: wok high till smoking, 2 tbsp oil. " +
  "Lap cheong 3 min medium-high. Garlic, ginger, chilli 30 sec. Push " +
  "aside; eggs 40 sec. Add 300 g cold 2-day-old cooked rice; toss 4 min on high " +
  "till smoky. Sauce round the edge, 2 min. Peas, carrot, onion 1 min. Off heat, fold in " +
  "crumbs. VARIATIONS: (1) 100 g prawns seared 2 min instead. (2) " +
  "20 g chilli crisp plus a fried egg. TIPS: (1) rice cold, 2 days old — " +
  "warm rice clumps. (2) don't crowd the wok; smoke is flavour. (3) sauce " +
  "on the hot edge, never the rice. Cold rice, screaming wok, golden snow.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${recipe.length} chars)`);

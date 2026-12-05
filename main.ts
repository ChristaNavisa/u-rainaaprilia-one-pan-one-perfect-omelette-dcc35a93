import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Pan, One Perfect Omelette — r3 entry.
// The program writes one complete omelette recipe as plain text:
// exact amounts, steps with times and heat, two variations, three tips.
// The text is exactly 999 characters with no trailing newline.
const entry = `Garlic Butter Prawn, Chilli and Parsley Omelette
For one: 3 large eggs, 60 g small prawns, 15 g butter, 1 garlic clove crushed, 1/2 red chilli sliced, 1 tbsp water, 1/4 tsp salt, 1/4 tsp pepper, 1 tbsp parsley.
1. Whisk eggs, water, salt, pepper 20 seconds.
2. Melt butter in a 20 cm pan on medium heat 1 minute until foaming.
3. Fry garlic and chilli 30 seconds until fragrant, then prawns 1 minute until pink.
4. Pour in eggs; on medium-low, stir 20 seconds, pushing set edges in.
5. Rest 60 seconds until set but glossy; scatter parsley on one half.
6. Fold, slide onto a warm plate, rest 30 seconds, squeeze over 1 tsp lemon juice.
Variations: Prawn and chorizo — 30 g chorizo fried 2 minutes before the garlic. Garlic mushroom — 60 g mushrooms for the prawns, fried 3 minutes.
Tips: (1) Prawns need only a minute — longer and they turn rubbery like the eggs. (2) Pull off the heat while the top still shines; the pan finishes it golden. (3) Garlic 30 seconds only — browned garlic turns bitter.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = "entry.txt";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUTPUT_FILE), entry, "utf8");

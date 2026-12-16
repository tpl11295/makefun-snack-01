// The 2 AM Three-Ingredient Snack Recipe Contest — a hot, savory umami upgrade
// of the actual 2 A.M. staple (instant ramen): butter + soy sauce, no sachet needed.
// Exactly 3 ingredients, kettle-only steps, craveable at 2 A.M.
// Gate check: 296 characters, under the 600 cap; 3 ingredients, few quick steps.
import * as fs from "node:fs";

const LINE =
  "2 A.M. Butter-Soy Noodles: Break an instant noodle block into a bowl. Cover with boiling water, wait 3 minutes, drain. Toss with a knob of butter and a splash of soy sauce. Salty, buttery, hot — the 3-minute upgrade your midnight ramen deserved. Ingredients: instant noodles, butter, soy sauce.";
if (LINE.length < 1 || LINE.length > 600) throw new Error("entry must be 1-600 chars");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");

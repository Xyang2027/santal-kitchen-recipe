// Santal 33 at the Kitchen Table: a beginner's perfume recipe.
// Writes one recipe text (<= 1000 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Santal 33 at the Kitchen Table (100 g batch)

Weigh into a clean glass bottle (0.01 g scale):
- Perfumer's alcohol (190-proof ethanol): 84.1 g
- Sandalwood oil: 6.0 g
- Cedarwood oil: 3.0 g
- Ambroxan, 10% in DPG: 2.0 g
- Orris (iris) butter, 10% dilution: 1.5 g
- Alpha-ionone (violet): 1.2 g
- Cypriol oil (papyrus): 1.0 g
- Cardamom oil: 0.8 g
- Birch tar, rectified, 10% dilution (leather): 0.4 g
Total: 100.0 g (about 16% concentrate).

Steps:
1. Add ambroxan and orris first, then the oils, ionone and birch tar.
2. Add the alcohol, cap tightly, shake 1 minute until clear.
3. Macerate 3 weeks in a dark cupboard, shaking daily the first week; the cardamom softens as sandalwood, iris and leather settle in.
4. Chill overnight, filter through a coffee filter into a spray bottle, cure 1 more week.

Safety: patch-test first - dab a little on your inner elbow, wait 24 hours, and do not use if it reddens or itches. Keep away from eyes, broken skin and flames. Not IFRA-certified; wear lightly.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
console.log(`entry.txt written: ${[...recipe].length} characters`);

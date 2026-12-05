import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "At dawn over Bromo, the sea of clouds parts like a curtain and the crater rumbles beneath your feet — the cheapest ticket out of your ordinary life is one search away. Go.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (ENTRY.length === 0 || ENTRY.length > 280) {
  throw new Error("entry must be 1-280 characters");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

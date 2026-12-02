import { writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "At 1%, my will: the earbuds get the house, the laptop gets nothing, and the charger gets a restraining order.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

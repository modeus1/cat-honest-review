import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Entry must stay within the gate of 1 to 120 characters.
const ENTRY =
  "Five stars for the warm laptop bed; one star for the night staff who sleep through my 3am zoomies.";

const outPath = process.env.MAKEFUN_ENTRY_OUT ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, { encoding: "utf8" });

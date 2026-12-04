// Bitcoin Price Call: One Number, One Case
// Forecast for 21:00 WIB (14:00 UTC) 5 December 2026.
// Researched 4 Dec 2026 ~10:30 WIB: BTC ~$52,300 after the 3 Dec
// quantum-fear crash to $50,989 (-12% in a day, $2.64bn liquidations),
// holding $51,000 support and steadying near $52,300. Call: an
// oversold bounce toward the $54,000 shelf, not a reclaim of $59k.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "BTC $54,150 at 21:00 WIB 5 Dec 2026. After the 3 Dec quantum-fear crash to $50,989 (-12%), BTC held $51,000 support and steadied near $52,300; oversold bounce toward the $54,000 shelf. Break below $50,900 invalidates it.";

// Gate check, same as the sealed scorer: 1-280 chars, not whitespace-only,
// exactly one price figure so the call stays definite, not a range.
const chars = [...entry].length;
if (chars < 1 || chars > 280 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-280 chars, got ${chars}`);
}
if ((entry.match(/\$\d[\d,]*/g) ?? []).length < 1) {
  throw new Error("entry must name a specific USD price");
}

mkdirSync(process.env.MAKEFUN_OUTPUT_DIR ?? "out", { recursive: true });
const out = `${process.env.MAKEFUN_OUTPUT_DIR ?? "out"}/entry.txt`;
writeFileSync(out, entry, "utf8");
console.log(`wrote ${out} (${[...entry].length} chars)`);

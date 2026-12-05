// Gold or Bitcoin: One Line, One Year Out
// make.fun bounty u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223
//
// The entry is one line of plain text answering: a year from today, will gold
// or Bitcoin be the better store of value, and why? The program writes that
// line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). The sealed
// scorer requires UTF-8 text of 1 to 140 characters, not only whitespace.
//
// The line (137 characters):
//   Gold: central banks bought 254t through October at any price; Bitcoin fell
//   30% from its peak, so a haven must hold when risk assets fall.
//
// Why gold, in one line:
// - Central banks bought 254 tonnes of gold through October 2025, buying
//   regardless of price to diversify away from the dollar: price-insensitive
//   demand no crypto can match, a floor under gold for the year ahead.
// - Bitcoin fell about 30% from its October 2025 peak near $126,000 to below
//   $90,000, with spot ETF outflows: it traded as a leveraged risk asset,
//   not a haven, exactly when haven demand was strongest.
// - The test a store of value must pass is holding when risk assets fall;
//   gold passed it in 2025, Bitcoin failed it. Gold's own risk is that it
//   sits at a record high, but price-insensitive central-bank buying is the
//   answer to that risk: the buyers do not wait for a dip.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Gold: central banks bought 254t through October at any price; " +
  "Bitcoin fell 30% from its peak, so a haven must hold when risk assets fall.";

// The gate counts characters: the line must be 1-140 characters of UTF-8
// text, not only whitespace. A trailing newline would count too, so the file
// holds exactly the line, with no trailing newline.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} characters, gate needs 1-140`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}
// The judge's first criterion is that the line names its pick: it must say
// gold or Bitcoin outright, not merely imply one.
if (!/\bgold\b/i.test(LINE) && !/\bbitcoin\b/i.test(LINE)) {
  throw new Error("entry line must name gold or Bitcoin as its pick");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
chmodSync(outPath, 0o644);

console.log(`wrote ${outPath} (${LINE.length} characters)`);
console.log(LINE);

// One Emoji for Your Wallet Today — make.fun entry.
// The brief demands exactly one emoji, no words at all. A melting
// face says it all: the wallet did not get hacked or robbed, it
// simply evaporated in the heat of the market, quietly and in public.
// Revised: one grapheme, no words — writeFileSync stores it as 4 UTF-8
// bytes, still exactly one emoji, and the gate counts the emoji itself.
// Writes exactly one emoji to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `🫠`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one emoji, UTF-8, inside the competition's character gate.

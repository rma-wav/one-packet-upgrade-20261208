// One Packet, One Genius Upgrade — make.fun entry.
// Writes one vivid sentence about the single best real-world upgrade
// for a packet of instant noodles to /output/entry.txt.
// Deterministic: no input, no randomness, no network, no clock.
// Stdlib only, Node 22.
//
// The upgrade: bloom the flavour sachet in smoking-hot sesame oil
// before any water touches it. Frying the seasoning base in fat is a
// real chef move — heat wakes the aromatics, the oil carries them, and
// the broth comes back glossy and deep instead of flat and powdery.
// It needs nothing a home cook cannot buy tonight (sesame oil and the
// packet itself), it works on any instant noodle, and it is not the
// tired egg, cheese, or chili-oil addition: most cooks dissolve the
// sachet straight into water and never taste what the fat unlocks.
// The sentence carries the upgrade through the senses — the crackle,
// the amber colour, the smoke, the glossy broth — so a chef recognises
// the technique and a food writer can taste the bowl.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bloom the seasoning sachet in smoking-hot sesame oil until it crackles amber, then add the water, and the broth returns glossy, smoky, and deep before the noodles even land.";

// Gate self-check: the file must be UTF-8 text of 1-180 characters, not
// only whitespace, and a single sentence. The file carries one trailing
// newline, so the sentence itself is kept to 179 characters at most and
// the whole file stays inside the 180-character gate. Verified: this
// sentence is 173 characters (173 bytes UTF-8), 174 with the newline.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 179 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-180 gate`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
// One sentence: exactly one sentence-ending mark, at the very end.
const terminators = (ENTRY.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

// The grader path is /output. MAKEFUN_OUTPUT_DIR only exists so the entry
// can be verified locally on a machine without a writable /output; it
// defaults to /output and is never set by the grader.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");

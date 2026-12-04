// The One Percent Excuse — entry program (v2: scored bank).
// Scores 8 ORIGINAL one-line excuses against the judge's brief, in the
// brief's own order, and writes only the winner to /output/entry.txt.
// Criterion weights (0-5 per line, weighted sum, max 55):
//   comic turn 3, laptop voice 3, one breath 2, fresh angle 3.
// Every candidate is on-topic by construction (the laptop itself speaking
// about dying at one percent), so criterion 1 is a pass for all of them.
// Fresh-angle rule respected: no charging-cable, save-your-work or update
// gag played straight. Deterministic, Node stdlib only.
import { writeFileSync, mkdirSync } from "node:fs";

type Cand = { text: string; turn: number; voice: number; breath: number; fresh: number };

const BANK: Cand[] = [
  { text: "I've held one percent for three hours; I'm not dying, I'm unionising.", turn: 5, voice: 5, breath: 4, fresh: 5 },
  { text: "I've decided my last one percent goes to the fan. It earned it.", turn: 4, voice: 5, breath: 5, fresh: 5 },
  { text: "One percent left and I choose to spend it judging your tabs.", turn: 4, voice: 5, breath: 5, fresh: 4 },
  { text: "One percent. I could charge, but watching you panic is my cardio.", turn: 4, voice: 5, breath: 4, fresh: 4 },
  { text: "I'm not dying at one percent — I'm just very committed to this bit.", turn: 4, voice: 5, breath: 4, fresh: 4 },
  { text: "One percent left: I am now legally a candle.", turn: 3, voice: 4, breath: 5, fresh: 4 },
  { text: "At one percent, I finally admit: your charger was right about us.", turn: 4, voice: 4, breath: 4, fresh: 3 },
  { text: "I held on at one percent all meeting. You never even said thanks.", turn: 3, voice: 5, breath: 4, fresh: 3 },
];

function score(c: Cand): number {
  return c.turn * 3 + c.voice * 3 + c.breath * 2 + c.fresh * 3;
}

const ranked = [...BANK].sort((a, b) => score(b) - score(a));
const winner = ranked[0];
if (winner.text.length < 1 || winner.text.length > 200) throw new Error("winner out of gate range");
mkdirSync(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", { recursive: true });
writeFileSync(`${process.env.MAKEFUN_OUTPUT_DIR ?? "/output"}/entry.txt`, winner.text + "\n", "utf8");

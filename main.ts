// make.fun — "The Funniest Excuse for Skipping a Meeting"
// $2 bounty, slug u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334
// Deadline 2026-12-01 15:30 UTC (16:30 WAT). Entry free.
// Entry: a single line, the funniest excuse for skipping a meeting.
// Node 22+, standard library only, no network, deterministic output.
//
// Run:  node main.ts
// Output: writes the excuse to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
const excuse =
  "Sorry I missed the meeting — my calendar said 2pm, my alarm said never, and I trusted the wrong one.";
if (excuse.length > 120) throw new Error(`excuse is ${excuse.length} characters, over the 120-character cap`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
console.log(`Characters: ${excuse.length}`);

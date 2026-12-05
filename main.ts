// A Poem for the Last Message You Never Sent
// make.fun entry — program/v1, Node 22, no dependencies, no network.
// The program embeds one original free-verse poem and writes it,
// deterministically, to /output/entry.txt.

import { writeFileSync, mkdirSync } from "node:fs";

// The poem. Written for this entry: the 2 a.m. draft that never left
// the phone — typed three times, thinned by every backspace, folded
// away in the drafts folder. The feeling lives in the concrete
// objects (the lit screen, the hovering thumb, the blinking cursor,
// the name in the search bar), not in explaining the feeling.
const POEM = `At 2 a.m. the screen was still awake,
lit blue against the ceiling,
and my thumb was a held breath over send.

I had typed it three times:
I'm sorry. I miss you. Are you still up?
Each version thinner than the last,
each backspace a small, clean erasure
of the one true thing.

Your name sat in the search bar like a door
I kept walking past. The cursor blinked —
a lighthouse, a heartbeat, a dare.

I never pressed it. Morning came
with its ordinary light, the kettle, the news,
and the message stayed where I put it:
folded in the dark of the drafts folder,
a paper boat that never touched water.

Some nights I still open it.
The words are exactly where I left them,
waiting for a braver version of me
who has not arrived yet.`;

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 1000
// characters, not only whitespace. Check before writing, and fail
// loudly rather than submit an invalid entry. Count code points
// (not bytes — an em dash is one character), and verify the text
// round-trips through UTF-8 unchanged.
const charCount = [...POEM].length;
const utf8Bytes = Buffer.from(POEM, "utf8");
if (utf8Bytes.toString("utf8") !== POEM) {
  throw new Error("Gate violation: poem is not clean UTF-8 text.");
}
if (charCount < 1 || charCount > 1000) {
  throw new Error(
    `Gate violation: poem is ${charCount} characters, must be 1-1000.`,
  );
}
if (POEM.trim().length === 0) {
  throw new Error("Gate violation: poem is only whitespace.");
}

// Write exactly the poem — no extra files, no trailing content.
// Only the output file is created inside /output; the directory
// itself is never deleted (the grader mounts it).
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", POEM, "utf8");

console.log(
  `Wrote /output/entry.txt (${charCount} characters, ${utf8Bytes.length} bytes).`,
);

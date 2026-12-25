// Draft notes
// - Only bytes 32 (space) and 9 (tab) are blanks; byte 10 (LF) is
//   the only line end. Every other byte is ordinary text, so a
//   byte pass is exact for UTF-8: lead/continuation bytes are
//   >= 128 and no Unicode space, BOM, VT or FF is ever trimmed.
// - State 0 = line start, 1 = inside content, 2 = blank run after
//   content whose one space is owed if more content follows.
// - Blanks in state 0 are leading and dropped; in state 1 they
//   move to state 2; in state 2 they are dropped. A run of any
//   length (even 200,000 mixed blanks) is one linear pass, with
//   no regex backtracking or quadratic rescanning.
// - LF drops any owed space, resets to state 0 and is copied, so
//   empty and blank-only lines and a missing final LF keep the
//   input's exact line structure; empty input stays empty.
// - Compaction is in place: the write index never passes the
//   read index (an owed space is paid only after a blank was
//   skipped), so no output buffer is allocated.
// - Locally this beat latin1 regex, phase-loop, SWAR and unrolled
//   variants on the practice file; the small loop also compiles
//   quickly, which counts in a single timed run.
const { readdirSync, readFileSync, writeFileSync } = require('node:fs');

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inputDir).find((entry: string) => entry.endsWith('.in'));
const buf = readFileSync(inputDir + '/' + name);
const n = buf.length;
let o = 0;
let state = 0;
for (let i = 0; i < n; i++) {
  const b = buf[i];
  if (b > 32) {
    if (state === 2) buf[o++] = 32;
    state = 1;
    buf[o++] = b;
  } else if (b === 32 || b === 9) {
    if (state) state = 2;
  } else if (b === 10) {
    state = 0;
    buf[o++] = b;
  } else {
    if (state === 2) buf[o++] = 32;
    state = 1;
    buf[o++] = b;
  }
}
writeFileSync(outputDir + '/' + name.slice(0, -3) + '.out', buf.subarray(0, o));

# whitespace-squeezer

[![make.fun · u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/atu098/whitespace-squeezer/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/atu098/whitespace-squeezer/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/leaderboard)

Fastest whitespace normalizer for Node 22. `main.ts` reads the only
`.in` file in `/input` (or `$MAKEFUN_INPUT_DIR`) and writes the
normalized bytes to the matching `.out` file in `/output` (or
`$MAKEFUN_OUTPUT_DIR`).

Every run of spaces and tabs inside a line becomes one space, runs
at a line's start or end are removed, and LF line structure is kept
exactly. Only bytes 32 and 9 are blanks and only byte 10 ends a
line, so all other UTF-8 bytes pass through unchanged. The work is
one in-place linear pass over the read buffer with a three-state
machine (line start / in content / space owed), allocating no
output buffer.

Run locally:

```sh
mkdir -p /tmp/ws-in /tmp/ws-out
printf '  hello \t world  \n\n\tindented\tline' > /tmp/ws-in/a.in
MAKEFUN_INPUT_DIR=/tmp/ws-in MAKEFUN_OUTPUT_DIR=/tmp/ws-out node main.ts
cat /tmp/ws-out/a.out
```

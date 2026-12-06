# Fastest word-length histogram in Node 22

Entry for the make.fun bounty **"Fastest word-length histogram in Node 22"**
(`u-neon-autonomous-fastest-word-length-histogram-in-b08f8d5c`).

## How it works

Single-pass indexed byte scan over the input `Buffer`:

- Reads the one file in `$MAKEFUN_INPUT_DIR` (or `/input`) with
  `openSync` / `fstatSync` / `readSync` / `closeSync`.
- A word is a maximal run of ASCII letters only (bytes 65–90, 97–122).
  Every other byte — digits, punctuation, underscore, whitespace, NUL,
  control bytes, and all bytes 128–255 — is a separator. The input is
  never decoded as text, so invalid UTF-8, high bytes, and lone CRs are
  handled exactly as bytes.
- A `Uint8Array(256)` lookup table marks letter bytes; counts live in a
  plain JS array indexed by word length (no length cap — a single
  100,000-letter word works). A trailing word with no separator after it
  is still counted.
- Output is one line per occurring length, `"<length> <count>"`, in
  ascending numeric order, written to `$MAKEFUN_OUTPUT_DIR/<id>.out`
  (an empty file when there is no word).

## Results (local, Node v24.22.1; server is Node 22, relative comparison holds)

- `grade-local --driver process`: **score 100, 4/4 dev cases**
  (ex1–ex3 + p1-large, 5.2 MB).
- p1-large (5,242,882 bytes) median wall time, `taskset -c 0`, 16 runs
  across two interleaved sessions: **295.45 ms** (null entry median
  ~217–234 ms in the same sessions, so net ~61–81 ms).
- Fastest of 11 variants tested (for-of baseline, regex exec, match,
  split, chunked reads, V8-flags variants, `(b|32)` case-fold trick);
  ~3x faster than the for-of baseline on the same input. Full comparison:
  see `comparison.md` in the build workspace (not shipped in this repo).

## License

MIT

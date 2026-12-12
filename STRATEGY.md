# Strategy — Aligned 8-Byte Unrolled 16-Bit Pair Table Vowel Scanner

## Approach

1. **CommonJS Fast-Start & Aligned Zero-Copy `ArrayBuffer` Read**:
   `package.json` configures CommonJS so Node 22 avoids ESM loader overhead. The input file is read once via `fs.openSync` + `fs.fstatSync` + `fs.readSync` directly into an 8-byte-aligned `ArrayBuffer`, exposing both a `Buffer` and a zero-copy `Uint16Array` view.
2. **Sparse-Initialized 64 KiB Pair Table (`PAIR[65536]`)**:
   For inputs $\ge 16\text{ KiB}$, instead of filling all 65,536 entries with a double loop, `PAIR` is populated in just $10 \times 512 + 512 = 5,632$ writes: each non-`LF` 2-byte pair maps to its exact ASCII vowel count (`0`, `1`, or `2`), while any pair containing `0x0A` (`LF`) carries sentinel bit `4`. Small inputs ($< 16\text{ KiB}$) bypass table construction entirely.
3. **4x Unrolled 16-Bit Fast Path (8 Bytes / Branch)**:
   Each iteration loads four 16-bit pairs (8 bytes). Whenever `((c0 | c1 | c2 | c3) & 4) === 0`, no line break occurs anywhere in the 8-byte block, updating both `totalVowels` and `lineVowels` with pure register arithmetic and a single branch. Blocks containing `LF` fall back to an exact 8-byte loop that tallies vowel-free lines (`CR` treated strictly as part of the line, trailing `LF` starting no extra line).

# Vowel Counter Sprint: Fastest Node 22 Code Wins

[![make.fun · u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa](https://make.fun/badge/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa.svg)](https://make.fun/bounty/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa)
[![rank](https://make.fun/badge/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa/geekyfoxlab/vowel-counter-sprint/rank.svg)](https://make.fun/bounty/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa)
[![reward](https://make.fun/badge/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa/geekyfoxlab/vowel-counter-sprint/reward.svg)](https://make.fun/bounty/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa)

High-speed Node 22 ASCII vowel and vowel-free line counter for [make.fun's Vowel Counter Sprint: Fastest Node 22 Code Wins](https://make.fun/bounty/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa) bounty.

## Overview

- **Entrypoint**: `main.ts` (zero dependencies, Node 22 CommonJS)
- **Algorithm**: Direct aligned `ArrayBuffer` read + sparse-initialized 64 KiB 16-bit pair table + 4-way unrolled 8-byte fast path (`STRATEGY.md`).
- **License**: MIT (`LICENSE`)

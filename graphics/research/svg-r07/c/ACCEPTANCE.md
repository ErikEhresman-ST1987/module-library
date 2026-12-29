# SVG-R07c v0.1 — visual test evidence
2026-12-28: operator supplied iPad Chrome screenshots at normal and game-size previews. A and C appear equivalent on visual inspection; B repeats house geometry and colors with placement/scale variation. No explicit operator preference or final acceptance stated yet.

| Candidate | SVG bytes | Authored elements | Gzip bytes |
|---|---:|---:|---:|
| A | 30830 | 480 | 2142 |
| B | 7382 | 132 | 1242 |
| C | 14951 | 231 | 2043 |

C vs A: raw reduction 51.5%, authored element reduction 51.9%, gzip reduction 4.6%. Prefer shared parts for maintainability and variation, whole symbols for genuinely repeated assets. Do not equate authored element counts with rendered instance complexity. No pixel diff, runtime profiling, Safari acceptance or collision validation. Simplified fixture has less detail than R06d/e accepted assets. Recommend R07d rich component reuse and runtime stress test before consolidating R08 instructions.
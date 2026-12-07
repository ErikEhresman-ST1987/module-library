# R02 — Lighting and atmosphere
R01 closed and R02 approved by user. R02a [comparison](index.html) imports R01 materials.js and renders six presets on shared farm geometry.
## R02b evidence — 2026-12-06
Two user screenshots show all six presets on live GitHub Pages in iPad Safari, at inspection and 160px game-size modes. Size control and imported wood material rendering demonstrated. AI assessment: daylight and sunset strong; moonlight could use cool edge highlights; fog bands too distinct; storm resembles fog; artificial lighting promising but align light pool with source. These are AI recommendations, not user aesthetic acceptance. No performance measurement or production integration. Proposed R02c: refine these treatments and compare across farm, industrial, spacecraft and terrain scenes; preserve R02a. Keep precipitation animation for R03. R01 import verified in this experiment only.

R02b accepted and R02c approved. Applied comparison implemented in [applied.html](applied.html), source readback matched. Four fixed SVG scenes import R01 materials; selector changes existing lighting attributes without rebuilding geometry. Soft gradient fog, static storm clouds, aligned local glow and broad directional light overlay. Spacecraft maps fog/storm to moonlight fallback, explicitly labeled; no vacuum weather. Directional overlay is approximate, not geometry-aware illumination. Browser, size switching, aesthetic acceptance and performance pending.

R02c screenshot evidence: all six presets render across four scenes at inspection size on iPad Safari; fog improved, storm distinct, vacuum fallback visible. Local light coordinate indexing defect visible at top edge; corrected indices in R02c.1 and disabled unmasked directional overlay pending geometry-aware refinement. Corrected browser rendering, game size and performance pending; no final aesthetic acceptance yet.

## R02c.1 corrective verification — 2026-12-06
Two user screenshots show R02c.1 deployed in iPad Safari at inspection size, with moonlight and artificial lighting. Local glow and lamp centers now align with farm window, industrial equipment and spacecraft panel; natural terrain has no local lamp. AI visual review passes coordinate correction. No geometry-aware directional lighting claim. Game-size verification of applied scenes, dynamic performance and final user acceptance pending. Proposed R02d: bounded concurrent-scene benchmark with static baseline and repeated preset changes, then extract verified lighting recipes and document limitations.

## R02c.1 game-size visual verification — 2026-12-06
Six additional user screenshots in iPad Safari show game-size daylight, sunset, moonlight, fog, storm and artificial lighting across all four scene categories. AI visual review passes all six presets, local light alignment, material legibility and vacuum fallback for fog/storm. This closes the outstanding game-size visual check, not performance verification or explicit user acceptance. R02d remains proposed.

## R02d — approved 2026-12-06
User accepted R02c.1 and approved R02d. [Benchmark](benchmark.html) repeats four accepted scene types across 48 uniquely identified SVGs; compares five-second static daylight baseline with five-second preset switching every 500 ms at game size. Frame intervals only; not GPU, battery, or production performance. Browser results and permanent extraction pending.

## R02d observed results — 2026-12-06
User screenshot of deployed benchmark in iPad Safari: 48 mounted scenes, game size, reduced motion off. Static: 300 intervals, median 17.0 ms, p95 17.0 ms. Switching: 300 intervals, median 17.0 ms, p95 17.0 ms. AI assessment: bounded frame-interval verification passes; no observed median/p95 degradation. Not all 48 scenes were simultaneously visible in viewport; offscreen rendering optimization may apply. No GPU, battery, sustained or production performance claim. Permanent extraction pending.

## R02e consolidation — user approved 2026-12-06
Accepted lighting reference and extracted adapter admitted to [component catalog](../../components/lighting.md). Original benchmark preserved. Standalone adapter browser verification and target integration pending. R02 research closed at bounded reference level; R03 native effects next, subject to approval.

# R03a — Native animated effects
User approved 2026-12-06. [Comparison](index.html): eight effects, A single animated group versus B layered groups with phase offset and slower duration. Fixed illustrative hosts, native SVG/CSS transforms and opacity, no animated filters or dependencies. Pause and size controls; reduced-motion CSS. This is a first feasibility comparison, not a quality or performance result. Browser verification, user preference and performance pending. B changes both layering and duration; cannot isolate their individual contributions. Next refine selected effects and test representative concurrency.

## R03a visual review — 2026-12-06
User supplied iPad Safari screenshots at both size settings and preferred B layered for steam, smoke, dust, rain, snow, energy and flowing liquids; A simple for exhaust. Dust was initially visually ambiguous but made sense after interpretation. Pause/resume and size control label changes visible; actual pause behavior and performance not independently verified. Preserve simple exhaust as preferred baseline. Proposed R03b: improve effect anchoring and contextual readability, especially dust, then compare at actual game size. No production acceptance or performance claim.

### Supplemental user verification
User confirmed smooth perceived performance and pause worked perfectly on iPad Safari. R03a functional and qualitative motion verification passed; quantitative frame intervals, sustained resource use and production integration remain unmeasured.

## R03b — approved applied demonstration
[Applied test](applied.html): eight contextual hosts, seven layered effects and single anchored exhaust; size, pause and effects visibility controls. Uses illustrative material gradients/patterns and ambient palette, not direct imports of R01/R02 adapters. Dust vehicle stationary with suspension bob and trailing dust (not actual travel). Bounded CSS motion, unique paint IDs, reduced motion. Browser and visual verification pending; no production changes.

## R03b acceptance and R03c approval — 2026-12-06
User screenshots demonstrate live iPad Safari rendering at both sizes and effects on/off; user accepted appearance. R03c approved. [Benchmark](benchmark.html) preserves applied scenes and repeats them six times with unique IDs. Five-second paused versus animated frame intervals at game size, effects visible, reduced-motion status reported. Offscreen optimization may apply. Browser verification pending; no production or GPU/battery claims.

## R03c performance evidence — 2026-12-06
User supplied iPad Safari screenshot at game size: 48 mounted scenes, paused 300 intervals median/p95 17.0/17.0 ms; animated 300 intervals median/p95 17.0/17.0 ms; reduced motion off. Performance target met in this isolated run. No measured median or p95 increase. Offscreen optimization may apply. Separate manual pause/resume and hide/show checks on this benchmark not explicitly reported; R03a pause and R03b visibility previously demonstrated. No production, GPU, battery or sustained performance claims. R04 integrated scene proposed next, pending approval.

# Native materials, lighting and effects — R01–R04 construction protocol
Accepted isolated research, 2026-12-06. Consolidation approved by human. No production deployment authorization.

## Select and construct
Use native SVG/CSS when the desired appearance is achievable with modest authored geometry and local motion. Keep geometry stable; use [materials](materials.md) for surface gradients/patterns, [lighting](lighting.md) for environmental presets, and the effect recipes below. Adapt to the game's style and actual display size; raster or hybrid remains valid. No mandatory framework or editor.

1. Author silhouette and attachment points in a consistent viewBox. Keep game state separate from drawing.
2. Apply material gradient and optional pattern to matching geometry; namespace paint IDs per instance. Use the admitted material data rather than rebuilding it.
3. Compose sky, ground, shadow, object, effects, ambient tint, local glow/lamp, fog and cloud in deliberate paint order. Anchor lights to objects. Suppress atmospheric weather, ground and shadow in vacuum; map fog/storm to the demonstrated moonlight fallback. Rim lighting is disabled in the reference; physical directional lighting is not established.
4. Attach local effects using translated outer groups and animated inner groups. Bind visibility to actual operating state; weather to environment. Keep motion bounded, respect reduced motion, provide pause where appropriate. Do not animate filters by default.
5. Inspect actual game size and larger size; verify repeated IDs, clipping, anchors, contrast, motion, responsive layout and state changes. Benchmark representative target concurrency and check gameplay/save regressions before production acceptance.

## Effect recipes and working source
Canonical working examples: [R03 applied](../research/r03/applied.html), [R03 benchmark](../research/r03/benchmark.html), [R04 integrated](../research/r04/index.html). Reuse the group/effect functions and corresponding CSS together from the applied example; no standalone extraction claimed. Inputs are trusted authored effect name, anchor x/y and unique scene index. Water requires matching water-index clipPath. Scope CSS to target scene; adapt viewBox and travel distances. Outer translation preserves anchors; exhaust uses left-center pivot and rotation as needed.
| Effect | Accepted reference |
|---|---|
| Steam / smoke | Five phased circles, 2.5s rise, scale and fade; light steam versus gray smoke |
| Dust | Five phased circles moving backward, expanding and fading at wheel/ground anchor; contextual host improves readability |
| Rain / snow | 24 deterministic marks per scene; diagonal rain 1.1s, snow 4s; atmospheric only |
| Exhaust | Single curved plume, 0.7s scaleX/opacity pulse; preferred over layered |
| Energy | Two phased concentric rings, 2s scale/opacity pulse |
| Flowing liquids | Two clipped wave paths, 2s/3s translation |
Layered variants preferred except simple exhaust. R03a changed layering and timing together; their independent contributions are not isolated. Dust vehicle is stationary with bob, not travel. Reduced-motion CSS exists; explicit device preference test not reported.

## Evidence and limits
- R01: eight admitted materials; 48 mounted assets, 295 intervals, median/p95 17/17ms.
- R02: six presets, 48 mounted scenes, 300 intervals each static/switching, median/p95 17/17ms.
- R03: user accepted all eight contextual effects; 48 mounted scenes, 300 intervals each paused/animated, median/p95 17/17ms.
- R04: user screenshots show six presets, both sizes and vacuum weather exclusion; user confirmed smooth motion, pause/resume, visibility and observed performance. Three representative scenes use imported R01 materials, inline R02 logic and R03 functions/CSS; not a test of the extracted R02 adapter.
All benchmarks isolated iPad Safari, reduced motion off; offscreen optimization may apply. No combined quantitative benchmark, sustained battery/GPU/heap measurement, standalone extraction test or production-game regression claim. Source examples are adaptable references, not universal runtime modules.
Evidence: [R01](../research/r01/README.md), [R02](../research/r02/README.md), [R03](../research/r03/README.md), [R04](../research/r04/README.md).

## Improvement record
Human-approved consolidation (called R05 in conversation, distinct from roadmap R05 articulated motion). Preserve existing working fixtures rather than duplicate source into an untested module. No new dependencies, game changes or governing changes. Next research: articulated motion only after separate approval.

## Combining independent scene activity
Use [ambient activity composition](motion-primitives.md#ambient-activity-composition--approved-guidance-target-evidence-pending) for continuous, intermittent, event-driven and environmental motion. Preserve the R03 effect vocabulary and R04 layered composition; vary timing only where useful, keep anchors stable, suspend inactive presentation, and verify actual scene load and state. The combined recipe is approved guidance, not new runtime evidence or a replacement for existing accepted fixtures.

# R05a — Articulated 2D motion
Approved 2026-12-06. [Initial comparison](index.html): five subjects, identical static and pivot-animated geometry, game/inspection sizes, pause and reduced-motion CSS. Nested robot joints, opposing limb phases, wheel spin, suspension and simulated hinged door via horizontal scaling. Human and chicken use rigid limb groups initially; no knee articulation, foot contact or independent named clips demonstrated. Static baseline isolates motion appearance, not a frame-based animation comparison; later experiment required for that roadmap objective. No dependencies or production changes. Source readback verified; deployment, browser rendering, operator acceptance and performance pending.

## Operator verification — 2026-12-06
All eight checks passed: human walking, chicken walking/pecking, robot joints, vehicle wheels/suspension, mechanical door, game-size appearance, pause/resume and observed smoothness. Live feasibility accepted; no quantitative benchmark or frame-based comparison yet. Proposed R05b: compare rigid limb motion with nested joint articulation and named action clips, pending approval.

## R05b approved
[Advanced comparison](advanced.html) preserves R05a animated baseline and adds nested human/chicken limbs, robot gripper, selectable vehicle modes and door open/close/stop. Chicken neck retains original pivot; run is faster gait, not physically modeled. Door uses scale transition; global pause covers CSS animations, not door transition (use Stop). Browser and preference verification pending. No frame-based comparison or production changes.

## R05b operator verification — 2026-12-06
User reported 8/8 pass: human and chicken action selection/joints, robot gripper, independent vehicle movement, door open/close/stop, game-size appearance, pause/resume and smoothness. No explicit simple-versus-advanced preference reported. Existing door transition pause exception remains. Quantitative performance and frame-based comparison pending. Proposed R05c representative concurrency benchmark, pending approval.

### Supplemental operator preference
User explicitly preferred advanced graphics: smoother perceived motion and more interesting appearance. Advanced door opened and closed manually; this matches the intended command-driven demonstration, not an automatic loop. Preserve both automatic and event-driven motion as useful options; advanced preferred visually, simple retained when sufficient. No measured performance superiority established.

## R05c approved — benchmark
[Four-condition benchmark](benchmark.html): 50 mounted assets per condition (ten per subject), five-second requestAnimationFrame interval samples for simple paused/active and advanced paused/active. Advanced uses default walk/walk/reach/drive plus automatic door cycle adapted from baseline; not every named action benchmarked. Door cycle uses CSS animation so pause applies. System reduced-motion state reported; simulated reduced-motion toggle for visual inspection outside timed runs. Hidden-tab runs flagged invalid. Offscreen optimization may apply. Source readback verified; browser results pending. No GPU, heap, battery or production performance claim.

## R05c operator verification — 2026-12-07
Screenshot in Chrome: 50 mounted assets per condition, system reduced motion off, completed without hidden-tab invalidation. Simple paused 301 intervals; simple active 300; advanced paused 300; advanced active 300. All four median and p95 17.0 ms. Operator confirmed stop and resume worked (simulated reduced-motion controls in test). Total 1,201 intervals. No measured frame-interval penalty at this workload; advanced remains preferred for visual quality. Offscreen optimization, GPU/heap/battery and production performance remain unverified. R05d frame-based comparison proposed pending approval.

## R05d approved — discrete pose comparison
[Three-way comparison](frames.html): simple continuous, advanced continuous, and discrete SVG poses sampled from advanced live CSS transforms at nominal 8/12/24 fps. Five subjects, pause, size, 50 visible assets per timed condition, five seconds each. C uses 50 additional hidden live pose sources and computed-style reads; benchmark is for this implementation only, not precomputed sprite sheets or standalone frame playback. Sampling cadence is approximate. No raster export, asset byte comparison or memory measurement. Source readback verified; operator preference and browser results pending. No production changes.

## R05d operator benchmark verification — 2026-12-07
Two Chrome screenshots show completed 50-visible-asset runs at C nominal 12 and 24 fps. Each A/B/C condition sampled 300 intervals, median and p95 17.0 ms, total 1,800 intervals. System reduced motion off. Game-size rendering visible; operator confirmed pause/resume. Visual preference for this three-way comparison pending; earlier R05b preference for advanced remains recorded. 8 fps not benchmarked. C uses hidden live pose sources; no standalone precomputed frame performance, memory or asset-size claim. A chicken also pecks while B/C walk, so action equivalence is imperfect. R05e consolidation pending preference/approval.

### R05d final visual preference
Operator liked both B advanced continuous and C discrete poses and perceived no visual difference between them. No specific C rate preference established. Recommend B as default because the tested C implementation adds live sampling machinery without a perceived visual benefit; retain C for intentionally stepped motion. R05d accepted; R05e consolidation proposed pending approval.

## R05e closure — 2026-12-07
Human approved consolidation. [Canonical articulated motion protocol](../../components/articulated-motion.md) admitted as source-backed reference. R05a–d accepted within isolated scope; all historical pending statements superseded by later records. No production changes or independent sprite-sheet benchmark.

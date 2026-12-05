# Advanced native environmental graphics — research record

2026-12-05 | Direction approved by human | **Not yet verified** | G00 research; G01 production enhancement pending experiment acceptance.

## Purpose and ownership
Improve visual depth, natural materials and atmosphere without increasing human artwork effort or introducing unnecessary rendering complexity. Module Library is the canonical cross-project research and reusable knowledge authority; actual assets, experiment fixtures, gameplay and production acceptance remain in their respective projects. Follow [library contribution instructions](../START-HERE.md), [graphics entry](START-HERE.md) and [shared experiment protocol](AI-GRAPHICS-RESEARCH-ROADMAP.md). This is an extension of NG-A and NG-C, not a replacement of proven protocols.

## Starting evidence
- [Native SVG/CSS](native-svg-css.md): Space Enterprise X03c-1 user-accepted facilities and localized motion. [Source snapshot](https://github.com/ErikEhresman-ST1987/idle-world/tree/bd424d64a6e58d04319095d7e434988a5f417a7e/games/space-enterprise). Existing backgrounds are largely CSS gradients, clipped silhouettes and simple surface effects. Preserve facility artwork, placement, ownership and generation outlines.
- [Modular SVG](modular-svg.md), [characters](modular-characters.md), [interactive scenes](native-interactive-scenes.md): Farpoint Rift F03 accepted feasibility established reusable geometry, explicit anchors, unique paint IDs, layered views, selective updates and local motion. Integrated iPad fixture reported 58,189 UTF-8 markup bytes for 13 mixed assets and 17 ms median/p95/max across 30 frame intervals; not a full-game, GPU, heap or iPhone benchmark.
- Human reports Space Enterprise is played daily on both phone and tablet. Preserve its casual one-handed experience, economics, saves, offline behavior and existing production graphics. Initial test subject: Lunar Colony; other worlds follow only after visual and technical acceptance.

## External research leads
- [MDN SVG filters](https://developer.mozilla.org/en-US/docs/Web/SVG/Guides/Filters), [feTurbulence](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feTurbulence), [feDisplacementMap](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feDisplacementMap), [feDiffuseLighting](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feDiffuseLighting), [feSpecularLighting](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feSpecularLighting), [patterns](https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorials/SVG_from_scratch/Patterns): native texture, lighting, distortion and repetition capabilities.
- [Shan Shui Inf](https://github.com/LingDong-/shan-shui-inf), [demo](https://lingdong-.github.io/shan-shui-inf/): programmatic SVG landscapes; study controlled geometry and noise, not wholesale adoption or style copying.
- [Using SVG: turbulence examples](https://oreillymedia.github.io/Using_SVG/extras/ch16-feTurbulence.html): controlled noise/distortion examples.
- [High-performance CSS animations](https://web.dev/articles/animations-guide): prefer transform/opacity where practical; measure actual paint/layout behavior.
These are research leads, not admitted modules. No external implementation executed or device performance verified in this record. Verify source, license and dependencies before copying code.

## Candidate construction method
Deterministic environmental construction: authored composition and geometry + fixed-seed mathematical detail or precomputed paths + controlled palette, lighting and atmospheric perspective. Retain approved output; no random world generation or continuous procedural processing required. Establish common viewBox, horizon, light direction, depth ordering and clear facility footprints. Separate sky/celestial objects, distant terrain, surface, existing facilities and localized environmental motion. Use unique paint/clip IDs, bounded filter regions, reusable patterns/symbols and static effects first. Avoid visual clutter and misleading decorative structures. Compare static geometry against live filters; prefer simpler equivalent appearance. No new engine, editor, dependency or mandatory raster pipeline.

## Approved investigation sequence
| Increment | Controlled comparison | Status |
|---|---|---|
| G00a | Current Lunar Colony vs layered authored terrain, atmospheric perspective and coherent shading at identical game size | Next; not yet verified |
| G00b | Static seeded geometry/patterns vs bounded turbulence textures; compare visual quality and cost | Not yet verified |
| G00c | Gradients and geometric shading vs diffuse/specular filter lighting | Not yet verified |
| G00d | Static reflections and transform/opacity motion vs bounded displacement effects for water/heat/atmosphere | Not yet verified |
| G00e | Combine accepted techniques; compare against current game and simplest alternatives; verify resource use and regressions | Not yet verified |
| G01 | Integrate accepted methods into existing five worlds; evaluate optional exploration/personnel/megaproject refinements separately | Pending G00 acceptance |

## Verification and decision gates
Use isolated project fixtures and matched baseline dimensions, composition, devices and motion conditions. AI authors source; human evaluates actual game-size appearance, not manual asset assembly. Preserve source revisions, variants, screenshots or device observations and human effort/iterations where measurable. Measure UTF-8 source bytes (initial provisional target <25 KB additional per world), DOM descendants, build/insertion/layout time, repeated frame intervals and inactive-scene cleanup separately; report compressed transfer, heap/GPU/battery only if actually measured. Compare iPhone and iPad Safari, reduced motion, responsive clipping, contrast, facility visibility, existing animations and offline launch/reopen. No new network requirement or decorative background processing for inactive scenes. Preserve saves, credits, economic formulas and gameplay; verify state invariance and release compatibility before production acceptance. Source size alone is not runtime performance. No invented pass thresholds or results. Human approval required before production changes.

## Improvement record
### G00 initiation — 2026-12-05
- Friction: existing environments are visually simpler than accepted facility artwork; desire richer graphics without extra manual work or heavy technology.
- Change: approved research direction and centralized this record; no implementation.
- Verification: previous project evidence and external documentation identified; new experiments not executed.
- Result: **Not yet verified**.
- Limits: filter cost, device performance, visual acceptance and integration unknown.
- Next: G00a bounded comparison, then append concise evidence and decision here.

For each meaningful experiment append original problem, change/variants, actual verification and source revision, result (Verified / Partially verified / Failed/regressive / Not yet verified), known limits and next action. Preserve useful failed approaches. After acceptance update the relevant canonical protocol and its Improvement Record, and add plain-language solved-problem index entries only when supported by evidence. Do not duplicate protocols across project repos or automatically back-port improvements. Update this research record at meaningful checkpoints, not every minor edit.

### G00a fixture implementation — 2026-12-05
- Friction: compare richer scenery without disturbing accepted facilities.
- Change: isolated [comparison fixture](https://github.com/ErikEhresman-ST1987/idle-world/blob/fb99848025ecbd9c4516338a4922750faaa1ab0b/games/space-enterprise/g00a-test.html), with current CSS and ten original lunar facility SVGs, A/B toggle, static layered terrain, gradients, stars, shaded planet and craters. Enhanced SVG 4,414 ASCII bytes; no external dependencies. All facilities shown; fixture omits game state and traffic. No production changes.
- Verification: commit succeeded; source size counted. Browser rendering, deployment, visual approval and device measurements pending. Fixture reports descendant counts, single insertion/layout timings and 120 frame intervals per variant. These are not GPU, heap or battery measurements.
- Result: **Not yet verified** (implemented only).
- Next: human compares actual game-size appearance and runs measurements on iPhone/iPad; refine before G00b. Do not promote to canonical proven protocol yet.

### G00a phone evidence — 2026-12-05
- Human screenshots confirm fixture deployment, enhanced rendering and completed measurement; checklist 7/7 marked passed. Original game screenshot shows two separate five-facility sectors; fixture incorrectly overlaps ten facilities in one scene. Visual integration acceptance therefore remains pending.
- A/B: descendants 207/279; insertion 0/0 ms (timer resolution, not zero cost); layout 1/2 ms; 120 frame intervals median 17/17 ms, p95 17/17 ms, max 17/29 ms; enhanced SVG 4,414 UTF-8 bytes. Screenshots show identical readings, not independent repeat runs. Phone in-chat browser; tablet and standalone Safari unverified.
- Result: **Partially verified**. Typical frame intervals unchanged in this short fixture measurement; no GPU, battery, sustained performance or production-layout claim. Human reported copied link in Chrome opened existing game; service-worker navigation fallback is a possible cause, not verified.
- Next: correct fixture to match two five-facility sectors, preferably host outside game service-worker scope; repeat comparison before G00b. No production changes.

### G00a-1 corrected fixture
- Human approved correction. [Source revision](https://github.com/ErikEhresman-ST1987/idle-world/blob/57422a5bd0800b558509be401ec8ef74064dc95b/research/space-enterprise/g00a-1.html). Two five-facility sectors, simulated purple quantum outlines, unique environment paint IDs, both-sector measurement, outside game worker scope. Same 4,414-byte environment template reused twice; no production changes.
- Verification: ten facility matches and script syntax checked; commit succeeded. Browser deployment, visual quality, navigation recovery and device measurements pending. Traffic remains omitted; outline color is a fixture approximation, not read from save. New counts/timings are not directly comparable to single-sector fixture.
- Result: **Not yet verified** for corrected fixture. Next: repeat A/B on phone/tablet before G00b.

### G00a-1 phone verification — 2026-12-05
- Human checklist 7/7 passed; screenshots show corrected two-sector layout, purple outlines, enhanced scenery and completed benchmark in phone browser. Direct navigation checklist passed.
- A/B descendants 211/355 (+68.2%); insertion 0/1 ms; layout 0/1 ms; 120 frame intervals median/p95/max 17/17/17 ms for both; reusable SVG template 4,414 bytes. Zero timings reflect measurement resolution. Two screenshots show same readings, not independent trials.
- Result: **Verified on phone fixture**, partially verified across target devices (iPad pending). No observed frame interval regression in short test; no sustained, GPU, battery or production performance claim. Traffic omitted and outlines simulated.
- Learning: static layered geometry and gradients can improve depth at low measured cost; preserve actual sector layout and unique SVG IDs. Surface remains smooth and celestial geography angular; investigate fixed-seed geometry and bounded textures next. G00b proposed, pending human approval. No production changes.

### G00b implementation — 2026-12-05
- Human approved G00a for continued research and G00b implementation. [Fixture source](https://github.com/ErikEhresman-ST1987/idle-world/blob/a7f701bc1c91a842511b380d34b5b68835b4253c/research/space-enterprise/g00b.html).
- A: G00a layered baseline 4,414 bytes. B: 180 fixed-seed (731) precomputed surface paths and smoother planet geography, 12,883 bytes. C: static bounded feTurbulence (three octaves, seed 731), desaturation, surface clip and opacity, 4,795 bytes. All use two sectors, same facilities and simulated outlines; no runtime geometry generation. B changes geography as well as surface detail, so visual preference is not a strictly isolated texture comparison. C retains baseline geography. No mountain contour changes yet.
- Benchmark: 120 frame intervals per variant, insertion/layout, descendants and template bytes. Script syntax checked, commit succeeded; browser deployment and device results pending. Source sizes are per template, not total fixture or memory. No production changes.
- Result: **Not yet verified**. Next: compare appearance and measurements on phone/tablet; record limitations and human preference before G00c.

### G00b phone results — 2026-12-05
- Human explicitly prefers C (static SVG noise). Screenshot confirms C renders textured terrain in both sectors with facility outlines and completed three-variant benchmark.
- A/B/C respectively: descendants 355/717/367; insertion 0/1/2 ms; layout 1/1/1 ms; frame median 17/17/17 ms, p95 17/17/17 ms, max 29/18/22 ms; template bytes 4414/12883/4795. C adds 381 bytes over A and is 62.8% smaller than B. Zero timing reflects timer resolution.
- Learning: bounded static feTurbulence is preferred for natural surface texture in this fixture; fixed geometry remains useful for authored shapes. Source size and short frame sampling do not establish GPU cost, battery use or sustained performance. B also changed geography, so preference is not a pure texture comparison. No independent repeat, iPad evidence or explicit full checklist supplied in this turn.
- Result: **Partially verified** across target devices; phone benchmark and C visual preference established. Recommend C as working texture candidate for G00c, pending human approval; no production adoption or canonical proven-protocol promotion yet. Next compare gradient/geometric lighting with bounded diffuse/specular effects on matched textured scenery.

### G00c implementation — 2026-12-05
- Human approved G00b C as research baseline and G00c. [Fixture source](https://github.com/ErikEhresman-ST1987/idle-world/blob/e5f6e6403fff829b8a2b67d77fe3d28a36dea4bb/research/space-enterprise/g00c.html).
- A retains G00b C (4,795 bytes). B adds bounded static feDiffuseLighting on fixed-seed turbulence, distant light azimuth 225/elevation 45, surfaceScale 2, soft-light blend at .22 opacity (5,259 bytes). C adds feSpecularLighting, same noise/light direction, surfaceScale 2, constant .7, exponent 18, screen blend at .35 opacity (5,281 bytes). Different blend/opacity choices compare practical material treatments, not isolated filter primitives. Terrain only; celestial lighting deferred. Two sectors, existing facilities, simulated outlines, same 120-frame benchmark. No production changes.
- Verification: script syntax checked, commit succeeded; live browser rendering, actual lighting visibility and device measurements pending. Source size does not establish filter cost. Result: **Not yet verified**. Next: human visual preference and phone/tablet benchmark; consider material-specific use before G00d.

### G00c phone results — 2026-12-05
- Human prefers C for lunar landscape and explicitly favors lighting selected according to material/situation rather than a universal method. Screenshot shows textured two-sector scenery, facility outlines and completed benchmark.
- A/B/C descendants 367/377/377; insertion 1/0/1 ms; layout 0/1/0 ms; median and p95 frame intervals 17 ms for all; max 54/17/21 ms; template bytes 4795/5259/5281. C adds 486 bytes over A. Zero timings reflect timer resolution; single short run cannot rank sustained rendering cost.
- Learning: material-specific lighting selection is preferred. Carry C as lunar research candidate; retain gradients and diffuse lighting as alternatives. Desert/rock diffuse, ice/water specular and metal highlights are hypotheses, not verified material results. Different blend and opacity settings confound primitive-only comparisons.
- Result: **Partially verified**; phone benchmark and human preference established, full checklist, independent repetitions, iPad, battery and GPU cost unverified. No production changes. Next proposed G00d: matched ocean/water fixture comparing static reflections, localized transform/opacity animation and bounded displacement, with reduced motion and source/frame measurements. Pending human approval.

### G00d implementation — 2026-12-05
- Human approved G00c and G00d. [Fixture source](https://github.com/ErikEhresman-ST1987/idle-world/blob/b3bd99b3bc2af3012ab6637a0d911e6d75fa8055/research/space-enterprise/g00d.html). One ocean scene with five original facilities, simulated quantum outlines, no save access. A static gradients, moon reflection and 28 wave paths (3857 bytes); B same geometry with CSS translateX/opacity animation (3870 bytes); C same motion within bounded static turbulence/displacement filter (4177 bytes). Shared CSS animation additional; reduced-motion disables wave animation. C does not animate filter parameters; atmospheric distortion and dynamic reflections remain untested. No procedural surface texture in this fixture, to isolate wave treatment. No production changes.
- Verification: five original facility matches and script syntax checked; commit succeeded. Same 120-frame benchmark, now one scene, not directly comparable to two-sector lunar measurements. Four-second alternating animation means sample may not span full cycle. Live rendering, motion, reduced-motion behavior and device results pending. Result: **Not yet verified**. Next: compare visual preference and frame measurements, then G00e combined verification pending human approval.

### G00d phone results — 2026-12-05
- Human explicitly prefers C; screenshot confirms ocean scene, five facilities, outlines and completed benchmark. A/B/C descendants 162/162/166; insertion 0/0/1 ms; layout 1/1/0 ms; median frame intervals 17/17/24 ms, p95 17/17/25 ms, max 17/17/25 ms; template bytes 3857/3870/4177. C median interval +41.2% over B, approximately 41.7 vs 58.8 FPS inferred from frame intervals. Zero timings reflect timer resolution.
- Learning: small markup overhead does not guarantee low rendering cost. Moving geometry within static displacement filter correlates with measurable frame interval regression in this short phone run; exact browser rendering mechanism not profiled. C visual preference retained, production adoption deferred.
- Result: **Partially verified**, performance regression observed for C. No independent repetitions, full checklist, iPad, reduced-motion or sustained battery measurements. No production changes.
- Proposed G00d-1 pending human approval: compare current C control against precomputed irregular wave geometry animated with transforms/opacity, and stationary displaced reflections with separate unfiltered animated waves. Seek comparable appearance with B-like frame intervals; sample complete animation cycles and repeat measurements. Then G00e combined verification.

### G00d-1 implementation — 2026-12-05
- Human approved optimization. [Fixture source](https://github.com/ErikEhresman-ST1987/idle-world/blob/d39ff73a8ad06a2f0940298dfffe42925df055a7/research/space-enterprise/g00d-1.html). A original G00d C control (4177 bytes); B 28 precomputed irregular wave paths with existing transform/opacity motion, no displacement (5592 bytes); C stationary displaced wave layer plus separate unfiltered animated irregular waves (8750 bytes). C uses layered waves rather than distorting the moon reflection itself. Same facilities, no production changes.
- Benchmark two runs per variant in A/B/C/C/B/A order, at least 8 seconds each, median/p95/max frame intervals. At least 48 seconds total; keep page foregrounded. No warmup or GPU profiling. Syntax and 28 wave substitutions checked; commit succeeded. Live rendering, visual equivalence and device performance pending. Result: **Not yet verified**. Next compare human preference and repeated frame measurements before G00e.

### G00d-1 phone results — 2026-12-05
- Screenshot confirms six completed runs A/B/C/C/B/A. Median/p95/max ms: A1 25/26/32, B1 17/17/17, C1 17/17/17, C2 17/17/17, B2 17/17/17, A2 23/25/28. Insertion/layout ms in run order 1/0,1/0,1/1,0/1,0/1,1/1. A/B/C descendants 166/162/195; SVG bytes 4177/5592/8750.
- Both alternatives restore 17 ms median/p95/max in both runs; mean of control medians 24 ms versus 17 ms optimized (approximately 41.2% higher inferred frame rate). Larger source can render faster. Prefer precomputed geometry or separate stationary filtered layers from moving unfiltered geometry when visually suitable; exact rendering mechanism not profiled.
- Result: phone benchmark optimization verified, visual preference not yet supplied. Full checklist, iPad, battery and sustained production performance unverified. No production changes. Await human visual choice before G00e combined verification.

### G00d-1 visual selection — 2026-12-05
- Human explicitly prefers C, the hybrid stationary distortion and separately animated wave approach. Selected as working water candidate for combined research, not production approval. Both C runs measured 17/17/17 ms median/p95/max. C adds 3158 template bytes over B.
- G00e proposed: isolated five-world comparison of original and enhanced backgrounds, retaining actual facility placement, outlines and animations; material-specific lighting, bounded static textures and hybrid ocean motion. Measure each world separately with repeated full-cycle sampling; verify visual clarity and reduced motion. Desert, ice and industrial treatments are unverified hypotheses. No production changes. iPad, sustained rendering and battery measurements remain outstanding. Pending human approval.

### G00e implementation — 2026-12-05
Human approved combined verification and extraction correction. [Fixture](https://github.com/ErikEhresman-ST1987/idle-world/blob/main/research/space-enterprise/g00e.html). Six scenes, five facilities each; original production markup and CSS, simulated quantum outlines. Lunar and ocean reuse selected research SVGs; desert, ice and industrial use new palette-specific layered terrain and static lighting/texture filters. Four eight-second runs per selected world in original/enhanced/enhanced/original order. SVG template bytes: 5281, 5281, 1390, 8750, 1432, 1390. Source count and script syntax checked; device rendering and performance pending. New terrain compositions experimental; no production changes. Initial post-commit byte reporting failed because tool runtime lacks TextEncoder; verified via UTF-8 encoding separately. No save access. 

### G00e device results — 2026-12-05
User supplied screenshots for all five worlds, four eight-second runs each in original/enhanced/enhanced/original order. All 20 runs report median and p95 17 ms. Max frame intervals in run order (ms), original/enhanced element counts:

| World | Max intervals | Elements original/enhanced |
|---|---|---|
| Lunar | 22/22/22/21 | 216/374 |
| Desert | 17/17/17/24 | 99/119 |
| Ocean | 17/21/17/23 | 116/196 |
| Ice | 19/17/17/31 | 102/119 |
| Industrial | 18/17/22/23 | 68/89 |

Measured median/p95 performance criterion passed for all five worlds in isolated fixture. Screenshots show all 30 facilities and outlines, with no obvious clipping; motion cannot be verified from still images. User visual acceptance pending. No sustained battery/GPU measurements or separate tablet verification. Recommend G01 production integration after human approval, preserving economics, save and facility behavior; then G02 reusable production standards. No production files changed.

### G00e acceptance and G01 production integration
Human approved G00e and G01. Production commits idle-world c0280379fbec01b61db8c4785ee9f23d30490077 and 054f6c34d1e1b6b803b3569727491697fd013e92. Six tested environment templates inserted with namespaced SVG identifiers; original background divs replaced, existing district label and traffic retained. All 30 facility markup blocks identical, 148 unique HTML/SVG IDs, existing CSS retained with appended environmental rules and reduced-motion override. JS changes version references only; service worker and release marker published last. No economic or save logic changes. Device verification pending, including installed app update, animation, offline and progress preservation. Live Pages deployment not verified. G02 production guidance pending acceptance.

### G01 visual acceptance and G02 consolidation — 2026-12-05
Human reports all production graphics showing, beautiful and a substantial upgrade; explicitly approves consolidation. Production visual acceptance established, full device regression checklist not separately confirmed. Canonical operational instructions now in [Native SVG/CSS v1.1](native-svg-css.md); this file retains research history and evidence. No production code changes in G02.

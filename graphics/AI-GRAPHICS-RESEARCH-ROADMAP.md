<!-- Source: Sprite Factory main AI-GRAPHICS-RESEARCH-ROADMAP.md, blob d8c9584139d5192dcaa6db42530ad4729bd2999f. Historical status is provenance. -->
# Graphics Production — Research Roadmap v1.1

Date: 2026-11-29
Audience: AI development agents
Status: User-approved research direction; native modular feasibility accepted for spacecraft, characters, structures and interactive scenes; integrated feasibility accepted (F03f 56/56 iPad Safari). No production implementation authorization.
Canonical shared research knowledge: Module Library. Historical project status below is evidence, not current operational authority. This living roadmap supersedes the earlier proposed research sequence, not existing production contracts.

## Goal Box
Minimize human time and effort required to produce attractive, reliable, lightweight 2D game graphics. The human describes intent and approves appearance; AI constructs, integrates, renders where possible, inspects and corrects. Target good 1990s/early-2000s game quality, not photorealism or maximum polish. Reserve richer artwork chiefly for backgrounds and visually important scenes. Function first; graphics should be a byproduct of game development whenever practical. Mobile/iPad Safari practicality matters; offline operation is not a priority. Avoid mandatory desktop tools, manual drawing, path editing, frame alignment or modeling. This goal is open to revision by the user.

## Primary research deliverable — AI construction instructions
User clarification: do not create a new Sprite Factory feature for these investigations. Sprite Factory is the retained working graphics workshop; Module Library is the central shared graphics knowledge library. The default deliverable of each successful investigation is a tested, reusable AI-facing Markdown construction protocol for direct integration into the target game's or application's design elements. Any future workshop feature requires a separate user decision, not an automatic research outcome.

Each protocol should specify method selection, inputs, construction steps, reference examples, source patterns, animation and state binding, resource constraints, visual verification, limitations, failure modes and fallback methods. Link accepted protocols from graphics/START-HERE.md. Distinguish experimental instructions from user-accepted production instructions. Keep examples reusable across themes and projects; do not require the human to perform artwork construction. Use existing Sprite Factory tools only when they materially simplify the task.

## Repository decisions and evidence
- **Sprite Factory:** retain as primary workshop and research home. Preserve working image preparation, WebP export, scene composition, hotspots, editable scene projects, animation assembly and game export contracts. Do not develop new graphics tooling as part of this research; a separately approved future enhancement should preferably be a function here, not a new workshop or repo.
- **Idle World:** adopt its accepted native SVG/CSS/JS approach as the default candidate for suitable objects. [Production guide](native-svg-css.md); [accepted source snapshot](https://github.com/ErikEhresman-ST1987/idle-world/tree/bd424d64a6e58d04319095d7e434988a5f417a7e/games/space-enterprise). X03c-1 user accepted graphics and localized animations; economics reported working. 30 facility SVGs, 34,687 characters of matched markup, excluding shared CSS; not a transfer-size or performance benchmark. Advanced industrial gameplay accepted without additional verification. Do not claim independent visual inspection.
- **Game Graphics Workshop:** [historical foundation](https://github.com/ErikEhresman-ST1987/game-graphics-workshop/blob/main/docs/project-foundation.md). Model rendering, WebP exports and fox project restoration demonstrated, but original model creation remains friction. Deprioritize 3D construction and separate workshop development. Preserve repository; no deletion or migration authorized.
- [Earlier native graphics research](AI-NATIVE-GRAPHICS-RESEARCH.md) remains supporting evidence and technical protocol. Its pre-Idle World status does not negate the later production acceptance.

## Method selection
| Method | Preferred use | Evidence/status |
|---|---|---|
| Native SVG + CSS + JS | Buildings, machinery, equipment, vehicles, local motion | User-accepted in Idle World |
| Reference-driven advanced SVG | More complex silhouettes, material detail, important objects | Proposed comparison |
| Programmatic pixel art (Canvas or compact SVG) | Retro characters, animals, small sprites, animation | Accepted isolated Canvas research; SVG pixel implementation not tested |
| Modular 2D construction | Related buildings, vehicles, reusable parts | User-accepted isolated Farpoint Rift feasibility |
| AI-generated raster + existing Sprite Factory | Detailed backgrounds, portraits, interiors, story art, complex sprites | Established workflow |
| Hybrid layered scenes | Raster scenery plus native objects, sprites, hotspots and UI | Existing components; evaluate integration as needed |

Choose the simplest effective method for the actual game. CSS handles styling and local motion; JS binds state. Do not introduce an engine or library merely to draw assets. Use raster when it is faster or visually superior. Do not force a single aesthetic across all games. Pixel art is optional, not a mandated style. Preserve gameplay, save logic and economics.

## Research projects (proposed order A, B, C; revise with approval)
### NG-A — Advanced SVG quality
Purpose: establish whether richer native graphics justify extra AI production effort without increasing human work.
Subjects: industrial water processor first; then civilian exploration spacecraft and farm building if useful.
Compare A0 ordinary native prompting (use representative Idle World source as baseline where comparable), A1 structured geometry/material/light protocol, A2 same protocol with visual reference, A3 same reference plus actual render-inspect-refine. Distinguish existing references from AI-generated concept art; retain each variant. Match subject, viewpoint, size and display conditions. Test one controlled change such as material or proportions. Record whether improvements are noticeable at game size. Reference-driven reconstruction is not yet a proven Idle World step.
Leads: [Chat2SVG](https://chat2svg.github.io/), [StarVector](https://github.com/joanrod/star-vector), [SVGenius](https://zju-real.github.io/SVGenius). See earlier research for additional leads. Study techniques before adopting dependencies.

### NG-B — Programmatic retro sprites
Purpose: test whether AI can create consistent animated sprites without image generation or manual frame alignment.
Subjects: farmer walk; chicken walk and peck (named clips); small civilian spacecraft. Start with one subject. Compare compact pixel matrices, palette/mask templates and layered drawing functions as appropriate; Canvas or SVG rendering; fixed parameters and seed only if randomness is useful. Preserve authored identity, anchor, dimensions, palette and silhouette across frames. Use nearest-neighbor scaling where appropriate. Verify playback, transitions, loops and transparency. Compare against existing Sprite Factory frame workflow, including human effort. Export only if needed; preserve existing animation metadata contracts or propose explicit adapter.
External leads from discussion, not independently validated: [pixel-sprite-generator](https://github.com/zfedoran/pixel-sprite-generator), [FablePixel](https://github.com/mountaindrowner/FablePixel), [pixel-asset-gen](https://github.com/MozeeB/pixel-asset-gen), [PixelForge](https://github.com/KodoRe/pixel-forge). Verify availability, source, license, actual outputs and dependencies before relying on any. Do not assume these projects satisfy our needs.

### NG-C — Modular 2D construction
Purpose: reduce repeated construction and improve visual consistency without a human-operated kitbashing tool.
Subjects: several related buildings and civilian spacecraft. Compare individually authored graphics against shared SVG groups/symbols or JS drawing functions. Define reusable roof/wall/window/machinery or hull/engine/cockpit components, consistent coordinate system, attachment points, projection, palette and lighting. Test variation, part replacement, localized animation and unique IDs. Measure initial setup cost separately from marginal cost per asset. Avoid generic lookalikes and premature abstraction. Reuse only when demonstrated beneficial.

## Shared experiment protocol
1. Obtain approval for the smallest bounded experiment; establish a fair baseline and target display size.
2. AI constructs source and a minimal preview or integrates into a suitable game without changing unrelated functionality. Keep experiments isolated from production; no new repository required.
3. Preserve source, prompts, reference provenance, model/tool, version, rendered previews and variants. Record actual human actions/time, AI elapsed time where measurable, iteration count, source UTF-8 bytes, compressed transfer if measured, dependencies and exported sizes where relevant.
4. Inspect actual render at game size and larger size; check recognizability, coherent style, animation stability, clipping, transparency and editability. If render inspection is unavailable, disclose it and request focused device feedback. Never claim an unobserved result.
5. Test representative concurrent assets and motion on iPad Safari; measure performance when practical. Source size is not runtime memory or speed. Respect reduced motion; avoid excessive animated nodes and filters. Use earlier provisional size guidance as context, not rigid limits.
6. Compare against the simplest working alternative, not a deliberately weak baseline. Record qualitative user approval separately from quantitative results. Mark missing measurements unverified.
7. Present a concise result and recommendation: document a direct construction protocol, refine, retain as optional, or discontinue. Obtain user approval before production changes.

## Decision gates
- Success means acceptable game-size appearance, reliable construction and animation, low human involvement, manageable resource use, easy revision and practical integration.
- Prioritize human effort and game usefulness over maximum visual fidelity. Apply established 90% success rule to implementation decisions; do not invent probability or benchmark scores.
- A technique that works directly in game code does not need a workshop feature. Add a Sprite Factory function only when repeated use reveals a concrete workflow gap, with demonstrated benefit, bounded scope, compatible contracts and regression checks.
- Human operating instructions belong in the tool UI; repository documentation is AI-facing. Preserve existing workflows. No new editor, external dependency, separate repo, or production code change without explicit approval.

## Research status and next action
| Project | Status | Next |
|---|---|---|
| NG-A | Direction approved; execution pending | Propose first controlled water processor comparison |
| NG-B | Accepted isolated NG-B01–05 research | [Construction protocol](components/programmatic-pixel-art.md); verify target integration |
| NG-C | Spacecraft, characters, structures and interactive scenes accepted in isolated Farpoint Rift tests | [Spacecraft](modular-svg.md), [characters](modular-characters.md), [Native modular structures and interactive scenes](native-interactive-scenes.md); integrated feasibility accepted; target-game verification required |

Maintain a short results record per experiment with baseline, variants, evidence, limitations, user decision and next action. Update this roadmap only when direction or status changes. Original roadmap creation did not execute experiments; subsequent spacecraft evidence is linked above.

## Completed extension — G00 environmental graphics
Human-approved 2026-12-05: [Advanced native environmental graphics research](AI-ENVIRONMENTAL-GRAPHICS-RESEARCH.md) is the canonical investigation and results record for richer lightweight environments, extending NG-A/NG-C. G00–G01 completed with production visual acceptance and isolated phone benchmarks; reusable instructions consolidated in [Native SVG/CSS](native-svg-css.md). Production regression checklist and sustained/tablet measurements remain unverified. Existing research directions remain intact.

## 2026-12-05 — approved research expansion and component library
The high-level review supports continuing native graphics: Idle World production acceptance, Farpoint modular spacecraft/characters/scenes feasibility, and G01 environmental evidence. Keep raster and hybrid options; defer full 3D, custom shaders, WebGL-specific pipelines and new editors unless a concrete need changes the tradeoff. Priorities below are qualitative hypotheses, not measured results.

Research order (new execution priority supersedes earlier proposed A/B/C order; earlier protocols remain):
| Priority | Investigation | Expected value / effort |
|---|---|---|
| R01 | Materials: wood, stone, metal, glass, brick, vegetation, technological surfaces | Very high / low |
| R02 | Lighting and atmosphere: daylight, dusk, night, artificial light, fog/storm | Very high / low |
| R03 | Native effects: steam, smoke, dust, rain/snow, exhaust, energy, flowing liquids | Very high / low |
| R04 | Integrated materials, lighting and effects verification | High / moderate |
| R05 | Articulated 2D motion: joints, limbs, doors, wheels, robotic arms | Very high / moderate |
| NG-B | Programmatic pixel art and consistent sprite animation | High / moderate |
| R06 | Modular terrain: roads, rivers, corridors, floor/wall and connecting tiles | High / moderate |
| NG-A | Reference-driven SVG refinement (remaining controlled comparison) | Potentially high / moderate |

R01–R04 form one bounded research program. R01 compare six to eight material recipes on common geometry, same scale and lighting, with a plain gradient baseline. R02 reuse one scene and geometry; vary lighting independently and inspect readability. R03 compare simple local CSS/SVG motion against richer effects, keep particle counts bounded and expensive filters static; test reduced motion. R04 combine accepted variants in a representative scene, compare baseline and enhanced appearance, bytes, DOM and frame intervals, test mobile and regression scope. R05 compare pivot-based motion to frame-based alternatives; verify anchors, occlusion, identity and loops. R06 test authored terrain pieces with matching edges, consistent projection and deterministic placement; inspect seams and touch interaction. Apply the existing shared experiment protocol to each. Do not claim results before execution.

Construction hypothesis: separate geometry, materials, lighting, motion and state when this reduces repeated work; do not impose a universal abstraction. Human describes intent and approves appearance; AI constructs and integrates. Preserve project-specific visual identity.

Deliverables: accepted AI construction protocols plus small source-backed components where reusable value is evidenced. [Component library operating contract](components/README.md) governs admission, evidence, integration and maintenance. Initial catalog contains adaptable references extracted from existing G01/X03c-1 guidance, not newly verified standalone modules. No production game changes or new dependency authorized. Next: define and execute bounded R01 comparison under existing experiment approval rules; research expansion and library establishment approved, experiment results pending.

R01 execution approved 2026-12-05. Isolated eight-material comparison implemented at graphics/research/r01/index.html (repository-relative); [test record](research/r01/README.md). Source readback verified; browser rendering, deployment, device acceptance and performance pending. Next: visual comparison at both sizes and refine/verify selected recipes before admission.

R01 final experiment completed 2026-12-06: C preferred by user, refined foliage/hull verified visually on iPad Safari; 48 concurrent assets, 295 intervals, median/p95 17.0ms, reduced motion off. [Eight admitted recipes](components/materials.md) are isolated-experiment-backed references, not independently integration-tested modules. R01 closure pending final acceptance; next R02 lighting and atmosphere.

Human accepted R01 closure and approved R02. R02a implemented at [lighting comparison](research/r02/index.html); browser verification pending.

R02 closed at accepted isolated-reference level 2026-12-06: [lighting protocol and adapter](components/lighting.md), [evidence](research/r02/README.md). Extracted adapter not independently browser-tested. R03 native effects next, subject to approval.

## R01–R04 program closure — 2026-12-06
Human accepted R01–R04 isolated results and approved documentation consolidation (conversation R05; roadmap R05 remains articulated motion). [Unified construction protocol](components/native-composition.md) links working sources and evidence. R03 layered effects preferred except simple exhaust; R03c 48 mounted scenes, 300 intervals each paused/animated, median/p95 17/17ms. R04 six presets, both sizes, vacuum fallback and operator-confirmed controls/smoothness accepted. No combined quantitative benchmark or production regression claim. Next: roadmap R05 articulated motion, separate approval required.

## R05 closure — 2026-12-07
Human accepted R05a–d and approved R05e consolidation. [Articulated motion protocol](components/articulated-motion.md) and [research evidence](research/r05/README.md). R05c 50 mounted assets, four conditions median/p95 17 ms; R05d 50 visible assets, six conditions median/p95 17 ms at C nominal 12/24 fps. B and C visually equivalent to operator; B default for construction simplicity. Runtime sampled poses only, independent sprite playback and production integration unverified. Next candidate NG-B programmatic pixel art, subject to separate approval.

NG-B01 accepted exploratory visual feasibility: [pixel construction comparison](research/ng-b/index.html), [record](research/ng-b/README.md). Farmer matrix preferred; other three subjects hybrid preferred. Pixel art optional aesthetic, not SVG replacement. NG-B02 layered variations and resolution comparison pending approval.

## NG-B closure — 2026-12-07
Human accepted NG-B01–04 and approved NG-B05 consolidation. [Programmatic pixel art protocol](components/programmatic-pixel-art.md), [research evidence](research/ng-b/README.md). 48px/12fps default based on visual feedback and theoretical storage; 48 instances, 18 clips, four conditions each 301 intervals median/p95 17ms. No actual memory, cache generation, sprite export or production verification. Next candidate R06 modular terrain, subject to separate approval.

## R06 closure — 2026-12-08
Human accepted R06a–d and approved R06e consolidation. [Modular environment protocol](components/modular-environments.md) and [evidence](research/r06/README.md). Hybrid C preferred; R06b 10/10; atmospheric interiors accepted for game development; R06d five conditions 300 intervals each median/p95 17ms, combined 1515 SVG elements; three update operations median/p95 33/34ms (two parent rAF callbacks). No further isolated operator tests required. No physical navigation, full-scene paint, GPU/heap/battery or production integration claim. Reference-driven advanced SVG comparison remains proposed; separate approval required.

## NG-A01 approved — 2026-12-08
Human approved NG-A research. First bounded slice NG-A01a implements matched ordinary and structured water processor baselines at graphics/research/ng-a/index.html; [record](research/ng-a/README.md). Source readback verified; operator appearance pending. A2/A3 reference-driven variants not yet implemented. No production changes.

## NG-A01f closure — 2026-12-08
Human accepted NG-A01a–e and approved consolidation. [Reference-informed SVG protocol](components/reference-informed-svg.md), [evidence](research/ng-a/README.md). A3 preferred after tank overlap correction; C preferred across three categories. Direct photograph inspection demonstrated for water processor; cross-category references text-informed. No measured performance, effort or production integration claim. All listed bounded research programs R01–R06, NG-A and NG-B now closed at accepted reference level; future research requires a new justified scope.

## Graphics research pass 2 — 2026-12-09
Human approved source analysis and directed low-hanging fruit first, lightweight throughout. [Pass 2 research roadmap](AI-GRAPHICS-RESEARCH-PASS-2.md) records revised order and resource gates. P2-02a materials first, separate implementation approval required. Existing accepted protocols remain authoritative; no production changes or new dependencies authorized.

## SVG-R01–R08 consolidation — 2026-12-28
User revised quality objective: pursue greater detail and realism while retaining lightweight construction, rather than treating minimum bytes as the goal. R08 approved and consolidated in [rich native SVG construction](components/rich-native-svg.md), linked from START-HERE. Accepted isolated visual and iPad Chrome cadence evidence; target production and Safari verification remain required. No new workshop feature authorized. Preserve research fixtures and earlier historical goals as provenance.

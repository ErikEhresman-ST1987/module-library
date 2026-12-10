# Graphics research pass 2 — source extraction and proposed roadmap
2026-12-09. Human approved source discovery and gap analysis, not individual implementation. Existing [roadmap](AI-GRAPHICS-RESEARCH-ROADMAP.md), [routing](START-HERE.md) and [component index](components/README.md) remain authoritative for accepted methods.

## Source extraction
Directly reopened for this analysis:
- [Ryan Juckett, analytic two-bone IK](https://www.ryanjuckett.com/analytic-two-bone-ik-in-2d/): explicit bend direction, unreachable target handling, nearest reachable alternative, root-relative coordinates. Strong basis for robust target-directed animation.
- [Book of Shaders, fBM](https://thebookofshaders.com/13/): multiple noise scales with frequency and amplitude control. Candidate for cached material generation; not evidence of SVG or mobile performance.
- [Red Blob Games, terrain from noise](https://www.redblobgames.com/maps/terrain-from-noise/): height and biome data separate from drawing, elevation, climate, ridges, terraces and vegetation. Candidate for terrain fields.
- [BorisTheBrave, WFC tips](https://www.boristhebrave.com/2020/02/08/wave-function-collapse-tips-and-tricks/): local constraints do not establish global structure; corner-compatible tiles. Retain existing graph planning and verify physical connections separately.
- [MDN SVG filters](https://developer.mozilla.org/en-US/docs/Web/SVG/Guides/Filters): chained pixel operations, compositing and generated imagery. Implementation authority, not performance evidence.
- [WebGL Fundamentals drawImage](https://webglfundamentals.org/webgl/lessons/webgl-2d-drawimage.html): reusable unit quad, transforms and texture sampling. Optional rendering comparison, not migration justification.
- [PPAE](https://github.com/Mairon31/ppae-engine): repository landing page accessible; deterministic modular asset architecture is a lead, not validated implementation.
- [Quilez 2D distance functions](https://iquilezles.org/articles/distfunctions2d/): direct retrieval failed; qualify before relying on it.

Retained discovery leads, not re-audited in this pass: [WFC original](https://github.com/mxgmn/WaveFunctionCollapse), [Lospec](https://lospec.com/pixel-art-tutorials), [Watabou](https://watabou.itch.io/), [David Rosen procedural animation](https://www.gamedeveloper.com/design/video-an-indie-approach-to-procedural-animation), [GfxStudio](https://github.com/johnstrand/gfx-studio), [procedural art skill](https://github.com/danicat/skills/blob/main/game-dev/procedural-art/SKILL.md) (unverified). Inspect exact relevant source and license before copying code/assets; independent original implementation preferred. No external implementation executed.

## Gap matrix and proposed execution order
| Order / ID | Existing baseline | Candidate advancement and bounded comparison | Gate |
|---|---|---|---|
| 1 P2-05 | R05 nested pivots; Gold & Fortune object-constrained arms already accepted | Compare existing constrained arms with analytic two-bone solver on tool targets, bend selection, unreachable targets and planted feet | Reach error, no flips, contact, appearance, mobile cadence |
| 2 P2-01 | NG-A structured/reference SVG | Compare existing curves with parameterized smooth contours and distance-field blending on rock, alien and hull | Source qualification first; coherent silhouettes, editability, game-size benefit |
| 3 P2-04 | Modular characters, NG-B layered sprites | Proportion-driven anatomy and branching vegetation, consistent identity across poses | Inspect anatomy references first; no detached limbs, seed repeatability, diversity |
| 4 P2-02 | R01 materials, G01 noise | Multiscale noise and directional grain, cached versus existing gradients/noise on wood/stone/metal | Seam/scale checks, generation time, bytes and game-size preference |
| 5 P2-03 | NG-A projection, R02 lighting, R06 environments | Shared projection, contact/cast shadows and occlusion for a multi-object scene | Consistent depth and light direction; no full 3D requirement; qualify projection source |
| 6 P2-06 | R06 deterministic terrain and room graphs | Height/biome fields plus planned routes and local adjacency rules | Repeatability, connectivity, no overlaps, bounded failure/retry |
| 7 P2-08 | NG-B resolution comparison, NG-A render inspection | Resolution-aware detail and automated geometry/anchor/clipping checks | Known-defect fixtures, false positives/negatives; human retains visual acceptance |
| 8 P2-07 | Native SVG/CSS and existing Canvas pixel art | One effect (water or nebula) compared with cached Canvas and optional shader | Only if native baseline has a concrete shortfall; context loss, fallback, reduced motion, mobile performance |

Order is proposed, not implementation authorization. P2-08 checks can be used early without building a general diagnostic framework. P2-07 conditional, may be discontinued. P2-05 first because direct mathematical source is accessible and existing production arm evidence provides a strong baseline; do not claim IK is wholly new to the library.

## Shared execution contract
One bounded increment at a time, approval before implementation. Match subject, viewpoint, size and action; retain strongest existing baseline. AI constructs and inspects actual renders where possible; operator provides focused device/visual acceptance, not manual artwork. Record source provenance, actual measured effort where available, bytes, generation latency, frame intervals, sample count and conditions separately. Test representative concurrent assets, state, reduced motion and responsive behavior. No GPU/heap/battery inference from rAF. No new editor, engine, dependency or production changes without separate approval. Admit only demonstrated useful patterns as AI-facing protocols and small source examples; stop when no meaningful gain. No speculative component admission.

## Next approval
P2-05a: inspect existing articulated-motion protocol and Gold & Fortune implementation before selecting matched two-bone arm/foot baseline; define reachable and unreachable target fixtures and bend continuity tests. Implement only after approval. Remaining source qualification occurs before each respective experiment. No full code/license audit or external execution completed.

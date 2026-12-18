# Native SVG/CSS Game Graphics — Production Guide v1.1

SOURCE: https://github.com/ErikEhresman-ST1987/idle-world/blob/main/NATIVE-GRAPHICS-GUIDE.md; blob c7898ab0a6d8a66ec2b6a4eab9f36a67e326db0e. Shared reference; original evidence limits retained. No new runtime verification.


Status: user-accepted production approach in Space Enterprise X03c-1, 2026-11-29. Audience: AI development agents working on lightweight browser games. This is a reusable implementation guide, not a new graphics editor or a human drawing tutorial.

## Goal
Produce recognizable, attractive, compact game artwork directly in browser-native SVG and CSS. Human describes and approves; AI constructs, integrates, inspects and refines. Function first. Keep game state and economics independent of visual implementation, but integrate artwork directly into functioning gameplay rather than requiring a separate prototype.

## Proven reference
Repository: https://github.com/ErikEhresman-ST1987/idle-world
Accepted source snapshot: https://github.com/ErikEhresman-ST1987/idle-world/tree/bd424d64a6e58d04319095d7e434988a5f417a7e/games/space-enterprise
Inspect index.html (inline SVG), style.css (scene layout, generation outlines and motion), game.js (ownership and generation binding). Research background: https://github.com/ErikEhresman-ST1987/sprite-factory/blob/main/AI-NATIVE-GRAPHICS-RESEARCH.md
X03b added five industrial facilities; X03c replaced 25 original facilities; X03c-1 restored localized animation. User reported graphics and animations looked amazing and economics worked fine. Advanced industrial gameplay accepted without additional verification by user. This is qualitative device feedback, not a controlled benchmark or independent rendered inspection. Reference-driven reconstruction and render/refine experiments from Sprite Factory remain separate research, not proven steps of this implementation.

## Construction recipe
1. Identify subject, purpose, intended on-screen size, viewpoint, palette and state variants. Use a reference when useful; never require the human to draw paths.
2. Design a recognizable silhouette and decompose into functional components. For a factory use roof, facade, machinery, windows, pipes and loading area; for a survey station use platform, mast and dish. Avoid generic rounded rectangles.
3. Build with layered SVG paths, ellipses, circles and groups. Space Enterprise uses viewBox="0 0 120 96", a shadow ellipse and projected platform, layered roof/front/side planes, world-specific colors, material gradients and bright functional accents. Use coherent projection and lighting. This coordinate system is an example, not mandatory.
4. Reuse structural motifs for related facilities but distinguish silhouettes and functional details. Keep SVG gradient IDs unique in the document (e.g. g-tidal). Use CSS for scene backgrounds, terrain, atmosphere and responsive placement.
5. Integrate with existing game state. Keep stable facility IDs, set hidden according to ownership, set data-generation from actual game progression. Graphics never determine production or purchase eligibility. Avoid recreating artwork on each income tick.
6. Animate individual SVG groups or paths, not entire buildings. Preserve original geometry and stationary structure. Use CSS keyframes, explicit transform origins for rotation, opacity for lights and stroke-dashoffset for flow. Use restrained motion and honor prefers-reduced-motion. Verify all replaced animations; a previous SVG replacement removed old CSS pseudo-element animations until X03c-1.
7. Render and inspect at actual game size, including mobile portrait and split-screen. If unable to render, state that limitation and request targeted device feedback. Iterate without modifying unrelated gameplay.

## Minimal implementation pattern
```html
<div id="building-turbine" class="facility-art" data-generation="automated">
  <svg viewBox="0 0 120 96" aria-hidden="true">
    <ellipse cx="60" cy="85" rx="45" ry="7" fill="#172331" opacity=".4"/>
    <path d="M15 76 35 62H85L105 76 85 88H35Z" fill="#62788b"/>
    <path d="M60 70V35" stroke="#aebdca" stroke-width="7"/>
    <circle cx="60" cy="35" r="27" fill="#344657" stroke="#aebdca" stroke-width="4"/>
    <g class="motion-spin" fill="#aebdca">
      <path d="M60 35 52 11 65 12 66 30Z"/>
      <path d="M60 35 84 39 76 50 61 41Z"/>
      <path d="M60 35 44 55 37 43 54 33Z"/>
    </g>
    <circle cx="60" cy="35" r="6" fill="#8ce9e5"/>
  </svg>
</div>
```
```css
.facility-art svg {display:block;width:100%;height:auto;overflow:visible}
[data-generation=automated]{--tech:#7ee4c8}
[data-generation=advanced]{--tech:#8bbcff}
[data-generation=quantum]{--tech:#d9aaff}
.facility-art[data-generation=automated] svg,
.facility-art[data-generation=advanced] svg,
.facility-art[data-generation=quantum] svg {
 filter:drop-shadow(1px 0 0 var(--tech)) drop-shadow(-1px 0 0 var(--tech))
        drop-shadow(0 1px 0 var(--tech)) drop-shadow(0 -1px 0 var(--tech));
}
.motion-spin{transform-origin:60px 35px;animation:spin 5s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.motion-spin{animation:none}}
```
Example adapted from actual tidal facility; standalone illustrative snippet, not separately browser-tested. Original generation has no colored outline. Preserve a different project's established palette if applicable. SVG shadow can also receive the outline; inspect whether that is desirable.

## Animation vocabulary
- Drill: translateY a few SVG units, alternate.
- Survey dish: rotate about mast attachment, alternate.
- Turbine: continuous rotation around hub.
- Hoist: short vertical movement.
- Robot: localized repeated motion (current implementation scales a grouped arm assembly; more realistic joint motion is an optional refinement).
- Production lights: animate dash offset or opacity.
- Spacecraft: subtle vertical movement.
- Fallback beacon: pulse opacity when mechanical motion is not justified.
Keep motion meaningful, avoid excessive flashing, and test reduced-motion settings. Hidden scenes should not create unnecessary rendering work; profile if needed.

## Resource and verification guidance
No external graphics library, raster conversion, WebP export or 3D engine required for this method. Existing Sprite Factory raster and scene workflows remain useful for other artwork. Inline SVG is suitable for small scenes; use reusable symbols or separate files when duplication becomes costly. Current accepted snapshot contains 30 inline facility SVGs with 34687 characters of matched facility markup (not compressed transfer size or runtime memory). Measure UTF-8 bytes, compressed transfer and actual device performance for new projects; do not equate compact source with fast rendering. Avoid expensive filters and excessive animated nodes. Sprite Factory provisional resource targets are guidance, not mandatory thresholds.

Acceptance checklist: recognizable at game size; distinct functional silhouettes; coherent palette and depth; ownership and state colors correct; local motion and background motion work; reduced motion respected; no overlap/clipping on target screens; responsiveness acceptable; existing save and economic behavior unchanged. Record what was actually tested. Do not claim independent visual inspection or performance measurements without evidence.

## Cross-project instruction
Read this guide and inspect the accepted source snapshot before implementing native graphics. Apply the construction recipe to the project's actual subjects and visual style. Do not copy science-fiction architecture into unrelated settings. Keep existing gameplay and save logic intact. Ask for approval before adding libraries, a graphics editor, or a new asset pipeline. Use Sprite Factory research for further quality experiments, not as a prerequisite for using this proven approach.

## Environmental graphics — production recipe (G01)

Production appearance accepted 2026-12-05 in Space Enterprise. Isolated phone performance verified; full production regression, tablet and sustained resource measurements remain unverified.

1. Preserve facility geometry, anchors, state binding, motion and controls. Construct a separate decorative SVG behind objects, with sky gradient, celestial body where appropriate, distant silhouettes, nearer terrain and foreground surface. Select material and lighting to suit the scene. Use unique document-wide IDs and matching references.
2. Apply bounded static fractal noise to surfaces needing texture. Start with seed 731, three octaves, frequency .12 .22, desaturation and low opacity. Avoid per-frame regeneration. Fixed geometry remains useful for authored contours.
3. Choose gradients first, diffuse lighting for rough sand/industrial surfaces, specular for lunar/ice highlights where appropriate. These are tested examples, not universal material rules. Limit filter bounds and opacity.
4. For water, separate stationary displaced artwork from unfiltered moving geometry. Precomputed irregular paths alone are a simpler alternative when visually sufficient. Animate local transform/opacity; avoid moving geometry inside displacement filters without measurement.
5. Keep decorative SVG aria-hidden and pointer-events:none; preserve semantic controls, labels and traffic. Respect reduced motion. Do not add a graphics engine or editor solely for these effects.

### Adaptable code examples
Abbreviated excerpts adapted from G01, not separately browser-tested. Retrieve the complete accepted source for exact reproduction.

```html
<svg class="environment" viewBox="0 0 480 245"
     preserveAspectRatio="none" aria-hidden="true">
  <defs>
    <filter id="scene-texture" x="0%" y="0%" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency=".12 .22"
                    numOctaves="3" seed="731"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="scene-light" x="0%" y="0%" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency=".12 .22"
                    numOctaves="3" seed="731" result="height"/>
      <feSpecularLighting in="height" surfaceScale="2"
          specularConstant=".7" specularExponent="18" lighting-color="#e1edff">
        <feDistantLight azimuth="225" elevation="45"/>
      </feSpecularLighting>
    </filter>
  </defs>
  <rect width="480" height="245" fill="#152a48"/>
  <path d="M0 150 90 95 180 140 260 80 480 150V245H0Z" fill="#d4edf5"/>
  <rect y="150" width="480" height="95" fill="#9bbccc"/>
  <rect y="150" width="480" height="95" filter="url(#scene-texture)" opacity=".19"/>
  <rect y="150" width="480" height="95" filter="url(#scene-light)"
        opacity=".35" style="mix-blend-mode:screen"/>
</svg>
```
For rough terrain use feDiffuseLighting in="height", surfaceScale="2", lighting-color="#e8d9c6", the same distant light, soft-light blend and .22 opacity. For hybrid water keep the stationary filtered layer and animated unfiltered wave group separate; copy the actual G01 ocean template for the complete geometry and displacement filter.

```css
/* Parent scene: position:relative; overflow:hidden */
.environment{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.wave-animate{animation:research-wave 4s ease-in-out infinite alternate;
  transform-box:fill-box;transform-origin:center}
@keyframes research-wave{
  from{transform:translateX(-7px);opacity:.65}
  to{transform:translateX(7px);opacity:1}
}
@media(prefers-reduced-motion:reduce){
  .environment .wave-animate{animation:none!important}
}
```

### Verification recipe
Compare matched original/enhanced scenes at actual game size with representative concurrent objects and motion. Keep foregrounded; sample complete motion cycles twice per variant in A/B/B/A order (G00e: eight seconds each). Record median/p95/max requestAnimationFrame intervals, UTF-8 source bytes and DOM counts separately. Verify visual clarity, motion, clipping and human approval. Check actual production state, save, animation, responsive and offline/update behavior as applicable. Short frame sampling is not GPU profiling or battery measurement. The provisional 25 KB/template research budget is not a universal requirement.

### Improvement Record
- Friction: flat backgrounds; moving waves inside displacement filter slowed phone frame intervals.
- Change: layered terrain, static noise, material lighting, precomputed wave geometry or stationary displacement plus separate moving waves. Human preferred hybrid.
- Evidence: original displaced motion medians 25/23 ms; both optimized alternatives 17 ms median/p95/max in both runs. G00e five worlds, 20 runs, all median/p95 17 ms. Six templates total 23,524 UTF-8 bytes before namespacing, excluding facilities and CSS. G01 preserved 30 facility markup blocks; human confirmed production appearance a substantial upgrade.
- Result: **Verified** visual production value and isolated phone benchmark; **Partially verified** production integration overall.
- Limits: no separate iPad, battery, GPU or sustained production benchmark; production persistence/offline and full motion checklist not separately confirmed. Exact rendering mechanism not profiled. Verify adaptation locally.
- Sources: [G01 production snapshot](https://github.com/ErikEhresman-ST1987/idle-world/tree/054f6c34d1e1b6b803b3569727491697fd013e92/games/space-enterprise), [research evidence](AI-ENVIRONMENTAL-GRAPHICS-RESEARCH.md). Research history is evidence, not competing operational instructions.

## Renderer selection and practical complexity — approved guidance
Select by actual experience, integration effort and representative workload, not a universal SVG node cutoff. CSS is a styling/animation system and SVG is a retained vector scene representation; they work together. Canvas is an immediate-mode pixel surface that normally needs explicit redraw, hit testing and scaling decisions. Retain semantic HTML controls independently of visual rendering.

| Need | First candidate | When to reconsider |
|---|---|---|
| Gradients, simple scenery, opacity/position effects | CSS | If geometry or layering needs SVG or cached illustration |
| Buildings, machinery, characters, maps and interactive objects | SVG + CSS + HTML | If representative active rendering/interaction fails after simplifying local effects |
| Detailed static illustration | Existing cached raster or SVG | If quality, asset size, resolution or cache cost is unacceptable |
| Dense, frequently redrawn particles or pixel effects | Existing Canvas capability, conditionally | Only if matched comparison establishes useful benefit over native or cached alternatives |
| Mixed scene | Static CSS/raster scenery, SVG objects, semantic controls; optional localized Canvas | No renderer migration solely because of object count |

Assess visible and mounted object counts, DOM descendants/path complexity, independently moving groups, repaint area, overlap, alpha blending, filter bounds, pixel density, source/transfer bytes, initialization and state-update work. Prefer stable geometry, local transforms/opacity, reusable/cached assets, bounded filters and removal/suspension of inactive content. Transform/opacity is a first choice, not a guarantee of compositor-only execution. Avoid blanket layer promotion or `will-change`; profile any use. Canvas backing pixels scale with device pixel ratio squared for fixed CSS area; size/cap resolution and caches according to visible quality and measured cost. Preserve touch, accessibility, offline requirements and existing gameplay/save behavior.

### Representative complexity check
Use the existing G01/R05 methodology as a starting point. Define the expected game workload and acceptance criteria before testing. Candidate screening levels: 5, 20, 50, 100 independent animated objects (small, typical, busy, stress); adjust to the actual project and record static versus active objects and descendants separately. These are not device capacities, required tiers or universal limits. A complex rig is not equivalent to one circle or one portrait.

Compare the strongest existing native baseline with a matched candidate: same seed, art quality, visible area, pixel density, actor count/actions, transparency and state. Warm up, repeat in balanced order (e.g. A/B/B/A), cover complete activity cycles and test sustained representative interaction. Record device, OS/browser/version, viewport, DPR, refresh/power mode, reduced motion, visible/mounted counts, sample count, initialization/update times, median/p95/max rAF intervals and responsiveness. Flag hidden-tab runs; check actual rendered appearance and interaction separately. Compare against static/idle baseline and agreed device-relative cadence and interaction criteria; account for refresh-rate and low-power changes. Test iPhone and iPad Safari, orientation and lifecycle as applicable; desktop or browser-engine results are screening evidence only. Source size, frame callbacks and DOM counts are not memory, GPU, displayed FPS or battery measurements. Use inspector traces or direct resource measurements if making those claims.

If native passes with sufficient headroom and visual quality, stop. If it fails, first simplify motion/filter/overdraw, cache static work or lower excessive effect counts. Consider a small, isolated Canvas effect only if a concrete shortfall remains and a comparable test demonstrates enough gain to offset redraw, interaction, resolution, fallback and maintenance complexity. No mandatory new engine or automatic backend switch.

Evidence: [2026 cross-device study, 2018 tree visualization and MotionMark](AI-GRAPHICS-RESEARCH-PASS-2.md#approved-graphics-documentation-refinements-2026-12-18). Their workload-specific results motivate measurement, not portable thresholds. Existing G01 isolated phone and R05 mixed-asset benchmarks remain unchanged; none establishes a CSS/SVG/Canvas crossover for our games.

Improvement Record (2026-12-18): friction — no concise renderer comparison or workload-selection procedure. Change — decision and screening guidance; no runtime change. Evidence — reopened published research and existing library benchmarks. Result — documentation refinement; new workload limits **Not yet verified**. Limits — no matched renderer experiment or fresh Safari device measurement.

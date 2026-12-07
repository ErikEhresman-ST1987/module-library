# R01 — Native material construction recipes
Status: experimentally verified in isolated iPad Safari comparison; extracted source reference, not independently integration-tested.
Source: [final experiment](../research/r01/final.html), blob 124c8eb512fccad1ea2f349a2113c06764b90c89; [research evidence](../research/r01/README.md). User selected C on R01c and approved R01d.
## Source and usage
[materials.js](materials.js) exports eight entries keyed wood, stone, metal, glass, brick, vegetation, sand, tech. Each array contains light color, dark color, simple SVG pattern markup, refined SVG pattern markup. Static trusted authored markup only; never insert untrusted SVG. Use a gradient-filled shape and optional second identical shape filled by a namespaced SVG pattern. Pattern units userSpaceOnUse, 32×32 default; refined vegetation 160×100, fixed seed 731. Adapt scale to object coordinates and palette to scene; use unique gradient/pattern IDs per SVG instance. Example:
```js
import { materials } from './materials.js';
const [light,dark,simple,refined] = materials.wood;
// Define gradient and pattern in SVG defs with unique IDs.
// Apply gradient to base path, refined pattern to duplicate path.
```
See final.html draw() for full working construction example. No runtime dependency beyond native browser SVG/JS. Copy or adapt smallest useful part; no mandatory import.
## Selection
| Material | Refined technique | Limit |
|---|---|---|
| Wood | Fine curved grain and knot | Avoid excessive grain at small size |
| Stone | Muted cracks and shaded facets | High contrast looks like cracked pavement |
| Metal | Fine brushing and highlights | Omit repetitive stripes on small spacecraft hulls |
| Glass | Directional primary and secondary reflections | Keep highlights aligned to scene lighting |
| Brick | Staggered mortar and subtle color variation | Scale masonry to object |
| Vegetation | Seeded irregular foliage over full scene tile | Repeated identical scene tiles still possible; vary seed if needed |
| Sand | Fine two-tone grains | Repeated pattern may show at large scales |
| Tech | Circuit traces, panel outlines and nodes | Use selectively on equipment, not every surface |
A: gradient alone when detail is too small or distracting. B: simple cues for small sprites. C: refined treatment preferred by user on R01c; selectively omit texture as R01d demonstrates. Geometry, material, lighting and motion remain independent where useful.
## Improvement record
Problem: flat gradients lacked material identity; regular textures looked artificial. R01b verified eight swatches at 112/48px viewports; R01c verified 12 object variants at inspection/96px and user preferred C. R01d removed diagonal foliage repetition and spacecraft hull brushing. User screenshot 2026-12-06 shows final small-size comparison and completed five-second test: 48 additional refined SVGs, 295 requestAnimationFrame intervals, median 17.0ms, p95 17.0ms, reduced motion off. AI visual assessment confirms cleaner hull and irregular foliage. This is one isolated run, not a baseline-controlled speed comparison or full-game performance, GPU, memory, battery or sustained test. Extracted JS source readback matched; independent module import and target integration remain untested. Verify target appearance, unique IDs, clipping, repeated instances, state and actual device performance before production acceptance.

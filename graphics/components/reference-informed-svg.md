# Reference-informed native SVG construction
Accepted NG-A01 research, 2026-12-08. Source-backed adaptable protocol, not a standalone runtime module.

## Select
For detailed machinery, vehicles, buildings and spacecraft, prefer structured native SVG with reference-informed details and actual render inspection when the visual benefit warrants it. Simple SVG remains appropriate for small icons, background objects and low-detail requirements. Human specifies intent and accepts appearance; AI researches, constructs and corrects. No mandatory editor, raster conversion or dependency.

## Construction workflow
1. Establish functional purpose, silhouette, viewpoint, footprint, viewBox, intended display size and component anchors. Keep these comparable when evaluating alternatives.
2. Consult relevant real equipment photographs or technical documentation. Record URL, page or section, what was actually inspected and which details inform the original drawing. Distinguish text-informed adaptation from visual reference inspection. Do not copy third-party artwork or imply engineering accuracy.
3. Build coherent geometry first: major volumes, depth order, contact surfaces, supports and connections. Use explicit SVG groups and paint order; namespace gradient/filter IDs per instance. Apply [materials](materials.md), [lighting](lighting.md) and [native composition](native-composition.md) selectively, with consistent light direction, material-specific gradients and restrained highlights.
4. Add functional details at appropriate scale: joints, fasteners, track shoes, roof seams, door hardware, gauges, pipes, panel boundaries and propulsion assemblies. Prefer details that explain the object rather than arbitrary decoration. Preserve silhouette and project visual identity.
5. Render the actual asset at inspection and intended game sizes. Inspect occlusion, depth cues, continuity of pipes, support contact, projection, clipping, contrast and legibility. A source review is not render inspection. Compare against retained baseline where useful.
6. Correct observed defects before adding polish. Re-render and obtain operator acceptance. Stop when the intended visual quality is achieved; do not require an extra revision without a meaningful defect. For motion use [articulated motion](articulated-motion.md) or native composition as appropriate; verify state, reduced motion and target performance separately.

## Working examples
- [Water processor baseline](../research/ng-a/index.html): A0 ordinary vs A1 structured geometry and materials.
- [Reference comparison](../research/ng-a/reference.html): A2 adapts directly inspected Pursanova 2014 RO Systems PDF page 13 upper photograph; original game geometry.
- [Spatial refinement](../research/ng-a/refined.html): A3 separates cabinet and tank silhouettes, corrects supports, contact shadows, platform and pipe routing after operator identified ambiguous overlap.
- [Cross-category structured comparison](../research/ng-a/categories.html): mining vehicle, agricultural building and exploration spacecraft.
- [Cross-category reference-informed comparison](../research/ng-a/categories-refined.html): C adds track segmentation and pivots (Cat documentation), siding and hardware (NPS Roulette Barn), cockpit/bay/propulsion placement (NASA orbiter documentation). Exact source links in fixture and [research record](../research/ng-a/README.md). Text-informed references, not directly inspected photographs.

Adapt the smallest useful drawing function or geometry group from these examples. Preserve target coordinate assumptions and unique paint IDs; no mandatory imports. Verify repeated instances, responsive display, clipping, state binding and representative mobile performance in the target game.

## Evidence and limits
Operator accepted A1 over A0, identified A2 tank occlusion, preferred corrected A3, preferred structured B across three categories, then preferred C across all three with good spatial consistency and both display sizes. All six NG-A01e visual checks accepted on iPad Chrome. Cross-category C required no further correction. Comparisons change bundles of visual details; no isolated causal effect, independent prompting trial, measured effort savings, resource consumption, engineering accuracy or production integration established. No additional operator test required for this bounded research closure.

## Improvement record
2026-12-08 NG-A01f: human-approved consolidation of NG-A01a–e; preserves working fixtures and admits reference-informed construction and render-inspection guidance. No new runtime extraction, dependency or production change.

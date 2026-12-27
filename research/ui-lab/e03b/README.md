# E03b — Intuitive graphical interaction
Status: experimental refinement; model verification passed; browser and operator evaluation pending. No governing admission.

[Three-way trial](https://erikehresman-st1987.github.io/module-library/research/ui-lab/e03b/) · [Browser verification](https://erikehresman-st1987.github.io/module-library/research/ui-lab/e03b/verify.html) · [E03 original](../e03/README.md) · [Working research](../../UI-DESIGN-RESEARCH.md)

## Rationale and design
E03 operator described A as more intuitive, B more engaging but less intuitive because increase was privileged over decrease. Both orientations looked equally good; switching and reload worked. The operator approved the C hypothesis, not its outcome. C retains stateful SVG equipment artwork, with paired, equal-width, equal-style, semantic native buttons labeled Close/Open or Slower/Faster embedded in the equipment assembly. The artwork is not a hidden increment target. Current setting, reading, target, certification, undo, reset and optional exact sliders are retained. A and B remain as in E03. Same synthetic mechanics and six stable combinations; no physical maintenance claims. Separate storage namespace prevents changing existing E03 progress; each mode shares E03b state. AI selected exact labels and placement. CSS/SVG/HTML/JS only; no libraries or new dependencies.

## Bounded verification
Run `node test.cjs`: 67,042 assertions passed across all 1,331 settings and three modes; six stable configurations, all mode transitions preserve state, exact adjustments and bounds, restoration, certification and undo/reset checks. JS syntax checks passed. Original local E03 runtime and test file Git blob hashes matched current GitHub head. Local Chromium could not launch (missing executable), so no local DOM test results claimed. Deployed verification fixture is prepared to check four CSS viewports, C direction symmetry, changes, exact control, persistence and certification. No real Safari/physical touch, timing, formal accessibility or offline claim.

## Operator checklist
- Start at A, adjust/certify, reset; repeat B, then C with the same initial conditions. In C, try both controls on each equipment component, and the exact setting if desired. Compare ease, confidence and engagement; does C retain B's appeal while making actions obvious?
- Switch modes mid-task and reload; verify current settings and certification persist. Try portrait and landscape. Report whether either direction is hard to locate or appears more important, and which presentation fits games vs utilities.
- Optional known stable settings: intake 7, pump 6, cooling 6; readings 64/51/42. No operator judgment presumed.

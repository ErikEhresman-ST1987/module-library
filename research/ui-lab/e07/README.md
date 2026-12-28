# UI-R08 E07 — Creative Workbench Design

[Comparison](https://erikehresman-st1987.github.io/module-library/research/ui-lab/e07/) · [Browser checks](https://erikehresman-st1987.github.io/module-library/research/ui-lab/e07/verify.html)

Research fixture, not production or governing standards. Dec 27, 2026.

## Purpose and design

Test whether subject-first contextual composition improves creative asset editing compared with a capable conventional property-oriented workspace. The original sample signal beacon is an isolated SVG asset, inspired by the user's Game Asset Workshop workflow but not copied from, integrated with or modifying that project.

- A: all three component property groups simultaneously available, conventional preview above controls, component selection shortcuts. At tablet width, property panels share a row. Useful for inspecting and editing multiple components without switching context.
- B: larger subject-first preview with contextual inspector beside it on wide screens; one selected component's properties at a time. At narrow widths, the preview precedes the selected inspector. Selection is explicit, never automatic.
- Shared capability: housing, lens and signal rays; color, scale (60–140%), opacity (0–100%), visibility, sliders and exact number entry; immediate preview for slider/color input, commit changes on change; undo/redo (30 entries), default settings as undoable edit, one intentionally replaceable saved variation, side-by-side compare, restore variation as undoable edit, local project persistence (including history and selection), SVG artwork export, confirmed sample reset. Identical artwork and state engine across both. Native HTML/CSS/JS and SVG; no external runtime dependencies, no audio, no production data. SVG is functional generated asset source, not decorative external imagery. The fixture does not support arbitrary geometry, drawing, timelines, multi-asset project management or portable editable-project import; no service worker or offline promise.

## Evaluation

1. Try A and B: adjust lens color and scale; change housing opacity and ray visibility. Compare access to multiple properties vs contextual focus and preview size.
2. Save a variation, refine something, compare, restore and undo/redo. Switch layouts and reload without resetting. Evaluate whether unfinished work and mental context survive.
3. Try phone/iPad portrait and landscape; check if subject remains usable while controls are reachable. Export SVG and observe the device's download/share behavior if desired.
4. Report which feels better, differences by activity and device, and any friction. No winner presumed. A and B have the same mechanics; differences in presentation are a combined treatment, not isolated causal variables.

## Evidence

- Node model suite: 1,129 assertions passed; app and verification JS syntax checks passed. Runtime source totals approximately 15 KB uncompressed HTML/CSS/JS; no transfer or performance measurement claimed.
- Deployed browser harness checks four CSS viewport sizes (1024×768, 768×1024, 375×667, 320×568), selection, visibility, edit equivalence, snapshot, undo/redo, persistence, reset and horizontal overflow; 108 assertions passed in deployed cloud Chrome across all four CSS viewport sizes. Harness uses DOM-generated events and mocked confirmation; not physical touch or native dialogs. B visually inspected at desktop width. A live click on Export SVG in B triggered a Chrome download event; downloaded file contents and Safari download behavior were not inspected. Pages deployment succeeded for `f0482070ac324027f4fdb0a06963f23ff6b15044` ([run 52213028312](https://github.com/ErikEhresman-ST1987/module-library/actions/runs/52213028312)).
- Operator experiential evaluation concluded; see below. Specific physical device/browser/task coverage, including native picker and exported file inspection, remains unspecified.
- Research candidates: subject primacy, contextual inspector, explicit selection, exploratory + precise controls, non-destructive variations, distinct editable state and finished asset output. Interpret in light of operator feedback before R09 consolidation. No production or governing standards changes.

## Operator conclusion — 2026-12-27

Operator reported: “They both work really well, I prefer subject first for me it was better.” Both layouts were successful in the operator's experience; B preferred. Exact device/orientation/browser, individual feature coverage, timings, and exported file inspection not reported. Do not infer a comprehensive device regression or that any individual layout difference caused preference.

Research inference: give the creative subject and preview primary workspace prominence, with explicit contextual selection and relevant controls, while keeping precise edits, non-destructive history/variations and finished output available. Conventional all-properties visibility remains a valid alternative for inspecting or adjusting several components; select according to creative activity and operator preference, not a universal mandate. R08 planned laboratory comparisons conclude; R09 synthesis remains subject to approval. No production or governing changes.

# UI Research Laboratory — R08 E01
Status: Experimental reference; implemented, model tests passed, real-device/experiential acceptance pending. Not admitted as a reusable production module.

[Open E01](https://erikehresman-st1987.github.io/module-library/research/ui-lab/) · [Research Center](https://erikehresman-st1987.github.io/module-library/research/) · [UI research authority](../UI-DESIGN-RESEARCH.md) (working record, not governing standards).

## Experience contract and identity record
- Question: can the same useful operation feel intentionally different without differing underlying behavior, validation, or recovery?
- Foundation: strategic command environment / digital instrument hybrid; straightforward allocation and visible remaining resource, not a game. Synthetic 100-unit supply, four activities; starting values 20/25/15/10; 5-unit increments. No production data.
- Intent: clear state and deliberate allocation, with enough contrast between visual approaches to support human evaluation. Common lab navigation and selector remain neutral; the workspace changes. The lab is a comparison, not a predefined design preference.
- Historical craft: ledger composition, Georgia headings and row labels, parchment/ink palette, double rules and paper edges, ruled entries, engraved-looking controls, supply-ledger wording. No imagery dependency or animation.
- Precision instrument: console, two-column panel composition where space permits, monospace figures, dark metal-like surface with cyan readings, squared controls, segmented gauge and allocation-console wording. No animation.
- Minimal functional: narrow open table, system typography, white surface and subtle rules, rounded quiet controls, no row meters, supply-plan wording. No animation.
- Shared functional semantics: same ordering, values, step controls, bounds, summary, feedback and undo/reset semantics. Presentation differs in typography, composition, material, geometry, density and minor wording, not task requirements. This is a bundled identity comparison, not a controlled study of individual style variables.
- Human decision pending: which feels appropriate, easiest to operate/read, or most distinctive; why? No preferred identity inferred from prior approvals. AI chose reversible synthetic details and prototype style parameters under authorized scope.

## Implementation and actual checks
- Native HTML/CSS/JS with no external fonts, dependencies, images or requests in the functioning fixture. Four runtime files total 19,070 UTF-8 source bytes, measured locally (not compressed transfer or startup performance).
- model.js owns immutable-style state transitions, limits and undo snapshots (last 50 changes); lab.js binds semantic controls, feedback, identity and localStorage. Reset is undoable. Identity switches do not modify history. Persisted schema version is independent of displayed lab release. Invalid or unsupported synthetic snapshots fall back to baseline; no important data is stored. Storage is isolated by a dedicated key; no backup requirement for this disposable fixture. Storage write failure disclosed in interface.
- Local Node: model.test.cjs passed nine groups, including 10,626 valid allocations × 3 identities, 255,024 adjustment transitions with possible/impossible action and undo checks, identity invariance, reset/undo, state snapshot round trip and invalid snapshot rejection. lab.js syntax check passed. Tests are model-level; localStorage API, focus, layout, touch, screen reader, and rendering require browser checks.
- S01a: 58 internal/repository link targets validated against inspected tree and new files. Exact post-commit readback of all five files matched. [S01a Pages run](https://github.com/ErikEhresman-ST1987/module-library/actions/runs/52144529056): build, upload, deploy completed successfully. Local Chromium launch failed because browser executable was absent; no viewport checks claimed from that attempt.
- S01b deployment and live browser results to be confirmed separately; see continuation/evidence updates. No offline launch or PWA support promised: E04 will investigate offline as a separate experiment. No formal accessibility or performance audit; no production integrations or governing methodology changes.

## Real-device evaluation
1. Open link in iPad Safari, select Water +5 (Water 30, remaining 25). Cycle through identities; numbers and undo should persist.
2. Allocate all remaining units (remaining 0). Add unavailable; remove 5 then add enabled. Remove from an entry to zero: its minus unavailable.
3. Undo, reset, undo reset; compare values. Reload; confirm allocation, selected identity and undo preserved. If localStorage is blocked, check disclosure (not expected to persist).
4. Compare portrait/landscape and iPhone Safari if convenient: labels, scroll, no clipping, comfortable control spacing, state unchanged. Check whether status is clear without relying on color.
5. Report which identity is most appropriate, which is easiest to operate, whether they feel genuinely distinct, and any frustrating elements. There is no expected preferred answer.

## Continuation
Retain this fixture intact. E02 adaptive composition; E03 direct graphical versus abstract interaction; E04 lightweight hybrid construction and offline testing; E05 fresh-AI identity continuity. Include existing-app modernization and creative-workbench comparisons before R09 consolidation; no production app alteration without distinct authorization. Change research conclusions based on evidence, not merely implementation.

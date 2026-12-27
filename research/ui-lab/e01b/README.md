# E01b — Incremental Interface Evolution
Status: implemented, local model and desktop Chrome checks passed; deployed; operator comparison completed (exact device/orientation coverage unspecified). Research fixture only, not admitted code or governing principles.

[Open fixture](https://erikehresman-st1987.github.io/module-library/research/ui-lab/e01b/) · [UI research record](../../UI-DESIGN-RESEARCH.md) · [E01 identity experiment](../README.md)

## Question and controlled comparison
Can advance planning plus ongoing reassessment reduce interface drift without sacrificing familiarity? Use a fictional coastal field station with one shared task model, common controls, typography/material identity, state and task inventory. The choice of approach changes navigation grouping/order only, not capabilities. Each stage has the same requirements across approaches. A is intentionally reasonable: direct routes, no unnecessary nesting, priority changes promoted, and incident crosslinks accessible in all variants. B reassesses emerging relationships; C refers to a prospective blueprint and revises when warranted. At stage 1 the visible interfaces are identical; B/C are also identical at stage 2. C is not presumed superior. No placeholders visible because they would obscure the task comparison; planning records are retained separately.

| Stage | New capabilities | Equivalent evaluation |
|---|---|---|
| 1 | Stock ledger, work orders | Verify water reserve; complete intake filter |
| 2 | Supply requests, deliveries | Approve mooring rope; confirm supply crate |
| 3 | Crew roster, shift readiness | Confirm morning coverage (new daily priority); find a previous logistics task |
| 4 | Unexpected storm incident | Acknowledge notice, find related deliveries or crew, secure entrance |

The incident was not in the written prospective blueprint; the same author knew that an unexpected requirement would be added. This is not a blind requirements-discovery experiment. All actions are simple reversible synthetic record completions, not real inventory/economic simulations. Open-task counts and selected activity remain shared across approaches; stage regression hides future activities without deleting their state. Reset clears all simulated completions and selects the first initial activity. Local persistence uses dedicated key independent of E01; invalid snapshots fall back to sample baseline. No PWA/offline guarantee.

## Actual sequential construction evidence
[Blueprint](blueprint.md) was written before stage 2 source. Retained exact cumulative data snapshots [stage 1](construction/stage-1.js), [stage 2](construction/stage-2.js), [stage 3](construction/stage-3.js), [stage 4](stages.js) are independently loadable with the common shell by substituting the selected snapshot as stages.js. The shell, model, stylesheet and tests were written at stage 1 and were unchanged during the subsequent feature increments. Local git checkpoints and tests observed:

| Stage | Local checkpoint SHA (not a remote commit) | Assertions passed | Stage source diff |
|---|---|---:|---|
| 1 | faa73d8991c2c5e7177c713a2ce47079571595a6 | 48 | baseline |
| 2 | cdd5b144db3304a0e1571eae0c1dd4179c830a49 | 123 | 5 lines added |
| 3 | 70cb844828520b95af285067ae35b317cbda2e77 | 228 | 5 lines added |
| 4 | ed81db34a83d5be2882a9840636599fa0dae0f78 | 353 | 4 lines added |

Observed navigation composition change, calculated from retained layout definitions. Counts for existing activities whose group label changed / relative-order inversions among pre-existing activities:

| Approach | 1→2 | 2→3 | 3→4 | Final groups |
|---|---:|---:|---:|---:|
| A | 0 / 0 | 0 / 0 | 0 / 0 | 1 |
| B | 2 / 0 | 1 / 3 | 0 / 0 | 3 |
| C | 2 / 0 | 0 / 0 | 0 / 0 | 4 |

New feature insertion and newly promoted activity are not counted as moves of old items; these counts measure navigation changes, not all visual reflow or development cost. A allows direct routes and preserves old relative order; that is a meaningful strength. B changes ordering when daily operations become important; C's prior group plan avoids a second regrouping here. Both C and B add urgent group and all approaches provide identical incident-related shortcuts. Shared shell design intentionally supports all layouts and is an experimental control, not evidence of the independent engineering cost of A/B/C. No stopwatch or separate AI sessions; no causal claim about development speed, future cost, or general user preference. Runtime stage switches are simulated development views; local sequential construction snapshots/tests are real. All staged route lists expose all available capabilities with one navigation activation, so task efficiency differences are expected to be mainly visual search and interpretation, not a fabricated click-count advantage.

## Technical checks
Run `node test.cjs` in this folder. Final 353 assertions test exact feature availability in every stage and approach, selection, action and reversal, state preservation on approach changes, round-trip restore, invalid action/state handling, reset and stage regression, related route validity. JS syntax checked. Five runtime files total 14,513 UTF-8 source bytes; no external dependency, animation, network call in operative fixture. Not transfer size or measured startup performance. Device orientation, touch, screen reader and operator preference not established by model checks.

## Operator trial
Open on iPad Safari. Stage 1 complete water count. Advance stages, keeping state. Stage 2 find supply requests and deliveries in A/B/C. Stage 3 locate shift readiness, then return to original work order. Stage 4 acknowledge notice, use related delivery/crew shortcuts, verify task states carry across approach/stage changes; reload and verify restoration, reset and retest. Try approaches in alternating order to mitigate familiarity; compare ease of finding tasks, changing importance, familiarity and whether the groups earn their space. Check portrait/landscape and narrow phone if available. No preferred result expected. Record actual experience, not inferred efficiency. E02 follows operator evaluation; retain E01 and E01b.

## Deployment and live browser verification
Implementation commit `8eb3578017de166347aacbed304b0f9180c69d73`; all 16 changed file contents matched GitHub readback. [Pages run 52150206537](https://github.com/ErikEhresman-ST1987/module-library/actions/runs/52150206537) completed successfully: Jekyll build, artifact upload and deploy. Live desktop Chrome: Research Center → E01b; stage 1 baseline four open, verified water, stage 2/B seven open with Water selected and Reopen, Supply/Operations groups; approved rope. Stage 3/C Team/Supplies/Operations groups, confirmed morning coverage (nine open). Stage 4 acknowledged incident and navigated via related Deliveries; confirmed crate. Switched A (one group), B (three groups) and returned via incident related link: selection and completion retained (nine open). Reload retained incident selection and completed notice; stage 1 restored water complete (three open), advanced to stage 4 and notice was still complete. Reset restored 14 open, stage 1/A selected as baseline. Screenshots inspected at baseline and stage 3/C desktop. No actual Safari device, orientation, offline or formal accessibility/performance check claimed. E01 runtime files unchanged, no governing or production changes.

## Operator evaluation (2026-12-27)
Operator tried all three approaches and reported B (Evolutionary) produced the most consistently good results: pages were more consistent, categories made the most sense without being overly subdivided. Operator agreed to close E01b initial evaluation and refine the methodology. Exact device/orientation, task completion and timing coverage unspecified. This is qualitative preference for these implementations, not universal superiority or proof of effort savings.

See [approved research refinement](../../UI-DESIGN-RESEARCH.md). E02 follows; no fixture changes required.

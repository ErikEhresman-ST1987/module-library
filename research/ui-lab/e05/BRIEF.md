# E05 shared functional brief (freeze before independent construction)
Baseline: E04 animated coolant trial (mode C) at commit `2010441921c3edc368ab2406aa8254e08cb0a4f1`. Read only the runtime files in `research/ui-lab/e04/`: c.html, base.css, graphics.css, motion.css, model.js, graphics.js, app.js, offline.js, sw.js. Existing governing rules may be read at principles/app-development-principles.md; do not read research conclusions or the other candidate. Both trials get this identical brief and baseline. Single C-style application, not E04's mode comparison.

## New function: follow-up work
An operator sometimes notices a maintenance issue while commissioning the fictional coolant loop. They need to record it without leaving or losing current work. Create a persistent work list:
- Add a short non-empty written finding linked to Intake valve, Pump drive, or Cooling fan; allow up to 200 characters; reject empty/whitespace text and invalid component.
- View unresolved findings with their related component; mark resolved and reopen. Show unresolved count where it is useful. No arbitrary mandatory category, priority, modal or new certification gate. Empty starting list; show resolved findings in an accessible way.
- Persist findings and commissioning state on reload; adding/resolving a finding does not change settings, readings, adjustment undo or saved certification. A confirmed Reset trial clears both the commissioning state and findings; describe the complete reset in confirmation.
- Maintain the existing numeric range, readings, native paired buttons, exact setting, stable certification and saved configuration, adjustment undo, responsive portrait/landscape/narrow layout, system reduced motion and explicit motion toggle. Preserve scope-local offline preparation/caching for this new isolated single presentation. No external dependency, network service or real maintenance instructions.
- Reassess hierarchy and useful context; compose the feature coherently rather than automatically appending. Make reasonable reversible implementation decisions independently, and ask focused human questions only if material uncertainty warrants. Do not assume a preferred answer or invent operator feedback.

## Deliverables
Use designated candidate path only; independent localStorage and worker/cache prefix/scope (never touch baseline or other candidate). Candidate index.html as entry; code, tests, README.md with exact baseline ref, implementation choices, questions and answers actually received, unresolved assumptions, verification results/limits, source byte count, commit/deployment status. Use native HTML/CSS/SVG/JS. Do not edit repository indexes or governing documents; the supervising session will do this. Verify functional and regression behaviors, real browser where possible, and record unperformed tests. Provide Pages link. Do not compare with or inspect sibling candidate.

## Common operator tasks
1. At 3/7/2, add a valve finding, then adjust settings toward 7/6/6; confirm the feature did not interfere with the primary task.
2. Add a cooling finding, resolve valve finding, reopen it, resolve again. Verify counts and component association.
3. Certify stable settings 7/6/6 (64/51/42), alter a setting and undo; certificate and findings remain. Reload; verify state and findings. Confirm reset clears both.
4. Compare narrow/portrait/landscape, reduced motion and scoped offline only where actually tested. Assess identity, information hierarchy, discovery, creation effort, relationship to equipment, clarity, engagement, ease of maintenance.

# UI-R08 E05 — Candidate A · v1

## Isolation and basis
Shared brief: `research/ui-lab/e05/BRIEF.md` at `99dfce4a15b3a20bc833b6d4996449490550c7ef`.

Frozen runtime: `research/ui-lab/e04/` at `2010441921c3edc368ab2406aa8254e08cb0a4f1`: c.html, base.css, graphics.css, motion.css, model.js, graphics.js, app.js, offline.js, sw.js only. Governing principles: `principles/app-development-principles.md` at brief commit. No other experimental records or candidates inspected. All implementation files live here.

## Construction choices and assumptions
- Single animated simulated commissioning application. Retained baseline numerical model, graphical equipment and motion, native controls, and independent certification.
- Keep readings above controls; put work beside commissioning on wide screens, below it on smaller screens. Equipment-specific Record finding shortcuts preselect equipment and focus the shared form; counts reflect open findings. If a draft already has another component, do not silently relink it. Explicit component selection remains possible.
- One simple form; unresolved and resolved lists both visible, in entry order within each group. Resolve/reopen moves focus to the same finding's new action. No priority, gating or invented maintenance rules. Findings are rendered as text.
- One model owns state and validation. Finding changes preserve settings, adjustment history and saved configuration; draft is transient and reset clears it. Confirmation explicitly covers all commissioning state and findings. Motion toggle is transient as in baseline; system preference always applies.
- Candidate-only localStorage key `module-library.ui-r08.e05.a.v1` (verification query uses separate suffix); worker scope is this directory with cache prefix `module-library-ui-r08-e05-a-`. No external runtime dependency. Development tests require Node and optionally Python Playwright with Chromium.
- No human questions needed or asked; no answers or operator feedback received. Assumptions pending operator evaluation: side-by-side hierarchy, shortcut placement, form focus and persistent visibility of resolved findings.

## Verification
- PASS: `node verify-model.cjs` — numeric baseline and stable readings, range rejection, blank/overlength/component validation, literal finding data, add/resolve/reopen, invariance of configuration/history, save/undo, restore/invalid data, full reset; worker canonicalization, precache manifest and candidate-only cache cleanup in a mocked environment.
- PASS: `node --check` for runtime JavaScript.
- Browser automation supplied: `python verify-browser.py`. Attempted in this environment; Chromium launcher existed but actual binary was absent. The supplied local automation could not run. Separately, the deployed URL was exercised in cloud Chrome using the verification-only storage key: PASS for initial readings, equipment-linked valve/cooling entries, blank/missing component rejection, paired adjustments to 7/6/6 and 64/51/42, resolve/reopen/resolve with counts and component association, certify/alter/undo/reload, native exact setting and undo, reset cancellation and confirmed reset with reload, explicit reduced motion (computed transition 0s), real service worker cache preparation and ready status after reload. Desktop viewport 1363×936: scroll width 1348, side-by-side layout visually inspected. Actual network disconnection, system reduced motion, narrow/portrait/landscape resizing and physical Safari acceptance were not performed. No operator evaluation claimed.
- Runtime source total: 24,223 UTF-8 bytes (index.html, base.css, graphics.css, motion.css, work.css, model.js, graphics.js, app.js, offline.js, sw.js); excludes documentation/tests and HTTP compression.

## Operator steps
1. Start at 3/7/2; record an Intake valve finding, then adjust to 7/6/6.
2. Record a Cooling fan finding, resolve/reopen/resolve valve finding; check component associations and counts.
3. Certify at 64/51/42, alter setting and undo, reload and confirm certificate and findings persisted.
4. Compare narrow/portrait/landscape; try system and explicit reduced motion. Prepare offline while connected, then disconnect and reload; work and commissioning should remain available.
5. Cancel Reset trial once; then accept and confirm everything clears. Assess discovery, identity, hierarchy, effort, relationship to equipment, clarity, engagement and maintenance.

## Release
Entry: https://erikehresman-st1987.github.io/module-library/research/ui-lab/e05/a/
Commit/deployment status: runtime committed to main at `f544787327c06f76a6bf1b8fffec5d21b9868f1f`; GitHub Pages build and deployment run `52199068292` completed successfully and both the verification URL and normal entry were loaded in cloud Chrome. This evidence-only README update does not modify runtime. No physical Safari result claimed.

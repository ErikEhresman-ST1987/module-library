# E02 — Adaptive Composition
Status: implemented experimental reference; local model assertions passed; operator/device evaluation pending. Not admitted as a production module or governing standard.

[Open Safari trial](https://erikehresman-st1987.github.io/module-library/research/ui-lab/e02/) · [Browser verification fixture](https://erikehresman-st1987.github.io/module-library/research/ui-lab/e02/verify.html) · [Research record](../../UI-DESIGN-RESEARCH.md) · [E01b](../e01b/README.md)

## Question and design
Does composition that responds to current activity as well as available space support context and deliberate work better than a well-built responsive layout? Fictional coastal survey, six locations, static readings and synthetic inspection plans; no production data. Strategic command / instrument foundation, precision-oriented identity with useful map geography, condition labels, selected/draft/saved signals, and reading hierarchy. One flat set of locations, one inspector, two activity commands: no unnecessary categories. Map geography and indicators are functional visual richness, not an additional game mechanic.

A Conventional: standard responsive two-column composition above 849 CSS px; below that map and inspector stack. Map-marker selection updates the same inspector and brings its heading into view; Map overview / Selected work buttons provide direct navigation. A deliberately retains useful full spatial context even while editing; not an intentionally crippled baseline.

B Activity-aware: identical composition in overview; explicit work selection makes the wider inspector primary in spacious layouts, and on narrow layouts compresses the map into a compact six-location selector while retaining location, condition and draft/saved cues. Map overview restores geographic context with one action. On larger screens both remain visible. No device-name assumptions or orientation-specific code. Both use same semantic controls and state model; selection/activity, mode, saved plans and per-location draft state survive reflow and reload. CSS adapts composition without duplicating controls. Native browser HTML, CSS, SVG and JS only; no external runtime requests or frameworks. AI chose reversible synthetic setting/readings, breakpoint and composition as research parameters. No preference assumed.

## Verification protocol
Run `node test.cjs`: 216 assertions passed for both modes, six locations, selection, activity, draft changes, independent location drafts/restore, mode invariance, save/discard, counts, invalid inputs and reset. JS syntax checks passed. Browser verification page runs the actual fixture in CSS-sized iframes, with separate synthetic storage; it is not Safari, actual touch or physical rotation evidence. Record observed browser results separately. Local Chromium wrapper exists but launch fails (missing binary); no local browser test claimed. No timing, transfer-performance, accessibility audit or offline/PWA claim.

## Operator trial
1. Open in Safari in landscape and start A. Select Dock, set Immediate, type a note without saving; select another location and return. Confirm the note is retained. Switch B without saving.
2. Rotate to portrait, then narrow phone if available. See whether map context, reading, status and editing are easy to see; inspect selected work and switch back to full map. Compare A and B in both orientations.
3. Save the Dock plan, edit again and discard; reload with an unfinished draft on another location. Verify selected location, mode and notes survive. Reset synthetic trial for a fresh pass in the opposite order if useful.
4. Report which layout makes selection and work easiest, whether the compact location selector loses useful spatial awareness, and whether the shifts feel natural or disorienting. Explicit selection/view counts are available in Trial controls; they are not timing, scroll distance or proof of efficiency. No preferred result expected.

Retain prior E01/E01b fixtures. E02 operator findings pending; E03 follows evaluation. No production, privacy or governing changes.

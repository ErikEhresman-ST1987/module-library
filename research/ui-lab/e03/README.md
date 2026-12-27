# E03 — Experiential Interaction
Status: isolated experimental reference; model verification passed; live browser and operator evaluation pending. Not admitted as production code.

[Open trial](https://erikehresman-st1987.github.io/module-library/research/ui-lab/e03/) · [Browser verification](https://erikehresman-st1987.github.io/module-library/research/ui-lab/e03/verify.html) · [Working research](../../UI-DESIGN-RESEARCH.md) · [E02](../e02/README.md)

## Controlled comparison
Can direct graphical interaction improve comprehension, engagement and useful agency without compromising precision? Fictional coolant commissioning loop, not a physical simulation or real maintenance instructions. Same three 0–10 discrete settings, instantaneous readings and target bands, help, certification validation, undo, reset and persistence. Three coupled readings require deliberate balancing. Six stable configurations exist from 1,331 possibilities. AI chose synthetic parameters and precision-instrument identity. No preferred result assumed.

A: labeled native sliders and explicit ±1 buttons. B: SVG equipment surfaces are native buttons that increment by one, with visual rotor displacement, separate decrement controls and optional expanded native exact-setting sliders. Both have the same numeric settings and reading/target/status displays. B deliberately does not require dragging, fine targeting, animation or color interpretation; direct interaction here means activating graphical equipment itself, not continuous physical manipulation. The controls differ in representation and interaction affordance, a bundled comparison not an isolated causal test of graphics. A can make large changes quickly through a slider; B can do the same through exact setting controls. B preserves the equipment as an important visual anchor, while both use stable shared reading hierarchy and one flat control group (Functional Visual Richness, Organizational Economy, Contextual Importance).

One shared model/state, scoped localStorage, undo last 50 changes, certification only in target bands, saved configuration retained during further editing. Mode switch does not alter settings or history. Reset synthetic trial clears history and certification after confirmation. Persistence failure disclosed, no production data, no network or external assets required during normal runtime beyond loading the four local files. No offline launch/PWA claim. No real-world equipment behavior represented.

## Technical evidence
Node `node test.cjs`: 39,817 assertions passed across 1,331 possible settings, both modes, every ±1 neighbor, bounds, undo, mode invariance, restoration, certification and reset; six stable combinations. JS syntax checks passed. 14,768 source bytes before minor model formula adjustment (same character count; source size not transfer size or performance). Live browser fixture uses same-origin CSS-sized iframes with isolated verification storage. Browser/device checks are separate from model assertions; record only observed results.

## Safari trial
1. In A, start at 3 / 7 / 2. Adjust intake, pump and cooling until all three readings say In range; certify. Try an out-of-range adjustment and undo.
2. Reset trial, switch to B. Perform the same task directly on the machinery: tap equipment to increase, use −1 to decrease, or open Exact setting to use a slider. Optional known stable settings are 7 / 6 / 6 (readings 64 / 51 / 42); try to find a solution first.
3. Switch methods mid-adjustment; verify values, readings and saved configuration follow. Reload, undo, test limits and inspect portrait/landscape if convenient.
4. Report which method makes the relationships easier to understand, which feels more enjoyable, which is easier to adjust precisely, and whether graphical interaction adds meaningful participation or unnecessary friction. Compare in reverse order if helpful. No timing or preference assumed.

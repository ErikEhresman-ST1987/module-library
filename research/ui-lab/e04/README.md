# E04 — Lightweight hybrid construction
Status: isolated experimental fixture; model and mocked worker checks passed, live Chrome verification passed; operator evaluation completed (offline functionality and animated preference reported). No governing admission.

[Trial](https://erikehresman-st1987.github.io/module-library/research/ui-lab/e04/) · [Browser verification and measurements](https://erikehresman-st1987.github.io/module-library/research/ui-lab/e04/verify.html) · [E03b](../e03b/README.md) · [Working research](../../UI-DESIGN-RESEARCH.md)

## Method
E03b operator preferred C for engagement AND intuitiveness, A for simplicity. E04 isolates construction cost, rather than stacking a new interaction mechanic on top. Three separately loadable entry documents use identical synthetic coolant equations, shared native semantic opposing buttons and exact sliders, readings and target bands, certification, undo/reset and namespaced localStorage. All three preserve visual/numeric hierarchy, predictable controls and state. A uses HTML/CSS; B adds material treatment and three state-linked SVGs; C adds 240 ms finite transitions for rotor position and reading needles. No continuous animation, timers for decoration, extra information or external dependencies. OS reduced-motion media query suppresses motion; C also exposes a manual override. AI chose to use the E03b control arrangement for all modes and separate entry pages so baseline does not download graphics/motion; switching pages reloads the shell, but persistent state is shared. No physical equipment behavior. No app install requirement.

## Source weight
UTF-8 on disk (uncompressed, initial page HTML plus CSS/JS referenced, including shared offline client, excluding optional worker, tests and docs). A 13,776 B, B 15,932 B (+2,156), C 16,572 B (+640 vs B). Worker 1,329 B separately; ten precached runtime files 20,827 B total. Not transferred byte counts. Browser Resource/Navigation Timing observations are collected separately. No CDN, fonts, image files, third-party scripts or libraries.

## Bounded verification
`node test.cjs`: 67,042 model assertions across 1,331 configurations, all three modes (six stable). `node test-worker.cjs`: 47 assertions, actual worker in mocked cache/network context: ten exact files, network rejected, root alias and cache fetches, out-of-scope/POST ignored, stale-cache deletion restricted to E04 prefix; missing item correctly fails when network unavailable. JavaScript syntax checks passed. Browser verification page checks CSS viewports, actions, bounds, state, certificate, motion override, and normal browser timing; independent cache probe checks real service worker and cache responses. Source weight is not a performance ranking. Timing sample is a browser-specific observation, not physical touch latency or FPS. Physical disconnected browsing and Safari not yet tested.

## Offline design
Explicit opt-in Prepare offline test, caches only ten exact E04 runtime resource paths under its own service worker scope. Cache-first for allowlisted GETs only; does not intercept other URLs, research index or other experiments; no caching of arbitrary network responses. Versioned cache, removes only older E04-owned cache names during worker activation. No forced activation of future updates; future releases must change version and verify lifecycle. First preparation needs connectivity; readiness is reported only on cache completeness and controlling worker. Cached E04 pages (all three modes) can be reopened through their known links, not the research index. No first-visit offline claim. User must distinguish loaded/cached page from genuine disconnected relaunch.

## Safari trial
1. Open A, B, C in turn. Adjust intake/pump/cooling; compare clarity, visual feedback and whether C's timed transitions improve engagement without slowing you down. Same target combination: 7/6/6 gives 64/51/42. Certify; switch mode and confirm the record follows. Try undo and reset.
2. Inspect portrait and landscape (and iPhone if convenient). Compare fast repeated adjustments; in C, enable Reduce motion and verify graphics update immediately. If desired, compare under system Reduce Motion too.
3. While connected, tap Prepare offline test and wait for “Offline ready”. Toggle airplane mode and disable Wi-Fi if still connected. Reload this E04 page, navigate A/B/C, adjust and certify, close/reopen from same URL. Reconnect afterward. Report any failures, including whether the offline badge actually appeared.
4. Optional [browser measurements](https://erikehresman-st1987.github.io/module-library/research/ui-lab/e04/verify.html) while connected before preparing offline (normal/warm browser caching; not controlled cold downloads). Actual device measurements only if you run and report them.

No production or governing standards changes. E05 is next after the operator evaluation below.

## Actual deployment and browser evidence (2026-12-27)
Implementation commit `2010441921c3edc368ab2406aa8254e08cb0a4f1`; all 20 changed contents matched GitHub readback. Pages run [52161866912](https://github.com/ErikEhresman-ST1987/module-library/actions/runs/52161866912) completed successfully. Deployed desktop Chrome fixture: 152 functional checks, 38 per 1024×768, 768×1024, 375×667 and 320×568 CSS viewport. Verified three presentations (no SVG loaded by A), paired controls, shared values across pages, limits, six stable configurations in model / selected 7/6/6 browser target, retained certificate, undo, no horizontal overflow, active OS preference computed style and manual reduce-motion override (no OS preference change performed). 13 separate live service-worker checks passed: scope/controller, exactly ten cache files, all ten exact cache-served HTTP responses and cached navigation reopening with saved configuration. Ordinary C desktop page visually inspected, reported “Offline ready — all three versions cached.” Physical network disconnection was not performed; mocked rejected-network tests are separate. No SLA or mobile performance guarantee.

### Observed timing and transfer (first run)
Three rounds ABC/BCA/CAB, 1024×768 same-origin iframe, prior functional runs warmed browser cache, before worker installation. No CPU/network throttling controlled; remote Chrome hardware not characterized. Startup is navigation start to post-initial-render JS mark (not first meaningful paint); load is navigation load end; synchronous click/dispatch/render time, two-rAF interval and sampled rAF callback cadence during repeated updates are proxies, not hardware input-to-photon or compositor FPS. Resource/Navigation Timing counts entries, not necessarily network requests. Medians across three samples:

| Metric | A | B | C |
|---|---:|---:|---:|
| Ready mark (ms) | 20.2 | 21.1 | 19.6 |
| Load (ms) | 23.2 | 22.9 | 21.4 |
| Observed transfer (bytes) | 0 | 0 | 0 |
| Encoded body (bytes) | 5905 | 6733 | 7070 |
| Decoded body (bytes) | 13776 | 15932 | 16572 |
| Resource/navigation entries | 5 | 7 | 8 |
| Synchronous handler (ms) | 0.4 | 0.4 | 0.3 |
| Two rAF callbacks (ms) | 33.1 | 33.3 | 33.4 |
| rAF gap median (ms) | 16.7 | 16.7 | 16.7 |
| Per-sample max gap median (ms) | 16.8 | 16.8 | 16.8 |

Sample-level data (ready/load ms; handler/two-rAF ms; median/max frame gap ms; >25ms gaps/total):
- A: 20.2/23.2; .4/33.1; 16.7/16.8; 0/40 · 19.2/20.6; .3/33.1; 16.7/16.8; 0/40 · 22/23.9; .5/33.4; 16.7/16.8; 0/40.
- B: 21.1/22.9; .4/33.3; 16.7/16.8; 0/40 · 16.5/20.3; .4/33.2; 16.7/16.8; 0/40 · 24.1/25.9; .4/33.3; 16.7/16.7; 0/40.
- C: 19.6/21.4; .3/33.2; 16.7/16.7; 0/40 · 28.8/30.6; 1.2/2032.9; 1016.5/1016.5; 1/1 · 19.2/20.8; .3/33.4; 16.7/16.8; 0/40.

All samples reported the same encoded/decoded/transfer sizes per mode as table; zero actual transfer reflects warm caching, not zero download cost. One C sample exhibited severe callback delay; the initial fixture placed its measured iframe below a lengthy results log, and it was necessary to scroll it into view during the run. Visibility throttling is plausible, not proven; retain outlier and do not claim uninterrupted animation or superiority. Benchmark UI adjusted to put scrollable result log below the live iframe and bring it into view for every sample, with bounded callback timeout. Evidence above remains first-run evidence rather than reclassifying it. C's additional encoded body relative to A was 1,165 bytes, relative to B 337 bytes; modest file cost in this fixture, not proof across larger scenes. Operator/Safari and actual disconnected launch pending. No formal accessibility, energy, long-duration/cold-network benchmarks or production tests.

### Follow-up after measurement screen correction
Follow-up fixture commit `f0d2e6c7d6d7b9ce55ab7d531e45c1f9ce5c34db`, Pages run 52162190310 succeeded. After E04 worker activation, revised measurement screen passed 152 functional checks again and all nine timing samples completed. Distinct cache-served run (encoded/decoded both equal source bytes, zero transfer; not pooled with first-run timings). Median ready A/B/C 14.8/16.8/18.1 ms; load 17.6/21.5/22.3 ms; handler .4/.5/.4 ms; two-rAF 33.3/33.2/33.5 ms; median frame gaps 16.7 ms. A had a 766.5 ms gap in one sample; C again had 1016.5 ms gap and 2032.7 ms two-rAF interval in a sample. Intermittent delays not eliminated, and not exclusive to animated mode; cannot establish cause or sustained smoothness. No physical device timing or offline disconnection claimed.
Sample-level data (ready/load ms; handler/two-rAF ms; median/max frame gap ms; >25ms gaps/total):
- A: 14.8/16.8; .8/33.3; 766.5/766.5; 1/1 · 17.2/21; .3/33.3; 16.7/16.8; 0/40 · 14/17.6; .4/33.1; 16.7/16.8; 0/40.
- B: 16.6/21.5; .5/33.6; 16.7/16.7; 0/40 · 18.6/23; .5/33.2; 16.7/16.8; 0/40 · 16.8/20.4; .3/33.2; 16.7/16.8; 0/40.
- C: 16.9/19; .4/33.1; 16.7/16.8; 0/40 · 18.1/22.8; .5/2032.7; 1016.5/1016.5; 1/1 · 18.2/22.3; .4/33.5; 16.7/16.7; 0/40.
All samples per mode: transfer 0; encoded/decoded 13776/15932/16572 bytes; navigation/resource entry count 5/7/8. Worker-generated local responses are not download measurements.

## Actual operator evaluation (2026-12-27)
Operator reported excellent responsiveness, working portrait and landscape, and everything tested functional in offline mode. C (animated hybrid) was by far preferred; with Reduce motion enabled, C looked exactly like B to the operator. Qualitative real-device operator evidence, not instrumented timing, measured frame rate or a formal accessibility audit. Exact device/browser version, disconnect/reopen sequence and individual offline actions were not separately enumerated. E04 initial operator evaluation is complete.

Research inference: use state-linked finite animation as a lightweight enhancement when it improves the experience; retain an equivalent static presentation, identical semantics and functional outcomes, and respect reduced-motion preference. C's static fallback is visually equivalent to B according to operator judgment. Do not mandate animation universally or infer smoothness across larger scenes; retain the recorded intermittent desktop timing anomalies. This strengthens Functional Visual Richness, Purpose-Adjusted Engagement and lightweight implementation; no new governing rule or production backport. E05 AI continuity (fresh-session reconstruction from approved identity record; fidelity and human intervention) is next.

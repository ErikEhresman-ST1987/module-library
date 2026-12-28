# UI-R08 E06 — Existing application modernization

Research fixture; not governing standards or a production redesign. Dec 27, 2026.

[Compare A and B](https://erikehresman-st1987.github.io/module-library/research/ui-lab/e06/) · [Browser verification](https://erikehresman-st1987.github.io/module-library/research/ui-lab/e06/verify.html).

## Source and scope

Frozen Personal Dashboard source: [index.html at d84c7d960355cd2e5ab711a09474b4fa6452df35](https://github.com/ErikEhresman-ST1987/personal-dashboard/blob/d84c7d960355cd2e5ab711a09474b4fa6452df35/index.html). Inspected actual CSS, Today's task list and upcoming attention collector. The current implementation has a narrow 620 px app, flat date-sorted attention queue at the top, daily spiritual/meal awareness panels, Today task editing and Coming Up slots. Selected a bounded sample including Today (10 slots), Coming Up (5), Congregation (4), simple daily and meal awareness. Same synthetic data and shared mechanics in both presentations: fixed Dec 28 2026 10:30 AM sample clock; inclusive 14-day attention horizon; date/time urgency, exclude blank/undated/completed items; source navigation, edit, check, hide completed, confirmed clear/reset, awareness checks; isolated state shared across A/B. No actual operator data imported.

 A is a source-grounded reconstruction, not the complete existing app or pixel-identical clone. B keeps the calm paper/green identity, places current/overdue work first, groups future work by time window and uses available tablet width; narrow widths provide a forward-look jump. Same source controls and mechanics, no direct completion from attention. Omitted production recurrence, source visibility preferences, complete spiritual configuration, congregation subtasks, other tabs, backups, dynamic clock, theme and PWA/offline arrangements. No production source, storage, governing standards, or previous fixtures changed.

## Evidence and evaluation

- Node `node test.cjs`: 255 model assertions passed. `node --check app.js` passed. 
- Browser harness `verify.html` checks same-origin synthetic state in four CSS viewports (1024×768, 768×1024, 375×667, 320×568), state switching/reload, source focus, edits, completion, cancel/clear/reset, awareness and horizontal overflow. Local Chromium launch failed because its executable is missing. Deployed cloud Chrome harness: 100 browser assertions passed across the four CSS viewport sizes, with synthetic storage, DOM-generated events and mocked confirmation responses (not physical touch or native dialog testing). Live comparison opened and B visually inspected at desktop width. Pages build and deployment succeeded for commit `cdfb65f1489ada528e961ac55c75c3382d5f53a7` ([run 52211114006](https://github.com/ErikEhresman-ST1987/module-library/actions/runs/52211114006)). Operator comparison completed; see the real-device evidence below.
- Operator trial: compare quick understanding of what requires action, how far ahead you can see, how easily you find and edit the source, whether completed/unfinished work survives switch/reload, and portrait/landscape/narrow comfort. Reset sample only when desired. Report preference and tradeoffs; not a timed usability claim.
- Potential next proposal, not implemented: allow source-appropriate direct completion in the attention queue; requires separate approval and source semantics review. Evaluate presentation first.
- Research interpretation informed by the operator result below. Existing application modernization should preserve useful existing identity and functionality while questioning organization; consequential functional changes are proposed, not silently applied. No governing promotion.

## Operator evaluation — 2026-12-27

Operator reported: “B - modernized works better in every way. I tried portrait and landscape on both the phone ands iPad”. B is the clear preference for this bounded workflow. Physical phone and iPad were each tried in portrait and landscape. Browser/version, exact device models, individual task checklist coverage, persistence and offline sequences, and quantitative timings were not specified; do not infer a comprehensive physical functional regression or measured productivity improvement.

Research inference: modernization can materially improve the perceived experience without changing the underlying task mechanics. Reassess information hierarchy, organizational economy and use of available space together, retaining useful existing behavior and identity. Treat B's combined changes as one successful bundle, not evidence that any individual change exclusively caused preference. Use the same method on future existing-app modernization candidates, with separate approval for consequential functional changes. No production changes or governing promotion authorized. E06 operator comparison concluded; creative-workbench comparison remains proposed before R09.

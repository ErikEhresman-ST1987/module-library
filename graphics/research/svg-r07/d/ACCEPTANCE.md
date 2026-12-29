# SVG-R07d v0.1 — Operator benchmark observations

2026-12-28. Operator supplied screenshot of deployed page in Chrome on iPad. One observed run per mode/count; not three repetitions. Columns: mode, tiles, SVG bytes, gzip bytes, DOM nodes, insertion ms, two-frame elapsed ms, FPS, p95 frame interval ms.

| Mode | Tiles | Bytes | Gzip | Nodes | Insert | Two frames | FPS | p95 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Expanded | 4 | 169469 | 36324 | 1136 | 3 | 22 | 60 | 17 |
| Shared | 4 | 169601 | 36322 | 1140 | 3 | 35 | 60 | 17 |
| Expanded | 16 | 677865 | 145060 | 4538 | 7 | 45 | 60 | 17 |
| Shared | 16 | 170475 | 36391 | 1152 | 3 | 45 | 60 | 17 |
| Expanded | 32 | 1356093 | 290270 | 9074 | 16 | 63 | 60 | 17 |
| Shared | 32 | 171655 | 36486 | 1168 | 5 | 55 | 60 | 17 |
| Expanded | 64 | 2712549 | 580367 | 18146 | 15 | 66 | 60 | 17 |
| Shared | 64 | 174015 | 36668 | 1200 | 2 | 69 | 60 | 17 |

At 64 tiles shared groups reduce source 93.6%, gzip 93.7%, authored DOM nodes 93.4%. Insertion timing is a single noisy observation; two-frame latency did not consistently improve. All observed rAF cadence values 60 FPS, p95 17 ms. The viewport is scrollable and only a subset of tiles is visible; whole-world transform does not establish independent object animation or GPU paint cadence. Gzip is generated SVG compression, not measured network transfer. DOM counts exclude instantiated use shadow trees; no memory or GPU measurements. Chrome iPad evidence is not standalone Safari PWA acceptance.

Reusable guidance: preserve accepted rich geometry; namespace definition IDs and references; reuse complete variants with SVG use when repeated; use shared parts for genuine variation; measure compressed bytes separately and do not infer render cost from authored nodes. Next proposed increment: continuous scene with independently animated objects, fixed visible workload, repeated trials and Safari testing, before R08 consolidation.

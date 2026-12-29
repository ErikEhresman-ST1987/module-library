# SVG-R07e v0.1 — operator results

2026-12-28. iPad Chrome, operator screenshot and report: “Animations look smooth”. All ten recorded five-second runs show 60.0 FPS callback cadence and 17.0 ms p95 interval.

| Mode | Actors | SVG bytes | Gzip bytes | DOM | Build+insert ms | Two frames ms |
|---|---:|---:|---:|---:|---:|---:|
| Expanded |8|329764|49562|2815|5|22|
| Shared |8|114062|21605|1143|3|23|
| Shared |16|136778|22117|1590|3|22|
| Expanded |16|352480|50077|3262|5|24|
| Expanded |32|398096|51085|4159|8|29|
| Shared |32|182394|23118|2487|5|26|
| Shared |64|273538|25065|4278|7|33|
| Expanded |64|489240|53041|5950|7|32|
| Shared |64|273538|25065|4278|6|32|
| Shared |64|273538|25065|4278|7|35|

At 64 actors shared cottages reduce raw SVG by 44.1%, gzip by 52.7%, authored DOM by 28.1%. No observed cadence advantage; both modes reach measured 60 FPS. Only shared 64 has three repeats. Not GPU timings, actual network transfer, or a maximum capacity claim. Actors remain independent markup in both modes. Visible opaque actor backgrounds, overlap and stretched landscape make this a performance fixture, not production art. Physical Safari acceptance not established. Accept operator smoothness and resource evidence; consolidate into R08 AI construction guidance, retaining limitations. Preserve source fixtures.

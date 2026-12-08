# Programmatic pixel art — construction protocol v1.0
2026-12-07. Human-approved NG-B05 consolidation of accepted isolated NG-B01–04 research. Source-backed adaptable reference; not an independently tested runtime module. Subordinate to graphics routing and component admission contract.

## Select the method
Use for intentional retro aesthetics, not as a replacement for more defined SVG. Default candidate: hybrid integer geometry plus authored pixel details, 48×48 native pixels, 12 poses/s, Canvas 2D, independent cached frames. Explicit matrices useful for distinctive character silhouettes; procedural geometry alone when sufficient. 24/32px for intentionally coarse art; 64px for detail; 24fps when visually justified; 8fps only for deliberately stepped effects. These are flexible engineering defaults, not universal limits.

## Construction
1. Define identity, viewpoint, silhouette, palette, native dimensions, transparent background, anchor and target display footprint. Keep these stable across actions. Compare actual game size before adding detail.
2. Map compact character matrices to palette entries (transparent sentinel); or draw integer-aligned rectangles and scanline-filled polygons. Hybrid adds authored highlights, outlines and surface details. Avoid antialiased edges in native pixel art. Use normalized coordinates only if resolution changes are useful; round edges consistently and inspect narrow features.
3. Draw ordered layers: far parts, body/base, near parts, equipment and highlights. Parameterize palette and meaningful shape changes; preserve identity separately from action. Use deterministic inputs. Do not claim arbitrary interchangeable parts or independent image layers from ordered drawing operations.
4. Generate independent frames at action/configuration selection or prewarm as appropriate. Keep native dimensions and anchor constant. Define named actions, duration, loop/one-shot behavior and pose phase. Separate gameplay state from frame index. Test transitions, contacts, clipping and identity. Avoid live geometry regeneration every display frame when cached frames suffice.
5. Share frame caches by complete visual identity/configuration, resolution, action and sampling rate; include other inputs that affect pixels. Bound cache growth and release unused references. Use elapsed active time and frame index; pause without advancing, reset time reference on resume/visibility change. Respect reduced motion, including changes during runtime in production. Command-driven doors should follow game state, not automatically loop unless intended.
6. Draw with imageSmoothingEnabled=false when scaling Canvas images; CSS image-rendering:pixelated for displayed canvas. Prefer integer display scaling when practical; noninteger scaling can distort pixels. Keep world movement separate from local animation. Use representative scene workload and verify target device, responsive size, touch, state, save and gameplay regressions.

## Minimal adaptable source pattern
Illustrative extraction, not independently tested. See complete working fixtures below.
```js
function matrix(ctx, rows, palette) {
  rows.forEach((row,y)=>[...row].forEach((p,x)=>{
    if (palette[p]) { ctx.fillStyle=palette[p]; ctx.fillRect(x,y,1,1); }
  }));
}
function makeClip(size, count, drawPose) {
  return Array.from({length:count},(_,i)=>{
    const frame=document.createElement('canvas');
    frame.width=frame.height=size;
    const ctx=frame.getContext('2d');
    ctx.imageSmoothingEnabled=false;
    drawPose(ctx,i/count);
    return frame;
  });
}
function paintFrame(ctx,clip,elapsedMs,fps,x,y,w,h) {
  ctx.imageSmoothingEnabled=false;
  const i=Math.floor(elapsedMs*fps/1000)%clip.length;
  ctx.drawImage(clip[i],x,y,w,h);
}
```
Clear or redraw destination as appropriate. The sample loops only; one-shot completion, cache lifecycle and pause clock belong to target logic. For sprite sheet export, use existing workshop animation/export contracts; no export or adapter tested here.

## Working sources and evidence
- [NG-B01 matrices/geometry/hybrid](../research/ng-b/index.html): four subjects, 24px. Farmer matrix preferred; chicken, spacecraft and building hybrid preferred. User noted lower definition than SVG but useful in certain applications. A/B silhouettes differ; not controlled superiority.
- [NG-B02 resolution/layers](../research/ng-b/layers.html): 24/32/48/64px, three configurations per subject. Largest perceived gain 32→48; 64 best but modest further gain. Selected configurations and size switching verified; exhaustive variants not verified. Higher resolutions include extra details; 24px baseline differs from B01.
- [NG-B03 independent animation](../research/ng-b/animation.html): 48/64px, nominal 8/12/24fps, seven operator checks passed. 48/64 similar, 12 preferred, 12/24 similar, 8 noticeably inferior. Run is same gait 1.6× faster (actual cadence differs from label); idle static, maneuver side thruster, door automatic cycle. Fixed configurations; no export.
- [NG-B04 integrated scenes](../research/ng-b/integrated.html): two scenes, 48 instances, 18 unique clips, shared caches. Chrome, system reduced motion off, five seconds per condition, 301 rAF intervals each, median/p95 17ms throughout, 1204 total. Switching and pause/resume confirmed; integrated size toggle not explicitly confirmed, individual size passed B03. Simplified scenery and reused building geometry, no gameplay.
- [Full research record](../research/ng-b/README.md).

| Configuration | Cached frames | Theoretical raw RGBA KiB | Median/p95 ms |
|---|---:|---:|---:|
| 48px/12fps | 216 | 1944 | 17/17 |
| 48px/24fps | 432 | 3888 | 17/17 |
| 64px/12fps | 216 | 3456 | 17/17 |
| 64px/24fps | 432 | 6912 | 17/17 |

Raw RGBA estimate = unique cached frames × width × height × 4 bytes; excludes canvas overhead, scene buffers, duplication, compression and GPU representation. A uses 71.875% less theoretical raw storage than D. No measured memory or speed superiority. rAF intervals are browser scheduling samples, not direct GPU timing or guaranteed rendered FPS. Benchmark excludes cache generation, includes background redraw and sprite blits; no sustained battery/heap/GPU measurements, source/transfer size comparison, timed human effort comparison, sprite sheet export, or production regression. Reduced motion initial state handled in fixtures; dynamic preference changes not verified. No new dependency, editor or production changes.

## Improvement Record
2026-12-07 NG-B05: accepted isolated construction, layered variation, independent frames and integrated benchmark references admitted. Default 48px/12fps based on visual feedback and theoretical storage; user did not select a specific resolution in B03. Target verification required. No separately verified runtime extraction.

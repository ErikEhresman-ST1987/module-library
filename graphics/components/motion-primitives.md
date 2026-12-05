# Local motion primitives
Status: production-backed adaptable reference; standalone extraction not tested.
Source: [Native SVG/CSS production guide](../native-svg-css.md), accepted Idle World X03c-1 and G01.
Purpose: animate a local part without rebuilding artwork or changing gameplay. Apply to a named SVG group; set pivot in its actual coordinate system.
```css
.motion-spin { transform-origin:60px 35px; animation:component-spin 5s linear infinite; }
@keyframes component-spin { to { transform:rotate(360deg); } }
.wave-animate { transform-box:fill-box; transform-origin:center; animation:component-wave 4s ease-in-out infinite alternate; }
@keyframes component-wave { from { transform:translateX(-7px); opacity:.65; } to { transform:translateX(7px); opacity:1; } }
@media(prefers-reduced-motion:reduce) {
  .motion-spin,.wave-animate { animation:none; }
}
```
Adapt class/keyframe names, pivot, amplitude and duration. Use separate unfiltered moving geometry for waves. Other evidenced motion vocabulary: drill translation, dish rotation, hoist translation, lights opacity/dash offset. Do not animate the entire building when only a part moves. Stop inactive presentation where practical; bind visibility to actual state, not animation.
Improvement Record: replacing facility graphics previously removed motion; X03c-1 restored local animation and user accepted appearance. G01 isolated phone tests favored stationary displacement with separate motion. No standalone test, sustained performance or full production regression claimed. Verify actual motion, reduced motion, clipping, concurrent assets and state regression in target.

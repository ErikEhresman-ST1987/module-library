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

## Ambient activity composition — approved guidance, target evidence pending
Compose believable scenes with a small number of independent actors, not a new simulation. Reuse the existing local-motion vocabulary and [native composition](native-composition.md). Select activities by scene purpose:
- Continuous: water, working turbine, ventilation or flow. Bind operational motion to real game state.
- Intermittent: peck, glance, gesture, passing bird or short steam burst. Include genuine visual rest; use repeatable short action clips or keyframes with a neutral holding pose.
- Event-driven: arrival, door, machine start/stop. Trigger from the authoritative game event; preserve meaningful completion under reduced motion.
- Environmental: slow clouds or vegetation; use existing weather/lighting rules and omit inappropriate effects in vacuum.

Keep placement on an outer group and local movement on an inner group. Prefer transform/opacity and existing named actions over per-frame layout, geometry regeneration or animated filters. Separate filtered static artwork from moving unfiltered groups. Start with a few visible actors, varied durations and phase offsets; keep silhouettes and gameplay feedback readable. Do not make every actor move simultaneously or imply a gameplay event through decorative motion.

For a fixed scene seed and stable actor ID, derive bounded duration and phase once with the project's deterministic generator (or use authored constants). Keep cosmetic generation separate from gameplay RNG. Reuse those parameters while the scene is mounted; no random work every frame, timer per actor, catch-up burst or save-schema change. Decide explicitly whether to freeze phase while hidden or restart from the same authored/seeded phase on re-entry. Identical parameters imply identical intended motion schedules, not identical frame timing across devices.

Illustrative original CSS on an inner pivot group, not independently tested:
```css
.ambient-scene .ambient-gesture {
  animation: ml-ambient-gesture var(--period, 12s) ease-in-out
    var(--phase, 0s) infinite;
  transform-box: view-box;
  transform-origin: var(--pivot-x) var(--pivot-y);
}
@keyframes ml-ambient-gesture {
  0%, 65%, 100% { transform: rotate(0deg); }
  78% { transform: rotate(12deg); }
}
.ambient-scene[data-suspended="true"] .ambient-gesture {
  animation-play-state: paused;
}
@media (prefers-reduced-motion: reduce) {
  .ambient-scene .ambient-gesture { animation: none; }
}
```
Set explicit pivot values matching the SVG viewBox and a nonpositive phase delay within the period per instance. The resting portion is a visual choice; a repeating animation may still be processed by the browser. To eliminate avoidable work, use the existing scene lifecycle to pause/remove inactive or offscreen actors and stop decorative timers/rAF; use page visibility and, where justified, intersection observation. Resume only when scene, visibility and user motion preferences permit; clean up any observers/listeners on scene disposal. CSS play-state does not suspend transitions or SMIL: use the appropriate explicit lifecycle controls from [articulated motion](articulated-motion.md). Reduced motion must retain the correct meaningful state, not conceal it.

Examples to consider only when the game needs them: Gold & Fortune town gestures/travel, Little Field Farm animal/visitor activity, Space Enterprise docking/production movement, Haven's Reach station traffic. No automatic retrofit. Verify at game size, with interaction, representative simultaneous effects, scene switches, background/foreground, reduced motion and deterministic parameters. See [research sources and candidate gates](../AI-GRAPHICS-RESEARCH-PASS-2.md#approved-graphics-documentation-refinements-2026-12-18).

Improvement Record (2026-12-18): friction — continuous local loops are documented but there is no combined guidance for periods of rest and independent actors. Change — composition/timing/lifecycle recipe, not a runtime module. Evidence — existing X03c-1/G01/R03–R04 and published implementations/engine guidance; no fresh execution. Result — documentation refinement, runtime benefit **Not yet verified**. Limits — cadence, visual preference and energy/resource impact require representative device testing; idle keyframes alone do not prove reduced work.

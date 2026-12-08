# Native articulated 2D motion — construction protocol v1.0
Accepted isolated R05a–d research; consolidation approved 2026-12-07. Subordinate to graphics routing and component contract. Source-backed adaptable reference, not a separately verified runtime module.

## Select the method
- Default for complex characters, animals and machinery: continuous nested SVG groups with CSS transforms and named actions (B).
- Simple local pivots (A) when sufficient; do not add joints without visual value.
- Discrete poses (C) when stepped aesthetics or a specific frame workflow is justified. Tested C samples live CSS transforms; independent sprite sheets are a separate workflow.
- Automatic loops and command-driven actions are distinct. Doors and airlocks normally follow game state; automatic cycles are useful for demonstrations or appropriate machinery.

## Construction sequence
1. Establish target game size, viewBox, silhouette, ground/contact line and stable identity. Keep geometry and palette independent of action. Use a consistent coordinate system and local anchors.
2. Build parent/child groups at physical joints. Parent movement carries descendants; child movement adds local articulation. Paint far limbs behind body and near limbs in front when required. Inspect extreme poses for gaps, clipping and overlaps.
3. Assign explicit pivot coordinates in SVG user-space; use transform-box:view-box and transform-origin with coordinates matching the viewBox as in the tested fixtures. For nested transforms verify actual browser behavior. Namespace CSS and any SVG IDs when integrating repeated assets.
4. Define named actions and duration/phase, not independent arbitrary timers. Opposing limb phases and nested bends can create convincing motion. Use CSS keyframes for repeating actions; use controlled transitions or animation state for commands. Keep action state in game logic, not inferred from visual position. Preserve identity when changing actions.
5. Implement pause/resume and reduced motion. CSS animation-play-state pauses keyframes, not transitions. For command transitions implement explicit stop/freeze and resume or deterministic completion; verify interruption and reversal. Reduced motion should suppress nonessential loops while preserving meaningful state changes.
6. Verify at inspection and game sizes, actual target devices, representative repeated instances, action changes, loops, contact/occlusion, clipping, pause, reduced motion, touch controls, state persistence and gameplay regressions. Test actual production workload before claiming production acceptance.

## Small construction pattern
Adapt from the working advanced fixture, not a standalone tested extraction:
```html
<svg viewBox="0 0 160 140" class="rig" data-action="walk">
  <g class="upper" style="--x:74px;--y:80px">
    <path d="M74 80L73 102" stroke="#344b66" stroke-width="10" stroke-linecap="round"/>
    <g class="lower" style="--x:73px;--y:102px">
      <path d="M73 102L68 124" stroke="#344b66" stroke-width="10" stroke-linecap="round"/>
    </g>
  </g>
</svg>
```
```css
.rig g { transform-box:view-box; transform-origin:var(--x) var(--y); }
.rig[data-action="walk"] .upper { animation:rig-swing .9s ease-in-out infinite alternate; }
.rig[data-action="walk"] .lower { animation:rig-bend .9s ease-in-out infinite alternate; }
@keyframes rig-swing { from { transform:rotate(-18deg) } to { transform:rotate(18deg) } }
@keyframes rig-bend { from { transform:rotate(0) } to { transform:rotate(35deg) } }
.rig.paused g { animation-play-state:paused; }
@media(prefers-reduced-motion:reduce) { .rig g { animation:none!important; } }
```
The complete fixtures provide opposite phases, robot hierarchy, gripper, wheel rotation, suspension and door commands. Do not infer inverse kinematics, physical gait or collision support.

## Working source and evidence
- [R05a basic pivots](../research/r05/index.html): human, chicken, robot, vehicle, door; 8/8 operator checks passed.
- [R05b advanced actions](../research/r05/advanced.html): 8/8 passed; operator preferred smoother and more interesting advanced movement. Door manual commands intentional. Run is faster gait; chicken neck retains original pivot; door uses horizontal scale illusion. Global pause does not pause door transition; use Stop in fixture.
- [R05c benchmark](../research/r05/benchmark.html): 50 mounted assets per condition, five seconds, Chrome, system reduced motion off. A paused 301 intervals; A active/B paused/B active 300 each. All median/p95 17 ms. Stop/resume confirmed. Advanced automatic door cycle used for benchmark.
- [R05d comparison](../research/r05/frames.html): 50 visible assets per condition, A/B/C at nominal C 12 and 24 fps; six conditions each 300 intervals, median/p95 17 ms. Pause/resume confirmed. Operator liked B and C equally, perceived no difference. B default is engineering choice because tested C adds sampling machinery without perceived benefit. C uses 50 hidden live pose sources in benchmark, not standalone frames. 8 fps not benchmarked; A chicken pecks while B/C walk.
- [Full research record](../research/r05/README.md).

## Limits
Frame intervals are requestAnimationFrame samples, not direct GPU cost or guaranteed rendered FPS. Offscreen optimization may apply. No heap, battery, sustained performance, independent sprite-sheet playback, byte-size comparison, full anchor/occlusion audit or production regression established. No new dependencies, editor or game changes. Adapt source and verify locally; do not claim extracted snippet independently tested.

## Improvement Record
2026-12-07 R05e: admitted accepted isolated research and working source references; advanced continuous default, simple and discrete alternatives. No runtime extraction promoted as independently verified. Future refinements require bounded evidence and target verification.

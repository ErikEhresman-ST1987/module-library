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

## Production extension — object-constrained independent arms (Gold & Fortune G02d)
Use when two hands must follow a moving tool or crate and nested free rotations produce fused arms. This complements, not replaces, R05 continuous nested joints. Source: [accepted scenes.js](https://github.com/ErikEhresman-ST1987/idle-world/blob/e4e4ee7f7b9054555b45a8683705b437a1fce7bf/games/gold-and-fortune/scenes.js), blob 694c9549a1306185465b5433c2d495fda0ce0b9d. Operator accepted G02d on 2026-12-08 after device play.

### Adaptable source excerpt
The following is the actual pose/grip/chain excerpt, scoped inside employmentScene(kind). Coordinates are worker-local SVG units, positive y downward, facing right. kind is wood, fence, deliver or unload. Returns shoulder/elbow/hand arrays; far length 25 each, near 29 each. These dimensions and grips are project-specific, not universal anatomy.
```js
const frames=48,duration=kind==='wood'?1.3:kind==='fence'?.75:kind==='deliver'?3:1.6;
const poses=Array.from({length:frames+1},(_,i)=>{
 const t=i/frames,w=(1-Math.cos(t*Math.PI*2))/2;
 if(kind==='wood'){const a=-1.8+2.0*w;return {x:24+13*w,y:7+17*w,a}}
 if(kind==='fence')return {x:27+8*w,y:8+13*w,a:-1.3+1.2*w};
 return {x:25+8*w,y:23-14*w,a:0};
});
const grip=(p,far)=>{if(kind==='wood'||kind==='fence'){if(kind==='fence'&&far)return [29,29];const d=far?15:3;return [p.x+Math.cos(p.a)*d,p.y+Math.sin(p.a)*d]}return [p.x+(far?15:-3),p.y+(far?-8:12)]};
const chain=(p,far)=>{const s=far?[10,7]:[-10,9],h=grip(p,far),dx=h[0]-s[0],dy=h[1]-s[1],d=Math.hypot(dx,dy),l=far?25:29,m=far?25:29;if(d>l+m||d<.01)throw Error('Unreachable grip');const q=(l*l-m*m+d*d)/(2*d),z=Math.sqrt(Math.max(0,l*l-q*q)),sign=1;return [s,[s[0]+dx*q/d-dy*z/d*sign,s[1]+dy*q/d+dx*z/d*sign],h]};
```
Render each segment as its own stroked path; sample d values at the same 49 phases as tool translate/rotate and hand cx/cy. Use SVG animate and animateTransform with matching duration and repeatCount. Paint far arm, torso, tool, near arm in that order. Source uses rounded endpoints and contrasting sleeve colors. Fence far hand has a fixed target; carrying targets are authored offsets, not collision-derived contacts. Keep gameplay timer independent of animation. For new rigs check both triangle bounds (including unequal lengths), zero distance, continuity, elbow branch and mirrored facing; the source assumes equal segment lengths and right-facing targets. Do not blindly use sign=1 for mirrored or different actions. SMIL reduced-motion and pause behavior need explicit target handling; CSS pause alone does not stop SMIL.

### Improvement record
- G02/G02b: generic shared arm pivot, then detailed grouped two-arm assembly. Operator found arms fused in unloading/chopping; failed articulation despite improved scenery.
- G02c: independent two-bone chains and shared grip/tool phase, far arm behind torso. Nine scene checks passed; operator accepted right arm but far elbow appeared upside down in delivery. Opposite bend signs were anatomically inappropriate for this pose.
- G02d: both branches use +1 in this right-facing coordinate system. Nine scene comparisons passed, five non-job scenes identical and only far-arm paths changed in four job scenes. Operator reported all looks good and approved. Verified in source project, not standalone browser module.
- Consolidation: 392 sampled chain length checks passed on the extracted source (four actions × 49 phases × two arms). No new browser render, continuous interpolation accuracy, exact surface contact, mirrored rig, performance, pause or reduced-motion verification. Inspect extreme and intermediate poses on target device; mathematical reachability alone is insufficient. Do not promote this excerpt as a universal animation engine.

## Economical scene actors
For small background actors, consult [economical background characters](../modular-characters.md#economical-background-characters--candidate-pattern) and [ambient activity composition](motion-primitives.md#ambient-activity-composition--approved-guidance-target-evidence-pending). These are selection/reuse refinements, not replacements for R05 B or the accepted G02d object-constrained technique. Shared symbols and simplified rigs remain candidates pending matched target verification.

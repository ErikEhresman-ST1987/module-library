# UI Design Research — working record

Status: R01–R02 operator accepted 2026-12-27; research, not governing standards or verified production modules. Final documentation structure deferred. No automatic retrofit of existing apps.

## Purpose
Develop our own principle-driven UI methodology and reusable foundations, informed but not dictated by external standards. Reuse engineering while individualizing experience. Three levels: universal foundation, application-family foundation, individual application identity. Favor lightweight, adaptable, touch-friendly implementation and real-device evaluation. Avoid rigid command lists and generic AI aesthetics.

## Approved roadmap
R01 universal design foundations; R02 interaction/navigation; R03 utilities/productivity; R04 creative workspaces; R05 game interfaces; R06 visual identity/art direction; R07 lightweight implementation; R08 comparative experiments; R09 consolidation. Experiment throughout. Application families: single-purpose utilities, personal productivity, organizational management, creative tools, casual/idle simulation, strategy, adventure/exploration, puzzle/relaxation.

## R01 — accepted candidate principles
- Attention Priority: semantic P1 focus, P2 context, P3 supporting, P4 peripheral; priorities can change with context.
- Composition Before Components: choose spatial organization for activity before selecting controls. Initial patterns: card grid, structured list, workspace, single-focus, scene-centered, dashboard; combine when appropriate.
- Typographic Roles: display, heading, body, control, data, annotation; adapt appearance while preserving responsibility and readability.
- Semantic Color Independence: distinguish identity, structural and semantic color layers; status meaning remains clear with non-color cues.
- Material-Based Identity: optional surface treatments (shape, edge, texture, light, depth) independent of behavior/data; potential CSS/SVG material library.
- Purpose-Adjusted Density: compact, balanced or spacious according to activity, device, comparison and touch needs; simplicity is not emptiness.
- Behavioral Consistency with Visual Independence: preserve predictable controls, feedback, error handling and accessibility; vary composition, typography, materials and thematic language.

Provisional Purpose-Driven Interface Composition (PDIC): purpose → attention → composition → identity → components → adaptation → evaluation. A flexible reasoning method, not a mandatory checklist. Complements Goal Box and existing principles v3.5.

## Evidence and limits
Operator accepted all R01 principles and direction. Illustrative chat mockups explored planner hierarchy, six layout patterns, typography, palette switching, SVG materials and density. Not standalone Safari-tested, accessibility-audited or production-verified. References for further research: https://www.nngroup.com/articles/principles-visual-design/ ; https://www.nngroup.com/articles/ten-usability-heuristics/ ; https://developer.apple.com/design/human-interface-guidelines/ ; https://www.w3.org/TR/WCAG22/ . Distinguish external research, our synthesis, isolated experiments and verified project results.

Next: R03 utilities and productivity. Preserve approved findings here as research progresses; decide final specialist documentation and governing changes at R09 with operator approval.

## R02 — accepted candidate principles
- Object-Centered Interaction: directly manipulate the subject when practical; separate commands when precision, discoverability or accessibility benefits.
- Activity-Shaped Navigation: select navigation according to relationships among activities and objects, not code structure. Patterns: parallel tabs, sidebar, hierarchy, hub/spoke, spatial, contextual, sequential.
- Context Preservation: retain location, selection, surrounding information and unfinished work when acting.
- Situational Relevance: prioritize available actions according to state; distinguish primary, alternative, conditional, unavailable and consequential actions without removing meaningful choice.
- Proportional Feedback: intrinsic change, local acknowledgment, attention signal, protective interruption; match intensity to significance.
- Forgiving Interaction: prefer recoverable routine actions over unnecessary confirmation; protect irreversible actions; distinguish accidental UI errors from intentional gameplay consequences.
- Relevant Visibility: keep essential and frequent information/actions visible; disclose secondary complexity without concealment or needless navigation.
- Preserve Meaningful Effort: remove obstruction, not the meaningful work, creativity, discovery or gameplay itself.
- Physical Interaction Awareness: touch-first where appropriate; consider target spacing, reach, occlusion, orientation, gesture conflicts, discoverability and alternatives to hover.

R02 operator accepted 2026-12-27. Illustrative experiments: direct crop interaction, county context inspector, state-aware flight controls, undo and expandable production details. Not independently device-tested or accessibility-audited. Candidate component families: navigation shells, context inspectors, state-aware actions, feedback, recovery, expandable details, touch controls. No commitment to implement all.

## Consolidation and modernization — approved direction
The final foundation must serve both new development and selective modernization of existing applications. Consolidate overlapping principles continuously into coherent judgment-oriented guidance, not an accumulating mandatory checklist. Preserve practical examples and implementation recipes separately where useful. For existing apps, understand the approved experience and actual workflow, inspect existing interface and code, identify friction and visual weaknesses, protect established user value, data integrity and recovery checkpoints; actively identify beneficial changes to existing behavior, workflows, mechanics, data structures or architecture; explicitly propose their benefits, tradeoffs and scope for operator approval; implement in bounded increments, verify regressions and real-device experience. Do not automatically retrofit or rewrite apps. Preserve value, not necessarily implementation: existing behavior is not immune from redesign. UI/UX research may reveal opportunities for substantial functional improvement; do not artificially restrict proposals to presentation-only changes. Retain reliable engineering where useful, not at the expense of the intended experience. Modernization requires project-specific authorization. R08 should include a comparative existing-app modernization experiment as well as new-design experiments; final documentation should support both routes. Distinguish research acceptance from verified production evidence.

## AI-directed, human-guided methodology — operator requirement
Final resources are primarily AI-facing operational knowledge, not a human design textbook. Principles guide flexible design judgment; explicit methodology guides AI execution. Define terms, applicability, decision criteria, exceptions, evidence requirements, and consultation triggers clearly enough to avoid ambiguous instructions. Do not turn principles into rigid visual prescriptions.

AI should first retrieve the Goal Box, continuity, existing decisions, actual workflows and implementation as applicable. Identify unresolved intentions or subjective choices that materially affect design. Ask focused, plain-language questions about desired feel, intended experience, priorities, density, interaction style and tradeoffs only when needed; do not repeat known questions or require humans to specify technical design details. Offer contrasting examples or interactive prototypes when words are insufficient. Translate responses into explicit design decisions and record approved direction in project-owned continuity. Make routine reversible technical decisions autonomously, state material assumptions, and seek approval for consequential or unresolved subjective choices. Verify engineering independently and obtain human experiential evaluation on actual devices. Apply to both new applications and modernization, including proposals to improve underlying behavior. Do not infer approval from silence or force an exhaustive questionnaire. Integrate this requirement throughout R03–R09; final AI-facing structure and consultation mechanism remain research candidates pending validation.

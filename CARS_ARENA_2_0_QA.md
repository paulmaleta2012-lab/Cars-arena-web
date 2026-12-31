# Cars Arena 2.0 — QA and iteration report

## Review model

The project uses four separated reviewer roles. They are structured code-review and test perspectives executed within the available development session; they are **not** four independent agents running continuously in the background.

### 1. Code Architect

Responsibilities: startup path, renderer dependency, code syntax, UI references, event handlers, configuration consistency, browser storage and maintainability.

Checks performed:
- The inline JavaScript parses with the V8 JavaScript parser.
- Babylon.js is pinned to version 9.40.0.
- 10 car definitions and 10 unique mode IDs are present.
- All 71 JavaScript `$(...)` UI references resolve to existing DOM IDs.
- All 12 `data-action` values have a matching action handler.
- Startup self-checks run on load and store a compact result in localStorage.

Status: **source-level checks passed**. Full runtime behavior still needs browser/device validation.

### 2. Art Director

Responsibilities: genuine 3D renderer, vehicle silhouettes, materials, lighting, shadows, scale, camera, map composition, readable UI and visual feedback.

Source review:
- The game uses Babylon.js Engine and a 3D scene, not a pseudo-3D 2D world renderer.
- Vehicle models are assembled from 3D meshes. Special silhouettes exist for the tank, buggy, formula car, van, hover car, muscle car and drift/GT forms.
- PBR materials, fog, hemispheric and directional lights, shadow generation, a follow-style chase camera, procedural buildings, street lights, construction assets, gates, pads and rings are present.
- The minimap is a 2D HUD overlay; the actual driving world is 3D.
- The garage is a constructed 3D showroom with a turntable, floor rings, wall/ceiling light bars, side displays and point lights.
- City dressing includes multi-face building windows, street signage and side avenues; Dozer includes a detailed industrial crane, scaffolds, stacked tires, flashing sirens/beacons and dust.

Status: **architecture present; visual polish is not signed off**. A real rendered screenshot review on desktop and Samsung mobile was not available in this session. Procedural geometry is still prototype-grade.

### 3. Gameplay Director

Responsibilities: mode identity, objective clarity, pace, drift handling, mode-specific skill tuning, bot behavior, challenge and reward feedback.

Source review:
- Ten separate mode configurations are present.
- City Escape uses pursuing police units and gradually escalates the count.
- Drift District has a dedicated drift scoring loop and open plaza layout.
- Dozer Run uses a wide, constant-speed wall with construction hazards, traction surfaces, boost strips and jump pads.
- Money Job and Relay Heist use pickups followed by a delivery-zone objective.
- Checkpoint Rush uses checkpoint gates.
- Bumper Arena uses arena movement and pursuing bot cars.
- Active abilities are adapted by mode; the two optional extras can be toggled.

Status: **core loops present, not yet proven fun**. No human hands-on play session or measured player telemetry was performed. Convoy Guard and Stunt Lab require another deeper balancing pass.

### 4. Bug Hunter

Responsibilities: syntax faults, dead UI links, invalid mode IDs, delivery/respawn edge cases, touch input, error reporting, renderer loss and audio cleanup.

Checks and fixes:
- Fixed a literal newline escape that had broken JavaScript syntax; parser rerun passed.
- Added a falling-tile timer and a missing-floor failure check to Drop Arena.
- Added jump touch control and separated keyboard handbrake from jump.
- Added delivery completion rather than finishing Money Job/Relay Heist immediately on pickup.
- Added open-area steering bounds for city/drift modes and separate Bumper Arena movement.
- Added garage/player scene handoff cleanup and motor-audio fade on event end.
- Added runtime error, unhandled Promise rejection and WebGL context-loss diagnostics.
- Added a startup self-check for car count, mode count, IDs and mode descriptions.

Status: **source-level bug checks passed**. Real device-specific collision, performance, touch and audio bugs may still remain.

## Iteration log

The following are real implementation/review passes performed in this session. This is not a claim that 30 complete autonomous cycles or five hours of background work occurred.

1. Babylon.js 3D foundation and procedural garage/car meshes.
2. Ten mode entry points and world-specific environment generation.
3. Touch controls, jump button, mode objectives and pickup/delivery flow.
4. Fixed startup JavaScript syntax discovered by parser validation.
5. Improved mode-specific speed, ability variants, drop-floor handling and Bumper Arena movement.
6. Added start/runtime/WebGL diagnostics, engine audio and audio fade.
7. Added mode-specific car trait variations and safe transition between showroom and race scenes.
8. Added optional Slipstream Surge and Clean Landing Bonus.
9. Pinned Babylon.js 9.40.0 and revalidated DOM references, action routes, car and mode counts, and JavaScript syntax.
10. Added original procedural ambient synth loop and a music setting.
11. Added showroom rotation, jump-gated stunt rings and convoy-attacker bot behavior.
12. Reworked the in-game QA runner to 30 distinct car/mode/steering scenarios, each checked by all four review roles (120 assertions total).
13. Added a 3D garage showroom, richer city/industrial props, cranes, animated police light bars, Dozer beacons/dust and a missing dash clamp helper.
11. Added showroom rotation, jump-gated stunt rings and convoy-attacker bot behavior.

## In-game 30-scenario QA runner

The main menu has a `4× QA-PRÜFUNG` action. It runs **30 distinct scenarios** by cycling through all 10 cars, 10 modes and nine steering inputs with alternating brake conditions. For every scenario, four separate QA roles check the relevant state:

- **Code Architect:** engine/scene availability, ten unique car definitions, complete active/passive abilities, valid 10-entry mode skill map and known ability kinds.
- **Art Director:** constructs and disposes a real Babylon.js model for the selected vehicle, then checks mesh count, material setup and shadow generation.
- **Gameplay Designer:** checks mode-specific skill mapping and tests that the drift lateral direction agrees with the steering direction for the generated input sample.
- **Bug Hunter:** checks update function presence, finite simulated coordinates, valid cooldown range and current player/police coordinates when a race is active.

One run therefore produces up to **120 deterministic assertions (30 scenarios × 4 roles)**. The result is displayed in the diagnostic panel, can be copied, and is saved to local browser storage.

This is not 30 complete play sessions, not 30 iterations of code modification, and not four independent autonomous LLM agents. The art test verifies that meshes can be generated; it does not judge the beauty of the rendered scene. The gameplay test checks deterministic rules; it cannot judge subjective fun.

## Final source-level verification

The original 36-assertion source-level QA run passed **36/36** before the latest garage/industrial changes. The JavaScript parser was rerun after every subsequent code commit, including the final clamp fix. The 30-scenario in-game QA runner is included for a full runtime pass on the target browser, but its results have not been executed in this session. This covered engine loading configuration, 10 car and 10 mode definitions, mode objectives, ability variants, delivery conditions, jump controls, local-save wiring, diagnostics, and DOM/action-handler references. This does not substitute for visual browser or hands-on device tests.

## Iteration 13 — showroom and environment art

- Built a complete 3D garage room with lit turntable, floor rings, display panels, support pillars and rim/key lighting.
- Added more detailed city storefront/building faces, street signage, side avenues and industrial scenery including a procedural tower crane, tire stacks, scaffolding, flashing police lights, animated Dozer beacons and dust.
- The 3D world remains procedurally modelled and still needs real screenshot/device visual review.

## Iteration 14 — guided tutorial and career path

- Replaced the tutorial's one-click time-trial launch with four guided steps: steering, active ability, jump/landing and three checkpoints. Completion is saved only after the final step.
- Added four reputation-unlocked career events with distinct crews, districts and mode assignments: Neon Vultures, Quarry Kings, Skybreak and Afterglow.
- Added local progress normalization for older saved settings and progression objects.

## Iteration 15 — objective-based event results

- Win status now depends on the objective for each mode, not merely on the round ending. Timeouts without enough checkpoints, rings, deliveries or eliminations are losses.
- Added an explicit missing helper check for the dash ability's coordinate clamp.
- Revalidated JavaScript syntax after these changes.

## Not verified

- Actual browser/WebGL visual output was not screenshot-tested in this session.
- The game was not personally played on the user's Android phone, and the in-game 120-assertion runner was not executed here because this session did not have a live Babylon.js browser runtime. The runner is available from the main menu for an in-browser check.
- Real remote multiplayer is not implemented.
- Human fun, control comfort, fair difficulty and mode replay value need user playtesting.
- CDN availability and mobile GPU performance may vary by device/network.


## Iteration 12 — driving, police feints and Dozer presentation

Changes added after the initial 11 prototype passes:

- **Code Architect:** Added a dedicated touch drift toggle while preserving keyboard F handbrake; added explicit per-vehicle/per-mode ability tables; the inline JavaScript parses after the changes.
- **Graphics Reviewer:** Replaced the flat Dozer wall block with an assembled 3D demolition machine: wide steel blade, alternating hazard stripes, crawler tracks, rollers, cab glass, armor and headlights. Added side avenues in City Escape for more than one route choice.
- **Gameplay Designer:** Drift now uses separate target-slip values for normal steering and handbrake input. Grip abilities reduce target slip. Vehicle abilities are mapped per car and mode; examples include Wraith decoy in City, Smoke Combo in Drift, Titan's Dozer buffer and Mammoth pickup magnet.
- **Bug Hunter:** Police units can lock onto a projected fake route for a short window. Police contact checks the player's jump height so a properly cleared jump does not count as a hit. Dozer impact can consume a limited wall buffer where equipped. Pickup magnet attraction now moves nearby pickups toward the player.

### Embedded 30-cycle QA runner

The main menu exposes a QA runner with four named review suites: Code Architect, Graphics Reviewer, Gameplay Designer and Bug Hunter. One run executes 30 distinct car/mode/steering scenarios, and all four roles inspect each scenario, producing up to 120 deterministic assertions. The report lists failed assertions, appears in the diagnostic panel, can be copied, and is saved locally.

This is a deterministic in-game test runner, not four independent autonomous LLM agents. Its graphics suite verifies scene/mesh structure, not subjective visual quality. It does not replace real browser testing or human playtesting.

### Source validation for this iteration

- JavaScript parser: passed after the 2.0.0 changes.
- The latest index.html was fetched back from GitHub after commit and matched the committed file.
- The GitHub Pages workflow for the main gameplay commit completed successfully; a later pickup/grip commit triggers a further deployment.
- Not yet verified in this session: full rendered appearance, actual sound on the user's Samsung phone, touch comfort, 60 FPS, true fun/replay value and real multiplayer.


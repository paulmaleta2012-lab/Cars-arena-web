# Cars Arena 2.0 — Handover

**Status:** playable development prototype; real Android device playtest still required.  
**Play:** https://paulmaleta2012-lab.github.io/Cars-arena-web/?v=20  
**Repository:** https://github.com/paulmaleta2012-lab/Cars-arena-web  
**Complete source + documentation archive:** https://github.com/paulmaleta2012-lab/Cars-arena-web/archive/refs/heads/main.zip

## Project identity
Keep the Cars Arena premise: ten distinct vehicles with active/passive abilities, several very different arcade car modes, a Garage, and Money Job's core loop. The ten current vehicles are RAPTOR, TITAN, VOLT, BADGER, APEX, WRAITH, MAMMOTH, PHANTOM, BRUISER and COMET.

The ten modes are Drop Arena, City Escape, Drift District, Dozer Run, Money Job, Checkpoint Rush, Convoy Guard, Stunt Lab, Bumper Arena and Relay Heist. These are development prototypes, not finished commercial-quality levels.

## Technical basis
- Single HTML entry file served by GitHub Pages.
- Babylon.js 9.40.0 through a version-pinned CDN script.
- Genuine Babylon.js 3D scene, procedural meshes, PBR materials, lighting, fog, shadows and chase camera.
- Local browser storage for options/progress.
- Auto-acceleration with drag steering, keyboard support, and touch action buttons.
- Runtime diagnostics report load and browser errors. No application server is deployed.

## Changes in this iteration
- Dedicated DRIFT/SLIDE touch toggle; steering and slide state are separate, so no simultaneous two-finger gesture is required.
- Revised drift response: normal steering and handbrake have different target-slip values; active Grip effects reduce desired slide angle.
- City police prediction and pursuit lock. Wraith projects a hologram on a false route; pursuing police can commit to that location briefly before reacquiring the player's predicted line.
- Police contact uses player height separation so a clean jump above a police vehicle is not counted as a hit.
- Replaced the flat Dozer wall primitive with a wide multi-part 3D demolition machine: blade, hazard stripes, crawler tracks, rollers, cab, windshield, armor and headlights.
- Dozer wall pressure is tuned to 31.5 world units per second; a suitable vehicle ability can consume a limited one-hit wall buffer.
- Explicit per-car/per-mode ability matrix. Examples: Wraith decoy in City, smoke combo in Drift, Titan buffer in Dozer, Mammoth pickup magnet.
- Magnetic pickup attraction now physically pulls nearby pickups toward the player.
- City Escape has additional side avenues and lane markings for more route choices.
- Main menu exposes four review suites repeated 30 times per run: Code Architect, Graphics Reviewer, Gameplay Designer and Bug Hunter. One run produces 120 deterministic assertions.

## Four additional add-ons
**Graphics 1:** Multi-part Dozer model with blade, crawler tracks, rollers, cab and warning lights.  
**Graphics 2:** Additional City side avenues with visible lane dashes and more route choice.  
**Gameplay 1:** Mammoth/magnet ability pulls nearby pickups toward the car.  
**Gameplay 2:** Limited one-hit Dozer wall buffer for the matching vehicle ability.

## Four QA roles and how to interpret them
- **Code Architect:** startup, source syntax, scene setup, car/mode data and UI action wiring.
- **Graphics Reviewer:** verifies Babylon scene/mesh structure, vehicle definitions, lights and shadow infrastructure. This is not a subjective screenshot review.
- **Gameplay Designer:** checks distinct mode definitions and vehicle ability mappings. It cannot feel the controls.
- **Bug Hunter:** checks finite game state, police state, collision rules and mode-specific edge cases.

These are structured QA roles/suites, not four separate autonomous AI agents. The 30-cycle runner repeats deterministic assertions; it does not simulate 30 complete human play sessions or replace real playtesting.

## Checks completed
- Inline JavaScript passed the V8 syntax parser after the gameplay changes.
- Updated source was fetched back from GitHub after commit; the retrieved file matched the committed content.
- The GitHub Actions workflow for the main gameplay commit completed successfully; later pickup/grip and documentation commits triggered further deployment runs.
- Source assertions confirmed the Drift toggle, fakeout, airborne police separation, 3D Dozer model, wall buffer, ability matrix and QA runner are present.

## Known limitations
- No full rendered screenshot comparison or live human play session on the Samsung phone was performed in this development session.
- 3D assets are procedural and stylized prototypes, not imported production-grade art assets.
- FPS and thermal behavior on the target phone still need profiling.
- Fun, difficulty and touch comfort require player feedback.
- Online Lobby is only a local preview; actual network multiplayer requires a server.
- Babylon.js is loaded from a CDN, so the first start requires an internet connection.

## Next playtest priorities
1. Drift District: test speed, controlled angle, grip recovery and the new SLIDE toggle.
2. City Escape: test the hologram feint, police commit window, alternate avenues and jumping over police.
3. Dozer Run: test each vehicle against the 3D wall, pressure speed, obstacle collisions, slippery surfaces and the one-hit buffer.
4. Money Job: test the pickup magnet and delivery flow without changing the liked core loop.
5. Check menu, engine, drift, impact, police and Dozer sounds on the actual device.

## Roadmap
- Balance all ten vehicles against every mode from actual runs.
- Add more animated 3D environment detail, improved car suspension/wheel motion, tire marks, smoke, debris and surface-specific effects.
- Give City Escape more unique intersections, shortcuts, moving traffic and better police teamwork.
- Extend Convoy Guard, Stunt Lab and Relay Heist into fully developed missions.
- Profile and optimize Babylon rendering for the target Android phone.
- Only after mobile play feels right, plan server-backed multiplayer and the separate Java Android port.

## Release rule
Every update must preserve the user's core game requirements, include the requested browser link and a full source/roadmap handover, and add exactly two graphics-focused and two gameplay-focused extras. Name those extras explicitly.

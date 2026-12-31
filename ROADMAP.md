# Cars Arena 2.0 — Roadmap

## Current 3D foundation
- Babylon.js 9.40.0, single-file static browser build.
- Ten distinct procedural 3D car silhouettes and garage.
- Ten selectable mode prototypes, with different mode goals and a car/mode ability matrix.
- Touch-first steering with auto-acceleration; separate Jump, Ability and Drift/Slide inputs.
- City police feint hologram and pursuit escalation.
- Full-width 3D Dozer machine, construction hazards, traction surfaces and limited buffer skill.
- Drift slip model, combo scoring and mode-specific grip/slide skills.
- Four in-game review suites, each repeated 30 times per QA run (120 assertions).

## Next player-led test pass
1. Test the Drift/Slide toggle on the Samsung phone: steering sensitivity, initiation, angle control, recovery and holding long curves.
2. City Escape: bait a police unit into the projected fake route, then cut into a side avenue; verify jump separation and pursuit escalation.
3. Dozer Run: test each car class, wall pressure, blade width, obstacle readability and whether the one-hit buffer is fair rather than a free win.
4. Money Job: verify Mammoth pickup magnet flow and delivery objective; preserve the mode's core loop.
5. Check menu/garage sound, jump, impacts, drift squeal, police feedback and Dozer rumble on device speakers/headphones.

## Engineering follow-up
- Tune car speed, grip, mass and ability effect duration from real runs, not arbitrary stat increases.
- Add more varied street blocks and readable alternate routes in City Escape.
- Add track surface materials, road markings, tire trails, dust, smoke, debris and landing effects.
- Improve animation rigs and wheel/track motion; add suspension and body lean.
- Add better AI tactics and bot personalities for Survival/Bumper/Convoy.
- Complete mission scripting and balancing for Convoy Guard, Stunt Lab and Relay Heist.
- Profile Babylon.js draw calls, shadows, render scale, memory and FPS on target Android hardware.
- Only after mobile performance is acceptable, consider a real online server (five cars maximum, bots fill empty seats) and the separate Java Android port.

## Release/QA rules
- Each build should include the browser link, complete source archive, handover, QA report and roadmap.
- Keep four distinct review roles (Code Architect, Graphics Reviewer, Gameplay Designer, Bug Hunter). They are structured test/review suites, not autonomous background AI agents.
- Repeat real improve/test passes as the active development session permits; do not claim five hours of background work or invented test passes.
- For future update add-ons, include exactly two new graphics-focused and two new gameplay-focused ideas, name them in the handover, and keep the user's core game requirements authoritative.

## Known limitations
- All modes remain prototypes until the user plays them and confirms the controls/feel.
- The in-game 30-cycle QA runner tests deterministic source/scene/game-rule integrity; it does not judge whether the game is fun or visually beautiful.
- The online room is still a local preview only; no live networking server is deployed.
- Babylon.js is loaded from a CDN, so the first start requires an internet connection.

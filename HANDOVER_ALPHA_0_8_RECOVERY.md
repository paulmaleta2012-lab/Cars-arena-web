# Cars Arena — Alpha 0.8 Recovery Handover

**Branch:** `alpha-0.8-drop-recovery`  
**Basis:** public 3D Alpha 0.7 Quality Foundation  
**Public Alpha 0.7 remains the release build until this recovery branch passes CI.**

## Why this recovery exists

The Android screenshots and user report identified several regressions: the tutorial practice route could appear stuck, the Drop mode no longer felt like the earlier forward-driving survival game, bot behaviour was passive or nonsensical, and pickups/obstacles did not line up with the visible car body.

## Explicitly requested fixes

- Drop Arena has directional heading and forward travel again. Steering changes heading instead of only sliding sideways.
- Drop bots use separate behaviour roles and choose safe tiles; they no longer all make the same direct pursuit move.
- A bot standing on a collapsing tile is eliminated, and the survival round can end when the rivals are gone.
- Tutorial practice records both steering directions, jump, ability and three pickups, then ends with an explicit result after 30 seconds. It must not remain in an endless test drive.
- Tutorial camera moves closer to the car so the vehicle and road remain visible.
- Pickup and obstacle checks use the oriented vehicle footprint plus the object's radius instead of a center-to-center circle alone.

## Four additional features

**Graphics 1 — Hex warning rim:** the edge around a tile pulses while it is about to collapse, making the hazard easier to read.

**Graphics 2 — Per-mode art atlas:** a 12-panel illustrated scene atlas supplies distinct menu artwork for the ten modes, coach and Raptor garage card. This is an SVG illustration atlas, not the separately generated AI raster atlas.

**Gameplay 1 — Four Drop bot roles:** hunter, flanker, survivor and pickup opportunist score safe-tile choices differently instead of sharing one simple pursuit rule.

**Gameplay 2 — Collapse elimination chain:** a tile collapse can eliminate every bot on it; eliminations feed the round result rather than allowing a bot to continue on a missing tile.

## Automated runtime tests added

- Drop Arena moves both longitudinally and laterally, and a bot is eliminated when its tile collapses.
- Tutorial practice starts, records all required tasks, collects all three test pickups and exits to the result screen.
- A package can be collected by the car body footprint without pixel-perfect center overlap.
- The scene-art atlas must load in Chromium and replace the old mode-card placeholders.

## Honest limits

- These Playwright tests must pass on the current recovery commit before release.
- The tests do not replace a real Samsung/Android test, FPS and thermal profiling, or a subjective gameplay review.
- A green browser test does not prove that all ten games are fun or that every mission can be won.
- The AI-generated raster sprite sheet is available as a separate source asset but is not yet integrated into this GitHub branch. The current menu art atlas is SVG, and must not be described as AI-generated raster art.
- The static GitHub Pages deployment still has no real multiplayer server or cloud save. Five-slot bot-fill is architecture, not live online multiplayer.

## Release gate

Do not replace Alpha 0.7 on the public link until the new Chromium/Playwright tests complete successfully on the exact candidate commit. Then recheck the deployed Pages URL and do a real-device test on the target Samsung phone.

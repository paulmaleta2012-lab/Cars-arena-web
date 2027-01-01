# Cars Arena — Alpha 0.8 Recovery QA

**Branch:** `alpha-0.8-drop-recovery`  
**Status:** Candidate; not a release claim.

## New checks

1. **Drop Arena driving:** confirms the player's position changes in both X and Z while steering.
2. **Drop tile collapse:** confirms an AI car on a collapsing tile is removed and a fallen tile is recorded.
3. **Tutorial completion:** checks tutorial camera, movement task flags, jump, ability, three pickups and the timed result transition.
4. **Pickup footprint:** checks that a package can be collected when the oriented car body overlaps it, even when the car center is outside the pickup radius.
5. **Scene artwork:** checks the atlas is fetched and applied to mode-card illustrations.

## Existing baseline checks

The Alpha 0.7 baseline previously had 7/7 Playwright tests passing on the main branch. That result applies only to the 0.7 commit and is not evidence that these new 0.8 tests pass.

## Still required

- Green GitHub Actions run on the exact recovery commit.
- Full objective success/fail paths across all ten modes.
- Actual Android/Samsung browser and touch test.
- FPS, memory, GPU and temperature profiling.
- Visual review of screenshots at mobile and desktop sizes.
- Subjective gameplay/balance review after runtime behaviour is stable.
- Separate work for genuine server multiplayer and cloud saves.

# Cars Arena 2.0 — game and technical design

## Direction

Cars Arena 2.0 is a fresh 3D rebuild of the same identity: ten distinct cars with active/passive abilities, an arcade collection of car minigames, a garage, career/story framing, a tutorial and an eventual online mode.

Visual target: a stylized premium arcade racer. Strong silhouettes, strong environmental art direction, clear contrast, vehicle-readable camera, speed feedback, smoke/particles and consistent material response. Avoid photorealism as a requirement; focus on visual coherence and satisfying driving response.

## Technical structure

- Babylon.js 9.40.0 with WebGL through Babylon Engine.
- 3D car and world meshes are procedurally created.
- PBR materials, directional/hemispheric/point lights, fog, shadow map, chase camera, adaptive hardware scaling, animated police sirens, Dozer warning beacons and dust.
- Touch-first input: auto-accelerate, drag to steer, separate jump and ability buttons. Keyboard support: WASD/arrows, Space jump, F handbrake, Shift ability.
- Local progression and settings use versioned browser storage keys.
- Diagnostic panel reports runtime errors, promise failures and WebGL context loss.

The current implementation is a single static HTML application for GitHub Pages. The 30-scenario QA runner checks four review roles across 30 car/mode/steering scenarios (up to 120 assertions); it is a deterministic in-game test harness, not a set of independent AI agents or 30 code-rewrite loops. The project should be modularized into separate TypeScript modules and a build pipeline in a later engineering pass.

## Vehicles

| Vehicle | Silhouette / role | Active ability concept | Passive |
|---|---|---|---|
| Raptor | Lightweight scout | Vector Burst | Corner Sense |
| Titan | Tracked armored heavy | Bulwark Pulse | Heavy Frame |
| Volt | Electric sprinter | Volt Overdrive | Quick Charge |
| Badger | Rally buggy | Dirt Kick | Rally Setup |
| Apex | Formula prototype | Apex Snap | Downforce |
| Wraith | Drift coupe | Smoke Screen | Angle Keeper |
| Mammoth | Utility hauler | Cargo Surge | Secure Load |
| Phantom | Hover experiment | Phase Glide | Mag Lev |
| Bruiser | Muscle coupe | Torque Slam | Launch Control |
| Comet | Aero GT | Comet Lift | Clean Air |

Mode contexts adapt the ability effect. The garage currently shows role, basic stats, active ability and passive trait. Visual models are procedural prototypes and need artist-quality detailing later.

## Modes

1. **Drop Arena** — survive on tiles that begin falling after contact; missing floor causes a loss.
2. **City Escape** — drive through a city grid while police units escalate and anticipate the player's line.
3. **Drift District** — score controlled slides in an open drift area with apex marks, gates and combo windows.
4. **Dozer Run** — stay ahead of a wide, constant-speed industrial wall; use barriers, pipes, mud, oil, boost strips and ramps.
5. **Money Job** — collect cash bundles and drive to the delivery zone.
6. **Checkpoint Rush** — drive through sequential gates against the timer.
7. **Convoy Guard** — keep the convoy safe while navigating its route.
8. **Stunt Lab** — collect trick-ring targets and use jump mechanics.
9. **Bumper Arena** — arena movement; push rivals out of the platform.
10. **Relay Heist** — collect relay packages and deliver them at the drop zone.

All ten modes are early core loops. Their level design, bot quality, scoring balance and distinctive feedback are not yet final.

## Optional extras

- **Slipstream Surge** — an optional small boost and score award when driving in the wake of a nearby bot.
- **Clean Landing Bonus** — an optional speed/score reward after a clean landing.

Both can be disabled independently in Settings.

## Story / career

Intro: the old street league has fractured into four districts controlled by rival crews. The player starts as an unknown rookie and builds reputation by completing events. Four reputation gates currently unlock First Impression (Neon Vultures, City Escape), Concrete Crown (Quarry Kings, Dozer Run), Skyline Run (Skybreak, Stunt Lab), and Last Light (Afterglow, Drift District). The current build has this first career path and reputation save, but not branching cutscenes or dialogue choices.

## Tutorial

The driving academy runs a guided four-step exercise: steering input, active ability, jump/landing, then three checkpoint gates. Step prompts change in the HUD; ability/jump actions advance the lesson; completion is saved locally. Voice guidance and advanced lessons remain future work.

## Online

Current Online Lobby is a local preview with a five-slot display. It demonstrates the previous design constraint that rooms contain no more than five cars and empty seats are filled with bots. **There is no deployed WebSocket server; do not call this live multiplayer.** A real implementation needs an authoritative room server, matchmaking, reconnect, latency handling, and synchronized car/mode state.


## Iteration 12 — input, ability and pursuit decisions

The Drift District input now exposes a touch DRIFT/SLIDE toggle. It is not a two-finger gesture: steering remains a drag, and the slide state is switched with a separate tap. The physics uses distinct target slip for normal steer and handbrake, with active Grip effects reducing the desired angle.

The active-ability adapter matrix is now explicit for all ten vehicle indices and ten modes. In the five core modes, examples include:
- City Escape: Raptor lane dash, Titan contact shield, Volt nitro, Badger grip, Apex line bonus, Wraith decoy, Mammoth pickup magnet, Phantom phase, Bruiser ram, Comet hop.
- Drift: Raptor snap slide, Titan stability, Volt combo nitro, Badger grip, Apex score/boost, Wraith smoke combo, Mammoth heavy line, Phantom hover slide, Bruiser torque slide, Comet downforce.
- Dozer: Raptor dash, Titan wall buffer, Volt nitro, Badger terrain grip, Apex hop, Wraith/Phantom phase, Mammoth/Bruiser ram, Comet hop.

The City Escape decoy is a separate 3D hologram. Police units lock onto the decoy's projected route for a short commit window before reacquiring the player's predicted line. Police contact is ignored while the player is sufficiently airborne. The Dozer is now a multi-part 3D demolition machine with a blade, tracks, rollers, cab, armor and lights rather than a single orange wall primitive.

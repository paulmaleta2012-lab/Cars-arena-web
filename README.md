# Cars Arena 2.0 — Babylon.js 3D rebuild

**Status: early playable 3D prototype / development build.** This is a new 3D foundation for the existing Cars Arena idea. It is not a finished production game yet.

## Play

- GitHub Pages: https://paulmaleta2012-lab.github.io/Cars-arena-web/?v=20
- Repository: https://github.com/paulmaleta2012-lab/Cars-arena-web

## Technology

- Babylon.js 9.40.0, loaded from a version-pinned browser bundle.
- WebGL renderer via Babylon.js Engine.
- Procedurally generated 3D vehicles and environment meshes, PBR materials, fog, directional and hemispheric lighting, shadow generation, chase camera and 3D collision/gameplay logic.
- Static GitHub Pages deployment. No application server is currently deployed.
- Local browser storage for progression and options.

## Controls

**Touch:** drag on the left/main play area to steer; auto-acceleration is on. Use JUMP and ABILITY when available. Drift District also has a dedicated DRIFT/SLIDE toggle; it is only shown in that mode. Switch it with a tap, then steer with one finger. Jump is hidden where it has no use. No simultaneous two-finger gesture is required.

**Keyboard:** A/D or arrow keys to steer, Space to jump in compatible modes, F to handbrake, Shift to activate the selected car ability. W/S controls movement in Bumper Arena.

## Included game content

- 10 procedural 3D vehicle silhouettes: Raptor, Titan, Volt, Badger, Apex, Wraith, Mammoth, Phantom, Bruiser and Comet.
- Garage with car-by-car stats, active ability and passive trait, set inside a 3D showroom with turntable, neon rings, display screens, columns and lighting.
- Career/story introduction: Rise of the Underground, with four reputation-unlocked crew missions across Downtown, the Industrial Zone, Rooftops and Harbor.
- Guided four-step driving academy: steering, active ability, jump/landing and checkpoint driving. Completion is saved after all steps.
- Ten selectable mode prototypes: Drop Arena, City Escape, Drift District, Dozer Run, Money Job, Checkpoint Rush, Convoy Guard, Stunt Lab, Bumper Arena and Relay Heist.
- Per-mode handling and active-ability variants.
- Two optional gameplay extras in Settings: Slipstream Surge and Clean Landing Bonus.
- Synthesized sound effects, generated ambient music, adaptive engine tone, animated police sirens, Dozer warning beacons/dust and a copyable startup/runtime diagnostic report.
- A 30-scenario QA runner: 30 different car/mode/steering combinations checked by four named QA roles (up to 120 deterministic assertions); the runner is available from the main menu and saves a copyable report.

## Important limitations (read before testing)

- **Online multiplayer is not live yet.** The Online Lobby currently demonstrates a local five-slot room preview with bot-filled slots. This static GitHub Pages build has no WebSocket game server and does not connect real remote players. The UI labels this as a local preview.
- The story has an introductory narrative and four reputation-unlocked crew missions, but no branching dialogue or full cinematic cutscenes yet.
- The tutorial has four guided steps and saves completion after the checkpoint exercise. Voice guidance and more advanced driving lessons are not implemented yet.
- All ten modes have an entry point and core objective logic, but several are early prototypes and need further playtesting, balancing, level design and unique feedback. In particular Convoy Guard, Stunt Lab and Relay Heist need deeper mission scripting.
- Vehicle and environment meshes are generated procedurally. They are genuine Babylon.js 3D objects, but they are not yet detailed production assets or imported artist-made models.
- The build has passed source-level syntax and configuration checks. It has **not** been validated by a full human playtest on the user's Samsung phone in this session. No claim is made that the game is already polished or guaranteed fun.
- Babylon.js is loaded from a CDN, so the first start requires an internet connection.

## Development and QA

See:
- [CARS_ARENA_2_0_DESIGN.md](CARS_ARENA_2_0_DESIGN.md) — architecture and mode intentions.
- [CARS_ARENA_2_0_QA.md](CARS_ARENA_2_0_QA.md) — four QA reviewer roles, actual checks, findings and limitations.

The four reviewers are structured QA roles used for separate inspections, not four continuously autonomous AI processes. Do not interpret a checklist pass as a subjective playtest.

- City Escape has a projected 3D fakeout hologram: police can commit to the false route briefly; clean jumps use a vertical-separation check.
- Dozer Run uses a broad 3D demolition machine with a full-width blade, tracks and lights, plus a limited one-hit wall buffer for the matching vehicle ability.
- Drift Park has a touch-friendly DRIFT/SLIDE toggle and speed-aware lateral-slip control.
- Active abilities are adapted per vehicle and per mode; examples include Wraith's police hologram in City, smoke/combo utility in Drift, Titan's Dozer buffer and Mammoth's pickup magnet.
- An in-menu QA runner repeats four review suites 30 times each (120 deterministic assertions per run).

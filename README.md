# Cars Arena Web 0.6

Mobile browser version based on Cars Arena 3.1 reference controls and arena loop.

## Version 0.6 changes

- Reworked AI routing: Easy roams safely, Normal uses spaced orbit slots without intentional ramming, Hard performs rare timed attacks from a gap instead of permanently chasing the player, Mixed combines classes.
- Added oriented vehicle collision checks and position separation to reduce cars overlapping or ghosting through each other.
- Drift now scores points, builds a combo and grants a short reward boost.
- Added a continuous arena-edge rail and aligned beacon towers with the rounded arena boundary.

## Four additions in 0.6

**Visual**
1. Continuous perimeter barrier with pulse edge lights.
2. Small sparks on physical car contact.

**Gameplay (optional, off by default)**
1. Clean near-pass bonus.
2. Crystal-chain boost.

## Controls

- Drag horizontally to steer.
- Short tap jumps.
- SHOCK pushes nearby opponents away.

The entry page loads the compressed game from the nine `game06-0*.txt` parts.

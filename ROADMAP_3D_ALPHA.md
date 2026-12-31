# Cars Arena — 3D Alpha Roadmap

## Phase 1 — 3D-Unterbau und Lesbarkeit (umgesetzt in der Alpha)
- Separate Babylon.js/WebGL-Seite neben dem bisherigen Underground-Build.
- 3D-Fahrzeug-Meshes, Räder, Karosserie, Stadtblock-Geometrie, Tore, Arena- und Baustellenobjekte.
- Licht, Schatten, Fog und Neon-Akzente.
- Responsives HUD mit getrennter Missionszeile und Touch-Leiste.
- Zehn Modi und zehn Fahrzeugprofile.
- Garage, Shop, Credits, Upgrades, Tutorial und lokale Speicherung.
- Prozeduraler Motor-Sound und Ereignis-SFX.

## Phase 2 — Spielgefühl und Modusqualität (nächste Priorität)
- Alle zehn Modi auf dem Zielgerät durchspielen.
- Fahrphysik und Lenksensitivität anhand von echten Runs abstimmen.
- Police-KI: besseres Verhalten an Kreuzungen, Teamverhalten, alternative Routen und lesbare Verfolgungsphasen.
- Dozer-Druck und Hindernisse fair, aber fordernd balancieren.
- Bumper-Arena mit robustem Kollisions-/Push-System und nachvollziehbaren Trefferreaktionen.
- Konvoi, Liefer- und Relay-Aufgaben mit klarer Rückmeldung und fairen Zeitfenstern.
- Schwierigkeit, Belohnungen und Modusfreischaltung abstimmen.

## Phase 3 — Polished 3D, Animation und Sound
- Handmodellierte bzw. lizenzierte GLB-Fahrzeuge und Umgebungsassets.
- Fahrwerkbewegung, Karosserie-Neigung, Lenkwinkel und Rad-/Ketten-Animation.
- Reifenabrieb, Driftspuren, Rauch, Staub, Funken und Landepartikel.
- Hochwertige Motor-, Reifen-, Crash- und Umgebungs-Sounds.
- Mehr Lichtvariation, Materialqualität, Texturen und klare visuelle Hierarchie.
- Mobile FPS-Profiling und adaptive Renderqualität.

## Phase 4 — Karriere und Multiplayer
- Fahrzeugwerte und Skills in einer Modus-Balance-Matrix testen.
- Shop, Upgrades, Belohnungen und Freischaltungen langfristig ausbalancieren.
- Cloud-Speicherung und Account-Fortschritt separat planen.
- Echte Online-Räume, Netzwerksynchronisation und Matchmaking benötigen einen Backend-Server.
- Ziel: maximal fünf Fahrzeuge pro Raum, Bots füllen freie Plätze.

## Release-Regeln
- Vor jedem Live-Update JavaScript-/HTML-Checks durchführen.
- Die vier Review-Rollen getrennt dokumentieren: Code Architect, Graphics Reviewer, Gameplay Designer, Bug Hunter.
- Statische Tests nicht als echte Spielrunden ausgeben.
- Genau zwei neue Grafik- und zwei neue Gameplay-Add-ons pro Update, separat benennen.
- Die bisherige Underground Edition als funktionierenden Rückfallstand behalten.

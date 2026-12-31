# Cars Arena — 3D Alpha 0.3 Developer Roadmap

## Phase 1 — echter 3D-Unterbau und Menüstruktur (umgesetzt)
- Separate Babylon.js/WebGL-Seite neben der alten Underground Edition.
- Mesh-basierte 3D-Fahrzeuge, Arena, Stadt, Tore, Rampen, Power-ups und Lichtsystem.
- Eigene Showroom-Szene.
- Erhöhte FollowCamera im Fahrspiel.
- Hauptmenü in eigene Bereiche aufgeteilt: Spielmodi, Garage, Karriere/Shop, Tutorial.
- Eigene Modus-Auswahlseite mit Kurz-Karten und ausgewähltem Missionsziel.
- Credits-Anzeige im Menü.

## Phase 2 — Tutorial, Audio und Entwickler-Testmodus (umgesetzt in 0.3)
- Rudi als freundlicher Charakter führt durch drei nacheinander eingeblendete Sprechblasen.
- Tutorial erklärt Links/Rechts, Auto-Gas, Hop, Skills/Cooldowns, Credits, Siege, Shop und Modusfreischaltung.
- Button-Sounds und Spiel-SFX sind immer aktiv.
- Hintergrundmusik hat einen eigenen AN/AUS-Schalter.
- Alle zehn Minigames sind im Entwickler-Build frei.
- Test-Siege werden in `testWins` getrennt von Release-Siegen in `wins` geführt.
- Release-Freischaltung bleibt als `DEV_UNLOCK_ALL=false` erhalten.

## Phase 3 — Fahrzeuge, Fahrphysik und Arena (umgesetzt als erster Pass, muss manuell getestet werden)
- Zehn klar unterschiedliche 3D-Fahrzeugaufbauten: Sportwagen, Pulse-Hypercar, Heavy-SUV, Rally-SUV, Hypercar, Stealth-Wedge, Buggy, Drift-Coupé, EV/Holo-Modell und Ketten-Tank.
- Garage hat einen größeren Modell-Sichtbereich und eine zurückgesetzte Kamera, damit Fahrzeuge nicht vom Panel verdeckt werden sollen.
- Drop Arena erhält deutlich stärkere Seitwärtsbewegung, höhere Sprünge und schnelleres Tile-Warn-/Einsturzfenster.
- Bumper Arena bleibt separat abgestimmt; das Straßen-Fahrgefühl wird nicht global verändert.

## Phase 4 — nächster Fokus: echter Gerätetest und Gameplay-Balance
1. Garage auf dem Samsung-Gerät testen und Sichtbarkeit aller zehn Modelle bestätigen.
2. Die neue Kamera-/Showroom-Framing-Einstellung feinjustieren.
3. Drop Arena mit mehreren Runs prüfen: Seitwärtsreaktion, Sprunghöhe, Tile-Fairness und Arena-Grenzen.
4. Straße, Bumper, Drift und übrige Modi einzeln testen, ohne alle Physikwerte global zu ändern.
5. Polizei-KI, Rivalen-KI und Rempler-Verhalten verbessern.
6. Power-up-Sammelzonen und Spawnpositionen pro Modus balancieren.
7. Fahrwerk-, Rad-, Drift-, Sprung- und Landungsanimationen ergänzen.

## Phase 5 — Produktionsgrafik und Sound
- Handmodellierte bzw. lizenzierte GLB-Fahrzeuge und Umgebungsassets.
- PBR-Materialien, bessere Reifen, Scheiben, Scheinwerfer, Lack und Oberflächen.
- Fahrwerkbewegung, Rad-/Ketten-Animation, Driftspuren, Rauch, Staub und Funken.
- Professionelle Motor-, Reifen-, Crash- und Umgebungs-Sounds.
- Ausgearbeiteter Hintergrund-Soundtrack mit eigener Musiksteuerung.
- Mobile FPS-/Temperaturprofiling und adaptive Renderqualität.

## Phase 6 — Release-Karriere und Multiplayer
- Vor Release `DEV_UNLOCK_ALL=false` setzen.
- Test-Siege bleiben von der Release-Karriere getrennt.
- Release-Modi nach 0, 1, 2, 4, 6, 8, 10, 12, 15 und 18 Karrieresiegen freischalten.
- Echte Online-Räume, Netzwerksynchronisation und Matchmaking erfordern Backend-Server.
- Ziel: maximal fünf Fahrzeuge pro Raum, Bots füllen freie Plätze.

## Vier Add-ons in Version 0.3
**Grafik**
1. Distinct Vehicle Silhouettes — zehn unterschiedliche Fahrzeug-Architekturen und Proportionen.
2. Rudi Coach Interface — Charakterillustration und animierte Sprechblasen als geführtes Tutorial.

**Gameplay**
1. Developer Open Garage — alle zehn Modi frei testen, ohne die Release-Karriere vorwegzunehmen.
2. Drop Arena Turbo Movement — schnelleres seitliches Umsetzen, höherer Hop und kürzeres Tile-Warnfenster.

## Release-Regeln
- Vor jedem Update JavaScript-/HTML-Checks durchführen.
- Die vier Review-Rollen getrennt dokumentieren: Code Architect, Graphics Reviewer, Gameplay Designer, Bug Hunter.
- Statische Tests nicht als echte Spielrunden ausgeben.
- Genau zwei neue Grafik- und zwei neue Gameplay-Add-ons pro Update, separat benennen.
- Preview-Link, vollständigen Quellcode, ZIP-Archiv, Übergabe, QA-Bericht und Roadmap bei jeder Änderung aktualisieren.
- Die Underground Edition als Rückfallstand behalten.

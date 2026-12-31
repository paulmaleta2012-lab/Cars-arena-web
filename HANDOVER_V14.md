# Cars Arena Web 1.4 – Übergabe

Direkt spielen: https://paulmaleta2012-lab.github.io/Cars-arena-web/?v=14

## Projektstand
- HTML5 Canvas + JavaScript + Web Audio API.
- Hauptquelle `game.js`, eigenständiger Browser-Einstieg `index.html`.
- `build_single_file.py` setzt den Hauptcode in die HTML-Datei ein.
- `build_web_publish.py` kopiert die vollständige HTML-Datei nach `web_publish/index.html`.
- Keine externen Payload-Dateien oder Loader-Fetches.

## Menü / Garage / Setup
- Home: nur SPIELEN, GARAGE und TON.
- Garage: nur die Fahrzeug-Galerie, ein Auto gleichzeitig, Pfeile, aktive/passive Fähigkeit und Werte.
- Setup: separates Menü für Modus, KI-Schwierigkeit und Extras.
- Sound-Schalter im Home, Garage und Spiel.

## Fahrzeuge
Zehn individuell gerenderte Low-Poly-Meshes: BLITZ, VORTEX, BASTION, FROST, NOVA, PHANTOM, RAPTOR, COMET, ECHO, TITAN.
- BASTION: Panzerketten und Turm.
- RAPTOR: große Offroad-Reifen, erhöhter Aufbau und Rammbügel.
- TITAN: Schwerlast-Truck mit sechs Rädern.
- Alle aktiven Fähigkeiten: 10 s Cooldown.
- Passives: Impuls-Panzerung, Turbo-Kern, Kettenpanzer, Eislinien-Grip, Puls-Resonanz, Phasenhaut, Rammbügel, Schwebedüsen, Holo-Projektor, Magnetkern.

## Steuerung
Mobile: automatischer Vortrieb, horizontaler Ein-Finger-Drag lenkt, kurzes Tippen springt. Rückwärts- und vertikale Gasgeste sowie Handbremse-Zweitaste sind entfernt. Drift Park erzeugt den Drift automatisch aus dem Lenken.

Desktop: A/D oder Pfeiltasten zum Lenken, W/↑ für zusätzliches Tempo, Space zum Springen.

## Modi
- SURVIVAL: bestehende Eis-Arena.
- CITY ESCAPE: offene Stadt, Polizeiradar, drei Verfolger, Intercept-/Landepunkt-KI. Sprunghöhe wird bei der Kollision berücksichtigt; Sprünge haben Erholungszeit.
- DOZER CHASE: Industriepark, acht abwechselnde Schikanen, vergrößerter Bulldozer, enger dynamischer Abstand.
- DRIFT PARK: Serpentinen, Bäume, Drift-Zonen, acht Tore, automatische Driftphysik, Kombo und Gate-Boost.

## Vier neue Add-ons
Grafik:
1. Volumetrische Werkstattlichter und rotierende/reflektierende Plattform.
2. Regen- und Nassasphalt-Overlay für City Escape und Drift Park.

Gameplay:
1. Clean-Line-Kombo (+240 alle drei sauberen Drift-Gates).
2. Kurzzeitiger Exit-Boost nach einem erfolgreichen Drift-Gate.

## QA
Chromium/Playwright, 393×873, Touch:
- 44 Checks bestanden, 0 Browser-JavaScript-Fehler.
- Garage/Setup-Navigation, 10 Fahrzeugmodelle, Garage-Canvas und Ton-Schalter bestanden.
- AudioContext nach Nutzeraktion: running.
- Alle zehn Fähigkeiten: exakt 10 Sekunden Cooldown; Echo-Passivdauer 6,5 Sekunden.
- Drift: 322 Punkte und Gate 1; Streckenmittelpunkt-Range 26,98.
- Dozer: Startabstand 14, nach 8 s ca. 7,25.
- Polizei: Sprungkontakt vermeidet Treffer, Bodenkollision zählt.
- Zweiter Pointer überschreibt Ein-Finger-Steuerung nicht.

## Grenzen / nächste Schritte
Automatisierte Smoke-Tests sind kein kompletter Balance-Durchlauf. Echter Samsung-Handytest ist erforderlich. Garage ist ein projizierter Low-Poly-Mesh-Renderer auf Canvas 2D, kein WebGL. Multiplayer mit maximal fünf Fahrzeugen und Android-Port in Java sind spätere Ziele.

# Cars Arena Web 1.4

**Direkt spielen:** https://paulmaleta2012-lab.github.io/Cars-arena-web/?v=14

Mobile Browser-Rennspiel mit HTML5 Canvas, JavaScript und Web Audio API.

## Version 1.4

- Neues, aufgeräumtes Hauptmenü mit zusammenhängendem Sci-Fi-Werkstatt-Hintergrund.
- Separate Garage nur für Fahrzeugwahl; Modus, Schwierigkeit und Extras liegen im Setup.
- Zehn individuelle räumliche Low-Poly-Fahrzeugmodelle: Bastion-Panzer mit Ketten und Turm, Raptor-Offroader mit großen Reifen, Titan-Truck mit sechs Rädern.
- Aktive und passive Fähigkeit plus Topspeed, Handling und Gewicht werden je Auto angezeigt.
- Alle zehn aktiven Skills haben genau 10 Sekunden Abklingzeit.
- Sound-Schalter im Hauptmenü, in der Garage und im Spiel.
- Ein-Finger-Mobilsteuerung: automatisch vorwärts, horizontal ziehen zum Lenken, kurz tippen zum Springen. Kein Rückwärtsgang und keine zweite Handbrems-Taste.
- Drift Park mit Serpentinen und automatischem Seitenschlupf beim Lenken.
- Dozer Chase mit wechselnden engen Schikanen und großem Bulldozer, der dicht hinter dem Spieler bleibt.
- City Escape: Polizei zielt auf prognostizierte Landeposition; echte Sprunghöhe wird bei der Trefferprüfung berücksichtigt.
- Fehlerdiagnose mit Code, Ursache, Fundstelle und kopierbarem Bericht.

## Vier zusätzliche Add-ons in 1.4

**Grafik**
1. Volumetrische Werkstatt-Scheinwerfer und langsam rotierende, reflektierende Fahrzeugplattform.
2. Animierter Regen- und Nassasphalt-Effekt in City Escape und Drift Park.

**Gameplay**
1. Clean-Line-Kombo mit zusätzlichen 240 Punkten nach jedem dritten sauberen Drift-Gate.
2. Kurzzeitiger Vortriebs-Boost nach erfolgreichem Drift-Gate.

## Modi

- **SURVIVAL:** Eis-Hexagon-Arena mit KI und fallenden Feldern.
- **CITY ESCAPE:** offene Stadt, Polizeiverfolger, Radar, Hindernisse und Sprung-Ausweichmanöver.
- **DOZER CHASE:** Industriepark, acht Checkpoints, schmale Schikanen und Verfolger.
- **DRIFT PARK:** kurviger Park-Rundkurs, Bäume, Drift-Tore und Punkteserie.

## Build und QA

- Hauptquelle: `game.js`
- Vollständige Browser-Datei: `index.html`
- Pages-Datei: `web_publish/index.html`
- Build: `python build_single_file.py && node --check game.js && python build_web_publish.py`
- Tests: `python qa/qa_v14.py`

Die Garage nutzt projizierte Low-Poly-3D-Meshes auf Canvas 2D (Software-Renderer), noch keine WebGL-/Three.js-Engine. Automatisierte Smoke-Tests ersetzen keinen vollständigen Test auf einem echten Android-Handy.

Online-Multiplayer mit maximal fünf Fahrzeugen und der Android-Java-Port bleiben spätere Entwicklungsziele.

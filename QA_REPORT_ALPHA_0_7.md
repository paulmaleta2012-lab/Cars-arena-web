# Cars Arena — Alpha 0.7 Quality Foundation · QA-Bericht

**Getesteter Commit:** `bffead8c6aa55576c00bdc5417c3424db4ef3f05`  
**Branch:** `alpha-0.7-quality-foundation`  
**Workflow:** https://github.com/paulmaleta2012-lab/Cars-arena-web/actions/runs/53061757384  
**Artefakt:** https://github.com/paulmaleta2012-lab/Cars-arena-web/actions/runs/53061757384/artifacts/18369137948  
**Resultat:** <badge>7/7 Playwright-Tests bestanden</badge>

## Testumgebung
- GitHub Actions Ubuntu Runner.
- Playwright Test 1.66.1.
- Chromium Headless 161.0.8219.4.
- Viewport 390×844, Device Scale Factor 1.
- Ein Test-Worker, reproduzierbarer QA-Modus per `?qa=1`.
- Gesamte Playwright-Laufzeit: 51,6 Sekunden.

## Testergebnisse

| # | Browser-Test | Ergebnis | Was geprüft wurde |
|---:|---|---|---|
| 1 | Tutorial skip / WebGL showroom | PASS | Spielseite lädt, Babylon/WebGL-Engine, Showroom-Szene und aktive Kamera vorhanden; Tutorial kann übersprungen werden |
| 2 | Alle zehn Modi starten | PASS | Für DROP, CITY, DRIFT, DOZER, MONEY, CHECK, CONVOY, STUNT, BUMPER und RELAY entstehen Szene, aktive Kamera, Spielerfahrzeug und 3D-Meshes |
| 3 | Bumper Arena Physik | PASS | Vier Rivalen, getrennte Startplätze, kein automatisches Fahren, 2-Achsen-Bewegung und orientierte Karosserie-Kollision mit Trennung |
| 4 | City Escape Polizei | PASS | Straßen-Graph vorhanden, mehrstufige Routen, kurze Verfolgungsbewegung, kein Gebäude-Collider-Überlapp und Richtungs-Feint löst Decoy-Zustand aus |
| 5 | Modusziele initialisiert | PASS | Eigene Zielobjekte je Modus: Hex-Kacheln/Safe-Zone, City-Verkehr, Drift-Gates, Bulldozer/Hindernisse, fünf Lieferpakete plus Express-Paket, acht Checkpoints, Convoy, sechs Rampen/Air-Gates, Bumper-Rivalen, drei Relay-Kerne/Laser-Gates |
| 6 | Normale Fahrmodus-Kollision | PASS | Zwei absichtlich überlappende Fahrzeuge in DRIFT lösen orientierten Körperkontakt aus; massengewichtete Trennung lässt keine Überlappung zurück |
| 7 | Mobiles Modusmenü | PASS | Drei Kategorien, Modus-Unterseite und 390×844 Viewport ohne horizontalen Seitenüberlauf |

## Statische Codeprüfung
- Eingebettete JavaScript-Quellblöcke erfolgreich syntaktisch geparst.
- Keine doppelten HTML-IDs gefunden.
- Keine fehlenden statischen `$("id")`-UI-Referenzen gefunden.
- QA-Schnittstelle ist nur mit `?qa=1` sichtbar.

## Was die 7 Tests NICHT belegen
- Sie beweisen nicht, dass die zehn Modi über eine vollständige Runde Spaß machen.
- Sie spielen nicht alle zehn Missionen bis zum Sieg oder zur Niederlage durch.
- Sie beweisen kein ausgewogenes Balancing, keine gute Langzeit-KI und keine subjektive Spielqualität.
- Sie ersetzen keinen realen Samsung-/Android-Test.
- Es wurden keine FPS-, GPU-, Temperatur- oder Akkumessungen durchgeführt.
- Sie sind kein vollständiger visueller Asset-Abnahmetest.
- Sie testen keinen echten Online-Multiplayer und keine Cloud-Synchronisierung.

## Bekannte verbleibende Punkte
1. City Escape nutzt ein begrenztes Wegpunkt-/Kreuzungsraster, noch kein vollständiges dynamisches Navmesh.
2. Fahrzeug-Collider sind orientierte Rechtecke, keine vollständigen konvexen Hüllen jedes individuellen Modells.
3. Die übrigen acht Modi sind bislang stärker auf Start und Objekt-Initialisierung als auf vollständige Missionsdurchläufe geprüft.
4. Generated Rastergrafiken sind nicht vollständig in den Build eingebunden; die bestehenden Vektor-/SVG-Fallbacks bleiben aktiv.
5. Audio wurde im Browser-Smoke-Test nicht qualitativ bewertet.
6. Online-Server und Cloud-Save fehlen weiterhin.

## Nächster QA-Ausbau
- Für alle zehn Modi reproduzierbare Sieg-/Niederlagenpfade und Grenzfälle.
- längere City-Polizeiverfolgungen, Routenwechsel, Überhol- und Abfangsituationen.
- Bumper-Kollisionen mit verschiedenen Fahrzeugmassen, Anlaufwinkeln und Randnähe.
- Hitbox-Tests für Gebäude, Pickups, Hindernisse und Power-ups in allen betroffenen Modi.
- Mobile-Gerätetest und Performance-Profiling.

**QA-Status:** Browser-Runtime und die sieben genannten Szenarien sind für diesen Commit bestätigt. Vollständige Spielspaß-, Geräte- und Missionsabnahme bleibt offen.

# Cars Arena — Alpha 0.7 Quality Foundation · QA-Bericht

**Getesteter Main-Commit:** `80c2e87afa7bd93f29df67c84a393561f75addd8`  
**Branch:** `main`  
**Live Build:** https://paulmaleta2012-lab.github.io/Cars-arena-web/cars-arena-3d.html?v=0.7  
**Workflow:** https://github.com/paulmaleta2012-lab/Cars-arena-web/actions/runs/53062618652  
**Artefakt:** https://github.com/paulmaleta2012-lab/Cars-arena-web/actions/runs/53062618652/artifacts/18370163315  
**Resultat:** **7/7 Playwright-Tests bestanden**

## Testumgebung
- GitHub Actions Ubuntu Runner.
- Playwright Test 1.66.1.
- Chromium Headless 161.0.8219.4.
- Viewport 390×844, Device Scale Factor 1.
- Ein Test-Worker, reproduzierbarer QA-Modus per `?qa=1`.
- Gesamte Playwright-Laufzeit: 46,5 Sekunden.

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
4. Generierte Rastergrafiken sind nicht vollständig in den Build eingebunden; die bestehenden Vektor-/SVG-Fallbacks bleiben aktiv.
5. Audio wurde im Browser-Smoke-Test nicht qualitativ bewertet.
6. Online-Server und Cloud-Save fehlen weiterhin.

## Nächster QA-Ausbau
- Für alle zehn Modi reproduzierbare Siegpfade und Fail-/Grenzfälle.
- längere City-Polizeiverfolgungen, Routenwechsel, Überhol- und Abfangsituationen.
- Bumper-Kollisionen mit verschiedenen Fahrzeugmassen, Anlaufwinkeln und Randnähe.
- Hitbox-Tests für Gebäude, Pickups, Hindernisse und Power-ups in allen betroffenen Modi.
- Mobile-Gerätetest und Performance-Profiling.

**QA-Status:** Browser-Runtime und die sieben genannten Szenarien sind für den Main-Commit bestätigt. Vollständige Spielspaß-, Geräte- und Missionsabnahme bleibt offen.

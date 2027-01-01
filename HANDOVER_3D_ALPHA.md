# Cars Arena — Projektübergabe · 3D Alpha 0.7 Quality Foundation

**Datum:** 1. Januar 2027  
**Hauptbranch:** `main`  
**Öffentlicher Build:** https://paulmaleta2012-lab.github.io/Cars-arena-web/cars-arena-3d.html?v=0.7  
**Getesteter Main-Commit:** `80c2e87afa7bd93f29df67c84a393561f75addd8`  
**Repository:** https://github.com/paulmaleta2012-lab/Cars-arena-web  
**ZIP:** https://github.com/paulmaleta2012-lab/Cars-arena-web/archive/refs/heads/main.zip  
**Aktuelle Quelle:** https://github.com/paulmaleta2012-lab/Cars-arena-web/blob/main/cars-arena-3d.html

## 1. Ziel der 0.7-Phase

Die Entwicklung wurde von Feature-Menge auf Qualitätsfundament umgestellt. Der Nutzer soll nicht zehn Minigames einzeln testen müssen, um grundlegende Probleme wie fehlende Ziele, Kameraausfälle, überlappende Autos oder kaputte Hitboxen zu finden.

Alpha 0.7 ergänzt vor allem reproduzierbare Browser-Laufzeittests, eine getrennte Steuerungs- und Kameralogik für Bumper Arena, orientierte Fahrzeugkollisionen sowie Straßenrouten und kollisionsbewusste Bewegung für City Escape.

## 2. Bumper Arena

- Eigene 2-Achsen-Touch-Steuerung: horizontal drehen, vertikal vorwärts/rückwärts fahren.
- Keine automatische Vorwärtsbewegung.
- Feste erhöhte Übersichtskamera statt Follow-Camera.
- Spieler plus vier Rivalen starten auf getrennten Punkten rund um die Kreisfläche.
- Fahrzeugkörper haben Collider-Dimensionen `halfWidth` und `halfLength`.
- SAT auf den lokalen Achsen beider Fahrzeuge prüft orientierte Rechteck-Kollisionen.
- Auflösung trennt die Fahrzeuge massengewichtet und gibt einen Impuls entlang der Kollisionsnormalen.
- Bumper-KI kann Ziele wechseln und auf Randnähe reagieren.

## 3. Gemeinsame Fahrzeug-Hitboxen

- Spieler- und Bot-Fahrzeuge erhalten Collider-Metadaten aus Karosserie-/Radabmessungen.
- Normale Fahrmodi nutzen orientierte Karosserie-Rechtecke statt pauschaler Kreisabstände.
- Bumper Arena nutzt denselben SAT-Grundbaustein mit eigenem Impuls-/Massenmodell.
- City Escape prüft Polizeiautos gegen den Spieler ebenfalls über Karosserie-Rechtecke.
- Gebäudekollisionen in City Escape testen die volle Fahrzeugkontur gegen die Gebäudefläche.
- Debug-Overlay für Fahrzeug-Hitboxen ist über `?hitboxes=1` sichtbar.

**Grenze:** Die Collider sind orientierte Rechtecke, keine vollständigen konvexen Polygon-Hüllen für jede Karosserie. Gebäude-/Weltkollisionen sind für City Escape verbessert, aber noch nicht für jedes Minigame mit einem vollständigen Physik-Engine-System vereinheitlicht.

## 4. City Escape

- Stadtstraßennetz als Knoten-/Kanten-Graph an mehreren Kreuzungen.
- A*-ähnliche Routenplanung über ein kleines Wegpunktnetz.
- Polizeiautos folgen Wegpunkten statt ihre Position direkt zum Spieler zu teleportieren.
- Kurvenwinkel reduzieren Zieltempo; Bremsung ist getrennt von Beschleunigung.
- Nächste Fahrposition wird gegen Gebäude-Collider geprüft.
- Flank-/Intercept-/Block-Rollen behalten unterschiedliche Zielpunkte bei.
- Richtungs-Feints erzeugen einen Decoy-Zustand, auf den nahe Verfolger kurz reagieren.

**Grenze:** Das Netz ist ein einfaches festes Kreuzungsraster und noch kein vollständiges dynamisches Navmesh. Der neue Test prüft eine kurze reproduzierbare Verfolgung, keine vollständige lange Polizeijagd.

## 5. Browser-QA und Testinfrastruktur

Dateien:
- `package.json`: Playwright 1.66.1 gepinnt.
- `playwright.config.mjs`: Chromium, ein Worker, 390×844 Viewport.
- `scripts/qa-server.mjs`: lokaler statischer Testserver.
- `tests/gameplay.smoke.spec.mjs`: sieben Laufzeittests.
- `.github/workflows/gameplay-qa.yml`: GitHub-Actions-Workflow.

Die QA-Schnittstelle `window.__CARS_ARENA_QA__` wird nur bei `?qa=1` freigeschaltet. Die normale Spielseite zeigt keine Teststeuerung.

## 6. Tatsächlicher Main-Branch-Testlauf

- Workflow: https://github.com/paulmaleta2012-lab/Cars-arena-web/actions/runs/53062618652
- Resultat: **7/7 bestanden**
- Dauer: 46,5 Sekunden Playwright-Laufzeit.
- Chromium Headless, Viewport 390×844.
- Artefakte (Screenshots der zehn Modusstarts, Traces, Playwright-Bericht): https://github.com/paulmaleta2012-lab/Cars-arena-web/actions/runs/53062618652/artifacts/18370163315

## 7. Was die Tests wirklich belegen

- WebGL-Showroom startet mit aktiver Kamera.
- Alle zehn Minigames initialisieren Szene, Kamera und Spieler.
- Jedes Minigame erzeugt die erwarteten Grundobjekte (Hex-Kacheln, Drift-Gates, Bulldozer, Pakete, Checkpoints, Transporter, Rampen, Rivalen oder Relay-Kerne).
- Bumper Arena startet mit vier getrennten Rivalen, fährt nicht von selbst, reagiert auf 2-Achsen-Eingabe und trennt absichtlich überlappende Karosserien.
- City Escape baut ein Straßennetz, plant mehrstufige Polizeirouten, hält Verfolger aus Gebäude-Collidern und reagiert auf einen schnellen Richtungswechsel.
- Normale Fahrmodi trennen zwei absichtlich überlappende Fahrzeugkörper massengewichtet.
- Modusauswahl hat auf 390×844 Pixeln keinen horizontalen Overflow.

## 8. Was NICHT bewiesen ist

- Kein echter Samsung-/Android-Gerätetest.
- Keine FPS-, GPU- oder Temperaturmessung.
- Kein Test der Audioqualität oder aller Soundzustände.
- Kein vollständiger erfolgreicher Missionsdurchlauf aller zehn Modi.
- Kein Beweis für subjektiven Spielspaß oder gutes Langzeit-Balancing.
- Kein vollständiger visueller Asset-Abnahmetest.
- Kein echter Online-Server und keine Cloud-Synchronisierung.

## 9. Nächste Qualitätsaufgaben

1. Missionserfolg/-fehlschlag für alle zehn Modi als reproduzierbare Browser-Szenarien.
2. City Escape mit längeren Polizeiverfolgungen, mehreren Routen und nachvollziehbaren Überhol-/Abfangsituationen.
3. Bumper Arena mit verschiedenen Fahrzeugmassen, Anlaufwinkeln, Randnähe und mehreren Gegnern gleichzeitig.
4. Collider für Gebäude, Rampen, Pickups, Hindernisse und Power-ups modeübergreifend prüfen.
5. Die acht anderen Modi nicht nur auf Initialisierung, sondern auch auf lösbare Missionsabläufe und faire Schwierigkeitskurven testen.
6. Generated Rastergrafiken tatsächlich ins Repository einbinden; derzeitige Vektor-/SVG-Fallbacks sind keine fertige Grafikabnahme.
7. Realen Samsung-Gerätetest, FPS und Thermik durchführen.

## 10. Projekt- und Entwicklungsregeln

- Hauptbuild nur nach grünem Browser-QA in den Live-Branch übernehmen.
- Branch-/Testbuild nicht als Live-Version bezeichnen.
- Statische Prüfungen, Browser-Runtime, Gerätetest und Spielspaß-Review strikt unterscheiden.
- Nutzer muss nicht alle zehn Modi einzeln vorab testen.
- Jede weitere Änderung an Physik oder KI bekommt ein reproduzierbares Browser-Szenario.
- Cloud Saves und Multiplayer bleiben eigene Backend-Arbeitspakete; die statische GitHub-Pages-Seite ist kein Multiplayer-Server.

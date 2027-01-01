# Cars Arena — Projektübergabe · 3D Alpha 0.7 Quality Foundation

**Datum:** 1. Januar 2027  
**Arbeitsbranch:** `alpha-0.7-quality-foundation`  
**Getesteter Stand:** `bffead8c6aa55576c00bdc5417c3424db4ef3f05`  
**Repository:** https://github.com/paulmaleta2012-lab/Cars-arena-web  
**Arbeitsbranch-Code:** https://github.com/paulmaleta2012-lab/Cars-arena-web/blob/alpha-0.7-quality-foundation/cars-arena-3d.html  
**Arbeitsbranch-ZIP:** https://github.com/paulmaleta2012-lab/Cars-arena-web/archive/refs/heads/alpha-0.7-quality-foundation.zip  
**Aktuell öffentlich live:** Alpha 0.6, bis der 0.7-Kandidat in den Hauptbranch übernommen wurde.

## 1. Ziel der 0.7-Phase

Die Entwicklung wurde von Feature-Menge auf Qualitätsfundament umgestellt. Der Nutzer soll nicht zehn Minigames einzeln testen müssen, um grundlegende Probleme wie fehlende Ziele, Kameraausfälle, überlappende Autos oder kaputte Hitboxen zu finden.

Alpha 0.7 ergänzt deshalb vor allem:
- reproduzierbare Browser-Laufzeittests,
- eine getrennte Steuerungs- und Kameralogik für Bumper Arena,
- orientierte Fahrzeugkollisionen,
- Straßenrouten und kollisionsbewusste Bewegung für City Escape,
- objektbezogene Initialisierungstests aller zehn Modi.

## 2. Bumper Arena

- Eigene 2-Achsen-Touch-Steuerung: horizontal drehen, vertikal vorwärts/rückwärts fahren.
- Keine automatische Vorwärtsbewegung.
- Feste erhöhte Übersichtskamera statt Follow-Camera.
- Spieler plus vier Rivalen starten auf getrennten Punkten rund um die Kreisfläche.
- Fahrzeugkörper haben sicht-/debugbare Collider-Dimensionen `halfWidth` und `halfLength`.
- SAT auf den lokalen Achsen beider Fahrzeuge prüft orientierte Rechteck-Kollisionen.
- Auflösung trennt die Fahrzeuge massengewichtet und gibt einen Impuls entlang der Kollisionsnormalen.
- Bumper-KI kann Ziele wechseln, auf Randnähe reagieren und wieder zur Arena-Mitte zurückfahren.

## 3. Gemeinsame Fahrzeug-Hitboxen

- Spieler- und Bot-Fahrzeuge erhalten Collider-Metadaten aus ihren Karosserie-/Radabmessungen.
- Normale Fahrmodi nutzen orientierte Karosserie-Rechtecke statt des bisherigen pauschalen Kreisabstands.
- Bumper Arena nutzt denselben SAT-Grundbaustein mit eigenem Impuls-/Massenmodell.
- City Escape prüft Polizeiautos gegen den Spieler ebenfalls über Karosserie-Rechtecke.
- Gebäudekollisionen in City Escape testen die volle Fahrzeugkontur gegen die Gebäudefläche.
- Debug-Overlay für Fahrzeug-Hitboxen ist über `?hitboxes=1` sichtbar.

**Grenze:** Die Collider sind orientierte Rechtecke, keine vollständigen konvexen Polygon-Hüllen für jede einzelne Karosserie. Gebäude-/Weltkollisionen sind für City Escape verbessert, aber noch nicht für jedes Minigame mit einem vollständigen Physik-Engine-System vereinheitlicht.

## 4. City Escape

- Stadtstraßennetz als Knoten-/Kanten-Graph an mehreren Kreuzungen.
- A*-ähnliche Routenplanung über ein kleines Wegpunktnetz.
- Polizeiautos folgen Wegpunkten, statt ihre Position direkt zum Spieler zu teleportieren.
- Kurvenwinkel reduzieren Zieltempo; Bremsung ist getrennt von Beschleunigung.
- Nächste Fahrposition wird gegen Gebäude-Collider geprüft.
- Flank-/Intercept-/Block-Rollen behalten unterschiedliche Zielpunkte bei.
- Richtungs-Feints erzeugen einen Decoy-Zustand, auf den nahe Verfolger kurzfristig reagieren.

**Grenze:** Das Netz ist ein einfaches festes 5×5-Kreuzungsraster und noch kein vollständiges Navmesh mit dynamischen Sperren, Einbahnstraßen oder Verkehrsplanung. Der neue Test prüft eine kurze reproduzierbare Verfolgung, keine komplette lange Polizeijagd.

## 5. Browser-QA und Testinfrastruktur

Dateien:
- `package.json`: Playwright 1.66.1 gepinnt.
- `playwright.config.mjs`: Chromium, ein Worker, 390×844 Viewport.
- `scripts/qa-server.mjs`: lokale statische Testseite.
- `tests/gameplay.smoke.spec.mjs`: sieben Laufzeittests.
- `.github/workflows/gameplay-qa.yml`: GitHub-Actions-Workflow.

Die QA-Schnittstelle `window.__CARS_ARENA_QA__` wird nur bei `?qa=1` freigeschaltet. Die normale Spielseite zeigt keine Teststeuerung.

## 6. Tatsächlicher Testlauf

- Workflow: https://github.com/paulmaleta2012-lab/Cars-arena-web/actions/runs/53061757384
- Resultat: **7/7 bestanden**
- Dauer: 51,6 Sekunden Testlauf, Chromium Headless.
- Artefakte (Screenshots der zehn Modusstarts, Traces, Playwright-Bericht): https://github.com/paulmaleta2012-lab/Cars-arena-web/actions/runs/53061757384/artifacts/18369137948

Details in [QA_REPORT_ALPHA_0_7.md](QA_REPORT_ALPHA_0_7.md).

## 7. Was diese Tests wirklich beweisen

- WebGL-Showroom startet mit aktiver Kamera.
- Alle zehn Minigames initialisieren Szene, Kamera und Spieler.
- Jedes Minigame erzeugt seine erwarteten Grundobjekte (z. B. Hex-Kacheln, Drift-Gates, Bulldozer, Pakete, Checkpoints, Transporter, Rampen, Rivalen oder Relay-Kerne).
- Bumper Arena startet mit vier getrennten Rivalen, fährt nicht von selbst, reagiert auf 2-Achsen-Eingabe und trennt absichtlich überlappende Karosserien.
- City Escape baut ein Straßennetz, plant mehrstufige Polizeirouten, hält Verfolger aus Gebäude-Collidern und reagiert auf einen schnellen Richtungswechsel.
- Normale Fahrmodi trennen zwei absichtlich überlappende Fahrzeugkörper massengewichtet.
- Modusauswahl hat auf 390×844 Pixeln keinen horizontalen Overflow.

## 8. Was NICHT bewiesen ist

- Kein echter Samsung-/Android-Gerätetest.
- Keine FPS-, GPU- oder Temperaturmessung.
- Kein Test der Audioqualität oder aller Soundzustände.
- Kein vollständiger erfolgreicher Missionsdurchlauf aller zehn Modi.
- Kein Beweis für subjektiven Spielspaß oder gutes Balancing über längere Runden.
- Kein visueller Designabnahmetest für alle Asset-Screens.
- Kein echter Online-Server, keine Cloud-Speicherung und keine geräteübergreifende Synchronisation.

## 9. Nächste Qualitätsaufgaben

1. Missionserfolg/-fehlschlag für alle zehn Modi als reproduzierbare Browser-Szenarien prüfen.
2. City Escape mit längeren Polizeiverfolgungen, mehreren Routen und nachvollziehbaren Überhol-/Abfangsituationen testen.
3. Bumper Arena mit verschiedenen Fahrzeugmassen, Randnähe, Anlaufwinkeln und mehreren aufeinanderfolgenden Remplern testen.
4. Collider für Gebäude, Rampen, Pickups, Hindernisse und Power-ups modeübergreifend prüfen.
5. Die acht anderen Modi nicht nur auf Initialisierung, sondern auch auf lösbare Missionsabläufe und faire Schwierigkeitskurven testen.
6. Generated image assets müssen noch wirklich ins Repository integriert werden; derzeitige Vektor-/SVG-Fallbacks sind keine fertige Grafikabnahme.
7. Realen Samsung-Gerätetest, FPS und Thermik durchführen, sobald ein echter Gerätetest verfügbar ist.

## 10. Projekt- und Entwicklungsregeln

- Hauptbuild nur nach grünem Browser-QA in den Live-Branch übernehmen.
- Branch-/Testbuild nicht als Live-Version bezeichnen.
- Statische Syntaxchecks, Browser-Runtime-Tests, Geräteprüfungen und Spielspaß-Review getrennt ausweisen.
- Nutzer muss nicht alle zehn Modi einzeln vorab testen.
- Jede weitere Änderung an Physik oder KI bekommt ein reproduzierbares Browser-Szenario.
- Cloud Saves und Multiplayer bleiben eigene Backend-Arbeitspakete; die statische GitHub-Pages-Seite ist kein Multiplayer-Server.

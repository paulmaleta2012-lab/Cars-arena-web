# Cars Arena — 3D Alpha 0.5 Developer Roadmap

## Phase 1 — 3D-Unterbau, Garage und Menü (Basis vorhanden)
- Babylon.js/WebGL-3D-Unterbau.
- Zehn Fahrzeuge und zehn Minigames.
- Garage-Showroom und Roll-In.
- Karriere, Credits, Shop und Upgrades.
- Lokales Browserprofil.

## Phase 2 — Tutorial, Touch-Steuerung und Modusauswahl (0.5 umgesetzt)
- Automatischer Tutorialstart bei neuer Browser-Sitzung.
- Skip oben links.
- Tap-to-hop ohne separaten Sprungbutton.
- Wischsteuerung zum Lenken; Skill und Pause als sichtbare Aktionsbuttons.
- Lange freie Trainingsplattform mit Slalom, Rampen, Lichtobjekten und vier Quests.
- Drei Kategorien mit zehn individuellen SVG-Modusillustrationen.
- Kürzere Modusinformationen und klare Ziele.
- JSON-Export und -Import des lokalen Spielstands.

## Phase 3 — Alle zehn Minigames (0.5 erster umfangreicher Pass umgesetzt; Balancing offen)
- **Drop Arena:** Safe-Zone-Ring und Tile-Kollaps.
- **City Escape:** größeres Stadtviertel, ziviler Verkehr, rollenbasierte Polizeiwellen, Decoy und Fake-outs.
- **Drift District:** Neon-Gates, Rumble-Strips, Combo und höheres Punktziel.
- **Dozer Run:** Warn-Trommeln, Lichtmasten, zerstörbare Hindernisse und schnellerer Verfolger.
- **Money Job:** Paketketten und Depot-Abgabe.
- **Checkpoint Rush:** acht verteilte Tore, Zeitboni und Strafen.
- **Convoy Guard:** Anhänger, drei Raider und Formation-Reparatur.
- **Stunt Lab:** sechs Landefelder, Präzisionslandungen und Air-Combo.
- **Bumper Arena:** Gegnerrollen, Arena-Pylonen und gerichteter Rückstoß.
- **Relay Heist:** geordnete Kerne, Zeitstrafe und entfernter Exit.

Die komplette Zuordnung von zwei Grafik- und zwei Gameplay-Add-ons je Modus steht in `FEATURE_MATRIX_0_5.md`.

## Phase 4 — Nächster Schwerpunkt: manuelles Spieltesten und Balancing
1. Trainingsfahrt vollständig auf dem Handy testen.
2. Jeden der zehn Modi in mehreren Fahrzeugen spielen.
3. Schwierigkeit, Tempo, Kollisionszonen, Missionsziele und Belohnungen pro Modus protokollieren.
4. City Escape: Polizei muss den Spieler abfangen, flankieren und antizipieren, nicht nur hinter ihm herfahren. Straßenwahl und Fake-outs auf echte Spielsituationen abstimmen.
5. Dozer-Verfolgerdruck und Checkpoint-/Stunt-Zeitfenster feinjustieren.
6. Fahrzeuge nach Namen und Rolle ausbalancieren: Raptor schnell/leicht, Bastion und Titan schwerer.
7. FPS, Temperatur, Speicher und Touch-Reaktionszeit auf dem Zielgerät messen.

## Phase 5 — Grafik und Audio
- Hochwertigere GLB/PBR-Fahrzeugmodelle und eigenständige Silhouetten.
- Bessere Fahrwerks-/Radanimationen, Reifenabrieb, Driftspuren, Rauch, Staub und Funken.
- Pro Modus stärkere Farbpalette, eigene Kulisse, Lichtstimmung und Umgebungsdetails.
- Professionelle Motor-, Reifen-, Crash- und Umgebungs-Sounds.
- Adaptive Renderqualität für mobile Geräte.

## Phase 6 — Cloud Save und Online-Multiplayer (Architektur vorbereitet, Implementierung offen)
- Cloud-Konto und Spielstand-Synchronisation.
- Migration lokaler Profile.
- WebSocket-Server mit serverautoritärer Simulation.
- Maximal fünf Fahrzeuge pro Raum.
- Bots füllen freie Slots und werden bei Beitritt echter Spieler ersetzt.
- Serverseitige Validierung von Kollisionen, Credits, Siegen und Unlocks.

Details und Migrationsschritte: `ONLINE_SAVE_ARCHITECTURE.md`.

## Update-Regeln
- Pro Minigame genau zwei Grafik- und zwei Gameplay-Add-ons ergänzen oder deutlich verbessern.
- Tutorial, Garage und Menüs ebenfalls pro Update gezielt verbessern.
- Review-Perspektiven: Code Architect, Graphics Reviewer, Gameplay Designer, Bug Hunter.
- Statische Tests nicht als manuelle Spielabnahme ausgeben.
- Preview-Link, Quellcode, ZIP, Übergabe, Feature-Matrix, QA und Roadmap aktualisieren.
- Underground Edition als Rückfallversion behalten.

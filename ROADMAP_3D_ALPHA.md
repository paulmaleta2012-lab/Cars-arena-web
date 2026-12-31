# Cars Arena — 3D Alpha 0.6 Developer Roadmap

## Phase 1 — 3D-Unterbau, Garage und Menü
- Babylon.js/WebGL-3D-Unterbau.
- Zehn Fahrzeuge und zehn Minigames.
- Karriere, Credits, Shop, Upgrades und lokales Profil.

## Phase 2 — Tutorial, Touch-Steuerung und Modusauswahl
- Tutorial beim Start einer neuen Browser-Sitzung.
- Skip oben links.
- Tap-to-hop, Wischlenkung, Skill und Pause.
- Freie Trainingsplattform als Trainingsstadt mit Straßen, Kreuzungen, Bäumen, Gebäuden, Licht, Slalom und Rampen.
- Drei Kategorie-Seiten statt einer einzigen langen Zehnerliste.

## Phase 3 — Alle zehn Minigames (Alpha 0.6 erweitert)
- Je Minigame zwei Grafik- und zwei Gameplay-Add-ons. Vollständige Zuordnung in `FEATURE_MATRIX_0_6.md`.
- Größere Arenen und breitere Kamera.
- Rollen- und Fake-out-Verhalten bei City Escape.
- Sound-Cues für UI, Treffer, Missionen, Sammelobjekte und Verfolger.
- Raptor-Silhouette als Rally-Buggy statt kastenförmiges Fahrzeug.

## Phase 4 — Nächster Schwerpunkt: manuelles Spieltesten und Balancing
1. Trainingsstadt vollständig auf dem Handy testen: Kamera, Straßen, Rampen, Slalom und Coins.
2. Jeden der zehn Modi in mehreren Fahrzeugen durchspielen.
3. Schwierigkeit, Tempo, Kollisionszonen, Missionsziele und Belohnungen protokollieren.
4. City Escape: Polizei muss den Spieler abfangen, flankieren und antizipieren, nicht nur hinter ihm herfahren. Straßenwahl und Fake-outs auf echte Spielsituationen abstimmen.
5. Drop Arena und Bumper Arena auf faire Größe und gute Übersicht prüfen.
6. Raptor und alle anderen Silhouetten gegen ihre Namen und Fähigkeiten prüfen.
7. FPS, Temperatur, Speicher und Touch-Reaktionszeit auf dem Zielgerät messen.

## Phase 5 — Grafik und Audio
- Generierte Raster-Illustrationen als echte Repository-Assets integrieren und die Vektor-Fallbacks ersetzen.
- Hochwertigere GLB/PBR-Fahrzeugmodelle und eigenständige Silhouetten.
- Bessere Fahrwerks-/Radanimationen, Reifenabrieb, Driftspuren, Rauch, Staub und Funken.
- Pro Modus eigene Farbpalette, Kulisse, Lichtstimmung und Umgebungsdetails.
- Professionelle Motor-, Reifen-, Crash- und Umgebungs-Sounds.

## Phase 6 — Cloud Save und Online-Multiplayer
- Cloud-Konto und Spielstand-Synchronisation.
- Migration lokaler Profile.
- WebSocket-Server mit serverautoritärer Simulation.
- Maximal fünf Fahrzeuge pro Raum.
- Bots füllen freie Slots und werden bei Beitritt echter Spieler ersetzt.
- Serverseitige Validierung von Kollisionen, Credits, Siegen und Unlocks.

Details: `ONLINE_SAVE_ARCHITECTURE.md`.

## Update-Regeln
- Pro Minigame genau zwei Grafik- und zwei Gameplay-Add-ons ergänzen oder deutlich verbessern.
- Tutorial, Garage und Menüs ebenfalls pro Update gezielt verbessern.
- KI, Schwierigkeit und Spielspaß müssen in echter Spielsituation bewertet werden.
- Strukturtests nicht als manuelle Abnahme ausgeben.
- Preview-Link, Quellcode, ZIP, Übergabe, Feature-Matrix, QA und Roadmap gemeinsam aktuell halten.
- Underground Edition als Rückfallebene behalten.


## Alpha 0.7 — Qualitätsfundament statt Feature-Paket
1. Kamera-/WebGL-Start stabilisieren.
2. Gemeinsames Physik- und Kollisionssystem mit Debug-Overlay aufbauen.
3. Bumper Arena als freie Arena mit vier getrennten Fahrzeugen und echten Karosserie-Kollisionen neu aufsetzen.
4. City Escape mit Straßen-Graph, Bremsweg, Verzögerung, Flanken und Abfangen verbessern.
5. Browser-Automation für alle zehn Modi integrieren und Laufzeittests ausführen.
6. Erst danach weitere Feature-Pakete.

Der Nutzer ist nicht verpflichtet, alle zehn Modi einzeln manuell abzunehmen. Die verbindliche Methodik und Qualitäts-Gates stehen in DEVELOPMENT_METHOD_0_7.md.

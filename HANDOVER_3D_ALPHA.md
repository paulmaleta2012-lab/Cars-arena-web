# Cars Arena — 3D Alpha 0.6 Developer Build · Projektübergabe

**Stand:** 31. Dezember 2026  
**Quellcode:** `cars-arena-3d.html` auf `main`  
**Live-Test:** https://paulmaleta2012-lab.github.io/Cars-arena-web/cars-arena-3d.html?v=0.6-dev  
**Repository:** https://github.com/paulmaleta2012-lab/Cars-arena-web  
**ZIP:** https://github.com/paulmaleta2012-lab/Cars-arena-web/archive/refs/heads/main.zip  
**Alte Underground Edition:** https://paulmaleta2012-lab.github.io/Cars-arena-web/?v=underground

## Was Alpha 0.6 ändert

0.6 ist eine große Überarbeitung der Trainingswelt, der Modusnavigation, der Arena-Übersicht, der Fahrzeugidentität, der KI und des Sounds. Es wurden nicht nur die vom Spieler direkt angesprochenen Screens korrigiert: Alle zehn Modi erhielten einen eigenen zweiten 3D-Dekorationspass und neue Gameplay-Elemente. Die genaue Zuordnung von zwei Grafik- und zwei Gameplay-Add-ons je Modus steht in [FEATURE_MATRIX_0_6.md](FEATURE_MATRIX_0_6.md).

## 1. Steuerung und Onboarding

- Auto beschleunigt in Fahrmodi automatisch.
- Wischen auf der Spielfläche lenkt.
- Ein Tap auf die freie Spielfläche löst HOP aus. Kein separater HOP-Button.
- SKILL bleibt ein eigener Aktionsbutton.
- Neue Browser-Sitzung zeigt automatisch Rudi; Überspringen steht oben links.
- Das Tutorial führt in eine lange Trainingsstadt und endet nicht nach 30 Sekunden.

## 2. Trainingsstadt und Rudi

Die Trainingsfläche besteht nicht mehr nur aus einem glatten Block. Sie hat einen langen Asphalt-Boulevard, Seitenstreifen, Kreuzungen, Zebrastreifen, Ladenfronten, Fenster, Bäume, Straßenlaternen, Zäune, Slalomkegel, Timing-Gates, Rampen, Tribünen und einen Skid-Pad-Bereich. Die Kamera steht weiter hinten und höher, damit Auto und Umgebung besser im Blick bleiben.

Rudi hat einen klareren menschlichen Portrait-Fallback und deutlich kürzere Tutorialtexte. Ein generierter 12-Motiv-Artbogen wurde erstellt, ist aber noch nicht als Rasterdatei im GitHub-Repository eingebunden. Deshalb werden derzeit die Vektor-Fallbacks verwendet; die Integration der finalen Rasterdatei bleibt ein offener Grafikschritt.

## 3. Modusnavigation

Die Modusauswahl startet mit drei Bereichen:
- **Arena & Pursuit:** Drop Arena, City Escape, Bumper Arena.
- **Racing & Skill:** Drift District, Checkpoint Rush, Stunt Lab.
- **Missions:** Dozer Run, Money Job, Convoy Guard, Relay Heist.

Erst nach Auswahl des Bereichs erscheinen seine Minigames. Die Auswahlseiten zeigen kürzere Beschriftungen und mehr Platz für die Bildmotive. Die lange Liste aus zehn Karten auf einer Seite ist entfernt.

## 4. Kamera und Arena-Größe

- Follow-Kamera weiter hinten und höher, größere Sichtweite.
- Drop Arena mit breiterem Spielfeld und mehr Hex-Kacheln.
- Bumper Arena mit breiterem Außenring, größeren Abständen und mehr Platz für Manöver.
- Die Arena-Grenzen und KI-Grenzen wurden an die neuen Abmessungen angepasst.

## 5. Alle zehn Minigames

Die Datei [FEATURE_MATRIX_0_6.md](FEATURE_MATRIX_0_6.md) listet exakt zwei neue Grafik- und zwei neue Gameplay-Add-ons je Minigame.

- **Drop Arena:** Kristall-Landmarks, Warnpylonen, größere Tile-Fläche, periodische Hex-Schockwellen und Safe-Zone.
- **City Escape:** mehr Straßen- und Skyline-Details, Verkehr, unterschiedliche Polizeirollen und Richtungs-Feints, die eine Phantomspur erzeugen.
- **Drift District:** zusätzliche Reifensperren und Banner, Drift-Combo und Apex-Nitro-Belohnung.
- **Dozer Run:** Kräne, Zäune, Baustellenlicht, eskalierender Abrissdruck und hörbare Abstandswarnung.
- **Money Job:** Ladenfronten, Paket-Schließfächer, Bonus-Express-Paket, Lieferkette und Depotabgabe.
- **Checkpoint Rush:** Scoreboards, Straßen-Chevrons, Zeitbonus für saubere Tore und Zeitstrafe bei Fehlern.
- **Convoy Guard:** Guardrails, Tunnel, Angreifer- und Blocker-Rollen sowie Formation-/Nähe-Reparatur.
- **Stunt Lab:** Flutlicht, Tribünen, Air-Gates, Präzisionslandung und Air-Combo.
- **Bumper Arena:** Zuschauertribünen, Traktions-Pads, Gegner-Target-Switching und kräftiger gerichteter Rückstoß.
- **Relay Heist:** Laser-Gates, Vault-Paneele, geordnete Kerne, Laserfallen und Extraktion.

## 6. Garage und Fahrzeuge

- Raptor ist nun ein niedrigerer, breiterer Rally-Buggy mit Frontsplitter, Cockpit, Seitenpods, Heckflügel und Heckdiffusor.
- Tempo, Grip und Gewicht haben Balken für den schnelleren Vergleich.
- Skill-Demo und Fahrzeugvergleich bleiben erhalten.
- Der 3D-Showroom besitzt weiter Roll-In und bewegliches Licht.

## 7. Karriere, Shop, Lobby und Ergebnis

- Karriereübersicht zeigt Siege, Fahrzeugbesitz und Upgrade-Anzahl.
- Die fünf Lobby-Plätze werden als Room-Fill angezeigt: ein Spieler-Slot plus vier lokale Bot-Slots.
- Die Lobby bleibt eine lokale Vorschau und wird nicht als echter Online-Modus ausgegeben.
- Ergebnisbildschirm zeigt Artwork-Slot, Sterne, Credits-Aufschlüsselung, Wiederholen und nächste Challenge.
- JSON-Export und -Import des lokalen Spielstands sind weiterhin im Shop verfügbar.

## 8. Sound

Synthetisierte Sounds für UI-Auswahl, Öffnen/Zurück, Bestätigen, Start, Kauf, Fahrzeugwechsel, Coins, Pakete, Kerne, Treffer, Bruch, Landung, Rampe, Gates, Nitro und Warnungen. City Escape hat Sirenen-Ambience; Dozer Run, Drift District und Convoy Guard besitzen eigene Hintergrund-Layer.

## 9. Online und Cloud Save

Noch nicht implementiert:
- Cloud-Konto und Synchronisation auf mehreren Geräten.
- Echte WebSocket-Räume.
- Serverseitige Kollisionen, Siege, Credits und Freischaltungen.
- Fünf Slots mit Bot-Fill und echter Bot-Ersetzung bei Spielerbeitritt.

Die technische Zielarchitektur steht in [ONLINE_SAVE_ARCHITECTURE.md](ONLINE_SAVE_ARCHITECTURE.md). Der Browser-Stand speichert weiterhin lokal und kann manuell gesichert werden.

## 10. QA und Grenzen

- Eingebettetes JavaScript muss zusätzlich per Build-/Syntaxprüfung validiert werden.
- Ein Code-Review kann DOM-IDs, Referenzen, Funktionsstruktur und Feature-Präsenz prüfen.
- Diese Prüfungen sind keine echten Spielrunden.
- Kein bestätigter Samsung-Gerätetest, kein FPS-/Temperaturprotokoll und kein vollständiger manueller Test aller zehn Minigames.
- Keine echte Online- oder Cloud-Implementierung.
- Die generierte Rasterbildtafel ist noch nicht ins Repository eingebunden; Vektor- und Portrait-Fallbacks bleiben aktiv.

## Entwicklungsregeln
- Jedes Minigame erhält pro Update genau zwei Grafik- und zwei Gameplay-Add-ons.
- Jedes Menü, Garage, Tutorial und Karriere/Shop erhält gezielte Grafik- und Inhaltsverbesserungen.
- KI- und Missionslogik muss wie ein spielbares Spiel bewertet werden, nicht nur auf syntaktische Korrektheit.
- Sounds gehören zu Menüaktionen, Fahrzeugen, Missionen, Treffern, Power-ups und Verfolgung.
- Strukturtests nicht als manuelle Spielabnahme ausgeben.
- Underground Edition als Rückfallebene behalten.


## Neue verbindliche Arbeitsweise ab Alpha 0.7
Die nächste Phase ist kein weiteres Feature-Sammeln. Der Fokus liegt auf gemeinsamer Physik-/Collision-Grundlage, automatisierter Browser-QA und der vollständigen Korrektur von Bumper Arena und City Escape. Der Nutzer soll nicht alle zehn Modi manuell testen müssen. Details und Abnahmekriterien: [DEVELOPMENT_METHOD_0_7.md](DEVELOPMENT_METHOD_0_7.md).

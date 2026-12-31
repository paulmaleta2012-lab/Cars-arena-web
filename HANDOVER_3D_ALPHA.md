# Cars Arena — 3D Alpha 0.5 Developer Build · Projektübergabe

**Stand:** 31. Dezember 2026  
**Aktive Arbeitsbasis:** separate Babylon.js/WebGL-3D-Alpha  
**Quellcode:** `cars-arena-3d.html` auf `main`  
**Live-Test:** https://paulmaleta2012-lab.github.io/Cars-arena-web/cars-arena-3d.html?v=0.5-dev  
**Repository:** https://github.com/paulmaleta2012-lab/Cars-arena-web  
**Vollständiges Projektarchiv (ZIP):** https://github.com/paulmaleta2012-lab/Cars-arena-web/archive/refs/heads/main.zip  
**Underground Edition als Rückfallebene:** https://paulmaleta2012-lab.github.io/Cars-arena-web/?v=underground

## Kurzüberblick

0.5 ist ein umfangreiches UX- und Gameplay-Update. Die Garage bleibt erhalten und wurde um Skill-Demo, Fahrzeugvergleich und bewegtes Showroom-Licht ergänzt. Beim Start einer neuen Browser-Sitzung beginnt das Spiel direkt mit Rudi. Die Steuerung nutzt Wischen zum Lenken, Tippen zum Springen sowie SKILL und PAUSE als sichtbare Aktionsbuttons. Das Tutorial führt danach in eine lange freie Trainingsplattform, die nicht nach 30 Sekunden abbricht.

Die Modusauswahl zeigt zehn individuelle SVG-Motive in drei Kategorien. Alle zehn Minigames haben eigene 3D-Schauobjekte und je zwei konkrete Grafik- sowie Gameplay-Erweiterungen. City Escape ist größer, schneller und nutzt zivile Verkehrsteilnehmer sowie unterschiedliche Polizeiverfolger-Rollen.

## 1. Steuerung und Onboarding

- **Auto-Gas:** Das Auto fährt in den Fahrmodi automatisch vorwärts.
- **Lenken:** Finger auf der Spielfläche halten und nach links/rechts ziehen.
- **Springen:** Ein kurzer Tap auf die freie Spielfläche löst HOP aus. Es gibt keinen HOP-Button.
- **SKILL:** Ein eigener Touch-Button für die individuelle Fahrzeugfähigkeit.
- **PAUSE:** Ein eigener Touch-Button zum Pausieren.

Bei einer neuen Browser-Sitzung erscheint Rudi automatisch, auch wenn ein älterer Spielstand bereits das Tutorial abgeschlossen hat. Oben links kann das Tutorial übersprungen werden. Überspringen vergibt keinen Tutorialbonus.

## 2. Rudi-Tutorial und freie Trainingsplattform

Rudi führt durch sieben kurze Dialogschritte:
1. Willkommen und Überblick.
2. Automatisches Gas und Wischlenkung.
3. Tap-to-hop.
4. Fahrzeug-Skills und Cooldowns.
5. Power-ups.
6. Credits, Teilnahmebelohnung, Siegbonus und Tutorialbonus.
7. Karriere und Modusfreischaltung.

Danach startet eine **freie Trainingsfahrt** auf einer 6.000 Einheiten langen Plattform. Sie ist keine kurze Straße: Es gibt breite Fahrfläche, Slalom, Rampen, Lichtpfeiler und Stunt-Hoops. Die Uhr zählt hoch und beendet die Fahrt nicht nach 30 Sekunden.

Vier Aufgaben:
- nach links und rechts wischen,
- durch Tippen springen,
- den Fahrzeug-Skill benutzen,
- drei Trainings-Coins einsammeln.

Sind alle Aufgaben erledigt und mindestens 30 Sekunden vergangen, wird die erste bestandene Trainingsfahrt markiert. Der einmalige Bonus von 350 Credits wird nur dann gutgeschrieben. Danach kann weiter frei gefahren werden. Ein kleiner MENÜ-Knopf verlässt die Übungsfahrt.

## 3. Modusauswahl

Die zehn Modi sind in drei Kategorien aufgeteilt:
- **Arena & Pursuit:** Drop Arena, City Escape, Bumper Arena.
- **Racing & Skill:** Drift District, Checkpoint Rush, Stunt Lab.
- **Missions:** Dozer Run, Money Job, Convoy Guard, Relay Heist.

Jeder Modus erhält eine eigene, farbige Vektorillustration. Die Kacheln zeigen Nummer, Freischaltstatus und Namen. Die ausgewählte Moduskarte zeigt nur eine kurze Zusammenfassung und das Ziel.

## 4. Alle zehn Minigames

Die vollständige Zuordnung von genau zwei Grafik- und zwei Gameplay-Add-ons je Modus steht in [FEATURE_MATRIX_0_5.md](FEATURE_MATRIX_0_5.md). Kurzüberblick:

- **Drop Arena:** Kristall-Landmarks, beweglicher Safe-Zone-Ring, geschützte Tiles und fortlaufende Tile-Kollaps-Ketten.
- **City Escape:** größeres Viertel, Skyline, Ampeln, ziviler Verkehr, Polizei mit Chase-/Flank-/Intercept-/Block-Rollen, Phantom-Decoy, Fake-outs, Kordon und Gassen.
- **Drift District:** Neon-Gates, Rumble-Strips, Drift-Combo und Gate-Ziele. Ziel auf 3.200 Driftpunkte angehoben.
- **Dozer Run:** rotierende Warn-Trommeln, Lichtmasten, Baustellenhindernisse und eine schneller aufholende Abrisswand.
- **Money Job:** Paket-Hologramme, Depot-Ladefläche, Lieferkettenbonus und tatsächliches Abgabeziel.
- **Checkpoint Rush:** acht weiter auseinanderliegende nummerierte Tore, Zeitbonus für präzise Durchfahrt und Zeitstrafe bei Fehlern.
- **Convoy Guard:** schwerer Transporter mit Anhänger, drei Raider und Formation-/Nähe-Reparatur.
- **Stunt Lab:** sechs Rampen-/Landefeld-Chancen, Präzisionslandungen und Air-Combo.
- **Bumper Arena:** Federpylonen, Arena-Ringe, Rivalen-KI und gerichteter Rückstoß.
- **Relay Heist:** drei geordnete Datenkerne, Zeitstrafe bei falscher Reihenfolge und entfernter Extraktionspunkt.

## 5. City Escape im Detail

City Escape nutzt eine 184 × 184 Einheiten große Stadtfläche mit Kreuzungen und Gebäudeblöcken. Zivile Fahrzeuge fahren als zusätzlicher Verkehr durch die Hauptachsen.

Polizeiwellen kommen aus mehreren Richtungen. Die Rollen unterscheiden sich:
- **CHASE:** bleibt an der Verfolgung.
- **FLANK:** versucht, seitlich vor den Spieler zu kommen.
- **INTERCEPT:** zielt auf eine vorausberechnete Position.
- **BLOCK:** versucht, einen Weg vor dem Spieler zu schneiden.

Spätere Wellen fahren schneller. Phantom-Decoy und plötzliche Richtungswechsel können die Verfolgung stören. Der Kordon zieht sich in drei Phasen zusammen; Gassen-Abkürzungen geben Boosts.

**Grenze:** Die Polizei nutzt weiterhin einfache lokale Straßenwahl um Gebäude, keine vollständige A*-Navigation, kein Navmesh und noch keine komplexe Teamkommunikation. Der Modus muss auf dem Handy auf Schwierigkeit und Spielspaß geprüft werden.

## 6. Garage und Fahrzeuge

- Zehn Fahrzeuge bleiben im Showroom.
- Der Roll-In beim Fahrzeugwechsel bleibt erhalten.
- Ein beweglicher Softbox-Spot und Bodenlichtstreifen ergänzen die Präsentation.
- Die Garage bietet Skill-Demo und Vergleich von Tempo, Grip und Gewicht.
- Raptor ist nun ein leichter, schneller Rally-Buggy mit höherem Tempo-Profil.
- Die anderen Fahrzeugnamen und Silhouetten müssen noch einzeln abgeglichen werden.

## 7. Karriere, Shop und Spielstand

- Beendeter regulärer Lauf: **45 Credits**.
- Siegbonus: **zusätzliche 95 Credits**.
- Erste bestandene Tutorialfahrt: **einmalig 350 Credits**.
- Shop: Fahrzeuge und Upgrades.
- Browserprofil wird per `localStorage` gespeichert.
- Im Shop gibt es JSON-Export und -Import für ein manuelles Backup.

**Wichtig:** Das ist noch keine Cloud-Speicherung. Browserdaten können gelöscht werden und ein lokaler Stand wird nicht automatisch auf ein zweites Gerät übertragen. Die Architektur für Cloud Saves und Online-Multiplayer steht in [ONLINE_SAVE_ARCHITECTURE.md](ONLINE_SAVE_ARCHITECTURE.md).

## 8. Online-Multiplayer — geplanter Aufbau

Das Ziel bleibt:
- maximal fünf Fahrzeuge pro Raum,
- Bots füllen freie Plätze,
- echte Spieler ersetzen Bots bei einem Beitritt,
- serverseitige Validierung von Kollisionen, Siegen, Credits und Freischaltungen.

Die aktuelle Lobby ist ausdrücklich nur eine lokale Vorschau. Für echten Multiplayer braucht es einen separaten WebSocket-Server, Anmeldung und eine zentrale Datenbank. Die statische GitHub-Pages-Seite kann diesen Server nicht selbst hosten. Es wird kein funktionierender Online-Modus behauptet, solange diese Infrastruktur nicht vorhanden ist.

## 9. Genau vier Add-ons je Minigame

Die Feature-Matrix führt genau **20 Grafik- und 20 Gameplay-Erweiterungen** auf. Dazu kommen:
- Tutorial: zwei Grafik- und zwei Gameplay-Verbesserungen.
- Garage: zwei Grafik- und zwei Gameplay-Verbesserungen.
- Menüs/Profil: Kategorisierung, Modusillustrationen, direkter Tutorialstart, Sicherungsfunktionen und klar gekennzeichnete Lobby-Vorschau.

## 10. QA und bekannte Grenzen

- Eingebettetes JavaScript wurde syntaktisch geparst.
- Keine doppelten HTML-IDs.
- Keine fehlenden statischen UI-Referenzen.
- Der integrierte Review-Lauf enthält 37 Struktur-Assertions, die im Mock-DOM mit 37/37 bestanden wurden.
- Das ist keine echte Spielrunde und kein manueller Handytest.

Offen:
1. Alle zehn Modi einzeln auf dem Samsung-Gerät spielen.
2. City Escape auf echte Herausforderung und faire Ausweichmöglichkeiten balancieren.
3. Geschwindigkeit, Kollisionen und Schwierigkeit pro Modus prüfen.
4. Raptor und alle anderen Silhouetten gegen ihre Fahrzeugnamen prüfen.
5. FPS, Temperatur, Audio und Layout auf dem Zielgerät messen.
6. Cloud Save und Multiplayer nach separatem Backend-Setup entwickeln.

## Entwicklungsregeln
- Underground Edition bleibt als Rückfallebene erhalten.
- Pro Minigame genau zwei Grafik- und zwei Gameplay-Add-ons ergänzen bzw. deutlich verbessern und separat benennen.
- Tutorial, Garage und Menüs ebenfalls regelmäßig mit konkreten Grafik- und Gameplay-Verbesserungen weiterentwickeln.
- Keine statischen Codeprüfungen als Spielspaß- oder Gerätetest ausgeben.
- Code, Live-Link, ZIP, Übergabe, Feature-Matrix, QA, Roadmap und Online-Architektur gemeinsam aktuell halten.

# Cars Arena — 3D Alpha 0.3 Developer Build · Projektübergabe

**Stand:** 31. Dezember 2026  
**Aktive Arbeitsbasis:** separate Babylon.js/WebGL-3D-Alpha  
**Quellcode:** `cars-arena-3d.html` auf `main`  
**Live-Test:** https://paulmaleta2012-lab.github.io/Cars-arena-web/cars-arena-3d.html?v=0.3-dev  
**Repository:** https://github.com/paulmaleta2012-lab/Cars-arena-web  
**Vollständiges Projektarchiv (ZIP):** https://github.com/paulmaleta2012-lab/Cars-arena-web/archive/refs/heads/main.zip  
**Underground Edition als Rückfallebene:** https://paulmaleta2012-lab.github.io/Cars-arena-web/?v=underground

## Aktueller Stand
Version 0.3 ist ein Entwickler-Build: zehn Minigames sind sofort testbar, das Menü ist in eigene Bereiche aufgeteilt, Rudi führt durch drei Sprechblasen, Button-/Spiel-Sounds bleiben an und Hintergrundmusik lässt sich separat ausschalten.

## 1. Menü und Navigation
Die frühere überladene Startseite wurde zerlegt:
- **Startseite:** Spielmodi, Garage, Karriere/Shop, Tutorial.
- **Modus-Auswahl:** eigene Seite mit zehn kompakten Karten, Detailbeschreibung und Ziel.
- **Garage:** eigener Showroom und Fahrzeugauswahl.
- **Karriere/Shop:** Fahrzeuge und Upgrades.
- **Tutorial:** geführter Einstieg.

Die vollständige Modusbeschreibung erscheint erst bei Auswahl und liegt nicht mehr als Textwand auf dem Hauptmenü.

## 2. Tutorial mit Rudi
Das Tutorial ist jetzt ein Charakter-Dialog statt einer langen Textseite:
1. Rudi erklärt Links/Rechts, Auto-Gas und Hop.
2. Er erklärt Credits: 45 Credits für jeden beendeten Lauf, zusätzlich 95 Credits für einen Sieg und einmalig 350 Credits für den Tutorialabschluss.
3. Er erklärt Fahrzeug-Skills, Cooldowns und die spätere Release-Freischaltung.

Der Text wird schrittweise in einer Sprechblase eingeblendet. Das Tutorial kann auch später über die Startseite erneut geöffnet werden. Der einmalige Bonus wird nicht mehrfach vergeben.

## 3. Entwickler-Modus und Release-Fortschritt
**Jetzt:** `DEV_UNLOCK_ALL=true`. Alle zehn Minigames sind frei anwählbar.

**Wichtig für später:** Test-Siege werden in `testWins` gespeichert und zählen nicht als Release-Karrieresiege. Echte Release-Siege stehen separat in `wins`. Für den normalen Release wird `DEV_UNLOCK_ALL=false` gesetzt. Die geplante Freischaltleiter bleibt erhalten:

| Echte Karrieresiege | Modus |
|---:|---|
| 0 | Drop Arena |
| 1 | City Escape |
| 2 | Drift District |
| 4 | Dozer Run |
| 6 | Money Job |
| 8 | Checkpoint Rush |
| 10 | Convoy Guard |
| 12 | Stunt Lab |
| 15 | Bumper Arena |
| 18 | Relay Heist |

So kann jeder Modus ohne Grind getestet werden, während die spätere Release-Progression erhalten bleibt.

## 4. Credits und Käufe
- Jeder beendete Lauf: +45 Credits.
- Siegbonus: zusätzliche +95 Credits.
- Einmaliger Tutorialbonus: +350 Credits.
- Credits werden für Fahrzeuge und Upgrades verwendet.
- Vorhandene lokale Credits und gekaufte Fahrzeuge bleiben beim Update im Browserprofil erhalten.
- Der Fortschritt wird über `localStorage` gespeichert und nicht automatisch mit anderen Geräten synchronisiert.

## 5. Sounds und Musik
- Button-Sounds und Spiel-Soundeffekte sind immer aktiv.
- Motor- und Ereignis-Sounds bleiben unabhängig von der Musik aktiv.
- Hintergrundmusik hat einen eigenen Schalter `MUSIK: AN/AUS`.
- Audio startet nach der ersten Benutzerinteraktion, weil mobile Browser Audio vor einem Tap häufig blockieren.
- Musik und Motor-/Effektsounds sind prozedural erzeugt; professionelle Aufnahmen und ein vollständiger Soundtrack fehlen.

## 6. Garage und Fahrzeuge
Die Garage hat einen größeren Showroom-Sichtbereich und eine weiter herausgezoomte Kamera, damit das Modell nicht vom Infopanel verdeckt werden soll.

Die zehn Fahrzeuge besitzen jetzt eigene Modellzweige statt einer gemeinsamen Grundkarosserie:
- **Blitz:** niedriger Sportwagen.
- **Vortex:** Pulse-Hypercar mit seitlichen Turbinen.
- **Bastion:** breiter Heavy-SUV mit Rammschutz.
- **Frost:** höherer Rally-SUV mit Dachträger und Ersatzrad.
- **Nova:** flacher Hypercar mit Canopy und Aero-Finnen.
- **Phantom:** kantiger Stealth-Wedge mit seitlichen Klingen.
- **Raptor:** offener Offroad-Buggy mit Überrollkäfig und großen Reifen.
- **Comet:** breites Drift-Coupé mit Flares und Heckflügel.
- **Echo:** rundes EV-/Holo-Modell mit Sensor-Halo.
- **Titan:** schweres Ketten-/Tankfahrzeug mit Turm und Kanone.

Alle Fahrzeuge haben weiter eigene Tempo-/Grip-/Gewichtswerte, eine aktive Fähigkeit und einen passiven Vorteil.

## 7. Drop Arena: mehr Tempo und Sprung
Die langsame Arena-Steuerung wurde gezielt verändert, ohne das gute Fahrgefühl der Straßenmodi pauschal umzuschreiben:
- Drop-Arena-Bewegung: seitliche Lenkgeschwindigkeit etwa 19,5 Einheiten/s zuzüglich Fahrzeug-Handling.
- Angezeigtes Grundtempo wird entsprechend erhöht.
- Seitliche Bewegung bleibt im Hex-Feld; Vor-/Zurückbewegung schwingt, damit der Spieler nicht einfach aus der Arena herausfährt.
- Hop-Startgeschwindigkeit in Drop Arena: 16,4; in anderen Modi: 14,2.
- Warn-/Einsturzfenster der Hex-Felder: rund 1,05 Sekunden.
- Bumper Arena hat eine eigene, niedrigere Bewegungsabstimmung.

Diese Werte sind ein erster Entwickler-Tuningpass und müssen auf dem Handy im echten Spielgefühl geprüft werden.

## 8. Vier Add-ons dieses Updates
Genau zwei Grafik- und zwei Gameplay-Erweiterungen:

**Grafik**
1. **Distinct Vehicle Silhouettes:** zehn unterschiedliche Karosseriearchitekturen, Proportionen und Fahrzeugtypen.
2. **Rudi Coach Interface:** sympathischer Charakter und gestaffelte Sprechblasen als Tutorial-Oberfläche.

**Gameplay**
1. **Developer Open Garage:** alle zehn Modi sind im Test-Build frei; Test-Siege laufen getrennt von Release-Karrieresiegen.
2. **Drop Arena Turbo Movement:** deutlich stärkere seitliche Bewegung, höherer Hop und kürzeres Tile-Warnfenster.

## 9. QA-Prüfung
Der aktuelle Quellstand besteht **19/19 statische Prüfungen**:
- JavaScript-Syntax ist gültig.
- Keine doppelten HTML-IDs und keine fehlenden statischen DOM-Referenzen.
- Alle zehn Modi und alle zehn Fahrzeugprofile sind vorhanden.
- Entwickler-Freischaltung und getrennte Test-/Release-Siege sind im Quellcode vorhanden.
- Drei Tutorialschritte, schrittweise Texteinblendung und Credit-Erklärung sind vorhanden.
- Button-/Effektsounds und separat schaltbare Hintergrundmusik sind vorhanden.
- Fahrzeugvarianten, Garage-Sichtbereich und Drop-Arena-Tuning sind vorhanden.

Das ist ein Code-/Strukturcheck, kein manueller Test jeder Runde.

## 10. Offene Probleme
1. Die Garage muss nach diesem Umbau auf dem Samsung-Gerät geprüft werden, insbesondere ob wirklich jedes Modell vollständig sichtbar ist.
2. Die Silhouetten sind stärker unterschieden, aber Materialqualität, Texturen, Details und Animationen müssen weiter verbessert werden.
3. Drop Arena braucht reale Tests: Seitwärtsreaktion, Sprunghöhe, Tile-Timer und Fairness müssen mit mehreren Runden feinjustiert werden.
4. Alle zehn Minigames müssen einzeln auf Spielspaß, Schwierigkeit, Fehlerbedingungen und Belohnungen getestet werden.
5. Polizei- und Rivalen-KI benötigen bessere Taktiken, Formationen und lesbare Verhaltensweisen.
6. Professionelle Motor-, Reifen-, Aufprall- und Umgebungsaufnahmen sowie ein richtiger Soundtrack fehlen.
7. Echter Online-Multiplayer ist noch nicht vorhanden. Die Lobby bleibt eine lokale Vorschau; ein Backend-Server und Synchronisierung fehlen.
8. Es gibt noch keine bestätigten FPS-, GPU- oder Temperaturmessungen auf dem Samsung-Handy.

## 11. Nächste Schritte
1. Version 0.3 auf dem Handy öffnen: Startseite, Rudi-Tutorial, Musikschalter und Modus-Auswahl prüfen.
2. Garage testen: jedes Auto durchblättern und bestätigen, dass die gesamte Karosserie sichtbar und jedes Modell klar erkennbar ist.
3. Drop Arena testen: schnelle Links-/Rechts-Bewegung, Mega-Hop und Tile-Warnzeit überprüfen.
4. Straßenmodi gegen Drop Arena vergleichen, damit nur die Arena deutlich schneller wird und das bisher gute Straßen-Fahrgefühl erhalten bleibt.
5. Gegner-KI, Power-up-Trefferzonen und Modus-Balance verbessern.
6. Hochwertige Modelle, Reifen-/Fahrwerksanimationen, Driftspuren, Rauch, Staub, Funken und bessere Soundassets ergänzen.
7. Erst danach echte Online-Räume mit maximal fünf Fahrzeugen und Bot-Fill über einen Backend-Server entwickeln.

## Entwicklungsregeln
- Bei jedem Update vollständigen Quellcode, Live-Link, ZIP-Link, Übergabe, QA-Bericht und Roadmap aktualisieren.
- Genau zwei neue Grafik- und zwei neue Gameplay-Add-ons pro Update ergänzen und separat benennen.
- Im Entwicklungs-Build alle Modi testbar halten.
- Release-Freischaltungen erst für den normalen Spiel-Build aktivieren; Test-Siege nie auf die Release-Karriere anrechnen.
- Keine nicht implementierten Funktionen als fertig darstellen.
- Die bisherige Underground Edition als Rückfallebene behalten.

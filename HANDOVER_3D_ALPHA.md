# Cars Arena — 3D Alpha 0.4 Developer Build · Projektübergabe

**Stand:** 31. Dezember 2026  
**Aktive Arbeitsbasis:** separate Babylon.js/WebGL-3D-Alpha  
**Quellcode:** `cars-arena-3d.html` auf `main`  
**Live-Test:** https://paulmaleta2012-lab.github.io/Cars-arena-web/cars-arena-3d.html?v=0.4-dev  
**Repository:** https://github.com/paulmaleta2012-lab/Cars-arena-web  
**Vollständiges Projektarchiv (ZIP):** https://github.com/paulmaleta2012-lab/Cars-arena-web/archive/refs/heads/main.zip  
**Underground Edition als Rückfallebene:** https://paulmaleta2012-lab.github.io/Cars-arena-web/?v=underground

## Kurzüberblick
0.4 baut auf dem 3D-Entwicklerstand 0.3 auf. Die Garage und die Aufteilung des Hauptmenüs bleiben erhalten. Die Steuerung wurde auf Wischgesten plus drei Aktionsbuttons reduziert. Rudi führt jetzt durch sieben kurze Sprechblasen und danach durch eine 30-Sekunden-Übungsfahrt. City Escape ist keine endlose Gerade mehr, sondern eine geschlossene Stadt-Arena mit mehreren Polizeiwellen, einem sich verkleinernden Straßensperren-Kordon, Gassen und Täuschmanövern.

Der Entwickler-Build lässt alle zehn Minigames offen. Sieg-Freischaltungen bleiben für den späteren normalen Release-Modus vorgesehen.

## 1. Steuerung
- **Auto-Gas:** Das Auto fährt automatisch vorwärts.
- **Lenken:** Finger auf der Spielfläche halten und nach links/rechts ziehen. Die Stärke des Ziehens bestimmt den Lenkeinschlag.
- **HOP:** Ein Touch-Button zum Springen.
- **SKILL:** Ein Touch-Button für die individuelle Fahrzeugfähigkeit. Der Cooldown wird angezeigt.
- **PAUSE:** Ein Touch-Button zum Pausieren/Fortsetzen.

Es gibt keine separaten Links-/Rechts- oder Slide-Buttons mehr. In Drift District wird der Drift durch eine deutliche Lenkbewegung ausgelöst. Fahrzeuge mit SLIDE-Fähigkeit können zusätzlich einen Drift-Impuls starten.

## 2. Rudi-Tutorial und Trainingsfahrt
Rudi führt durch sieben nacheinander eingeblendete Sprechblasen:
1. Willkommen und Überblick.
2. Automatisches Gas und Wischlenkung.
3. HOP und Hindernisse.
4. Fahrzeug-Skills und Cooldowns.
5. Power-ups.
6. Credits, Teilnahmebelohnung, Siegbonus und Tutorialbonus.
7. Karriere und Modusfreischaltung.

Danach startet eine **30-Sekunden-Trainingsfahrt** auf einer breiten, freien Übungsplattform. Vier Aufgaben müssen abgeschlossen werden:
- nach links und rechts wischen,
- HOP benutzen,
- den Fahrzeug-Skill benutzen,
- drei Trainings-Coins einsammeln.

Die einmaligen 350 Start-Credits gibt es erst nach bestandener Trainingsfahrt. Überspringen der Gesprächsschritte führt direkt in die Trainingsfahrt; es vergibt nicht automatisch den Bonus.

## 3. Credits, Shop und Entwickler-Freischaltung
- Beendeter regulärer Lauf: **45 Credits**.
- Siegbonus: **zusätzliche 95 Credits**.
- Erste bestandene Tutorial-Trainingsfahrt: **einmalig 350 Credits**.
- Shop: Fahrzeuge und Upgrades.
- Upgrades: Turbo-Kern, Grip-Kit und Panzerplatte, jeweils bis Stufe 3.
- Das Profil wird lokal per `localStorage` gespeichert.

`DEV_UNLOCK_ALL=true` lässt alle zehn Minigames während der Entwicklung offen. Siege werden in `testWins` getrennt vom späteren Release-Fortschritt `wins` gezählt. Für die spätere Release-Version ist die Win-basierte Freischaltleiter bis 18 Siege hinterlegt; zum normalen Release muss der Entwickler-Schalter auf `false` gesetzt werden.

## 4. City Escape — neue Stadt-Arena
City Escape ist jetzt eine Stadtfläche mit Kreuzungen und Gebäudeblöcken statt einer langen geraden Straße.
- Vier Zufahrtsrichtungen und mehrere Polizeiwellen.
- Die Wellen kommen gestaffelt im Verlauf des 65-Sekunden-Laufs.
- Ein beweglicher Polizei-Kordon aus vier Seiten zieht sich in drei Phasen zusammen. Der Ziel-Halbradius reduziert sich von 44 über 35 und 26 auf 18 Einheiten.
- Wer zu lange außerhalb des Bezirks bleibt, wird bestraft und kann die Runde verlieren.
- Gassen-Abkürzungen geben Punkte und einen kurzen Boost.
- Schnelle Richtungswechsel können nahe Polizeiautos in eine Fake-out-Reaktion locken.
- Der Phantom-Decoy platziert eine falsche Fahrzeugposition. Die Polizei verfolgt während der Wirkungszeit diesen Köder.
- Polizeiautos verwenden eine einfache, gebäudebewusste Straßenwahl: Sie versuchen, Gebäudeblöcke über freie Quer- oder Längswege zu umgehen.

**Grenze des aktuellen Prototyps:** Die Polizei besitzt noch kein vollwertiges Navigationsnetz oder taktisches GTA-ähnliches Teamverhalten. Die Straßensperren bewegen sich sichtbar und werden über die Kordon-/Außenzonenlogik abgebildet; sie sind noch keine vollständig physikalischen, einzeln kollidierbaren Barrieren.

## 5. Fahrzeuge, Garage und Grafik
- Zehn Fahrzeuge: Blitz, Vortex, Bastion, Frost, Nova, Phantom, Raptor, Comet, Echo und Titan.
- Jedes Auto hat eigene Fahrzeugwerte und einen eigenen Skill mit Cooldown.
- Die Garage behält den separaten Showroom. Beim Fahrzeugwechsel fährt das Modell nun seitlich in die Präsentationsposition ein.
- City Escape besitzt Suchscheinwerfer, beleuchtete Dächer, warme Schaufenster und animierte Dach-Billboards.
- Die bestehende 3D-Basis nutzt Babylon.js 9.40.0/WebGL, prozedurale Meshes, Materialien, Schatten, Fog und Glow.

Die Modelle sind echte 3D-Meshes, aber weiterhin prozedurale Prototypen und keine finalen, handmodellierten GLB-/PBR-Assets.

## 6. Sound
- Button- und Spiel-SFX sind aktiv und haben keinen separaten Ausschalter.
- Die Hintergrundmusik besitzt einen eigenen MUSIK AN/AUS-Schalter.
- Motor-Loop und Ereignis-Sounds werden prozedural erzeugt. Professionell aufgenommene Motor-, Reifen-, Crash- und Umgebungs-Sounds sowie ein vollständiger Soundtrack fehlen noch.
- Mobile Browser geben Audio erst nach einer echten Benutzerinteraktion frei.

## 7. Genau vier neue Add-ons in 0.4

**Grafik**
1. **Garage Roll-In:** Das ausgewählte Fahrzeug fährt mit einer kurzen Ease-out-Animation in die Showroom-Präsentationsposition.
2. **City Night-Life Package:** animierte Dach-Billboards und bewegliche Polizei-Suchscheinwerfer beleben die Stadt-Arena.

**Gameplay**
1. **Police Street Pursuit:** Polizeiwellen greifen aus mehreren Zufahrtsrichtungen an; die Streifenwagen wählen einfache freie Quer-/Längswege um Gebäude herum.
2. **Alley Boost Routes:** vier Gassen-Abkürzungen in der Stadt geben +125 Punkte und einen kurzen Boost.

Die größere Stadt-Arena, das siebenstufige Tutorial und die Touch-Steuerung sind die ausdrücklich gewünschten Kernänderungen dieses Updates, nicht zusätzliche Add-ons.

## 8. Technische Prüfungen
Vier getrennte Review-Rollen wurden als nachvollziehbare Quell-/Strukturprüfungen eingesetzt:
- Code Architect
- Graphics Reviewer
- Gameplay Designer
- Bug Hunter

Der aktuelle statische Check umfasst **24 Prüfungen**. JavaScript-Syntax, doppelte HTML-IDs und fehlende statische UI-Referenzen wurden ebenfalls kontrolliert. Das ist keine manuelle Spielabnahme und ersetzt keinen Test auf dem Zielgerät.

## 9. Bekannte Probleme und Grenzen
1. Kein bestätigter vollständiger Samsung-Handytest für 0.4. Steuergefühl, FPS, Temperatur, Audio und Bildschirmaufteilung müssen in echten Spielrunden geprüft werden.
2. Die Stadt-Polizei nutzt noch einfache lokale Straßenwahl, keine vollständige Pfadfindung, keine Sichtlinien-/Deckungslogik und keine komplexen Polizeitaktiken.
3. Die Kordon-Begrenzung ist ein visueller Sperren-Ring mit Außenzonenlogik, noch kein durchgehend physikalisches Barrikaden-System.
4. Die 30-Sekunden-Trainingsfahrt und die vier Quests sind im Code vorhanden, müssen aber manuell auf dem Handy getestet werden.
5. Die zehn Minigames müssen einzeln auf Schwierigkeit, Missionen, Fahrzeug-Balance und Spielspaß geprüft werden.
6. Die Grafik nutzt prozedurale 3D-Meshes; hochwertige Modell- und Textur-Assets fehlen noch.
7. Die Online-Lobby ist weiterhin nur eine lokale Vorschau. Es gibt keinen Multiplayer-Server und keine echte Synchronisierung.
8. Sounds sind synthetisiert; professionelle Aufnahmen und Musik fehlen.
9. Fortschritt wird lokal im Browser gespeichert, nicht in der Cloud.

## 10. Nächste Schritte
1. Auf dem Handy die sieben Rudi-Dialoge und die gesamte Trainingsfahrt testen.
2. Wischsteuerung mit nur HOP/SKILL/PAUSE in allen zehn Modi prüfen.
3. City Escape mit allen Polizeiwellen, Kordon-Stufen, Gassen, Fake-outs und Phantom-Decoy spielen; Suchzeiten und KI-Geschwindigkeit balancieren.
4. Drop Arena und die anderen Modi separat auf Tempo, Sprünge, Trefferzonen und Aufgaben prüfen.
5. Fahrzeug-Silhouetten, Animationen, Materialien, Reifen-/Driftspuren und Partikeleffekte weiter aufwerten.
6. FPS und Temperatur auf dem Zielgerät messen und die Renderqualität abstimmen.
7. Erst nach den Spieltests echten Multiplayer mit maximal fünf Fahrzeugen und Bot-Fill über einen Backend-Server entwickeln.

## Entwicklungsregeln
- Die Underground Edition bleibt als Rückfallebene erhalten.
- Bei jedem Update werden Code, Live-Link, ZIP, Übergabe, QA-Bericht und Roadmap aktualisiert.
- Zusätzlich zu den ausdrücklich gewünschten Änderungen genau zwei neue Grafik- und zwei neue Gameplay-Add-ons ergänzen und separat benennen.
- Alle Minigames bleiben im Entwickler-Build offen; Release-Freischaltungen werden erst für den normalen Spieler aktiviert.
- Keine noch nicht gebauten Funktionen als fertig darstellen.

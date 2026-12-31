# Cars Arena — Underground Edition: QA-Notizen

## Aktive Spielbasis

Der aktive Build wurde auf die Codebasis von Cars Arena Web 1.6 zurückgesetzt und darauf erweitert. Die frühere 2.0-Neufassung mit Babylon.js ist nicht mehr die aktive Version. Die alte 2.0-Datei wurde im Branch `archive/v2-rejected` aufbewahrt.

## Statische Prüfungen, die in dieser Sitzung ausgeführt wurden

- Beide eingebetteten JavaScript-Blöcke wurden mit dem JavaScript-Parser geprüft.
- Keine doppelten statischen HTML-IDs gefunden.
- Alle festen `$('...')`-DOM-Referenzen wurden mit vorhandenen IDs verglichen. `garageLockNote` wird absichtlich dynamisch in der Garage erzeugt.
- Der Fahrzeugkatalog enthält zehn Einträge.
- Es sind exakt vier Spielmodus-Schlüssel im aktiven Setup vorhanden: SURVIVAL, POLICE, BULLDOZER und DRIFT.
- Die ursprünglichen Hexagon- und Arena-Zeichenfunktionen sind im Code vorhanden.
- Shop-, Karriere-, Tutorial- und Garage-Elemente sind vorhanden.
- Tutorial-Übergänge, Bonus-Pickup, sichere Übungsfelder, Sieg-/Credit-Buchung und die vier neuen Ergänzungen wurden auf Code-Ebene gegengeprüft.
- Mehrere gefundene Logikprobleme wurden im selben Arbeitsdurchgang korrigiert: doppelte Turbo-Upgrade-Anwendung, fehlender Landing-Bonus in Survival und ein zu ungerichteter Tutorial-Pickup.

## Spiel- und Feature-Prüfung

### Garage und Fahrzeuge
- Zehn Modelldefinitionen existieren.
- Die Garage verwendet `garage3DCanvas` und `drawGarage3D()`, mit individuellen Modellformen und Fahrzeugwechsel.
- Fahrzeug-Vorschau ist von der tatsächlich ausgewählten/gekauften Karre getrennt.
- Kauf- und Auswahlaktionen sind im Code verdrahtet.

### Originale Spielmodi
- Hex Survival behält das Hexagon-Tile-System und seine Warn-/Fallzustände.
- City Escape behält die Verfolgungslogik.
- Dozer Chase behält die Abrissmaschine und die Hindernisroute.
- Drift Park behält Driftwertung und Drift-Gates.

### Fortschritt und Tutorial
- Startprofil: 350 Credits, Blitz freigeschaltet.
- Fahrzeug- und Upgrade-Käufe werden lokal gespeichert.
- Modusfreischaltung: 0/1/3/5 Siege.
- Tutorial: fünf geführte Schritte; währenddessen keine Bots und keine fallenden Hex-Kacheln. Das Power-up erscheint erst, nachdem die Fähigkeit benutzt wurde.
- Tutorial-Abschluss gibt einmalig 350 Credits.

### Vier neue Ergänzungen
- Grafik: Aurora Sky.
- Grafik: Showroom Scanner.
- Gameplay: Precision Landing Recharge.
- Gameplay: Triple Prism Overdrive.

## Was NICHT getestet wurde

- Die Anwendung wurde in dieser Sitzung nicht in einem echten Browser mit gerenderter Spielszene durchgespielt.
- Es gab keinen manuellen Samsung-/Tablet-Test.
- Touch-Zonen, reale Audiofreigabe, FPS, Kollisionen und die subjektive Spielbarkeit sind daher nicht abgenommen.
- Es wurden keine 30 vollständigen Spielrunden ausgeführt und keine vier unabhängigen autonomen KI-Tester eingesetzt.
- Ein JavaScript-Syntaxcheck belegt nicht, dass die Garage auf jedem Bildschirm korrekt sichtbar ist oder dass sich das Spiel gut anfühlt.

## Veröffentlichen

GitHub Pages wird über GitHub Actions gebaut und veröffentlicht. Der letzte Code-Commit muss in einem erfolgreichen Pages-Deploy enden, bevor die Änderung als live bezeichnet wird.

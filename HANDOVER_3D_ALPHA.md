# Cars Arena — 3D Alpha Handover

**Stand:** 31. Dezember 2026  
**Aktive Arbeitsbasis:** separate Babylon.js 3D-Alpha-Seite, zusätzlich zur erhaltenen Underground Edition  
**Code:** `cars-arena-3d.html` auf `main`  
**Preview:** https://paulmaleta2012-lab.github.io/Cars-arena-web/cars-arena-3d.html?build=3d-alpha  
**Repository:** https://github.com/paulmaleta2012-lab/Cars-arena-web  
**Vollständiges Repository-Archiv:** https://github.com/paulmaleta2012-lab/Cars-arena-web/archive/refs/heads/main.zip  
**Bestehender Fallback:** https://paulmaleta2012-lab.github.io/Cars-arena-web/?v=underground

## Was ist neu?

Die neue Seite ist eine getrennte Alpha und ersetzt die bisherige Startseite nicht. Sie lädt Babylon.js 9.40.0 und rendert Autos, Räder, Stadtgebäude, Arena, Tore, Hindernisse, Licht und Schatten als echte 3D-Meshes über WebGL. Es ist nicht mehr die alte Canvas-Perspektivprojektion.

Das HUD wurde neu aufgebaut:
- Kennzahlen liegen in einer eigenen responsiven Vier-Spalten-Leiste.
- Das Missionsziel steht in einer getrennten Zeile.
- Touch-Steuerung ist unten verankert und berücksichtigt Safe Areas.
- Menüs und Dialoge sind innerhalb ihrer eigenen Bereiche scrollbar.
- Text wird bei schmalen Displays umbrochen oder abgeschnitten, statt andere Bedienelemente zu überdecken.

## Zehn Minigames

1. **Drop Arena** — Hexagon-Tiles warnen vor dem Einsturz; überlebe 40 Sekunden und bleib auf der Plattform.
2. **City Escape** — entkomme einer zunehmend größeren Polizeiverfolgung, weiche Gegenverkehr aus und sammle Beinahe-Kollision-Boosts.
3. **Drift District** — sammle Driftpunkte und triff Neon-Gates.
4. **Dozer Run** — die Abrissmaschine schiebt von hinten nach; weiche Baustellenhindernissen aus und nutze Boosts.
5. **Money Job** — sammle fünf Pakete und erreiche den Lieferbereich.
6. **Checkpoint Rush** — triff acht Checkpoint-Tore innerhalb des Zeitlimits.
7. **Convoy Guard** — bleib in der Nähe des Transporters und schütze ihn bis zur Ankunft.
8. **Stunt Lab** — spring über Rampen und lande dreimal sauber.
9. **Bumper Arena** — remple vier Rivalen aus der runden Arena.
10. **Relay Heist** — sammle drei Datenkerne in der vorgegebenen Reihenfolge und erreiche den Exit.

Alle zehn Modi sind in dieser Alpha anwählbar. Ihre Balance und das Spielgefühl sind noch nicht durch echte Spielrunden abgenommen.

## Zehn Fahrzeuge

Blitz, Vortex, Bastion, Frost, Nova, Phantom, Raptor, Comet, Echo und Titan. Jedes besitzt Werte, eine aktive Fähigkeit und einen passiven Vorteil. In der Garage kann durch alle Modelle geblättert werden; gesperrte Fahrzeuge müssen mit Credits freigeschaltet werden.

## Vorhandene Systeme

- Touch-Steuerung: links/rechts halten, Hop, Fähigkeit, Pause; horizontales Ziehen ist ebenfalls möglich.
- Drift-Schalter in Drift District.
- Zehn aktive Fahrzeug-Skills mit Cooldowns.
- Garage und Shop mit Credits.
- Upgrades: Turbo-Kern, Grip-Kit und Panzerplatte, jeweils bis Stufe 3.
- Geführtes Tutorial mit einmaliger Belohnung.
- Lokale Speicherung über `localStorage`.
- Web-Audio: prozeduraler Motor-Loop und kurze Ereignis-Sounds.
- Lobby-Vorschau mit fünf Plätzen, die Bots auffüllen.

**Wichtig: Die Lobby ist derzeit nur eine lokale Vorschau. Es gibt keinen Multiplayer-Server und keine echten Online-Räume.** Das vorhandene 5-Auto-Fill-Prinzip ist nur in der Vorschau sichtbar.

## Vier neue Add-ons dieses Updates

**Grafik**
1. **Neon Underglow Chassis:** farblich passende leuchtende Unterbodenleisten für jedes Auto.
2. **City Traffic Lights & Oncoming Traffic:** bewegliche 3D-Gegenverkehrsautos, Ampeln und Stadt-Signale.

**Gameplay**
1. **Near-Miss Turbo Chain:** knappes Vorbeifahren am Gegenverkehr gibt einen kleinen Boost und Punkte.
2. **Ordered Relay Cores:** die drei Datenkerne müssen in der Reihenfolge 1 → 2 → 3 eingesammelt werden.

## Vier Review-Rollen und Prüfergebnis

Die Rollen sind getrennte, nachvollziehbare Prüfbereiche im Code, **keine vier autonomen KI-Agenten**.

| Rolle | Prüfbereich | Ergebnis |
|---|---|---:|
| Code Architect | zehn Modi, zehn Autos, Speicherung, Eingaben | 4/4 |
| Graphics Reviewer | Babylon/WebGL, Meshes, Licht/Schatten/Nebel, Stadt, Underglow | 5/5 |
| Gameplay Designer | Modusziele, Fahrzeug-Skills, Near-Miss, Relay-Reihenfolge, Konvoi-Tempo | 5/5 |
| Bug Hunter | JavaScript-Syntax, eindeutige IDs, Szenenaufbau, Moduszustand, Traffic-Update | 5/5 |
| **Gesamt** | **statische Strukturprüfungen** | **19/19** |

Diese Prüfungen belegen nicht, dass die Modi Spaß machen oder dass das Spiel auf jedem Handy ruckelfrei läuft.

## Offene Probleme und Grenzen

1. **Echter Gerätetest fehlt:** noch kein bestätigter vollständiger Test auf dem Samsung-Handy. Touch-Gefühl, reale Bildrate, Wärmeentwicklung und Audio müssen dort geprüft werden.
2. **Grafik ist prozedural:** Das ist echtes 3D, aber noch keine Produktion mit handmodellierten GLB-Fahrzeugen, hochwertigen Texturen, Rigging und ausgearbeiteten Animationen.
3. **Gameplay-Balance:** Die zehn Modi haben eigene Ziele und Grundschleifen, brauchen aber mehrere echte Testrunden und Feintuning.
4. **Fahrzeug-Balance:** Die zehn Skills funktionieren als Grundsystem, brauchen aber eine präzise Fahrzeug-gegen-Modus-Balance.
5. **Online:** echte Räume, Synchronisation und Bot-Fill brauchen einen separaten Backend-Server.
6. **Audio:** Der Motor ist prozedural erzeugt; professionelle Motor-, Reifen-, Aufprall- und Umgebungsaufnahmen fehlen.
7. **Speicherung:** Fortschritt liegt nur in diesem Browser auf diesem Gerät und ist kein Cloud-Speicher.

## Nächste Schritte

1. Auf dem Handy alle zehn Modi einzeln spielen und die Steuerung prüfen.
2. Für jeden Modus Ziel, Fehlerbedingungen, Schwierigkeit und Belohnung nach echten Läufen abstimmen.
3. Fahrzeugwerte und Fähigkeiten pro Modus in einer Balance-Matrix testen.
4. Reifen-/Fahrwerksanimationen, Driftspuren, Partikel, Sprung-/Landeeffekte und detailliertere Modelle ergänzen.
5. Babylon-Rendering auf dem Zielgerät profilieren und die Qualität dynamisch anpassen.
6. Erst danach echten Online-Multiplayer mit maximal fünf Fahrzeugen und Bot-Fill entwickeln.

## Entwicklungsregeln

- Bestehende Underground Edition als Rückfallebene bewahren.
- Jede Änderung am 3D-Build in dieser Handover-Datei, dem QA-Bericht und der Roadmap dokumentieren.
- Bei jedem Update genau zwei neue Grafik- und zwei neue Gameplay-Add-ons ergänzen und separat benennen.
- Keine noch nicht gebauten Funktionen als fertig darstellen.
- Preview-Link, vollständigen Quellcode und dieses Übergabedokument bei jedem Update sichern.

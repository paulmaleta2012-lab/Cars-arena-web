# Cars Arena — 3D Alpha 0.2 · Projektübergabe

**Stand:** 31. Dezember 2026  
**Aktive Arbeitsbasis:** separate Babylon.js/WebGL-3D-Alpha  
**Code:** `cars-arena-3d.html` auf `main`  
**Preview:** https://paulmaleta2012-lab.github.io/Cars-arena-web/cars-arena-3d.html?build=3d-alpha  
**Repository:** https://github.com/paulmaleta2012-lab/Cars-arena-web  
**Vollständiges Projektarchiv:** https://github.com/paulmaleta2012-lab/Cars-arena-web/archive/refs/heads/main.zip  
**Bisherige Underground Edition als Rückfallebene:** https://paulmaleta2012-lab.github.io/Cars-arena-web/?v=underground

## Was ist in 3D Alpha 0.2 neu?

### Sichtbarkeit, Kamera und Lesbarkeit
- Die Garage verwendet jetzt eine eigene Showroom-Szene statt der Hex-Arena als Hintergrund.
- Im Garage-Dialog ist oben ein freier 3D-Sichtbereich reserviert. Das ausgewählte Fahrzeug rotiert auf einem beleuchteten Showroom-Sockel.
- Die Fahrzeugvorschau wird so ausgerichtet, dass sie nicht hinter dem unteren Infopanel verschwindet.
- Im Rennen folgt eine Babylon.js-FollowCamera dem Fahrzeug von schräg hinten und mit erhöhter Kameraposition.
- Das Menü zeigt kurze Modus-Karten und genau eine ausführlichere Beschreibung des ausgewählten Modus.
- Die Credits, Siege und der nächste Freischaltpunkt stehen direkt im Karrierebereich.
- Der alte Hinweisbalken, der die Touch-Tasten verdeckte, ist aus dem Fahrbereich entfernt.
- Die Renderauflösung wird für kleinere Displays anders skaliert.
- Bodenflächen, die übereinander lagen, wurden getrennt, um Z-Fighting und Flackern zu verringern.

### Zehn Minigames und Freischaltungen
Alle zehn Modi sind in der Alpha auswählbar, werden aber erst über Siege freigeschaltet. Die Reihenfolge und der erforderliche Gesamtstand:

| Siege insgesamt | Freigeschalteter Modus |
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

Damit wird nicht nach zehn Siegen bereits alles freigeschaltet. Die letzten Modi benötigen längere Fortschrittsstrecken.

### Credits, Tutorial und Shop
- Neues Profil: 350 Credits und Blitz als Startfahrzeug.
- Jeder beendete Lauf: +45 Credits.
- Siegbonus: zusätzliche +95 Credits.
- Tutorialabschluss: einmalig +350 Credits.
- Credits werden für Fahrzeuge und Upgrades ausgegeben.
- Upgrades: Turbo-Kern, Grip-Kit und Panzerplatte, je bis Stufe 3.
- Das Tutorial ist ein einmaliger globaler Einstieg. Es erscheint nicht vor jedem einzelnen Minigame.
- Es erklärt Lenkung, Springen, Fahrzeug-Skills, Credits, Fahrzeugkäufe und Modusfreischaltungen.
- Fortschritt wird in `localStorage` gespeichert und ist damit an diesen Browser/dieses Gerät gebunden.

### Fahrzeuge und Fähigkeiten
Zehn Fahrzeuge: Blitz, Vortex, Bastion, Frost, Nova, Phantom, Raptor, Comet, Echo und Titan. Jede Karre besitzt eigene Tempo-/Grip-/Gewichtswerte, eine aktive Fähigkeit und einen passiven Vorteil. Die Garage erklärt die Fähigkeit. Das Rennen zeigt den Skill mit Cooldown am HUD.

### Power-ups, Gegner und Fahrphysik
- Power-ups: Schild, Boost, Reparatur, Lieferpakete und Relay-Kerne.
- Die Sammel-Hitbox ist größer als das sichtbare Power-up (Radius 3,3 Welt-Einheiten, Magnet erweitert den Radius).
- Stadtverkehr wird bei Kontakt zur Seite gedrückt, statt direkt an eine neue Position teleportiert zu werden.
- Bumper-/Survival-Gegner erhalten einen Rückstoßimpuls. Rammfähigkeit und Schild verstärken den Stoß.
- Der PULSE-Skill verwendet ebenfalls Impulsphysik statt eines abrupten Positionssprungs.
- Fahrzeug-Bodenhöhe wird pro Arena gesetzt, damit Räder auf Straße, Hex-Kacheln und Bumper-Boden korrekt aufliegen.

### Sound
- Prozedural erzeugtes Motorgeräusch.
- Ereignis-Sounds für Start, Auswahl, Sprung, Power-up, Treffer, Fähigkeit, Gate, Drift, Sieg und Niederlage.
- Der Audio-Schalter ist im Menü erreichbar. Browser-Audio beginnt nach der ersten Benutzerinteraktion.
- Es sind noch keine professionell aufgenommenen Motor-/Umgebungs-Sounds oder vollständige Musiktracks integriert.

## Vier neue Erweiterungen dieses Updates

Dies sind genau vier neue Add-ons dieser Runde, zusätzlich zu den vorherigen Add-ons:

**Grafik**
1. **Drifting Cloudscape:** mehrere langsam wandernde 3D-Wolkencluster im Himmel.
2. **Warm Showroom & City Lighting:** beleuchteter Fahrzeug-Drehsockel mit warmem Spot-/Rosé-Fill-Licht sowie abwechslungsreichere Fassaden- und Fensterfarben.

**Gameplay**
1. **Momentum Bump Physics:** Kollisionen erzeugen Rückstoßimpulse, die Fahrzeuggewicht und RAM-/Schildzustand berücksichtigen. Gegner werden nicht mehr mit abrupten Positionssprüngen weggesetzt.
2. **18-Win Career Ladder:** gestaffelte Freischaltungen für die zehn Modi plus klare Teilnahme- und Sieg-Credits.

## Technische Basis
- Single-file HTML-Seite mit JavaScript.
- Babylon.js 9.40.0 über CDN.
- Echter WebGL-3D-Renderer mit prozeduralen Meshes, Materials, Lichtern, Schatten, Fog und FollowCamera.
- Touch-Steuerung: links/rechts halten, Hop, Fähigkeit, Pause; horizontales Ziehen ist ebenfalls möglich.
- Lokale Speicherung via `localStorage`.

## Prüfergebnis dieser Runde
Vier getrennte Prüfrollen wurden als strukturierte technische Reviews eingesetzt:
- Code Architect: 5/5
- Graphics Reviewer: 6/6
- Gameplay Designer: 7/7
- Bug Hunter: 7/7
- **Gesamt: 25/25 statische Prüfungen bestanden.**

Die Prüfungen umfassen JavaScript-Syntax, eindeutige HTML-IDs, vorhandene DOM-Referenzen, zehn Modi, zehn Fahrzeuge, Freischaltleiter, WebGL-/Mesh-Struktur, FollowCamera, Showroom, Wolken-/Lichtsystem, Power-up-Hitbox, Impulsphysik und Credits-System.

**Wichtig:** Das sind strukturierte Code-Reviews, keine vier autonomen KI-Agenten. Die statischen Prüfungen sind kein Ersatz für echtes Spielen.

## Offene Probleme und Grenzen
1. Kein bestätigter vollständiger Gerätetest auf dem Samsung-Handy nach dieser Änderung. FPS, Temperatur, Touchgefühl und Audio müssen dort getestet werden.
2. Die Fahrzeug- und Umgebungsmodelle sind echte 3D-Mesh-Prototypen, aber noch keine hochwertigen handmodellierten GLB-/PBR-Produktionsassets.
3. Das Spielgefühl und die Schwierigkeit aller zehn Modi müssen in echten Spielrunden gebalanced werden.
4. Die PolizeikI und die weiteren Bots brauchen noch mehr Taktiken, Formationen und lesbare Verhaltensweisen.
5. Die Lobby ist nur eine lokale Vorschau mit fünf Plätzen. Es gibt keinen Multiplayer-Server und keine echten Online-Räume.
6. Audio ist prozedural. Professionelle Aufnahmen und ein vollständiger Soundtrack fehlen.
7. Keine Messung realer FPS oder GPU-/Temperaturwerte auf dem Zielgerät.

## Nächste Schritte
1. Auf dem Handy die Garage, Menü und Kamera prüfen.
2. Alle zehn Modi einzeln testen; zunächst City Escape, Bumper Arena, Drop Arena und Dozer Run.
3. Touch-Lenkung, Sprung, Skills, Treffer, Power-ups und die neuen Sammel-Hitboxen prüfen.
4. Fahrzeuge gegen alle Modi balancen.
5. Reifen-/Fahrwerksanimationen, Driftspuren, Rauch, Staub, Funken und Landepartikel ergänzen.
6. Hochwertige 3D-Fahrzeug- und Umgebungsassets sowie echte Audioaufnahmen ergänzen.
7. Babylon-Rendering auf dem Zielgerät profilieren.
8. Erst danach echten Online-Multiplayer mit maximal fünf Fahrzeugen und Bot-Fill über einen separaten Server planen.

## Entwicklungsregeln
- Die bisherige Underground Edition als Rückfallebene erhalten.
- Bei jedem Update den vollständigen Code, Browserlink, Projektarchiv, Übergabe, QA-Bericht und Roadmap aktualisieren.
- Genau zwei neue Grafik- und zwei neue Gameplay-Add-ons pro Update ergänzen und separat nennen.
- Keine noch nicht implementierten Funktionen als fertig darstellen.
- Echte Online-Räume nur dann als vorhanden bezeichnen, wenn ein Backend-Server und Synchronisierung integriert sind.

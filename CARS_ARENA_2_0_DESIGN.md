# Cars Arena — Underground Edition: Spiel- und Technikdesign

## Richtung

Der aktuelle Build stellt die ursprüngliche Cars-Arena-Spielbasis wieder her. Die Hex-Arena, die vier originären Spielprinzipien und die individuellen Fahrzeuge bleiben erhalten. Fortschritt, Shop und Tutorial ergänzen die Spielschleife, statt die vorhandenen Maps durch vereinfachte Ersatzwelten auszutauschen.

## Renderer

Der aktive Spielbuild verwendet einen Canvas-basierten Perspektiv-/Pseudo-3D-Renderer. Weltgeometrie, Fahrzeugkörper und Garage werden in perspektivische Flächen projiziert. Es ist **keine vollständige WebGL-3D-Engine**. Das ist eine bewusste Wiederherstellung der älteren, spielerisch umfangreicheren Codebasis nach der misslungenen 2.0-Neufassung.

Ein späterer echter 3D-Port müsste die originale Map-Geometrie und die bestehenden Mechaniken übertragen, statt neue Spielwelten mit anderen Regeln zu erfinden.

## Fahrzeuge

Zehn Fahrzeuge mit unterschiedlichen Silhouetten und Fähigkeiten: Blitz, Vortex, Bastion, Frost, Nova, Phantom, Raptor, Comet, Echo und Titan. Das Garagenmodell nutzt individuelle Körper- und Anbauteile sowie eine perspektivische Darstellung auf einer rotierenden Präsentationsfläche.

## Spielmodi

1. **Hex Survival** — Hexagon-Tiles warnen nach Kontakt und sinken anschließend ab; Überleben und Gegnerkontrolle stehen im Mittelpunkt.
2. **City Escape** — Verfolgungsjagd durch Stadtbereiche mit Polizei-KI, Spurwechseln und Sprüngen.
3. **Dozer Chase** — vor einer breiten Abrissmaschine bleiben und eine Hindernisroute durchfahren.
4. **Drift Park** — Slides und Drift-Gates mit Kombowertung.

Weitere Minispiele sollen erst im Modusmenü erscheinen, wenn ihre Spielschleife, Karte, Ziele und Erfolg-/Fehlerbedingungen tatsächlich umgesetzt sind.

## Karriere und Wirtschaft

- Neues lokales Profil mit 350 Credits und Blitz als Startfahrzeug.
- Credits werden nach jedem Lauf vergeben; Siege bringen einen höheren Grundbetrag.
- Einmalige Tutorial-Belohnung: 350 Credits.
- Fahrzeugpreise zwischen 500 und 1.300 Credits.
- Drei Upgrades mit jeweils drei Stufen: Turbo-Kern, Grip-Kit und Panzerplatte.
- Modusfreischaltung über Siege: Survival ab Start, City nach 1 Sieg, Dozer nach 3 Siegen und Drift nach 5 Siegen.
- Speicherort: `localStorage`, also browser- und gerätegebunden.

## Tutorial

Das Tutorial läuft auf der originalen Hex-Arena und führt fünf Schritte aus: Lenken, Springen, Fähigkeit, Power-up einsammeln und vier Sekunden sichere Kontrolle. Während der Übung sind Gegner deaktiviert und Tiles fallen nicht. Die Belohnung wird nur einmal vergeben.

## Musik und Effekte

Die vorhandene Web-Audio-Implementierung generiert Motorgeräusch, Effekte und thematische Musik. Browser geben Audio üblicherweise erst nach einer Benutzerinteraktion frei.

## Vier neue Erweiterungen

**Grafik**
- **Aurora Sky:** animierte Lichtbänder im Spielhimmel.
- **Showroom Scanner:** animierter Lichtscan in der Garage.

**Gameplay** (über die Extras-Option abschaltbar)
- **Precision Landing Recharge:** sauberer Bodenkontakt löst einen kurzen Boost aus und reduziert die Fähigkeits-Abklingzeit.
- **Triple Prism Overdrive:** nach drei Power-ups folgt einmalig ein Boost mit kurzem Schild.

## Nicht enthalten

- Kein Online-Mehrspieler-Server und keine echten Online-Räume.
- Keine weiteren Minispiele außer den vier oben genannten.
- Keine vollständige WebGL-3D-Implementierung.
- Kein bestätigter manueller Browser- oder Tablet-Spieltest.

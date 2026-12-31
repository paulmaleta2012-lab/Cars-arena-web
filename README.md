# Cars Arena — Underground Edition

> **Neue 3D-Alpha zum Testen:** [Cars Arena 3D Alpha](https://paulmaleta2012-lab.github.io/Cars-arena-web/cars-arena-3d.html?build=3d-alpha) · [Kompletter Projektstand / ZIP](https://github.com/paulmaleta2012-lab/Cars-arena-web/archive/refs/heads/main.zip) · [Übergabe](HANDOVER_3D_ALPHA.md) · [QA-Bericht](QA_REPORT_3D_ALPHA.md) · [Roadmap](ROADMAP_3D_ALPHA.md)
>
> Die Alpha ist eine separate Babylon.js/WebGL-3D-Seite. Die bisherige Underground Edition bleibt als Fallback erhalten. Die Lobby der Alpha ist noch kein echter Online-Mehrspieler.


**Status:** überarbeiteter Spielstand auf Basis der ursprünglichen Cars-Arena-Version 1.6. Die verworfene Babylon-2.0-Neufassung ist nicht mehr die aktive Spielbasis.

## Spielen

- GitHub Pages: https://paulmaleta2012-lab.github.io/Cars-arena-web/?v=underground
- Repository: https://github.com/paulmaleta2012-lab/Cars-arena-web

## Spielprinzip und erhaltene Inhalte

Die vorhandene Canvas-Perspektivdarstellung und die ursprünglichen Map-Prinzipien wurden wiederhergestellt. Insbesondere bleibt die Drop-Arena eine Hexagon-Überlebensmap mit Kacheln, die nach Kontakt warnen und anschließend absinken. Die anderen drei Originaldisziplinen behalten ihre eigenen Fahr- und Zielmechaniken.

Es gibt aktuell **vier tatsächlich implementierte Modi**:

1. **Hex Survival** — auf der Hexagon-Arena überleben, springen, Power-ups sammeln und Bots von der Fläche drängen.
2. **City Escape** — durch die Stadt fliehen und die Polizei mit Fahrspurwechseln, Sprüngen und Fähigkeiten abhängen.
3. **Dozer Chase** — vor der breiten Abrissmaschine bleiben und die Industrie-Hindernisroute bewältigen.
4. **Drift Park** — kontrollierte Slides fahren, Drift-Gates treffen und Punkte aufbauen.

Die Modi werden durch Siege nach und nach freigeschaltet: Survival ist von Beginn an spielbar, City Escape nach einem Sieg, Dozer Chase nach drei Siegen und Drift Park nach fünf Siegen. Es werden keine zusätzlichen Modus-Karten als fertige Minispiele ausgegeben, solange diese nicht wirklich implementiert sind.

## Fahrzeuge und Garage

Es gibt zehn unterschiedliche Fahrzeuge mit jeweils eigenem Modellaufbau, Klasse, Statistiken und aktiver sowie passiver Fähigkeit: Blitz, Vortex, Bastion, Frost, Nova, Phantom, Raptor, Comet, Echo und Titan.

Die Garage nutzt die vorhandene perspektivische Canvas-Fahrzeugdarstellung. Fahrzeuge lassen sich einzeln durchblättern. Gesperrte Fahrzeuge bleiben als Vorschau sichtbar und können über den Shop oder direkt in der Garage freigeschaltet werden.

**Technikhinweis:** Die aktuelle Spielwelt und Garage verwenden einen Canvas-basierten Perspektiv-/Pseudo-3D-Renderer mit selbst gezeichneten Fahrzeug- und Weltgeometrien. Das ist keine vollständige WebGL-3D-Engine und wird hier nicht als solche bezeichnet. Die aktive Version priorisiert die ursprünglichen Maps und funktionierenden Spielmechaniken.

## Karriere, Credits und Shop

Ein neues Profil beginnt mit **350 Credits** und dem freigeschalteten Blitz. Credits gibt es für abgeschlossene Läufe; Siege bringen einen höheren Grundbetrag. Tutorial-Abschluss gibt einmalig 350 zusätzliche Credits. Der Fortschritt wird lokal im Browser gespeichert.

Fahrzeugpreise:
- Vortex 500, Frost 550, Bastion 750, Nova 800, Phantom 900
- Raptor 950, Comet 1.050, Echo 1.150, Titan 1.300 Credits

Drei Upgrades können jeweils bis Stufe 3 gekauft werden:
- **Turbo-Kern:** erhöht das Grundtempo.
- **Grip-Kit:** verbessert die Lenkreaktion.
- **Panzerplatte:** verlängert den Startschutz.

## Geführtes Tutorial

Das Tutorial ist eine spielbare Übung in der ursprünglichen Hex-Arena. Es führt durch fünf Schritte: lenken, springen, Fahrzeugfähigkeit benutzen, ein direkt vor dem Auto erscheinendes Power-up einsammeln und anschließend die Kontrolle behalten. Während dieser Übung greifen keine Gegner an und die Hex-Felder bleiben stabil. Der Abschluss wird gespeichert.

## Musik und Sound

Die vorhandene Web-Audio-Logik erzeugt Motorgeräusch, Soundeffekte und thematische Musik für die vier Spielmodi. Browser können Audio erst nach der ersten Benutzerinteraktion freigeben. Die Ton-Einstellung ist im Hauptmenü erreichbar.

## Vier neue Ergänzungen dieses Updates

**Grafik**
1. **Aurora Sky:** animierte Lichtbänder im Himmel der Spielwelt.
2. **Showroom Scanner:** animierter Scan-Ring mit Lichtbalken in der Garage.

**Gameplay** (über die bestehende Extras-Option abschaltbar)
1. **Precision Landing Recharge:** saubere Landungen geben einen kurzen Boost und verkürzen die Fähigkeits-Abklingzeit.
2. **Triple Prism Overdrive:** nach drei eingesammelten Power-ups wird einmalig ein stärkerer Boost mit kurzem Schild ausgelöst.

## Grenzen des aktuellen Builds

- **Kein Online-Mehrspieler:** Der aktive Build besitzt keinen verbundenen Multiplayer-Server und keine echten Online-Räume.
- **Vier echte Spielmodi:** weitere Minispiele sind noch nicht Bestandteil dieses Builds.
- **Kein vollständiger WebGL-3D-Port:** die aktive Spielbasis verwendet die ursprüngliche Canvas-Perspektivdarstellung.
- **Noch kein bestätigter Tablet-Spieltest:** Die JavaScript-Blöcke wurden auf Syntax geprüft; HTML-IDs und feste UI-Verweise wurden statisch kontrolliert. Die Darstellung, Touch-Steuerung, Audio-Wiedergabe und das Spielgefühl wurden in dieser Sitzung nicht auf einem Samsung-Tablet durchgespielt.

Das ist ein wiederhergestellter und erweiterter Spielstand, kein fertiges kommerzielles Spiel. Browser- und Gerätetests bleiben notwendig.

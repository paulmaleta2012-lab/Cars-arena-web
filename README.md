# Cars Arena — Projekt

> **Aktuelle Testversion:** [Cars Arena 3D Alpha 0.3 Developer Build](https://paulmaleta2012-lab.github.io/Cars-arena-web/cars-arena-3d.html?v=0.3-dev)  
> **Komplettes Projektarchiv:** [ZIP von main herunterladen](https://github.com/paulmaleta2012-lab/Cars-arena-web/archive/refs/heads/main.zip)  
> **Aktueller Quellcode:** [cars-arena-3d.html](cars-arena-3d.html)  
> **Übergabe:** [HANDOVER_3D_ALPHA.md](HANDOVER_3D_ALPHA.md) · **QA:** [QA_REPORT_3D_ALPHA.md](QA_REPORT_3D_ALPHA.md) · **Roadmap:** [ROADMAP_3D_ALPHA.md](ROADMAP_3D_ALPHA.md)

Die 3D-Alpha ist eine separate Babylon.js/WebGL-Seite. Die bisherige Underground Edition bleibt als Rückfallebene erhalten: [Underground Edition spielen](https://paulmaleta2012-lab.github.io/Cars-arena-web/?v=underground).

**Entwicklermodus:** Alle zehn Minigames sind für Tests offen. Test-Siege zählen nicht in die spätere Release-Karriere. Die geplante Sieg-Freischaltung wird erst aktiviert, wenn `DEV_UNLOCK_ALL=false` gesetzt ist.

## Cars Arena 3D Alpha 0.3
- Aufgeräumte Navigation: Startseite, Spielmodi, Garage, Karriere/Shop und Tutorial als getrennte Bereiche.
- Rudi führt in drei Sprechblasen mit schrittweise eingeblendetem Text durchs Spiel.
- Tutorial erklärt Steuerung, Skills, Credits, Siegboni, Fahrzeugkäufe und spätere Release-Freischaltungen.
- Button-/Spieleffekte sind immer an; Hintergrundmusik lässt sich separat ausschalten.
- Zehn stark unterschiedliche prozedurale Fahrzeug-Silhouetten.
- Größerer Showroom-Bereich soll die Fahrzeuge vollständig sichtbar halten.
- Drop Arena mit schnellerem Seitwärts-Tempo, höherem Hop und kürzerem Tile-Warnfenster.
- 19/19 statische Code-/Strukturprüfungen bestanden. Manueller Gerätetest steht noch aus.

## Credits
- +45 für jeden beendeten Lauf
- +95 zusätzlicher Siegbonus
- +350 einmaliger Tutorialbonus

## Historischer Entwicklungsstand
Die alte Underground Edition basiert auf Cars Arena Web 1.6 und bewahrt die ursprünglichen Map-Mechaniken. Sie ist nicht die aktive 3D-Arbeitsbasis. Die neue 3D-Alpha wurde als separate Seite angelegt, damit die bisherige Spielversion nicht überschrieben wird.

## Wichtige offene Punkte
- Die Garage, Drop-Arena-Geschwindigkeit und Sprünge müssen auf dem Zielgerät geprüft werden.
- Die zehn Modi brauchen echte Testrunden und Balancing.
- Professionelle 3D-Assets und Audioaufnahmen fehlen.
- Die Lobby ist eine lokale Vorschau; Online-Multiplayer mit Server fehlt.

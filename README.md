# Cars Arena — Projekt

**Arbeitsstand:** 3D Alpha 0.7 · Quality Foundation  
**Branch:** `alpha-0.7-quality-foundation`  
**Getesteter Commit:** `bffead8c6aa55576c00bdc5417c3424db4ef3f05`

- [Aktuelle live Version auf GitHub Pages (Alpha 0.6)](https://paulmaleta2012-lab.github.io/Cars-arena-web/cars-arena-3d.html?v=0.6-dev)
- [Alpha 0.7 Kandidat — Quellcode im Arbeitsbranch](https://github.com/paulmaleta2012-lab/Cars-arena-web/blob/alpha-0.7-quality-foundation/cars-arena-3d.html)
- [Komplettes Repository als ZIP](https://github.com/paulmaleta2012-lab/Cars-arena-web/archive/refs/heads/alpha-0.7-quality-foundation.zip)
- [Projektübergabe](HANDOVER_3D_ALPHA.md)
- [Entwicklungsprozess 0.7](DEVELOPMENT_METHOD_0_7.md)
- [QA-Bericht Alpha 0.7](QA_REPORT_ALPHA_0_7.md)
- [Roadmap](ROADMAP_3D_ALPHA.md)
- [Cloud-/Multiplayer-Architektur](ONLINE_SAVE_ARCHITECTURE.md)

## Was Alpha 0.7 tatsächlich ändert

- Bumper Arena hat eine eigene Steuerung mit Vorwärts/Rückwärts und Lenken, keine automatische Vorwärtsfahrt, eine feste Übersichtskamera und fünf räumlich getrennte Startpositionen.
- Bumper-Autos verwenden orientierte Rechteck-Collider (SAT) mit massengewichteter Trennung und Impulsantwort.
- Normale Fahrmodi und City-Polizeikontakte verwenden ebenfalls orientierte Karosserie-Hitboxen statt pauschaler Kreisabstände.
- City Escape besitzt ein kleines Straßengraph-System mit Kreuzungen, Wegpunkten, Routenplanung, Kurvenbremsung und Gebäudekollision.
- Eine query-gesteuerte QA-Schnittstelle ist nur mit `?qa=1` aktiv.
- Playwright/Chromium startet die Spielseite, prüft alle zehn Modi, die modusspezifischen Missionsobjekte, Bumper-Physik, City-Routen, Fahrzeugkontakte und das mobile Modusmenü.

## Tatsächlicher Browser-QA-Status

**7/7 Playwright-Tests bestanden** im GitHub-Actions-Lauf am 1. Januar 2027:
[Workflow-Lauf ansehen](https://github.com/paulmaleta2012-lab/Cars-arena-web/actions/runs/53061757384) · [Screenshots, Traces und Bericht herunterladen](https://github.com/paulmaleta2012-lab/Cars-arena-web/actions/runs/53061757384/artifacts/18369137948).

Die vollständigen Kriterien und Einschränkungen stehen in [QA_REPORT_ALPHA_0_7.md](QA_REPORT_ALPHA_0_7.md).

**Wichtig:** Das ist ein automatisierter Chromium-Test auf 390 × 844 Pixeln, kein echter Samsung-Gerätetest und keine Garantie, dass alle zehn Modi schon Spaß machen. Missionen wurden auf Start- und Objektinitialisierung, nicht auf vollständige 60-Sekunden-Spielrunden oder subjektiven Spielspaß geprüft. Online-Server und Cloud-Save sind weiterhin nicht implementiert.

Die bisherige Underground Edition bleibt als Rückfallebene bestehen: [Underground Edition spielen](https://paulmaleta2012-lab.github.io/Cars-arena-web/?v=underground).

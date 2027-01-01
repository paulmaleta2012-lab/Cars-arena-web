# Cars Arena — Projekt

**Arbeitsstand:** 3D Alpha 0.7 · Quality Foundation  
**Öffentlicher Hauptstand:** `main`  
**Getesteter Commit:** `80c2e87afa7bd93f29df67c84a393561f75addd8`

- [Cars Arena 3D Alpha 0.7 im Browser spielen](https://paulmaleta2012-lab.github.io/Cars-arena-web/cars-arena-3d.html?v=0.7)
- [Quellcode](https://github.com/paulmaleta2012-lab/Cars-arena-web/blob/main/cars-arena-3d.html)
- [Komplettes Projekt als ZIP](https://github.com/paulmaleta2012-lab/Cars-arena-web/archive/refs/heads/main.zip)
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
- Playwright/Chromium prüft alle zehn Modi, ihre Missionsobjekte, Bumper-Physik, City-Routen, Fahrzeugkontakte und das mobile Modusmenü.

## Tatsächlicher Browser-QA-Status

**7/7 Playwright-Tests bestanden** im GitHub-Actions-Lauf auf dem Hauptbranch am 1. Januar 2027:
[Workflow-Lauf ansehen](https://github.com/paulmaleta2012-lab/Cars-arena-web/actions/runs/53062618652) · [Screenshots, Traces und Bericht herunterladen](https://github.com/paulmaleta2012-lab/Cars-arena-web/actions/runs/53062618652/artifacts/18370163315).

Diese Tests bestätigen die genannten Browser-Szenarien in Chromium bei 390×844 Pixeln. Sie beweisen nicht, dass alle zehn Missionen vollständig gewonnen werden können oder dass alle Modi subjektiv Spaß machen.

**Noch offen:** echter Samsung-/Android-Gerätetest, FPS-/Temperaturmessung, vollständige Mission-Sieg-/Niederlagenpfade für alle Modi, generierte Rastergrafiken vollständig integrieren, echter Online-Server und Cloud-Save.

Die bisherige Underground Edition bleibt als Rückfallebene bestehen: [Underground Edition spielen](https://paulmaleta2012-lab.github.io/Cars-arena-web/?v=underground).


## Alpha 0.8 Recovery Candidate (not yet released)

The recovery branch addresses the reported Drop Arena, tutorial, and vehicle-hitbox regressions and adds runtime tests for those cases.

- [Recovery handover](HANDOVER_ALPHA_0_8_RECOVERY.md)
- [Recovery QA report](QA_REPORT_ALPHA_0_8_RECOVERY.md)
- [Recovery branch source](https://github.com/paulmaleta2012-lab/Cars-arena-web/tree/alpha-0.8-drop-recovery)

Alpha 0.7 remains the public release until the recovery candidate passes its own browser QA and is checked on the target Samsung device.

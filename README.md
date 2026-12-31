# Cars Arena — Projekt

> **Aktuelle Testversion:** [Cars Arena 3D Alpha 0.5 Developer Build](https://paulmaleta2012-lab.github.io/Cars-arena-web/cars-arena-3d.html?v=0.5-dev)  
> **Komplettes Projektarchiv:** [ZIP von main herunterladen](https://github.com/paulmaleta2012-lab/Cars-arena-web/archive/refs/heads/main.zip)  
> **Aktueller Quellcode:** [cars-arena-3d.html](cars-arena-3d.html)  
> **Übergabe:** [HANDOVER_3D_ALPHA.md](HANDOVER_3D_ALPHA.md)  
> **Feature-Matrix:** [FEATURE_MATRIX_0_5.md](FEATURE_MATRIX_0_5.md)  
> **QA:** [QA_REPORT_3D_ALPHA.md](QA_REPORT_3D_ALPHA.md)  
> **Roadmap:** [ROADMAP_3D_ALPHA.md](ROADMAP_3D_ALPHA.md)  
> **Cloud/Online-Architektur:** [ONLINE_SAVE_ARCHITECTURE.md](ONLINE_SAVE_ARCHITECTURE.md)

Die 3D-Alpha ist eine separate Babylon.js/WebGL-Seite. Die bisherige Underground Edition bleibt als Rückfallebene erhalten: [Underground Edition spielen](https://paulmaleta2012-lab.github.io/Cars-arena-web/?v=underground).

## 3D Alpha 0.5 — Highlights
- Neue Browser-Sitzung startet direkt mit Rudi.
- Tap-to-hop, Wischlenkung, Skill und Pause.
- Freie Trainingsplattform mit vier Aufgaben.
- Zehn individuelle Modusillustrationen in drei Kategorien.
- Zehn Modi mit jeweils zwei Grafik- und zwei Gameplay-Erweiterungen.
- City Escape mit größerem Stadtviertel, Verkehr und Rollen-Polizei.
- Garage mit Roll-In, Showroom-Licht, Skill-Demo und Fahrzeugvergleich.
- JSON-Export/Import für lokale Spielstand-Backups.
- 37/37 integrierte Struktur-Assertions und 25/25 zusätzliche Quellprüfungen bestanden.

**Wichtig:** Cloud Save und echter Online-Multiplayer sind noch nicht aktiv. Die Lobby ist eine lokale Vorschau. Manuelle Spieltests aller zehn Modi und ein Samsung-Gerätetest stehen noch aus.

## Historischer Entwicklungsstand
Die alte Underground Edition bleibt als Rückfallebene bestehen. Die 3D-Alpha läuft separat, damit der frühere Spielstand nicht überschrieben wird.

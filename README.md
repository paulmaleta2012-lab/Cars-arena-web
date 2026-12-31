# Cars Arena — Projekt

> **Aktuelle Testversion:** [Cars Arena 3D Alpha 0.6 Developer Build](https://paulmaleta2012-lab.github.io/Cars-arena-web/cars-arena-3d.html?v=0.6-dev)  
> **Komplettes Projektarchiv:** [ZIP von main herunterladen](https://github.com/paulmaleta2012-lab/Cars-arena-web/archive/refs/heads/main.zip)  
> **Quellcode:** [cars-arena-3d.html](cars-arena-3d.html)  
> **Übergabe:** [HANDOVER_3D_ALPHA.md](HANDOVER_3D_ALPHA.md)  
> **Feature-Matrix:** [FEATURE_MATRIX_0_6.md](FEATURE_MATRIX_0_6.md)  
> **QA:** [QA_REPORT_3D_ALPHA.md](QA_REPORT_3D_ALPHA.md)  
> **Roadmap:** [ROADMAP_3D_ALPHA.md](ROADMAP_3D_ALPHA.md)  
> **Online/Cloud-Architektur:** [ONLINE_SAVE_ARCHITECTURE.md](ONLINE_SAVE_ARCHITECTURE.md)

Die 3D-Alpha ist eine separate Babylon.js/WebGL-Seite. Die bisherige Underground Edition bleibt als Rückfallebene bestehen: [Underground Edition spielen](https://paulmaleta2012-lab.github.io/Cars-arena-web/?v=underground).

## Alpha 0.6 — Highlights
- Kategorieauswahl in drei Bereichen statt langer Challenge-Liste.
- Trainingsstadt mit echter Straße, Gebäuden, Kreuzungen, Bäumen, Slalom und Rampen.
- Weiter zurückgesetzte Kamera und größere Arenen.
- Raptor-Rally-Buggy überarbeitet.
- Zweiter 3D-Dekorationspass für alle zehn Minigames.
- Neue Spielmechaniken: Schockwellen, Fake-outs, Apex-Boost, Bonuspaket, Raider-Rollen, Air-Gates und Laserfallen.
- Synthetisierte UI-, Fahrzeug-, Mission- und Verfolgungs-Sounds.
- Garage-Telemetrie, Karriereübersicht, Room-Fill-Status und Ergebnis-Navigation.

**Wichtig:** Cloud Save und echter Online-Multiplayer sind noch nicht aktiv. Die Lobby bleibt lokale Vorschau. Die generierte Raster-Arttafel ist noch nicht in GitHub eingebunden; derzeit sind Vektor- und Portrait-Fallbacks aktiv. Manuelle Spieltests aller zehn Modi und ein Samsung-Gerätetest stehen noch aus.


## Entwicklungsprozess ab Alpha 0.7
Der nächste Schwerpunkt ist Qualität statt Feature-Menge: Physik/Hitboxen, echte KI-Entscheidungen, Browser-Runtime-QA und eine saubere Abnahme aller zehn Modi. Der Nutzer muss nicht jeden Modus einzeln testen. Siehe [DEVELOPMENT_METHOD_0_7.md](DEVELOPMENT_METHOD_0_7.md).

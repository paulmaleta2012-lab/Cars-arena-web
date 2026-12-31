# Cars Arena Web 1.3

**Direkt spielen:** https://paulmaleta2012-lab.github.io/Cars-arena-web/?v=13

Mobile Browser-Version als einzelne HTML-Datei (Canvas + JavaScript). Die Startdatei enthält das Spiel vollständig und benötigt keine separaten Payload- oder Netzwerkdateien zum Laden.

## 1.3 – Stabilität und Steuerung

- Fehlerursache des 0-%-Starts aus 1.2 behoben: Die öffentliche Pages-Seite nutzt jetzt die vollständige Spiel-HTML statt des fehlerhaften Zwischenloaders.
- Vollständiges Spiel in einer Datei; keine separaten Spieldateien werden nachgeladen.
- Laufzeit-Diagnose mit Fehlercode, wahrscheinlicher Ursache, Fundstelle und kopierbarem Bericht.
- Auto-Gas für Vorwärtsfahrt.
- Mobile Hochkant-Steuerung: ein Finger zieht links/rechts zum Lenken; kurzes Tippen löst einen Sprung aus. Vertikales Wischen steuert weder Gas noch Rückwärtsgang.
- Dozer-Respawn nach einem verpassten Checkpoint gibt kurz Schutz.

## Spielinhalt

- Zehn klar unterscheidbare Fahrzeuge mit eigenen Fähigkeiten.
- Vier Modi: Survival, City Escape, Dozer Chase und Drift Park.
- City Escape mit Polizei-Verfolgung und Near-Miss-Bonus.
- Dozer Chase mit Industriepark, Hindernissen und acht Checkpoints.
- Drift Park mit Kurven, Drifts, Handbremse und Driftwertung.
- Soundeffekte und Motor-Audio nach Nutzeraktion.

## Vier neue Add-ons in 1.3

**Grafik**
1. Speed-Streaks bei höherem Tempo.
2. Pulsierendes AUTO-GAS-Status-Badge.

**Gameplay**
1. Automatische Vorwärtsfahrt mit Ein-Finger-Lenkung.
2. 0,9 Sekunden Schutz nach einem verpassten Dozer-Checkpoint.

## Controls

- Mobile: horizontal ziehen = lenken; kurz tippen = springen.
- Kein Rückwärtsfahren per Touch-Geste.
- Desktop: A/D oder Pfeiltasten zum Lenken; W/↑ für zusätzliches Tempo; Space zum Springen.
- Fähigkeits- und Handbrems-Buttons werden im Spiel angezeigt.

## Projekt und Roadmap

Das vollständige Projektarchiv enthält Quellcode, Build-Skripte, QA, Übergabe, Änderungsprotokoll und Roadmap. Multiplayer mit maximal fünf Fahrzeugen und der Android-Java-Port bleiben spätere Entwicklungsziele.

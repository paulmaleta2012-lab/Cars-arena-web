# Cars Arena Web 1.2 – Übergabe

## Start und Dateien
- Online: https://paulmaleta2012-lab.github.io/Cars-arena-web/?v=12
- Lokale Einzeldatei: index.html
- Hauptquelle: game.js
- Pages-Startdatei im Projektpaket: web_publish/index.html
- Builds: python build_single_file.py && python build_web_publish.py
- QA: python qa/qa_v12.py

## 1.2 Stabilitätsfix
Die 1.1-Webseite lud 13 Payload-Dateien parallel und konnte auf Mobilgeräten mit „Failed to fetch“ abbrechen. Die 1.2-Pages-Startseite enthält das komplette komprimierte Spiel inline. Es erfolgen keine separaten Payload-Requests.

Die Auto-Diagnose prüft Paketlänge, Base64, GZIP-Entpacken und Spielstruktur. Ein weiterer Laufzeit-Agent zeigt Fehlercode, wahrscheinliche Ursache, Quelldatei/Zeile/Spalte, Browser-/Verbindungsstatus und einen kopierbaren Bericht.

## Vier neue Add-ons
**Grafik**
1. Animierter Start-Scan mit Rasterhintergrund, Fortschrittsbalken und vier Statusanzeigen.
2. Pulsierendes Systemstatus-Badge mit Online-/Offline-Rückmeldung.

**Gameplay**
1. City Escape: +150 Bonuspunkte bei knappem Ausweichen vor einem Polizeiauto, mit 2,25 s Cooldown pro Verfolger.
2. Dozer Chase: Checkpoint gibt +200 Punkte und 1,35 s Schutzschild.

## QA
- Menü/Garage und zehn Fahrzeugmodelle: bestanden.
- Audio-Kontext nach Nutzeraktion: running.
- Auto-Diagnose mit simuliertem ReferenceError: JS-003 korrekt angezeigt.
- Police near-miss: +150 Punkte.
- Dozer checkpoint: +200 Punkte und 1,35 s Schild.
- Lokaler Pages-Loader: kein externer Request, Menü und Garage gestartet.
- Keine Browserfehler im normalen Smoke-Test.

Das sind automatisierte Smoke-Tests. Der echte Handytest und eine unabhängige Bestätigung der öffentlichen Pages-Auslieferung stehen noch aus.

## Roadmap
1. Auf dem Samsung-Gerät Touch, Sound und Start auf längere Nutzung prüfen.
2. Polizei-/Dozer-Balance und Driftwertung anhand echter Spielrunden anpassen.
3. Survival-Fallverdeckung und Audio-Mix weiter polieren.
4. Fortschritt, Freischaltungen und Bestzeiten ergänzen.
5. Multiplayer mit maximal fünf Fahrzeugen und Bot-Füllung bleibt ein späteres Ziel.
6. Android-Port in Java bleibt ein separates späteres Projekt.

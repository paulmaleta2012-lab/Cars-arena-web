# Cars Arena Web 1.1

Cars Arena ist ein eigenständiges, mobil bedienbares Browser-Rennspiel mit einer 2.5D-Canvas-Ansicht. Es kann direkt im Browser über GitHub Pages gespielt oder lokal als einzelne HTML-Datei geöffnet werden.

## Starten

- Online: https://paulmaleta2012-lab.github.io/Cars-arena-web/?v=11
- Lokal: `index.html` in einem aktuellen Browser öffnen.
- Die Datei `index.html` ist die vollständige Einzeldatei und enthält das Spielskript.
- `game.js` ist die bearbeitbare Hauptquelle. Nach Änderungen `python build_single_file.py` ausführen, damit `index.html` aktualisiert wird.

## Spielmodi

### Survival

Überlebe auf der Eis-Hexagon-Arena. Die KI fährt eigenständig, beschädigt Felder und versucht, dich von der Plattform zu drängen. Power-ups helfen im Kampf. Fällt dein Fahrzeug in eine Lücke, wird es abgesenkt und durch die Vorderkanten intakter Felder korrekt verdeckt.

### City Escape

Freie Fahrt in einer offenen Stadt. Du kannst lenken, Kurven fahren und rückwärtssetzen. Drei Polizeifahrzeuge versuchen, dich einzukesseln. Ein Radar zeigt ihre Richtung. Gebäude und Stadtobjekte haben Kollisionsabfragen.

### Dozer Chase

Ein großer Industriepark mit Containern, Kränen, Warnkegeln, Reifenstapeln und acht Checkpoints. Ein Bulldozer verfolgt dich. Hindernisse blockieren die Strecke und können dich abbremsen.

### Drift Park

Ein kurviger Park-Rundkurs mit Bäumen, Hecken, Leitplanken, Reifenstapeln und acht Drift-Toren. Für längere kontrollierte Drifts gibt es eine Handbremse. Punkte und Serien belohnen saubere Drifts.

## Fahrzeuge

Zehn Fahrzeuge besitzen verschiedene Karosserieformen, Farben, Gewichte, Beschleunigung, Höchstgeschwindigkeit, Handling und Spezialfähigkeiten. BASTION ist der schwere Panzer, RAPTOR ein Offroad-Rammer, TITAN ein Schwerlast-Truck und COMET ein leichter Hover-Racer. Die Fähigkeiten werden in der Garage passend zum Spielmodus beschrieben und teilweise angepasst.

## Steuerung

- Ziehen auf dem Spielfeld: lenken / driften.
- Kurz tippen: springen (Survival und passende Fahrzeugfähigkeiten).
- Hochziehen bzw. Gas-Eingabe: beschleunigen.
- Nach unten ziehen: bremsen; in City Escape bei stärkerem Rückwärtsinput rückwärtsfahren.
- Drift Park: Taste **HANDBREMSE** gedrückt halten und gleichzeitig lenken.
- Spezialfähigkeit: Taste mit dem Namen der Fähigkeit antippen.
- Menü: Fahrzeugpfeile zum Wechseln; Spielmodus auswählen; KI-Schwierigkeit und Extras konfigurieren.
- Ton: Der Browser benötigt eine erste Nutzeraktion, bevor Audio abgespielt werden darf. Die Ton-Taste schaltet Sound und Motor-/Modus-Audio ein oder aus.

## Projektdateien

- `game.js`: bearbeitbare Hauptlogik, Rendering, Physik, KI und Audio.
- `index.html`: vollständiges, eigenständiges Browser-Spiel.
- `build_single_file.py`: bettet `game.js` in `index.html` ein.
- `qa/qa_v11.py`: automatisierte Browser-Smoke-Tests.
- `qa/qa_v11_results.json`: Ergebnisse des letzten Testlaufs.
- `HANDOVER_V11.md`: Übergabe und Arbeitsstand.
- `PROJECT_STATE.json`: maschinenlesbarer Projektstatus.
- `ROADMAP.md`: nächste Entwicklungsschritte.

## Entwicklung und Tests

```bash
python build_single_file.py
node --check game.js
python qa/qa_v11.py
```

Die QA verwendet Chromium und Playwright. Sie prüft Menü, Garage, zehn unterschiedliche Fahrzeug-Modelle, Extras, modusspezifische Fähigkeitstexte, Audio-Kontext, Hinderniskollisionen sowie kurze Läufe in den drei Minispielen. Die Tests ersetzen keinen vollständigen manuellen Spieltest auf einem Android-Handy.
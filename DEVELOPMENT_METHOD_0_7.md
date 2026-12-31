# Cars Arena — neuer Entwicklungs- und Qualitätsprozess ab Alpha 0.7

**Zweck:** Ein unterhaltsames privates Arcade-Spiel entwickeln, ohne den Spieler zum Projektmanager, Programmierer oder manuellen QA-Team zu machen. Der Nutzer soll nicht jedes Minigame einzeln vorab durchspielen müssen, um offensichtliche Mängel zu finden.

## Grundsatz

**Der Entwickler trägt die Verantwortung für Qualität.** Der Nutzer gibt Spielidee und gelegentliche Richtungsentscheidungen vor. Er muss weder zehn Modi einzeln testen noch Fehlerlisten für grundlegende Dinge wie Kamera, Hitboxen, KI, UI-Überlappungen oder kaputte Ziele erstellen.

Alpha 0.6 ist ein Prototyp, kein Qualitätsnachweis. Neue Funktionen oder eine längere Featureliste gelten nicht automatisch als Fortschritt.

## Warum der bisherige Ansatz nicht reicht

Bisherige Builds wurden vor allem durch Codeänderungen und statische Quelltextprüfungen erweitert. Diese Prüfungen können Syntaxfehler, doppelte IDs oder fehlende UI-Elemente entdecken. Sie können aber nicht beweisen, dass ein Minigame Spaß macht, Autos fair kollidieren, die KI nachvollziehbar fährt, Missionen lösbar sind, eine Kamera im realen Browser startet, Texte auf einem Handy lesbar bleiben oder das Spiel auf dem Zielgerät flüssig läuft.

Statische Assertions dürfen deshalb nie wieder als manuelle Spieltests oder als bestätigte Gameplay-Abnahme ausgegeben werden.

## Neue Arbeitsschritte

### 1. Gemeinsame Spielgrundlage stabilisieren
Vor dem nächsten großen Feature-Paket:
- eine einzige klare Zuständigkeit für aktive Menü- und Gameplay-Kameras,
- gemeinsames Fahrzeugbewegungs- und Kollisionsmodell,
- Colliders passend zu den sichtbaren Modellen,
- getrennte Steuerungsprofile für Fahr-, Arena- und Bumper-Modi,
- saubere Trennung von Spieler, KI, Weltobjekten und Missionszustand,
- Debug-Overlay für Kollisionskörper, Fahrwege, Spawnpunkte und KI-Zielpunkte.

### 2. Automatisierte Laufzeittests für alle zehn Modi
Die QA muss den Build tatsächlich im Browser starten und alle Modi durchlaufen. Geplanter Test-Harness mit Chromium/Playwright oder gleichwertiger Browserautomation:
- Seite und Babylon/WebGL-Engine laden,
- Menü- und Gameplay-Szenen starten und prüfen, dass immer eine aktive Kamera existiert,
- Konsole und Laufzeitfehler erfassen,
- alle zehn Spielmodi automatisch öffnen,
- definierte Eingabesequenzen ausführen (lenken, springen, Skill, bremsen/ausweichen soweit unterstützt),
- prüfen, ob Spieler, Bots, Hindernisse, Pickups und Missionsziele initialisiert sind,
- Spawnpunkte und Collider-Abstände auf offensichtliche Überlappungen prüfen,
- prüfen, ob Ziele erreichbar und Sieg-/Niederlagenbedingungen auslösbar sind,
- Screenshots bei festen Ansichten für UI-Überlauf und grobe Renderingfehler speichern,
- mehrere Viewports prüfen, darunter ein schmales Android-Format.

Jeder Modus erhält zusätzlich reproduzierbare Szenarien mit festem Seed. Ein Testfehler muss den Build stoppen, nicht nur in einer Dokumentation erwähnt werden.

**Wichtig:** Das ist der verbindliche nächste Infrastruktur-Schritt. Solange Browserautomation und echte Laufzeittests nicht eingerichtet und ausgeführt wurden, wird kein grüner Runtime-QA-Status behauptet.

### 3. Gameplay-Review statt Feature-Zählen
Jeder Modus wird anhand folgender Kriterien intern bewertet:
1. **Spielerfreiheit:** Kann der Spieler Entscheidungen treffen und mit Können reagieren?
2. **Lesbarkeit:** Sind Ziel, Gefahr, Kollisionsursache und Feedback verständlich?
3. **Gegenstrategien:** Gibt es mehr als eine sinnvolle Handlung? Kann man KI oder Hindernisse ausspielen?
4. **Fairness:** Keine Teleports, unverdienten Treffer oder unsichtbaren Collider.
5. **Dramaturgie:** Eskalation, wechselnde Situationen und klare Höhepunkte.
6. **Erfolg/Fehlschlag:** Ziele sind erreichbar, Regeln verständlich und Ergebnis nachvollziehbar.
7. **Wiederholbarkeit:** Eine Runde soll nicht jedes Mal exakt gleich ablaufen.

Ein Modus mit bestandener Syntaxprüfung, aber schwacher Spielentscheidung, wird nicht als fertig bewertet.

### 4. Vier getrennte Review-Perspektiven
Die folgenden Perspektiven werden bei jeder Version getrennt abgearbeitet. Sie sind Review-Rollen und werden nicht fälschlich als vier unabhängig gestartete autonome KI-Instanzen ausgegeben:
- **Game Design:** Spielschleife, Spannung, Gegenstrategien, Schwierigkeit und Wiederholbarkeit.
- **Physics & Collision:** Collider, Masse, Impuls, Lenkverhalten, Sprünge, Spawn-Abstände und Hitbox-Debug.
- **Graphics & UX:** echte 3D-Silhouetten, Kamerawinkel, Straßen-/Arenaaufbau, Lesbarkeit, Kontrast, UI und Audiofeedback.
- **Runtime & Bug QA:** Browserstart, Laufzeitfehler, Automationsläufe, Zielerreichbarkeit, Responsive Layout und Performance-Messung.

### 5. Modus-spezifische Regeln

#### City Escape
- Polizeiautos dürfen nicht einfach der aktuellen Spielerposition hinterherkleben.
- Das Straßennetz muss als Graph mit Kreuzungen, Abbiegepunkten, Einbahn-/Sperrregeln und möglichen Routen modelliert werden.
- Verfolger planen ihre nächste Aktion mit eigener Geschwindigkeit, Beschleunigung, Bremsweg, Kurvenradius und Reaktionsverzögerung.
- Flankieren und Abfangen müssen aus einer sichtbaren, nachvollziehbaren Route entstehen.
- Ein Richtungs-Feint darf die KI ausspielen, aber nur über echte Ziel-/Wegentscheidungen, nicht über willkürliche Betäubung oder Teleport.
- Polizeiautos dürfen nicht plötzlich vor dem Spieler erscheinen oder sich in dessen Fahrzeug schieben.
- Das Stadtgebiet muss groß genug sein, um Abzweigungen und mehrere Fluchtwege tatsächlich nutzen zu können.

#### Bumper Arena
- Keine automatische Vorwärtsfahrt.
- Freie Bewegung in alle Richtungen innerhalb einer klaren Arena.
- Vier klar getrennte Spawnpunkte, sichtbar und mit Kollisionsabstand.
- Fahrzeuge dürfen zu keinem Zeitpunkt ineinander starten.
- Fahrzeugkollisionen verwenden drehbare Karosserie-Collider statt pauschaler Kreisabstände.
- Masse, Winkel und Geschwindigkeit bestimmen den Rückstoß.
- Gegner müssen ausweichen, Anlauf nehmen, Ziele wechseln und auf Randnähe reagieren.

#### Alle anderen Modi
Jeder Modus muss sein eigenes Bewegungs-, Kamera-, Kollisions- und Zielprofil haben. Ein einziges generisches Fahrskript darf nicht ungeprüft auf zehn Spiele übertragen werden.

## Grafik- und Audio-Pipeline
- KI-Bilder für Menüs/Portraits nur dann als fertig melden, wenn echte Asset-Dateien ins Projekt eingebunden und im Build sichtbar geladen werden.
- In-Game-Fahrzeuge und Hindernisse brauchen eigenständige 3D-Modelle oder klar gestaltete prozedurale Meshes mit nachvollziehbarer Silhouette; reine Linien-/Geometrie-Platzhalter sind keine finale Grafik.
- Straßen müssen als befahrbare 3D-Räume erkennbar sein: Fahrbahn, Bordstein, Markierung, Kreuzung, Gehweg, Gebäude und Landmarken.
- Sounds gehören zu Buttons, Fahrzeugen, Reifen, Kollisionen, Power-ups, Missionen und Verfolgern.
- Musik darf abschaltbar sein; wichtige Spiel- und UI-Sounds bleiben separat aktiv.

## Nutzeraufwand
- Keine Aufforderung, vorab alle zehn Modi manuell zu testen.
- Der Nutzer erhält einen vollständigen, zusammenhängenden Build und eine ehrliche Zusammenfassung.
- Rückmeldungen des Nutzers sind willkommen, aber grundlegende Fehler müssen durch interne Prüfungen gefunden werden.
- Ein gelegentlicher Gesamt-Eindruck des Nutzers ist ausreichend; er ist nicht für die QA einzelner Systeme verantwortlich.

## Release-Gates
Ein Build darf nur dann als **Runtime-geprüft** bezeichnet werden, wenn die Browserautomation tatsächlich gelaufen ist und die Ergebnisse vorliegen.
Ein Modus darf nur dann als **Gameplay-geprüft** bezeichnet werden, wenn sein automatisiertes Szenario die Mission erfolgreich durchspielen und auch Fehler-/Grenzfälle prüfen konnte.
Ein Build darf nur dann als **mobil geprüft** bezeichnet werden, wenn ein realer Gerätetest mit dokumentierter Auflösung und Performance stattgefunden hat.

## Prioritäten ab Alpha 0.7
1. Kamera-/WebGL-Startfehler endgültig stabilisieren.
2. Gemeinsame Collision-/Physics-Grundlage samt Debug-Overlay.
3. Bumper Arena als Arena-Modus mit freier Bewegung und echten Auto-Kollisionen korrigieren.
4. City Escape auf Straßenrouten, Bremsweg, Abfangen und ausspielbare KI umstellen.
5. Browser-Runtime-QA für alle zehn Modi einrichten.
6. Erst danach die übrigen Modi anhand der Kriterien verbessern.

## Versions- und Übergaberegel
Mit jeder Cars-Arena-Aktualisierung werden Quellcode, Live-Link, ZIP-Link, README, Übergabe, Roadmap, Feature-Matrix und QA-Bericht synchron aktualisiert. Der QA-Bericht muss klar zwischen statischer Prüfung, automatisiertem Browserlauf, manuellem Gerätetest und subjektivem Spielspaß unterscheiden.

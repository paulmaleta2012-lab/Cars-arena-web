# Cars Arena — Cloud Saves & Online Multiplayer Architecture

**Status:** Architekturentwurf für die nächste Entwicklungsphase. Es wird nicht behauptet, dass Cloud-Saves oder echter Multiplayer bereits aktiv sind.

## Warum GitHub Pages allein nicht genügt

Die aktuelle Website ist ein statischer Browser-Build. Sie kann lokal speichern und ein Backup exportieren, aber sie betreibt keinen dauerhaften Spielserver, keine sichere Anmeldung und keine zentrale Datenbank. Ein echter Online-Modus braucht deshalb einen separaten Backend-Dienst.

## Zielbild

- Ein Spieler meldet sich mit einem Konto an.
- Der Spielstand wird an eine eindeutige Spieler-ID gebunden und serverseitig gespeichert.
- Ein Raum enthält maximal **fünf Fahrzeuge**.
- Freie Plätze werden mit Bots gefüllt.
- Kommt ein echter Spieler hinzu, kann ein Bot auf einem freien Platz ersetzt werden.
- Der Server entscheidet über Kollisionen, Siege, Credits und Freischaltungen. Der Browser zeigt den Zustand an und interpoliert die Bewegung.

## Empfohlene technische Architektur

### 1. Konto und Cloud Save
- Authentifizierung über einen verwalteten Auth-Dienst.
- Datenbanktabellen: `players`, `player_profiles`, `owned_cars`, `upgrades`, `career_stats`, `mode_records`.
- Jede Speicherung enthält eine Versionsnummer und einen Zeitstempel.
- Beim ersten Login wird der lokale `localStorage`-Spielstand angeboten und einmalig migriert.
- Danach gilt der Serverstand als Quelle der Wahrheit. Offline-Fortschritt kann als ausstehende Änderung markiert und später synchronisiert werden.
- Credits, Siege und Autokäufe werden serverseitig validiert. Der Client darf keine Belohnungen frei festlegen.

### 2. Multiplayer-Server
- Separater Node.js-Server mit WebSocket-Verbindungen.
- Server-authoritative Simulation: Der Server verarbeitet Eingaben, Fahrzeugzustände, Kollisionen und Rundenergebnisse.
- Ziel: 20–30 Simulations-Ticks pro Sekunde, abhängig von Serverlast und Netzqualität.
- Der Client sendet nur Eingaben (Lenkintensität, Tap/HOP, Skill-Aktion), nicht die behauptete Endposition.
- Der Server sendet regelmäßige Zustands-Snapshots; der Client interpoliert zwischen ihnen.
- Reconnect-Token erlaubt kurze Verbindungsunterbrechungen ohne sofortigen Match-Verlust.

### 3. Room Fill mit fünf Autos
1. Matchmaking findet einen Raum mit maximal fünf Slots.
2. Noch freie Slots werden mit Bots belegt.
3. Ein menschlicher Spieler ersetzt bei Eintritt einen Bot, ohne die Runde zurückzusetzen, sofern die Runde noch in einer beitrittsfähigen Phase ist.
4. Bei Verbindungsabbruch kann ein Bot den Slot übernehmen.
5. Der Server verwaltet Slot, Spieler-ID, Bot-Status und Match-Seed.

### 4. Sicherheit und Fairness
- Keine Credits, Siege oder Fahrzeugkäufe allein aufgrund einer Client-Meldung vergeben.
- Serverseitige Plausibilitätsprüfung für Geschwindigkeit, Abklingzeiten, Kollisionen und Belohnungen.
- Private Auth-Tokens und Server-Schlüssel niemals in die HTML-Datei einbauen.
- Rate-Limits, Reconnect-Schutz und einfache Missbrauchserkennung.
- Für Minderjährige: keine offenen Textchats oder unmoderierten Sprachkanäle als Standard. Ein späterer Online-Modus sollte zunächst mit Quick-Pings und vorgefertigten Nachrichten auskommen.

## Migrationsplan

1. **Cloud Save zuerst:** Konto, Profil-Upload, Download, Versionskonflikte und Wiederherstellung testen.
2. **Private Test-Räume:** Zwei Geräte verbinden, Eingaben synchronisieren, Latenz und Disconnects testen.
3. **Fünf-Slot-System:** Bots füllen und verlassen Slots sauber, echte Spieler können Bots ersetzen.
4. **Serverautorität:** Kollisionen, Siege, Credits und Unlocks auf den Server verlagern.
5. **Öffentlicher Test:** Erst nach Belastungs-, Sicherheits- und Fairness-Tests.

## Was 0.5 bereits bietet

- Browserlokale Speicherung über `localStorage`.
- JSON-Export des Profils.
- JSON-Import einer zuvor exportierten Sicherung.
- Die Lobby zeigt ausdrücklich, dass sie derzeit nur eine lokale Vorschau ist.

Das ist eine nützliche Übergangslösung, aber keine geräteübergreifende Cloud-Synchronisierung.

# Cars Arena — Roadmap nach Alpha 0.7 Quality Foundation

## Alpha 0.7 — Qualitätsfundament (öffentlich und Browser-Runtime geprüft)
**Main-Commit:** `80c2e87afa7bd93f29df67c84a393561f75addd8`  
**Live:** https://paulmaleta2012-lab.github.io/Cars-arena-web/cars-arena-3d.html?v=0.7  
**Browser-QA:** 7/7 Playwright-Tests bestanden.  
[QA-Bericht](QA_REPORT_ALPHA_0_7.md) · [Workflow](https://github.com/paulmaleta2012-lab/Cars-arena-web/actions/runs/53062618652) · [Testartefakte](https://github.com/paulmaleta2012-lab/Cars-arena-web/actions/runs/53062618652/artifacts/18370163315)

Umgesetzt:
- Playwright/Chromium-Browserautomation mit Testserver und GitHub Actions.
- Alle zehn Minigames starten mit aktiver Kamera und Spieler.
- Jedes Minigame initialisiert die erwarteten eigenen Missionsobjekte.
- Bumper Arena: eigene 2-Achsen-Steuerung, feste Übersichtskamera, fünf getrennte Startpositionen, OBB/SAT-Kollision mit massengewichteter Trennung.
- City Escape: Kreuzungs-/Straßengraph, Wegpunktrouten, Kurvenbremsung, Gebäudekollision, Feint-/Decoy-Test.
- Fahrmodus-Kollision: orientierte Karosserie-Kontakte und massengewichtete Trennung auch außerhalb von Bumper Arena.
- Mobile Modusauswahl ohne horizontalen Overflow auf 390×844.

Nicht erledigt / nicht behauptet:
- Keine vollständigen Sieg-/Niederlagen-Durchläufe der zehn Modi.
- Kein echter Samsung-Gerätetest, keine FPS-/Temperaturmessung.
- Kein subjektiver Spielspaßnachweis.
- Kein vollständiges dynamisches Navmesh.
- Keine vollständigen konvexen Modell-Collider.
- Generierte Bildassets noch nicht integriert.
- Kein Cloud-Save und kein echter Online-Multiplayer.

## Nächste Phase — Missionen wirklich durchspielen
1. Jedes der zehn Minigames bekommt mindestens einen reproduzierbaren vollständigen Siegpfad und einen Fail-/Grenzfall im Browser.
2. Drift: Tore und Drift-Score erreichbar, Zeitfenster und Kurvenlinien prüfen.
3. Money Job: alle fünf Pakete einsammeln, Express-Paket optional, Depot tatsächlich erreichen.
4. Checkpoint Rush: acht Tore in sinnvoller Reihenfolge erreichen, Zeitbonus/Strafe prüfen.
5. Convoy Guard: Escort-Gesundheit, Raider, Spielerposition und Siegbedingung unter verschiedenen Routen prüfen.
6. Stunt Lab: Rampen, Airtime, Air-Gates und Landeflächen mit echter Flugkurve prüfen.
7. Relay Heist: drei Kerne in richtiger Reihenfolge, Laserfallen, Exit und Fehlerpfad testen.
8. Dozer Run: Verfolgerabstand, erreichbare Geschwindigkeit, Schikanen und Aufholkurve prüfen.
9. Drop Arena: Schockwellen, Kachel-Kollaps, sichere Zone und Bot-Fairness über längere Runde prüfen.

## Nächste Physik-/KI-Aufgaben
- City Escape: erweitertes Straßennetz, längere Verfolgungen, Routenwechsel, echte Überhol- und Abfangszenarien.
- Bumper Arena: verschiedene Massen, Anlaufwinkel, seitliche Treffer, Kantenkontakt und mehrere Gegner gleichzeitig.
- Alle Modi: Gebäude-/Hindernis-/Power-up-Hitboxen an sichtbare Meshes anpassen.
- Debug-Overlay für alle Colliders und Routen weiter ausbauen.

## Grafik und Audio
- Generierte Rudi-/Modusillustrationen wirklich als Assets ins Repository einbinden.
- Eigenständige Fahrzeug-Silhouetten und sichtbare Fahrwerks-/Reifenanimationen.
- Straßen- und Arenen-Details gezielt pro Modus.
- Motor-, Reifen-, Aufprall-, UI- und Verfolgungs-Sounds qualitativ prüfen.
- Samsung-Gerätetest, FPS, Speicher und Thermik messen.

## Online / Cloud
- Cloud-Konto und Spielstandsynchronisation.
- WebSocket-Server mit serverautoritärer Simulation.
- Maximal fünf Fahrzeuge pro Raum, Bots füllen freie Slots und werden bei Beitritt echter Spieler ersetzt.
- Credits, Siege und Unlocks serverseitig validieren.

## Entwicklungsregeln
- Qualität vor Feature-Menge.
- Nutzer muss nicht jeden Modus einzeln manuell prüfen.
- Statische Prüfungen, Browser-Runtime, Gerätetest und Spielspaß-Review strikt unterscheiden.
- Kein Release- oder Device-QA-Label ohne tatsächlichen Nachweis.
- Vollständige Übergabe und ZIP nach jeder relevanten Änderung aktualisieren.

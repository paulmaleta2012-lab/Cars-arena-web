# Cars Arena — 3D Alpha 0.4 Developer Roadmap

## Phase 1 — 3D-Unterbau, Garage und übersichtliches Menü (umgesetzt)
- Babylon.js/WebGL-3D-Unterbau mit Mesh-Fahrzeugen und prozeduralen Umgebungen.
- Garage als separater Showroom.
- Erhöhte FollowCamera.
- Hauptmenü in Spielmodi, Garage, Karriere/Shop und Tutorial geteilt.
- Zehn Minigames und zehn Fahrzeuge.
- Credits, Shop, Upgrades und lokales Profil.

## Phase 2 — Rudi, Touch-Steuerung und Entwickler-Testfahrt (umgesetzt in 0.4)
- Rudi führt durch sieben kurze, nacheinander eingeblendete Dialoge.
- Tutorial erklärt Auto-Gas, Wischlenkung, Hop, Skills, Power-ups, Credits, Siege, Shop und Freischaltungen.
- 30-Sekunden-Trainingsfahrt auf breiter Übungsfläche.
- Vier Aufgaben: links/rechts wischen, HOP, SKILL und drei Trainings-Coins.
- 350 Credits einmalig nach bestandener Trainingsfahrt.
- Spielsteuerung nur über Wischen und die Buttons HOP, SKILL und PAUSE.
- Drift District startet Drift über Wisch-/Lenkbewegung.
- Entwickler-Build lässt alle zehn Modi offen; Test-Siege bleiben von Release-Siegen getrennt.

## Phase 3 — City Escape als Stadt-Arena (umgesetzt als erster spielbarer Pass; Balancing offen)
- Stadtfläche mit mehreren Kreuzungen und Gebäudeblöcken anstelle einer endlosen Geraden.
- Police-KI kommt in mehreren Wellen aus unterschiedlichen Zufahrtsrichtungen.
- Vierseitiger, beweglicher Kordon zieht sich in drei Stufen zusammen.
- Außenzonenlogik bestraft längeres Verlassen des Suchbezirks.
- Gassen-Abkürzungen mit Punkt- und Boostbelohnung.
- Fake-out durch schnelle Richtungswechsel.
- Phantom-Decoy führt die Polizei kurzzeitig zu einer falschen Position.
- Polizei versucht, Gebäudeblöcke über freie Straßenachsen zu umgehen.
- Dachwerbung und Suchscheinwerfer ergänzen die Stadtgrafik.

## Phase 4 — Spielgefühl, Grafik und Balancing (nächste Priorität)
- Die Trainingsfahrt und alle zehn Modi auf dem Zielgerät durchspielen.
- Touch-Steuerung, Sprungkurven und Drifts je Modus feinjustieren.
- City-Polizei: bessere Formationen, robustere Kreuzungsnavigation, Sichtlinien, Abfangmanöver und ausgewogene Schwierigkeit.
- Kordon mit glaubwürdigen physischen Absperrungen und sichtbaren Warnphasen aufwerten.
- Alle Minigames auf Abwechslung, klare Ziele, faire Fehlerbedingungen und Belohnungen abstimmen.
- Fahrzeugwerte und Skills in einer Modus-Balance-Matrix testen.
- Garage um weitere Fahrzeuganimationen und eigenständige Silhouetten/Assets erweitern.
- Reifen-/Fahrwerksanimationen, Driftspuren, Rauch, Staub, Funken und Landepartikel ergänzen.
- Professionelle Motor-, Reifen-, Crash- und Umgebungs-Sounds sowie Musik.
- FPS-/Temperatur-Profiling und adaptive Renderqualität auf dem Zielgerät.

## Phase 5 — Karriere und Multiplayer
- Release-Modus einschalten: `DEV_UNLOCK_ALL=false`.
- Win-basierte Freischaltleiter bis 18 Siege bleibt vorbereitet.
- Cloud-Speicherung und Account-Fortschritt separat entwickeln.
- Echte Online-Räume, Netzwerksynchronisation und Matchmaking benötigen einen Backend-Server.
- Ziel: maximal fünf Fahrzeuge pro Raum, Bots füllen freie Plätze.

## Genau vier neue Add-ons in 0.4

**Grafik**
1. **Garage Roll-In:** Fahrzeug fährt mit einer kurzen Ease-out-Animation in die Showroom-Position.
2. **City Night-Life Package:** animierte Dach-Billboards und Polizei-Suchscheinwerfer beleben die Stadt-Arena.

**Gameplay**
1. **Police Street Pursuit:** Polizeiwellen aus mehreren Zufahrtsrichtungen plus einfache Straßenwahl um Gebäudeblöcke.
2. **Alley Boost Routes:** vier Gassen-Abkürzungen geben +125 Punkte und einen kurzen Boost.

## Release-Regeln
- Vor jedem Update JavaScript-/HTML-Checks durchführen.
- Die vier Review-Rollen getrennt dokumentieren: Code Architect, Graphics Reviewer, Gameplay Designer, Bug Hunter.
- Statische Tests nicht als echte Spielrunden ausgeben.
- Genau zwei neue Grafik- und zwei neue Gameplay-Add-ons pro Update, separat benennen.
- Die bisherige Underground Edition als Rückfallstand behalten.
- Preview-Link, vollständigen Quellcode, ZIP, Übergabe, QA und Roadmap aktualisieren.

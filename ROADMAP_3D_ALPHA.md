# Cars Arena — 3D Alpha Roadmap

## Phase 1 — echter 3D-Unterbau und Lesbarkeit (umgesetzt)
- Separate Babylon.js/WebGL-Seite neben der alten Underground Edition.
- Mesh-basierte 3D-Fahrzeugmodelle mit Rädern, Karosserie, Anbauteilen und Unterbodenlicht.
- Stadtblock-Geometrie, Fenster, Straßenmarkierungen, Tore, Arena, Dozer, Rampen und Power-ups.
- Licht, Schatten, Fog, GlowLayer und langsam bewegende Wolkencluster.
- Responsive Menü- und HUD-Struktur.
- Eigene Showroom-Szene mit freier Fahrzeugbühne.
- Erhöhte FollowCamera schräg hinter dem Spieler.
- Zehn Minigames und zehn Fahrzeugprofile.
- Garage, Shop, Credits, Upgrades, Tutorial und lokale Speicherung.
- Prozeduraler Motor-Loop und Ereignis-SFX.

## Phase 2 — Spielgefühl und Modusqualität (jetzt priorisiert)
- Auf dem Samsung-Handy Garage, Menü, Kamera und Fahrgefühl testen.
- Alle zehn Modi einzeln durchspielen; Zielbedingungen und Schwierigkeit anhand echter Runs abstimmen.
- Police-KI: Kreuzungen, Teamverhalten, alternative Routen, klare Verfolgungsphasen und gute Abstände.
- Dozer-Druck und Baustellenhindernisse fair, aber fordernd balancieren.
- Bumper-Arena mit robustem Kollisions-/Push-System und nachvollziehbaren Trefferreaktionen.
- Konvoi-, Liefer- und Relay-Aufgaben mit fairen Zeitfenstern und klarer Missionsanzeige.
- Fahrzeugwerte und aktive/passive Skills pro Modus balancieren.
- Power-up-Hitboxen, Sammelfeedback und Verteilung pro Karte prüfen.
- Credit-Belohnungen und Freischaltleiter nach tatsächlichem Fortschritt abstimmen.

## Phase 3 — Polished 3D, Animation und Sound
- Hochwertige handmodellierte oder lizenzierte GLB-Fahrzeuge und Umgebungsassets.
- Fahrwerkbewegung, Karosserie-Neigung, Lenkwinkel und Rad-/Ketten-Animation.
- Reifenabrieb, Driftspuren, Rauch, Staub, Funken und Landepartikel.
- Hochwertige Motor-, Reifen-, Crash- und Umgebungs-Sounds sowie Musik.
- Mehr Materialqualität, Texturen, Lichtvariation und lesbare Silhouetten.
- Babylon-Rendering auf dem Zielgerät profilieren und adaptive Renderqualität ergänzen.

## Phase 4 — Karriere und Multiplayer
- Fahrzeugwerte in einer Modus-Balance-Matrix testen.
- Shop, Upgrades, Belohnungen und Freischaltungen langfristig ausbalancieren.
- Cloud-Speicherung und Account-Fortschritt separat planen.
- Echte Online-Räume, Netzwerksynchronisation und Matchmaking benötigen einen Backend-Server.
- Ziel: maximal fünf Fahrzeuge pro Raum, Bots füllen freie Plätze.

## Vier neue Add-ons in 3D Alpha 0.2
**Grafik**
1. Drifting Cloudscape — langsam wandernde 3D-Wolkencluster.
2. Warm Showroom & City Lighting — Showroom-Spotlight/Rosé-Fill und abwechslungsreiche Gebäudefarben.

**Gameplay**
1. Momentum Bump Physics — Rückstoßimpulse auf Grundlage von Fahrzeuggewicht und Skillzustand.
2. 18-Win Career Ladder — zehn Modi werden gestaffelt bis zum 18. Sieg freigeschaltet; Credits belohnen Teilnahme und Siege.

## Release-Regeln
- Vor jedem Update JavaScript-/HTML-Checks durchführen.
- Die vier Review-Rollen getrennt dokumentieren: Code Architect, Graphics Reviewer, Gameplay Designer, Bug Hunter.
- Statische Tests nicht als echte Spielrunden ausgeben.
- Genau zwei neue Grafik- und zwei neue Gameplay-Add-ons pro Update, separat benennen.
- Die bisherige Underground Edition als Rückfallstand behalten.
- Preview-Link, vollständigen Quellcode, Projektarchiv und Übergabe bei jeder Änderung aktualisieren.

## Bekannte Grenzen
- Alle Modi bleiben Prototypen, bis sie in echten Spielrunden durchgespielt und balanciert wurden.
- Statische QA bewertet weder subjektiven Spielspaß noch die Bildqualität auf dem Zielgerät.
- Online-Lobby ist eine lokale Vorschau; kein Netzwerk-Server ist deployed.
- Babylon.js wird über CDN geladen; erster Start benötigt Internet.

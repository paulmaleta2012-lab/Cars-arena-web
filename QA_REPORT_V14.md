# QA Report – Cars Arena Web 1.4

Automatisierte Browser-Regression mit Chromium Headless / Playwright, 393×873, Touch aktiviert.

**Ergebnis: 44 Checks bestanden; 0 JavaScript-Browserfehler.**

- Hauptmenü: drei Controls, sichtbarer TON-Schalter.
- Garage: nur Fahrzeugauswahl; kein Modus-/Schwierigkeits-/Extras-Block.
- 10 räumliche Fahrzeugmodelle; Bastion-Ketten, Raptor-Offroad-Modell, Titan-Sechsrad-Truck.
- AudioContext nach Nutzeraktion: running.
- Alle 10 aktiven Fahrzeugfähigkeiten: exakt 10 Sekunden Cooldown.
- Echo passive Täuschung: 6,5 Sekunden.
- Drift-Test: 322 Punkte, Gate 1, gemessener Seitenschlupf.
- Streckenmittelpunkt-Range: 26,98 Spieleinheiten.
- Dozer: Startabstand 14, nach 8 Sekunden etwa 7,25 Einheiten.
- Polizei: Sprung über Verfolger vermeidet Treffer; Bodenkollision registriert Treffer.
- Ein-Finger-Eingabe: zweiter Pointer überschreibt nicht den ersten.
- Vertikale Touch-/Rückwärts-Geste entfernt.
- Eigenständige HTML-Datei ohne externe Payload-Requests.

Grenzen: Smoke-Tests ersetzen keine vollständigen Spielrunden. Reale Handy-Audiobewertung, Performance und Schwierigkeits-Balance müssen auf dem Samsung-Gerät geprüft werden. Der Garage-Renderer verwendet Canvas-2D-Projektion von Low-Poly-Meshes, kein WebGL.

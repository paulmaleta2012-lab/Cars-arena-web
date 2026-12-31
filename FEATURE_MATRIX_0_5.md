# Cars Arena 3D Alpha 0.5 — Feature Matrix

**Version:** 0.5 Developer Build  
**Scope:** 10 Minigames × 2 Grafik-Add-ons × 2 Gameplay-Add-ons = 40 mode-specific additions.  
**Status:** Implemented in code; not yet individually accepted through a full manual playtest.

## Die zehn Minigames

| Minigame | Grafik-Add-on 1 | Grafik-Add-on 2 | Gameplay-Add-on 1 | Gameplay-Add-on 2 |
|---|---|---|---|---|
| **01 Drop Arena** | Kristallspitzen als Landmarken rund um die Hex-Arena | Beweglicher Safe-Zone-Ring | Sich bewegende sichere Insel: Tiles unter dem Ring lösen keinen Spieler-Kollaps aus | Kettenreaktion aus warnenden und brechenden Tiles bleibt die zentrale Überlebensmechanik |
| **02 City Escape** | Vergrößertes Stadtviertel mit acht Gebäudeblöcken und längeren Straßenachsen | Skyline-Türme, Ampeln, Suchscheinwerfer und ziviler Verkehr | Polizei mit CHASE-, FLANK-, INTERCEPT- und BLOCK-Rollen; schnellere spätere Wellen | Phantom-Decoy und Richtungswechsel-Fake-outs, dazu schrumpfender Kordon und Gassen-Abkürzungen |
| **03 Drift District** | Neon-Gate-Tunnel über die Strecke | Farbige Apex-/Rumble-Strips an den Kurven | Drift-Combo-Multiplikator für saubere Lenkwinkel | Gate-Präzision und Drift-Punkte als getrennte Leistungsziele |
| **04 Dozer Run** | Rotierende Warn-Trommeln entlang der Baustelle | Baustellen-Lichtmasten und Warnleuchten | Zerstörbare Hindernisblöcke: Treffer räumen den Weg, kosten ohne Schutz aber Tempo/Leben | Abrisswand holt mit zunehmendem Druck auf; Boosts verschaffen nur kurze Zeit |
| **05 Money Job** | Ausgebaute Depot-Zone mit klarer Ladefläche und Schild | Schwebende Paket-Hologramme als Sammelhinweise | Schnelle Paketfolge baut eine Lieferkette auf und gibt einen kurzen Boost | Fünf Pakete müssen tatsächlich in der markierten Depot-Zone abgeliefert werden |
| **06 Checkpoint Rush** | Acht nummerierte, farblich wechselnde Gate-Bögen | Zeitbonus-Beacons an den Toren | Präzise Durchfahrt gibt Zeit zurück und baut eine Kette auf | Verpasste Tore kosten zusätzliche Zeit und brechen die Kette |
| **07 Convoy Guard** | Sichtbare Transporter-Anhängereinheit | Straßenbanner und Wegmarkierungen für die Eskorte | Drei Raider-Fahrzeuge greifen den Transporter an | Nähe zum Transporter stabilisiert/repariert ihn; Abstand lässt seine Gesundheit sinken |
| **08 Stunt Lab** | Sechs beleuchtete Landeflächen mit Halos | Sprungrichtungs-Pfeile und Rampen-Markierungen | Präzisionslandung verlangt, das Ziel-Feld zu treffen | Erfolgreiche Landungen bauen eine Air-Combo und geben einen kurzen Boost |
| **09 Bumper Arena** | Federnde Arena-Pylonen | Innen- und Außenring als klar lesbare Spielfeldgrenze | Rivalen wählen je nach Rolle Spieler oder andere Rivalen als Ziel | Gerichteter Rückstoß auf X- und Z-Achse macht Rammen und Herausdrängen lesbarer |
| **10 Relay Heist** | Drei Hologramm-Datenkerne mit Lichtstrahlen | Große Extraktions-Bake am Streckenende | Datenkerne müssen in der angezeigten Reihenfolge gesammelt werden | Falsche Reihenfolge kostet Zeit; nach drei Kernen muss das Extraktionsziel erreicht werden |

## Tutorial mit Rudi

| Typ | Verbesserung 1 | Verbesserung 2 |
|---|---|---|
| Grafik | Rudi-Porträt vereinfacht, seitlich herausstehende Formen reduziert | Kompakter Coach-/Quest-HUD, damit die Spielfläche sichtbar bleibt |
| Gameplay | Tippen auf die Spielfläche löst HOP aus; kein eigener Sprungbutton | Freie, 6.000 Einheiten lange Trainingsplattform mit Rampen, Slalom, Lichtobjekten und vier Aufgaben |

**Ablauf:** Rudi erscheint beim Start einer neuen Browser-Sitzung automatisch. Oben links kann man überspringen. Das Training stoppt nicht nach 30 Sekunden: Die Uhr zählt hoch, und nach mindestens 30 Sekunden sowie allen vier erledigten Aufgaben wird der einmalige Tutorialbonus gutgeschrieben. Danach kann man frei weiterfahren.

## Garage

| Typ | Verbesserung 1 | Verbesserung 2 |
|---|---|---|
| Grafik | Roll-In-Animation beim Fahrzeugwechsel | Beweglicher Softbox-Spot und beleuchtete Bodenstreifen im Showroom; Fahrzeug und Räder animieren weiter |
| Gameplay | Skill-Demo für das ausgewählte Fahrzeug | Vergleich der Tempo-, Grip- und Gewichts-Werte mit einem zweiten Fahrzeug |

**Fahrzeugidentität:** Raptor wurde auf ein schnelleres Rally-Buggy-Profil umgestellt. Weitere Fahrzeugformen müssen im nächsten Durchgang anhand ihrer Namen und Rollen geprüft werden.

## Menüs und Profil

| Bereich | Grafik / Übersicht | Gameplay / Bedienung |
|---|---|---|
| Hauptmenü | Showroom-Licht und Bodenstreifen | Neue Sitzung startet direkt mit Rudi; Skip oben links |
| Modusauswahl | Zehn unterschiedliche SVG-Illustrationen in drei Kategorien: Arena & Pursuit, Racing & Skill, Missions | Kurze Modusziele statt langer Beschreibungstexte; Auswahl zeigt das Ziel des aktiven Modus |
| Garage | Roll-In, Spotlight und animierte Fahrzeugpräsentation | Skill-Demo und Fahrzeugvergleich |
| Karriere & Shop | Eigener, klar abgegrenzter Sicherungsbereich | Browser-Profil wird lokal gespeichert; JSON-Backup kann exportiert und importiert werden |
| Lobby | Bestehende Fünf-Slot-Vorschau | Bots füllen freie Vorschauplätze; die Oberfläche sagt ausdrücklich, dass echter Online-Multiplayer noch nicht aktiv ist |
| Tutorial | Kompakter Rudi-HUD und vereinfachtes Portrait | Tap-to-hop und freies Training ohne harte Zeit-Abbruchkante |

## Noch nicht als fertig abgenommen

- Kein vollständiger manueller Test aller zehn Minigames auf dem Samsung-Gerät.
- Keine bestätigte FPS-/Temperaturmessung.
- City-Polizei nutzt eine verbesserte, aber weiterhin einfache lokale Straßenwahl, noch kein vollständiges Navmesh oder taktisches Teamverhalten.
- Die Trainingsplattform ist sehr lang und visuell bestückt, aber noch kein dynamisch nachladendes, mathematisch unendliches Level.
- Das Profil bleibt browserlokal. Cloud-Speicherung und echter Online-Multiplayer benötigen ein separates Backend.

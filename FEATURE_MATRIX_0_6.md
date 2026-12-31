# Cars Arena 3D Alpha 0.6 — Feature Matrix

**Scope:** 10 Minigames × 2 Grafik-Add-ons × 2 Gameplay-Add-ons = 40 mode-specific changes.  
**Build:** 0.6 Developer Build.  
**Status:** Code changes committed; manual playtest of every mode on the target phone remains open.

## Die zehn Minigames

| Minigame | Grafik-Add-on 1 | Grafik-Add-on 2 | Gameplay-Add-on 1 | Gameplay-Add-on 2 |
|---|---|---|---|---|
| **01 Drop Arena** | Größeres Hexfeld mit zusätzlicher Tile-Reihe und breiterem Arenaboden | Kristallsplitter, Warnpylonen und äußere Lichtmarkierungen | Periodische Hex-Schockwelle lässt einen Ring von Kacheln einstürzen | Bewegliche Safe-Zone bleibt als taktischer Gegenpol zum Kollaps erhalten |
| **02 City Escape** | Zusätzliche Straßeninseln, Poller, beleuchtete Billboards und Kreuzungsdetails | Skyline, Verkehr, Ampeln, Straßenlaternen und Gebäude bleiben sichtbar | Polizeiwellen mit Chase-, Flank-, Intercept- und Block-Rollen sowie verzögerter Zielentscheidung | Schneller Richtungs-Feint legt eine Phantomspur, auf die nahe Polizeifahrzeuge kurz hereinfallen |
| **03 Drift District** | Reifensperren entlang der Kurven | Überkopf-Banner und Streckenmarkierungen zusätzlich zu Neon-Gates | Sauberer Driftwinkel baut einen Combo-Multiplikator auf | Hohe Combo löst einen kurzen Apex-Nitro-Boost aus |
| **04 Dozer Run** | Baustellenkräne mit Auslegern und Haken | Baustellenzäune, Warnlichter und rotierende Warntrommeln | Die Abrisswand beschleunigt zunehmend und erzeugt akustische Warnhinweise bei geringem Abstand | Hindernisse können mit Ram-/Schild-Effekt zerstört werden; der Spieler muss seine Route um die Baustellenblöcke wählen |
| **05 Money Job** | Ausgebaute Ladenfronten mit Markisen | Paket-Schließfächer und klarer Depotbereich | Lieferkette belohnt schnelle Paketfolge | Optionales Express-Paket gibt zusätzliche Punkte und Nitro, die fünf Pflichtpakete müssen weiterhin im Depot abgegeben werden |
| **06 Checkpoint Rush** | Scoreboards an wechselnden Streckenseiten | Zusätzliche Boden-Chevrons und nummerierte Tore | Präzise Torpassage gibt Zeit zurück und baut eine fehlerfreie Kette auf | Verpasste Tore kosten Zeit und brechen die Kette |
| **07 Convoy Guard** | Zusätzliche Straßen-Guardrails mit Reflektoren | Tunnelrahmen und Tunnelbeleuchtung | Raider teilen sich in Transporter-Angreifer und Spieler-Blocker auf | Formation nahe am Transporter stabilisiert dessen Gesundheit; die Raider versuchen, den Escort auseinanderzuziehen |
| **08 Stunt Lab** | Flutlichtmasten und beleuchtete Stadiontribünen | Aerial-Score-Hoops zusätzlich zu Rampen und Landefeldern | Durchflogene Air-Gates geben Punkte und kurzen Boost | Präzise Landung auf dem markierten Feld baut eine Air-Combo auf |
| **09 Bumper Arena** | Zusätzliche Zuschauertribünen und Ringbeleuchtung | Traktions-Pads auf der Arenafläche | Rivalen wechseln zwischen Angriff auf den Spieler und Angriff auf andere Rivalen | Ladephasen und gerichteter Rückstoß machen Rempler und Herausdrängen taktischer |
| **10 Relay Heist** | Zusätzliche Laser-Gates mit sichtbaren Stützen | Vault-Wandpaneele und Sicherheitslinien | Datenkerne müssen in der Reihenfolge 1 → 2 → 3 eingesammelt werden | Laserfallen bestrafen ungeschütztes Durchfahren; nach den Kernen muss das Extraktionsziel erreicht werden |

## Tutorial mit Rudi

| Typ | Verbesserung 1 | Verbesserung 2 |
|---|---|---|
| Grafik | Neues, klareres menschliches Coach-Portrait als SVG-Fallback; generierter Bildslot ist vorbereitet | Richtige Trainingsstadt mit Asphalt-Boulevard, Kreuzungen, Zebrastreifen, Läden, Fenstern, Bäumen, Straßenlaternen, Slalom, Rampen und Stunt-Hoops |
| Gameplay | Tutorial erscheint automatisch zu Beginn einer neuen Browser-Sitzung; Skip oben links | Tippen auf die freie Spielfläche springt, Wischen lenkt; freies Training stoppt nicht nach 30 Sekunden |

## Garage

| Typ | Verbesserung 1 | Verbesserung 2 |
|---|---|---|
| Grafik | Raptor neu als niedriger, breiter Rally-Buggy mit Frontsplitter, Cockpit, Seitenpods, Heckflügel und Diffusor | Live-Showroom mit beweglichem Licht und Roll-In bleibt erhalten |
| Gameplay | Tempo-, Grip- und Gewichtsbalken zeigen Unterschiede schneller als reine Zahlen | Skill-Demo und Fahrzeugvergleich bleiben als direkte Testfunktionen erhalten |

## Menüs und Profil

| Bereich | Grafik-Add-ons | Inhalt/Gameplay-Add-ons |
|---|---|---|
| Hauptmenü | Featured-Build-Panel mit Artwork-Slot und neuer Bildhierarchie | Neue Build-Highlights und direkter Einstieg in Spielbereiche |
| Modusauswahl | Drei große Bereichskarten; Unterseiten zeigen nur die Spiele des gewählten Bereichs | Erst Bereich wählen, dann Minigame wählen; lange 10er-Liste wird vermieden |
| Karriere & Shop | Kompakte Siege-/Fahrzeug-/Upgrade-KPI-Karten | Profilfortschritt bleibt lokal gespeichert; JSON-Export/Import bleibt verfügbar |
| Lobby | Sichtbarer Room-Fill-Status und fünf klare Slots | Fünf Fahrzeugplätze mit Bot-Füllung in der lokalen Vorschau; kein Online-Server wird vorgetäuscht |
| Ergebnis | Modus-Artwork, Sternebewertung und klarerer Ergebnisaufbau | Belohnungsaufschlüsselung, Wiederholen und direkte nächste Challenge |

## Sounds

Neue synthetisierte Sound-Cues sind für Menüklick, Öffnen/Zurück, Bestätigen, Start, Kauf, Fahrzeugwechsel, Münze, Paket, Datenkern, Treffer, Bruch, Landung, Rampe, Tor, Nitro, Warnung, Sirene und Bulldozer vorgesehen. Zusätzlich gibt es eigene Hintergrund-Layer für City Escape, Dozer Run, Drift District und Convoy Guard.

## Bild-Asset-Hinweis

Ein 12-Motiv-Generierungsbogen wurde erstellt. Die Rasterdatei ist noch nicht im GitHub-Repository eingebunden; bis zur Integration bleiben die Vektor-Szenen und das Rudi-SVG-Fallback aktiv. Der Build behauptet deshalb nicht, dass die generierte Rastergrafik bereits live ausgeliefert wird.

## Noch nicht abgenommen

- Kein vollständiger manueller Test aller zehn Minigames auf dem Samsung-Gerät.
- Keine verlässliche FPS-/Temperaturmessung auf dem Zielgerät.
- Kein echter Multiplayer-Server und keine Cloud-Speicherung.
- Die City-Polizei nutzt lokale Wegwahl und taktische Rollen, aber noch kein vollständiges Navmesh/A*-Routing.

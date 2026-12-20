# Darts Live Card · WM 2026/27

Version 0.3.4 · Mit simulierten Daten geprüft.

Zuerst [Darts Live](https://github.com/Obstiii/ha-darts-live) installieren. Dieses Repository in HACS als Dashboard hinzufügen, herunterladen und den Browser neu laden. Eine manuelle Karte hinzufügen.

```yaml
type: custom:darts-live-card
layout: full
```

Für die Kurzansicht layout auf compact setzen. Die Entitäts-IDs mit dartswm_ beibehalten.

## Version 0.3.4

Die Karte zeigt den aktuellen PDC-Rang dezent hinter dem Namen im Live-Spiel, in der Vorschau, im Spielplan, in den Ergebnissen, im Turnierbaum und bei den Favoriten. Der Mauszeiger über der Nummer zeigt den Tabellenstand. Bei fehlender oder mehrdeutiger Zuordnung entfällt die Nummer. Ergebnisse zeigen den zuletzt geladenen Rang, nicht den historischen Rang am Spieltag.

Beide Komponenten aus main aktualisieren, Home Assistant neu starten und das Dashboard neu laden. Die vorhandene Konfiguration bleibt gültig.

## Version 0.3.3

Die vollständige Spielansicht zeigt zusätzlich 140+, 100+, Doppel getroffen (Treffer/Versuche) und 100+ Checkouts. Bei fehlenden Daten erscheint ein Strich. Die Kurzansicht bleibt unverändert.

Beide Komponenten aus main aktualisieren, Home Assistant neu starten und das Dashboard neu laden. Die vorhandene Konfiguration bleibt gültig.

## Version 0.3.2

In der vollständigen Spielansicht erscheint das höchste Checkout pro Spieler unter der Checkout-Quote. Ein Strich steht für einen fehlenden Wert.

## Version 0.3.1

Laufender Satz und Leg, Restpunkte bei expliziten Daten, Zeit der letzten Statistik, korrigierte Flaggen und nur ein Countdown im Spielplan. Bei fehlender Runde verwendet die Karte die Position der beiden Teilnehmer in der WM-Auslosung.

Die Restanzeige erscheint in der Demo und bei zwei expliziten Restwerten zwischen 0 und 501. Für [DartsAPI Live](https://dartsapi.com/documentation/endpoints/live) ist derzeit kein Restpunktefeld dokumentiert. Bei fehlenden Werten bleibt das Attribut remaining_points leer. Es erfolgt keine Hochrechnung. Die Wurfmarkierung verschwindet zwischen den Legs. Die Zeit der letzten Statistik kann von der letzten Abfrage abweichen.

## Version 0.3.0

Turnierbaum mit Rundenauswahl, Favoritenstatus und Vortagsansicht. Die Spielanzeige unterstützt Satzverlauf, Runde, Wurfmarkierung und den Spielplan von morgen.

In HACS beide Komponenten aus main aktualisieren und Home Assistant neu starten. Browser neu laden. Unter Geräte & Dienste → Darts Live → Konfigurieren die Datenquelle DartsAPI Free wählen, eigenen Schlüssel lokal eingeben und speichern. Die Live-Optionen bleiben im Free-Modus unberücksichtigt. Keine Schlüssel in YAML, Screenshots oder GitHub posten.

Free fragt [Ergebnisse](https://dartsapi.com/documentation/endpoints/results) beim Start und alle vier Stunden ab. Der Anbieter liefert ausschließlich den UTC-Vortag. Frühere Lücken werden nicht rückwirkend gefüllt. Es gibt keine Live-Anzeige und keinen kommenden Spielplan im kostenlosen Modus. Der Sensor sensor.dartswm_status zeigt bei Erfolg DartsAPI Free. Seine Attribute source_day, received und matched enthalten Datum, Anzahl der gelesenen PDC-Ergebnisse und der zugeordneten WM-Spiele. Nur geänderte Ergebnisse werden archiviert. Kein Abruf mehr nach dem 4. Januar 2027 (UTC).

Die Übersicht kann auf den Turnierbaum umgeschaltet werden. Mit layout: bracket startet die Karte dort. Nur erfasste WM-Ergebnisse mit passenden Namen werden zugeordnet. „Aus“ basiert auf einer gespeicherten Niederlage bei eindeutigem Namen. Fehlende Markierung bedeutet keinen sicheren Verbleib im Turnier. Demo-Ergebnisse bleiben vom echten Turnierbaum getrennt. Das Zielscheibensymbol bedeutet „am Wurf“, nicht automatisch den ersten Wurf eines Legs.

[Offizielle Auslosung und Rundenformate](https://images.gc.pdcservices.co.uk/b45ec910-edaa-11f1-98e0-078e6c18a398.pdf) · [Paarungen](https://darts-wm.org/wp-content/uploads/2026/11/darts-wm-2027-turnierbaum.pdf) · [Tarifumfang](https://dartsapi.com/free-api-key)

## Version 0.2.0

Responsive Spielanzeige, Länderkennzeichen, Favoriten, Markierung deutscher Teilnehmer, Vergleichsbalken und Countdown. Spielplan und Ergebnisse stehen ab 901 Pixeln neben der Hauptanzeige.

Beide Komponenten aus main aktualisieren, Home Assistant neu starten und das Dashboard neu laden. Die bisherige Kartenkonfiguration bleibt gültig. Die Live-API ist experimentell.

Spieler ohne Länderdaten werden nur bei bekannten Namen zugeordnet. Je nach Land und Gerät erscheinen Flagge oder Kürzel. Die Balken verwenden Vergleichsskalen von 120 für den Average und 100 % für Checkout. Für den Countdown ist eine Startzeit mit Zeitzone erforderlich. Das Archiv lässt sich über „Siege im Archiv“ öffnen.

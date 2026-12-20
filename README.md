# Darts Live Card · WM 2026/27

Testversion 0.2.0. Noch nicht in Home Assistant oder mit authentifizierten Live-Daten getestet.

Zuerst [Darts Live](https://github.com/Obstiii/ha-darts-live) installieren. Dieses Repository in HACS als Dashboard hinzufügen, herunterladen und den Browser neu laden. Eine manuelle Karte hinzufügen.

```yaml
type: custom:darts-live-card
layout: full
```

Für die Kurzansicht layout auf compact setzen. Die Entitäts-IDs mit dartswm_ beibehalten.

## Version 0.2.0

Responsive Spielanzeige, Länderkennzeichen, Favoriten, Markierung deutscher Teilnehmer, Vergleichsbalken und Countdown. Spielplan und Ergebnisse stehen ab 901 Pixeln neben der Hauptanzeige.

Beide Komponenten aus main aktualisieren, Home Assistant neu starten und das Dashboard neu laden. Die bisherige Kartenkonfiguration bleibt gültig. Die Live-API ist experimentell.

Spieler ohne Länderdaten werden nur bei bekannten Namen zugeordnet. Je nach Land und Gerät erscheinen Flagge oder Kürzel. Die Balken verwenden Vergleichsskalen von 120 für den Average und 100 % für Checkout. Für den Countdown ist eine Startzeit mit Zeitzone erforderlich. Das Archiv lässt sich über „Siege im Archiv“ öffnen.

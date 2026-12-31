# PayCheck

Web-App für Schichtarbeiter in Luxemburg: Schichten eintragen, Lohn berechnen, Abrechnung und Stundenzettel prüfen. Deutsch, Englisch, Französisch.

## Installieren (iPhone)

1. Die Seite in Safari öffnen.
2. „Teilen“ antippen, dann „Zum Home-Bildschirm“.
3. PayCheck ab jetzt nur noch über das neue Symbol öffnen, denn dort liegen die Daten.

## Daten

- Alle Einträge bleiben auf dem Gerät. Es gibt kein Konto, keinen Server und keine Statistik.
- Es gibt keine automatische Sicherung. Unter „Sätze“ → „Daten sichern“ regelmäßig eine Datei speichern. Nach 7 Tagen erinnert die App daran.
- **Sicherungsdateien und Abrechnungen nie in dieses Repository hochladen.** Es ist öffentlich.

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | Oberfläche und Berechnung (zwischen `/*CALC*/` und `/*END*/`) |
| `store.js` | Speichern, Sichern und Einlesen der Daten |
| `sw.js` | Offline-Betrieb, bei jeder neuen Version `V` erhöhen |
| `manifest.webmanifest`, `icons/`, `fonts/` | Name, Symbol, Schriften |

## Unterstützen

PayCheck ist kostenlos. Spenden: https://paypal.me/S900T16s

## Hinweis

Alle Beträge sind Schätzungen ohne Gewähr. Maßgeblich sind Abrechnung, Vertrag und Gesetz.

Schriften: Inter und Inter Tight, SIL Open Font License (siehe `fonts/`).

# PayCheck

A web app for shift workers in Luxembourg: enter your shifts, calculate your pay, and check your payslip and time sheet. Available in English, German and French.

**Open the app:** https://s900t16s.github.io/PayCheck/

## Install (iPhone)

1. Open the link in Safari.
2. Tap "Share", then "Add to Home Screen".
3. From then on, always open PayCheck from the new icon, because that is where your data is stored.

You can change the language in the app under "Rates" ("Sätze" in German), in "Language and data".

## Your data

- All entries stay on your device. There is no account, no server and no tracking.
- There is no automatic backup. Save a file regularly under "Rates" → "Language and data" → "Back up data". The app reminds you after 7 days.
- Scanning a payslip also happens on your device. The first photo scan needs internet, because it loads about 7 MB of text recognition files.
- **Never upload backup files or payslips to this repository.** It is public.

## Files

| File | Purpose |
|---|---|
| `index.html` | Interface and calculation (between `/*CALC*/` and `/*END*/`) |
| `store.js` | Saves, backs up and restores the data |
| `sw.js` | Offline use; increase `V` with every new version |
| `lib/` | PDF reading and text recognition for the payslip scan |
| `manifest.webmanifest`, `icons/`, `fonts/` | Name, icon and fonts |

## Problems and ideas

Tap "Report a problem" under "Rates" in the app, or use the [report form](https://tally.so/r/laLgjX). No account needed. Please leave out wages, names and payslips.

## Support

PayCheck is free. Donations are welcome: https://paypal.me/S900T16s

## Disclaimer

All amounts are estimates without guarantee. Your payslip, your contract and the law take precedence.

What changed: see [CHANGELOG.md](CHANGELOG.md).

Libraries in `lib/`: pdf.js 3.11.174 (Mozilla), Tesseract.js 5.1.1 and its English language data, Apache License 2.0 (see `lib/`).

Fonts: Inter and Inter Tight, SIL Open Font License (see `fonts/`).

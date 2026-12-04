# Architektur

Kleine Electron-App. Eine Änderung an einem System darf kein anderes brechen.

## Systemkarte

```
renderer.js / index.html   Ansicht (nur Formular + Ausgabe, spricht über window.knitAPI)
        │  IPC (preload.js: contextBridge)
main.js                    Electron-Hülle: Fenster, IPC, Grundschutz
   ├── core/               reiner Mustergenerator (kein DOM, keine Dateien, kein Netz)
   │     ├── rules/        Maschenregeln: stitch-rules.js (eingebaute Muster), custom-pattern.js (k2 p2)
   │     ├── sizes/        Größen: Maschen-/Reihenzahl prüfen
   │     └── export/       Ausgabe: Text der Anleitung zusammensetzen
   └── adapters/
         └── file-export.js  Textdatei speichern (fs + Speichern-Dialog)
```

Einstiege: `core/index.js` (`generateAnleitung`, `validateInput`), `core/rules/index.js`, `core/sizes/index.js`,
`core/export/index.js`, `adapters/file-export.js` (`saveTxt`).

## Abhängigkeitsregeln (Test: `tests/deps.test.js`)

- `core` importiert nur eigene Dateien; kein `fs`, `electron`, DOM, Netz.
- `rules`, `sizes`, `export` kennen sich nicht; nur `core/index.js` setzt sie zusammen.
- `adapters` importieren weder `core` noch Oberfläche.
- `renderer.js`/`preload.js` importieren nichts aus `core` oder `adapters`; `main.js` verbindet alles.
- Electron-Grundschutz: contextIsolation, sandbox, kein nodeIntegration, Navigation/neue Fenster gesperrt, CSP.

## Tests

`npm test` (= `node --test`, keine Pakete): Festwert-Tests der Anleitung + Abhängigkeits-Test.
Neues Muster: Eintrag in `core/rules/stitch-rules.js` plus Option in `index.html`.

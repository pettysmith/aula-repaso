# Aula Repaso

Lern-Web-App zu Aula internacional Plus 2 (A2), veröffentlicht als claude.ai-Artifact:
https://claude.ai/artifact/67cdePNEfQRUAsMVAmqWay

**Vor jeder Änderung den Entwicklungsleitfaden lesen:** https://claude.ai/artifact/CkgB2JjHx3YHRuzw7L2LrY
(Inhaltsregeln, Wortwahl, Design, Datenmodell, Prüfliste).

Kurzfassung:
- Nur eigene Texte, nie Buchtexte kopieren. Jede Übung genau eine richtige Antwort. Grammatik nur bis zum Kapitel.
- Europäisches Spanisch, natürliches Deutsch (Du-Form, Duden). Nie „Konto“ schreiben.
- Nichts darf seitlich scrollen (320–390 px prüfen). Eingabefelder mobil ≥ 16 px. Grid-Spalten `minmax(0,1fr)`.
- Themen- und Vokabel-IDs nie umbenennen (Schlüssel für den Fortschritt). Neue Settings-Felder brauchen einen Wert in `DEFAULTS`.

Bauen: `npm install && npm run build && node scripts/to-artifact.mjs`, dann `dist/aula-repaso.html`
mit der App-URL veröffentlichen (Capabilities weglassen = behalten: db, user, sample+images, downloads).

## Eigenständige Webapp (GitHub Pages)

`npm run build:pages` baut die installierbare Offline-Version nach `docs/` (eine `index.html`, Manifest, Service Worker, Icons).
GitHub Pages: Settings → Pages → Source „Deploy from a branch“ → Branch `main`, Ordner `/docs`.
Offline: Beim ersten Öffnen speichert der Service Worker (`public/sw.js`) die ganze App; danach startet sie ohne Internet (Einstellungen → „Über diese App“ zeigt „Offline bereit“). Bei Änderungen an `sw.js` die Cache-Version (`repaso-vN`) hochzählen.
Die Webapp speichert alles auf dem Gerät. Die Ergänzung mit Claude beim Import gibt es nur in der claude.ai-Version.

## Inhaltspakete

Neue Kapitel oder Schwierigkeitsgrade als JSON nachladen: Format in [`inhaltspakete/FORMAT.md`](inhaltspakete/FORMAT.md),
Beispiel `inhaltspakete/extra-por-para.json`.

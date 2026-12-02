# Inhaltspakete für Aula Repaso

Ein Inhaltspaket ist eine JSON-Datei. In der App unter **Einstellungen → Inhalte nachladen → Inhaltspaket laden** auswählen.
Pakete bleiben auf dem Gerät gespeichert, sind in der Datensicherung enthalten und lassen sich dort wieder entfernen.
Gleiche `id` = das Paket wird ersetzt (so kommen Updates).

Beispiel: [`extra-por-para.json`](extra-por-para.json) (neues Kapitel 11, Stufe A2+).

## Aufbau

```json
{
  "format": "aula-repaso-pack",
  "version": 1,
  "id": "extra-por-para",              // a–z, 0–9, Bindestrich
  "title": "Extra: por y para",
  "description": "…",                  // optional
  "level": "A2+",                      // optional, Schwierigkeitsgrad für alle Themen im Paket
  "units": [ … ]                       // ein oder mehrere Kapitel
}
```

### Ein Kapitel (`units[]`)

| Feld | Pflicht | Bedeutung |
| --- | --- | --- |
| `n` | ja | Kapitelnummer 1–99. **1–10 = vorhandenes Kapitel erweitern**, ab 11 = neues Kapitel |
| `title` | bei neuem Kapitel | Spanischer Titel |
| `themeDe`, `themeEs` | nein | Kurzbeschreibung |
| `grammar` | nein | Liste der Grammatikthemen (sonst die Thementitel) |
| `vocabSummary` | nein | Kurzbeschreibung des Wortschatzes |
| `level` | nein | Schwierigkeitsgrad, z. B. `A2+`, `B1` (überschreibt den Paket-Level) |
| `topics` | nein | Grammatikthemen, siehe unten |
| `vocab` | nein | Vokabeln: `{ "es", "de", "hint", "example": { "es", "de" } }` |
| `phrases` | nein | Redemittel: `{ "es", "de" }` |

### Ein Thema (`topics[]`)

```json
{
  "id": "por",                                   // eindeutig im Kapitel, nie mehr ändern
  "level": "B1",                                 // optional
  "title": { "es": "Por", "de": "por: Grund, Weg …" },
  "rule":  { "es": "…", "de": "…" },
  "table": { "head": { "de": ["Gebrauch", "Deutsch", "Beispiel"], "es": ["Uso", "Alemán", "Ejemplo"] },
             "rows": [["Grund", "wegen", "No salimos por la lluvia."]] },   // optional; jede Zeile so lang wie head
  "examples": [{ "es": "Gracias por todo.", "de": "Danke für alles." }],
  "trap": { "es": "…", "de": "…" },              // optional: typischer Fehler
  "exercises": [{
    "prompt": "Gracias ___ tu ayuda.",
    "de": "Danke für deine Hilfe.",
    "options": ["para", "por"],
    "answer": 1,                                  // Position der richtigen Option, ab 0 gezählt
    "why": { "de": "danke für → gracias por.", "es": "Agradecer → por." }
  }]
}
```

Tabellen mit `"Person"` als erster Spalte (`head.de[0]`) werden auf dem Handy als eine Karte pro Verb gezeigt.

## Schwierigkeitsgrade

Ein schwierigeres Niveau zu einem vorhandenen Kapitel: `n` auf das Kapitel setzen (z. B. 6) und Themen mit `"level": "B1"` anhängen.
Die Themen erscheinen dann im Kapitel mit einem Level-Abzeichen.

```json
{ "format": "aula-repaso-pack", "version": 1, "id": "u6-b1", "title": "Unidad 6 vertieft", "level": "B1",
  "units": [{ "n": 6, "topics": [ … ] }] }
```

## Regeln für Inhalte

Es gelten dieselben Regeln wie für die eingebauten Kapitel (siehe Entwicklungsleitfaden):
eigene Texte (keine Buchtexte kopieren), jede Übung genau eine richtige Antwort, europäisches Spanisch,
natürliches Deutsch in Du-Form, Themen- und Vokabel-`id` nie umbenennen.
Die App prüft beim Laden Pflichtfelder und zeigt Fehler auf Deutsch an.

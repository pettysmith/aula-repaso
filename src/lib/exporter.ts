// Export für andere Apps (CSV, z. B. Anki oder Quizlet) und Datensicherung (JSON)
import { CONTENT } from '@/data/content'
import { UNITS, unitName } from '@/data/units'
import { allWords, restoreWords, type MyWord } from '@/lib/words'
import { exportProgress, restoreProgress } from '@/lib/progress'
import type { Settings } from '@/lib/settings'
import { loadPacks, replacePacks } from '@/lib/packs'

type ClaudeWin = { claude?: { use(name: string): Promise<unknown> } }
type Downloads = { save(r: { filename: string; data: string | Blob }): Promise<{ status: string }> }

const cell = (x: string) => `"${(x ?? '').replace(/"/g, '""')}"`

/** Alle Vokabeln als CSV. Kopfzeilen nach Anki-Format, andere Apps überspringen sie oder nehmen die Spalten. */
export function vocabCsv(scope: 'all' | 'mine'): { csv: string; count: number } {
  const rows: string[][] = []
  if (scope === 'all') {
    for (const u of UNITS) for (const w of CONTENT[u.n]?.vocab ?? []) rows.push([w.es, w.de, w.hint ?? '', w.example.es, w.example.de, unitName(u.n).replace(' ', '_')])
  }
  for (const w of allWords()) rows.push([w.es, w.de, w.hint ?? '', w.example?.es ?? '', w.example?.de ?? '', w.unit ? `Unidad_${w.unit} Meine_Woerter` : 'Meine_Woerter'])
  const head = '#separator:Comma\n#html:false\n#tags column:6\n#columns:Spanisch,Deutsch,Hinweis,Beispiel,Beispiel Deutsch,Tags\n'
  return { csv: head + rows.map((r) => r.map(cell).join(',')).join('\n') + '\n', count: rows.length }
}

export function backupJson(settings: Settings): string {
  return JSON.stringify({ app: 'aula-repaso', version: 1, exportedAt: new Date().toISOString(), settings, progress: exportProgress(), words: allWords(), packs: loadPacks() }, null, 2)
}

/** Liest eine Datensicherung ein. Gibt die Einstellungen zurück (oder wirft bei falscher Datei). */
export function restoreBackup(text: string): Partial<Settings> {
  const d = JSON.parse(text) as { app?: string; settings?: Partial<Settings>; progress?: Record<string, unknown>; words?: MyWord[]; packs?: unknown }
  if (d?.app !== 'aula-repaso') throw new Error('wrong_file')
  restoreProgress(d.progress ?? null)
  restoreWords(d.words ?? [])
  if (d.packs) replacePacks(d.packs)
  return d.settings ?? {}
}

/** Datei anbieten. true = gespeichert, false = abgelehnt, 'fallback' = Browser-Download versucht */
export async function offerFile(filename: string, data: string): Promise<'saved' | 'declined' | 'fallback'> {
  let dl: Downloads | null = null
  try { dl = ((await (window as unknown as ClaudeWin).claude?.use('downloads')) as Downloads | null) ?? null } catch { dl = null }
  if (dl) {
    try { await dl.save({ filename, data }); return 'saved' } catch (e) {
      const code = (e as { code?: string })?.code
      if (code === 'declined' || code === 'rate_limited') return 'declined'
    }
  }
  const type = filename.endsWith('.csv') ? 'text/csv' : 'application/json'
  const url = URL.createObjectURL(new Blob([data], { type: `${type};charset=utf-8` }))
  const a = document.createElement('a')
  a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 4000)
  return 'fallback'
}

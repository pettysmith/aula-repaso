// Inhaltspakete: JSON-Dateien mit neuen Kapiteln oder zusätzlichen Themen (z. B. schwierigere Stufe).
// Format siehe inhaltspakete/FORMAT.md. Pakete liegen im Browser-Speicher und kommen in die Datensicherung.
import type { Example, Exercise, Table, Topic, UnitContent, VocabCard } from '@/data/types'
import type { Unit } from '@/data/units'
import { store } from '@/lib/utils'

export const PACK_FORMAT = 'aula-repaso-pack'
const KEY = 'aula.packs.v1'

export interface PackUnit {
  n: number
  title?: string
  themeDe?: string
  themeEs?: string
  grammar?: string[]
  vocabSummary?: string
  level?: string
  topics?: Topic[]
  vocab?: (Omit<VocabCard, 'id'> & { id?: string })[]
  phrases?: Example[]
}
export interface Pack {
  format: typeof PACK_FORMAT
  version: 1
  id: string
  title: string
  description?: string
  level?: string
  author?: string
  units: PackUnit[]
  installedAt?: number
}

const isStr = (x: unknown): x is string => typeof x === 'string' && x.trim() !== ''
const isBi = (x: unknown) => !!x && isStr((x as Example).es) && isStr((x as Example).de)
const slug = (es: string) => es.replace(/^(el|la|los|las) /, '').replace(/[^a-záéíóúüñ]+/gi, '-').toLowerCase()

/** Prüft ein Paket. Gibt eine Liste verständlicher Fehler zurück (leer = in Ordnung). */
export function validatePack(p: unknown): string[] {
  const e: string[] = []
  const d = p as Partial<Pack>
  if (!d || d.format !== PACK_FORMAT) return ['Das ist kein Inhaltspaket für diese App (Feld „format“ fehlt oder ist falsch).']
  if (d.version !== 1) e.push('Unbekannte Paket-Version. Erwartet wird „version“: 1.')
  if (!isStr(d.id) || !/^[a-z0-9-]{2,60}$/.test(d.id)) e.push('„id“ fehlt oder enthält andere Zeichen als a–z, 0–9 und Bindestrich.')
  if (!isStr(d.title)) e.push('„title“ fehlt.')
  if (!Array.isArray(d.units) || d.units.length === 0) e.push('„units“ fehlt oder ist leer.')
  ;(d.units ?? []).forEach((u, i) => {
    const w = `Kapitel ${i + 1}`
    if (!Number.isInteger(u.n) || u.n < 1 || u.n > 99) e.push(`${w}: „n“ muss eine Zahl von 1 bis 99 sein.`)
    if (u.n > 10 && !isStr(u.title)) e.push(`${w}: Neue Kapitel brauchen einen „title“.`)
    const ids = new Set<string>()
    ;(u.topics ?? []).forEach((t, j) => {
      const tw = `${w}, Thema ${j + 1}`
      if (!isStr(t.id) || ids.has(t.id)) e.push(`${tw}: „id“ fehlt oder kommt doppelt vor.`)
      ids.add(t.id)
      if (!isBi(t.title) || !isBi(t.rule)) e.push(`${tw}: „title“ und „rule“ brauchen „es“ und „de“.`)
      if (!Array.isArray(t.examples) || !t.examples.every(isBi)) e.push(`${tw}: „examples“ braucht Einträge mit „es“ und „de“.`)
      if (!Array.isArray(t.exercises) || t.exercises.length === 0) e.push(`${tw}: „exercises“ fehlt.`)
      ;(t.exercises ?? []).forEach((x: Exercise, k) => {
        if (!isStr(x.prompt) || !Array.isArray(x.options) || x.options.length < 2 || !Number.isInteger(x.answer) || x.answer < 0 || x.answer >= x.options.length || !isBi(x.why))
          e.push(`${tw}, Übung ${k + 1}: braucht „prompt“, mindestens zwei „options“, eine gültige „answer“ (ab 0 gezählt) und „why“ mit „es“ und „de“.`)
      })
      const tb = t.table as Table | undefined
      if (tb && (!Array.isArray(tb.head?.es) || !Array.isArray(tb.head?.de) || !Array.isArray(tb.rows) || tb.rows.some((r) => r.length !== tb.head.de.length)))
        e.push(`${tw}: „table“ braucht „head“ (es, de) und „rows“ mit gleich vielen Spalten.`)
    })
    ;(u.vocab ?? []).forEach((v, j) => { if (!isStr(v.es) || !isStr(v.de)) e.push(`${w}, Vokabel ${j + 1}: „es“ und „de“ fehlen.`) })
    ;(u.phrases ?? []).forEach((v, j) => { if (!isBi(v)) e.push(`${w}, Redemittel ${j + 1}: „es“ und „de“ fehlen.`) })
  })
  return e.slice(0, 8)
}

export function loadPacks(): Pack[] {
  try { const r = JSON.parse(store.get(KEY) ?? '[]') as Pack[]; return Array.isArray(r) ? r.filter((p) => validatePack(p).length === 0) : [] } catch { return [] }
}
function savePacks(list: Pack[]) { store.set(KEY, JSON.stringify(list)) }

/** Fügt ein Paket hinzu (gleiche id = ersetzen). Wirft mit Fehlerliste, wenn ungültig. */
export function installPack(p: unknown): Pack {
  const errs = validatePack(p)
  if (errs.length) throw Object.assign(new Error('invalid'), { errors: errs })
  const pack = { ...(p as Pack), installedAt: Date.now() }
  savePacks([...loadPacks().filter((x) => x.id !== pack.id), pack])
  return pack
}
export function removePack(id: string) { savePacks(loadPacks().filter((x) => x.id !== id)) }
export function replacePacks(list: unknown) { savePacks(Array.isArray(list) ? list.filter((p) => validatePack(p).length === 0) as Pack[] : []) }

/** Mischt alle gespeicherten Pakete in Inhalte und Kapitelliste. Wird einmal beim Start aufgerufen. */
export function applyPacks(content: Record<number, UnitContent>, units: Unit[]) {
  for (const pack of loadPacks()) {
    for (const u of pack.units) {
      const topics = (u.topics ?? []).map((t) => ({ ...t, level: t.level ?? u.level ?? pack.level, pack: pack.id }))
      const vocab = (u.vocab ?? []).map((v) => ({ ...v, id: v.id ?? `${pack.id}-${slug(v.es)}`, example: v.example ?? { es: '', de: '' }, pack: pack.id }))
      const c = content[u.n]
      if (c) {
        const haveT = new Set(c.topics.map((t) => t.id))
        const haveV = new Set(c.vocab.map((v) => v.id))
        c.topics.push(...topics.filter((t) => !haveT.has(t.id)))
        c.vocab.push(...vocab.filter((v) => !haveV.has(v.id)))
        c.phrases.push(...(u.phrases ?? []))
      } else {
        content[u.n] = { n: u.n, topics, vocab, phrases: u.phrases ?? [] }
      }
      if (!units.some((x) => x.n === u.n)) {
        units.push({ n: u.n, title: u.title ?? `Unidad ${u.n}`, themeDe: u.themeDe ?? '', themeEs: u.themeEs ?? '', grammar: u.grammar ?? topics.map((t) => t.title.es), vocab: u.vocabSummary ?? '', level: u.level ?? pack.level, pack: pack.id })
      }
    }
  }
  units.sort((a, b) => a.n - b.n)
}

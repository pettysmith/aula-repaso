import { useEffect, useRef, useState } from 'react'
import { Camera, ClipboardPaste, Loader2, Plus, Trash2, Wand2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Segmented } from '@/components/ui/segmented'
import { UNITS, unitName as baseName } from '@/data/units'
import { useSettings } from '@/lib/settings'
import { useLang, useT } from '@/lib/lang'
import { addWords, removeWord, useWords } from '@/lib/words'
import { cn } from '@/lib/utils'
import type { View } from '@/App'

type Sample = ((input: string, o?: object) => Promise<{ text: string }>) & {
  json: <T>(input: string, o?: { images?: Blob[]; modelTier?: string }) => Promise<T>
  limits: () => Promise<{ images?: { maxCount: number; maxInputBytes: number; mediaTypes: string[] } }>
}
type Row = { es: string; de: string; hint: string; exEs: string; exDe: string; keep: boolean }

const field = 'h-9 w-full min-w-0 rounded-lg border border-line bg-surface px-2 text-sm text-ink'

const PROMPT = (source: string, unitTitle: string) => `Du hilfst einem deutschsprachigen Spanischlerner auf Niveau A2 beim Anlegen von Lernkarten.
${source}
Kapitelthema als Kontext: ${unitTitle}.

Regeln:
- Höchstens 40 Einträge, keine Dubletten, keine Eigennamen, keine trivialen Funktionswörter (el, de, y, que …), außer der Lerner hat sie ausdrücklich als Liste geschrieben.
- "es": Grundform. Nomen mit bestimmtem Artikel (el/la), Adjektive als "bonito, -a", Verben im Infinitiv. Feste Wendungen ganz.
- "de": kurze deutsche Übersetzung, bei Nomen mit Artikel (der/die/das); mehrere Bedeutungen mit Semikolon.
- "hint": Wortart kurz auf Deutsch: "m.", "f.", "adj.", "Verb, -ar", "Verb, e → ie", "Verb, irr.", "Ausdruck".
- "exEs": ein einfacher, natürlicher Beispielsatz auf Spanisch (A2, Präsens oder Perfekt), höchstens 10 Wörter. "exDe": seine deutsche Übersetzung.
- Korrigiere offensichtliche Tipp- oder Erkennungsfehler stillschweigend.

Antworte nur mit JSON: {"words":[{"es":"","de":"","hint":"","exEs":"","exDe":""}]}`

async function shrink(file: File, maxBytes: number): Promise<Blob> {
  // Fotos vom Handy verkleinern, damit sie unter das Limit passen
  const img = await createImageBitmap(file)
  const scale = Math.min(1, 1800 / Math.max(img.width, img.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(img.width * scale)
  canvas.height = Math.round(img.height * scale)
  canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height)
  for (const q of [0.85, 0.7, 0.55, 0.4]) {
    const b = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/jpeg', q))
    if (b && b.size <= maxBytes) return b
  }
  return file
}

export function Import({ go }: { go: (v: View) => void }) {
  const t = useT()
  const { mode } = useLang()
  const { s } = useSettings()
  const words = useWords()
  const defaultUnit = Number(Object.entries(s.units).find(([, st]) => st === 'ahora')?.[0] ?? 0)
  const [source, setSource] = useState<'texto' | 'foto'>('texto')
  const [text, setText] = useState('')
  const [files, setFiles] = useState<File[]>([])
  const [unit, setUnit] = useState<number>(defaultUnit)
  const [rows, setRows] = useState<Row[]>([])
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ tone: 'ok' | 'bad'; text: string } | null>(null)
  const [sample, setSample] = useState<Sample | null | undefined>(undefined)
  const [imgLimits, setImgLimits] = useState<{ maxCount: number; maxInputBytes: number; mediaTypes: string[] } | null>(null)
  const [manual, setManual] = useState({ es: '', de: '' })
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const c = (window as unknown as { claude?: { use(n: string): Promise<unknown> } }).claude
    if (!c?.use) { setSample(null); return }
    c.use('sample').then(async (smp) => {
      const sm = smp as Sample | null
      setSample(sm)
      if (sm) { const l = await sm.limits().catch(() => null); setImgLimits(l?.images ?? null) }
    }).catch(() => setSample(null))
  }, [])

  const unitTitle = unit === 0 ? 'allgemein' : UNITS.find((u) => u.n === unit)?.title ?? ''

  async function run() {
    if (!sample) return
    setBusy(true); setMsg(null)
    try {
      let res: { words?: Partial<Row>[] }
      if (source === 'foto') {
        const max = imgLimits?.maxInputBytes ?? 4_000_000
        const blobs = await Promise.all(files.slice(0, imgLimits?.maxCount ?? 3).map((f) => shrink(f, max)))
        res = await sample.json(PROMPT('Die Bilder zeigen Fotos aus einem Spanisch-Lehrbuch, Arbeitsblatt oder Notizen. Erkenne die spanischen Vokabeln (bei Vokabellisten alle, bei Fließtext die für A2 nützlichen).', unitTitle), { images: blobs, modelTier: 'default' })
      } else {
        res = await sample.json(PROMPT(`Eingabe des Lerners (eine Wortliste oder ein Text; bei Fließtext wähle die für A2 nützlichen Wörter):\n"""\n${text.slice(0, 6000)}\n"""`, unitTitle), { modelTier: 'default' })
      }
      const list = (res?.words ?? []).filter((w) => w.es && w.de)
      setRows(list.map((w) => ({ es: String(w.es), de: String(w.de), hint: String(w.hint ?? ''), exEs: String(w.exEs ?? ''), exDe: String(w.exDe ?? ''), keep: true })))
      if (!list.length) setMsg({ tone: 'bad', text: t('Ich habe keine Wörter gefunden. Versuch es mit einem schärferen Foto oder einer Liste.', 'No he encontrado palabras. Prueba con una foto más nítida o una lista.') })
    } catch (e) {
      const code = (e as { code?: string }).code
      setMsg({ tone: 'bad', text: code === 'not_granted'
        ? t('Claude darf hier noch nicht helfen. Erlaube es im Hinweis oben oder trag Wörter unten von Hand ein.', 'Claude no tiene permiso aquí. Permítelo o añade palabras a mano abajo.')
        : code === 'rate_limited'
          ? t('Gerade zu viele Anfragen. Versuch es in einer Minute noch einmal.', 'Demasiadas peticiones. Inténtalo en un minuto.')
          : t('Das hat nicht geklappt. Versuch es noch einmal oder mit weniger Text.', 'No ha funcionado. Inténtalo otra vez o con menos texto.') })
    } finally { setBusy(false) }
  }

  function save() {
    const n = addWords(rows.filter((r) => r.keep).map((r) => ({ es: r.es.trim(), de: r.de.trim(), hint: r.hint.trim(), example: { es: r.exEs.trim(), de: r.exDe.trim() }, unit })))
    setRows([]); setText(''); setFiles([])
    setMsg({ tone: 'ok', text: t(`${n} Wörter gespeichert. Sie kommen ab jetzt als Lernkarten.`, `${n} palabras guardadas. Ya aparecen como tarjetas.`) })
  }

  function addManual() {
    if (!manual.es.trim() || !manual.de.trim()) return
    addWords([{ es: manual.es.trim(), de: manual.de.trim(), hint: '', example: { es: '', de: '' }, unit }])
    setManual({ es: '', de: '' })
  }

  const setRow = (i: number, p: Partial<Row>) => setRows((rs) => rs.map((r, k) => (k === i ? { ...r, ...p } : r)))
  const canRun = !!sample && !busy && (source === 'texto' ? text.trim().length > 1 : files.length > 0)
  const unitName = (n: number) => (n === 0 ? t('Meine Wörter', 'Mis palabras') : baseName(n))

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
      <header className="lg:col-span-12 flex flex-col gap-1 pt-2">
        <span className="eyebrow">{t('Eigene Vokabeln', 'Vocabulario propio')}</span>
        <h1 className="text-[28px] font-bold leading-tight">{t('Vokabeln importieren', 'Importar vocabulario')}</h1>
        <p className="text-muted max-w-[60ch]">{t('Foto von der Buchseite oder Text einfügen. Claude erkennt die Wörter und ergänzt Übersetzung, Wortart und einen Beispielsatz. Du prüfst und speicherst.', 'Haz una foto o pega un texto. Claude reconoce las palabras y añade traducción, tipo y un ejemplo. Tú revisas y guardas.')}</p>
      </header>

      <section className="lg:col-span-5 flex flex-col gap-4 min-w-0">
        <Segmented label="Quelle" value={source} onChange={setSource} items={[{ value: 'texto', label: t('Text', 'Texto') }, { value: 'foto', label: 'Foto' }]} className="self-start" />

        {source === 'texto' ? (
          <label htmlFor="imp-text" className="flex flex-col gap-1.5 text-[13px] font-medium">
            <span className="flex items-center gap-1.5"><ClipboardPaste size={14} className="text-cobalt" /> {t('Wörter oder Text', 'Palabras o texto')}</span>
            <textarea id="imp-text" rows={6} lang="es" value={text} onChange={(e) => setText(e.target.value)}
              placeholder={t('z. B. eine Wortliste (eine pro Zeile) oder ein Absatz aus dem Buch', 'p. ej. una lista de palabras o un párrafo')}
              className="rounded-xl border border-line bg-surface p-3 text-sm text-ink placeholder:text-muted" />
          </label>
        ) : (
          <div className="flex flex-col gap-2">
            <input ref={fileRef} id="imp-file" type="file" accept={imgLimits?.mediaTypes.join(',') || 'image/*'} multiple hidden
              onChange={(e) => setFiles(Array.from(e.target.files ?? []).slice(0, imgLimits?.maxCount ?? 3))} />
            <button type="button" onClick={() => fileRef.current?.click()} disabled={sample !== undefined && !imgLimits}
              className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-line bg-surface p-6 text-sm text-muted hover:bg-surface-2 disabled:opacity-50">
              <Camera className="text-cobalt" />
              {t('Foto machen oder auswählen', 'Hacer o elegir foto')}
              <span className="text-[12px]">{t(`bis zu ${imgLimits?.maxCount ?? 3} Bilder`, `hasta ${imgLimits?.maxCount ?? 3} imágenes`)}</span>
            </button>
            {sample !== undefined && sample && !imgLimits && <p className="text-[12px] text-muted">{t('Fotos sind in dieser Ansicht nicht möglich. Nimm den Text-Import.', 'Las fotos no están disponibles aquí. Usa el texto.')}</p>}
            {files.length > 0 && (
              <ul className="flex flex-wrap gap-2">
                {files.map((f, i) => (
                  <li key={i} className="flex items-center gap-1 rounded-full bg-surface-2 py-1 pl-3 pr-1 text-[12px]">
                    <span className="max-w-[160px] truncate">{f.name}</span>
                    <button type="button" aria-label="Entfernen" onClick={() => setFiles((fs) => fs.filter((_, k) => k !== i))} className="rounded-full p-1 hover:bg-surface"><X size={12} /></button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <label htmlFor="imp-unit" className="flex flex-col gap-1.5 text-[13px] font-medium">{t('Speichern in', 'Guardar en')}
          <select id="imp-unit" value={unit} onChange={(e) => setUnit(Number(e.target.value))} className="h-10 rounded-xl border border-line bg-surface px-3 text-sm">
            <option value={0}>{t('Meine Wörter (ohne Kapitel)', 'Mis palabras (sin unidad)')}</option>
            {UNITS.map((u) => <option key={u.n} value={u.n}>{unitName(u.n)} · {u.title}</option>)}
          </select>
        </label>

        <Button onClick={run} disabled={!canRun} size="lg">
          {busy ? <Loader2 size={16} className="animate-spin" /> : <Wand2 size={16} />}
          {busy ? t('Claude ergänzt …', 'Claude está completando…') : t('Erkennen und ergänzen', 'Reconocer y completar')}
        </Button>
        {sample === null && <p className="text-[13px] text-muted">{t('Die automatische Ergänzung funktioniert nur auf claude.ai. Unten kannst du Wörter von Hand eintragen.', 'Completar solo funciona en claude.ai. Abajo puedes añadir palabras a mano.')}</p>}
        {msg && <p className={cn('rounded-xl px-3 py-2 text-sm', msg.tone === 'ok' ? 'bg-ok-soft text-ok' : 'bg-bad-soft text-bad')}>{msg.text}</p>}

        <div className="flex flex-col gap-2 border-t border-line pt-4">
          <span className="eyebrow">{t('Von Hand hinzufügen', 'Añadir a mano')}</span>
          <form className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] gap-2" onSubmit={(e) => { e.preventDefault(); addManual() }}>
            <input id="man-es" aria-label="Spanisch" lang="es" placeholder="español" className={field} value={manual.es} onChange={(e) => setManual((m) => ({ ...m, es: e.target.value }))} />
            <input id="man-de" aria-label="Deutsch" placeholder="Deutsch" className={field} value={manual.de} onChange={(e) => setManual((m) => ({ ...m, de: e.target.value }))} />
            <Button type="submit" size="icon" variant="soft" aria-label={t('Hinzufügen', 'Añadir')}><Plus size={16} /></Button>
          </form>
        </div>
      </section>

      <section className="lg:col-span-7 flex flex-col gap-3 min-w-0">
        {rows.length > 0 ? (
          <>
            <div className="flex items-center justify-between gap-2">
              <span className="eyebrow">{t('Vorschlag prüfen', 'Revisar propuesta')} · {rows.filter((r) => r.keep).length} / {rows.length}</span>
              <Button onClick={save}>{t('Speichern', 'Guardar')} → {unitName(unit)}</Button>
            </div>
            <ul className="flex flex-col gap-2">
              {rows.map((r, i) => (
                <li key={i} className={cn('grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-2xl border border-line bg-surface p-3', !r.keep && 'opacity-50')}>
                  <input type="checkbox" id={`keep-${i}`} aria-label={t('Übernehmen', 'Incluir')} checked={r.keep} onChange={(e) => setRow(i, { keep: e.target.checked })} className="mt-2 h-4 w-4 accent-[var(--cobalt)]" />
                  <div className="grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_110px]">
                    <input id={`es-${i}`} aria-label="Spanisch" lang="es" className={cn(field, 'font-semibold')} value={r.es} onChange={(e) => setRow(i, { es: e.target.value })} />
                    <input id={`de-${i}`} aria-label="Deutsch" className={field} value={r.de} onChange={(e) => setRow(i, { de: e.target.value })} />
                    <input id={`hint-${i}`} aria-label="Wortart" className={cn(field, 'text-muted')} value={r.hint} onChange={(e) => setRow(i, { hint: e.target.value })} />
                    {r.exEs && <p className="text-[13px] text-muted sm:col-span-3"><span lang="es">{r.exEs}</span>{mode === 'de' && r.exDe && <> · {r.exDe}</>}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between gap-2">
              <span className="eyebrow">{t('Meine importierten Wörter', 'Mis palabras importadas')} · {words.length}</span>
              {words.some((w) => w.unit === 0) && <Button size="sm" variant="soft" onClick={() => go('tarjetas-0')}>{t('Meine Wörter lernen', 'Estudiar mis palabras')}</Button>}
            </div>
            {words.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-line bg-surface p-5 text-sm text-muted">{t('Noch keine eigenen Wörter. Füge links einen Text oder ein Foto ein.', 'Todavía no hay palabras propias. Añade un texto o una foto.')}</p>
            ) : (
              <ul className="flex flex-col divide-y divide-line rounded-2xl border border-line bg-surface">
                {[...words].reverse().map((w) => (
                  <li key={w.id} className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 px-4 py-2.5">
                    <span className="min-w-0"><span className="block font-medium" lang="es">{w.es}</span><span className="block text-[13px] text-muted">{w.de}</span></span>
                    <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[12px] text-muted whitespace-nowrap">{unitName(w.unit)}</span>
                    <Button variant="ghost" size="icon" aria-label={`${w.es} löschen`} onClick={() => removeWord(w.id)}><Trash2 size={15} className="text-muted" /></Button>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </section>
    </div>
  )
}

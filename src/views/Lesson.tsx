import { useState } from 'react'
import { AlertTriangle, ArrowLeft, ArrowRight, Check, RotateCcw, Volume2, X } from 'lucide-react'
import { getContent } from '@/data/content'
import { UNITS, unitName } from '@/data/units'
import { Spanish } from '@/components/Spanish'
import { Button } from '@/components/ui/button'
import { FormTable } from '@/components/ui/table'
import { Progress } from '@/components/ui/progress'
import { useLang, useT } from '@/lib/lang'
import { getTopic, setTopic, topicKey } from '@/lib/progress'
import { cn, speak } from '@/lib/utils'
import type { View } from '@/App'

/** Feste, aber gemischte Reihenfolge der Antworten (immer gleich für dieselbe Übung), damit die richtige nicht immer vorne steht */
function order(seed: string, n: number) {
  let h = 2166136261
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619)
  const idx = Array.from({ length: n }, (_, i) => i)
  for (let i = n - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0; const k = h % (i + 1); [idx[i], idx[k]] = [idx[k], idx[i]] }
  return idx
}

export function Lesson({ unit, topic, go }: { unit: number; topic: number; go: (v: View) => void }) {
  const t = useT()
  const { mode } = useLang()
  const content = getContent(unit)
  const tp = content?.topics[topic]
  const meta = UNITS.find((u) => u.n === unit)
  const [answers, setAnswers] = useState<(number | null)[]>(() => (tp ? tp.exercises.map(() => null) : []))
  if (!content || !tp || !meta) return <p className="pt-6 text-muted">{t('Diese Lektion gibt es noch nicht.', 'Esta lección todavía no existe.')}</p>

  const done = answers.filter((a) => a !== null).length
  const right = answers.filter((a, i) => a === tp.exercises[i].answer).length
  const answer = (i: number, j: number) => {
    const next = answers.map((x, k) => (k === i ? j : x))
    setAnswers(next)
    if (next.every((a) => a !== null)) setTopic(topicKey(unit, tp.id), next.filter((a, k) => a === tp.exercises[k].answer).length, tp.exercises.length)
  }
  const nextTopic = topic + 1 < content.topics.length ? topic + 1 : null

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
      <div className="lg:col-span-12 pt-2 -mb-3"><Button variant="ghost" size="sm" onClick={() => go(`unidad-${unit}`)} className="-ml-2"><ArrowLeft size={16} /> {unitName(unit)}</Button></div>
      <header className="lg:col-span-12 flex flex-col gap-1">
        <span className="eyebrow">{unitName(unit)} · <span lang="es">{meta.title}</span> · {t('Thema', 'Tema')} {topic + 1} / {content.topics.length}{tp.level && ` · ${tp.level}`}</span>
        <div className="flex items-center gap-2 py-1" aria-label="Themen">
          {content.topics.map((x, i) => (
            <button key={x.id} type="button" onClick={() => go(`leccion-${unit}-${i}`)} aria-label={x.title.es}
              className={cn('h-1.5 flex-1 rounded-full', i === topic ? 'bg-cobalt' : getTopic(topicKey(unit, x.id)) ? 'bg-ok' : 'bg-surface-2')} />
          ))}
        </div>
        <h1 className="text-[28px] font-bold leading-tight lg:text-4xl break-words"><span lang="es">{tp.title.es}</span>{mode === 'de' && <span className="text-muted font-medium"> · {tp.title.de}</span>}</h1>
      </header>

      <div className="lg:col-span-7 flex flex-col gap-5 min-w-0">
        <section className="flex flex-col gap-2">
          <h2 className="eyebrow">{t('1 · Regel', '1 · Regla')}</h2>
          <p className="text-[16px] leading-relaxed max-w-[65ch]">{mode === 'es' ? <Spanish text={tp.rule.es} /> : tp.rule.de}</p>
        </section>

        {tp.table && (
          <section className="flex flex-col gap-2">
            <h2 className="eyebrow">{t('2 · Formen', '2 · Formas')}</h2>
            <FormTable head={tp.table.head[mode]} rows={tp.table.rows} byColumn={tp.table.head.de[0] === 'Person'}
              hide={tp.table.head.de.map((h, i) => (mode === 'es' && h === 'Deutsch' ? i : -1)).filter((i) => i >= 0)}
              plain={tp.table.head.de.map((h, i) => (h === 'Deutsch' ? i : -1)).filter((i) => i >= 0)} />
          </section>
        )}

        <section className="flex flex-col gap-2">
          <h2 className="eyebrow">{t('3 · Mustersätze zum Auswendiglernen', '3 · Frases modelo para memorizar')}</h2>
          <ul className="flex flex-col gap-2">
            {tp.examples.map((e) => (
              <li key={e.es} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 rounded-xl border border-line bg-surface px-4 py-3">
                <div className="min-w-0">
                  <Spanish text={e.es} className="text-[16px] font-medium" />
                  {mode === 'de' && <div className="text-[13px] text-muted">{e.de}</div>}
                </div>
                <Button variant="ghost" size="icon" aria-label={t('Vorlesen', 'Escuchar')} onClick={() => speak(e.es)}><Volume2 size={18} className="text-cobalt" /></Button>
              </li>
            ))}
          </ul>
        </section>

        {tp.trap && (
          <section className="flex gap-3 rounded-xl bg-saffron-soft px-4 py-3">
            <AlertTriangle size={18} className="mt-0.5 shrink-0 text-saffron" />
            <p className="text-sm">{mode === 'es' ? <Spanish text={tp.trap.es} /> : tp.trap.de}</p>
          </section>
        )}
      </div>

      <aside className="lg:col-span-5 flex flex-col gap-3 min-w-0">
        <div className="flex items-center justify-between">
          <h2 className="eyebrow">{t('4 · Üben', '4 · Practicar')}</h2>
          <span className="text-[13px] text-muted tnum">{right} / {tp.exercises.length} {t('richtig', 'correctas')}</span>
        </div>
        <Progress value={(done / tp.exercises.length) * 100} tone="saffron" />
        <ol className="flex flex-col gap-3">
          {tp.exercises.map((exr, i) => {
            const a = answers[i]
            const ok = a === exr.answer
            return (
              <li key={i} className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4">
                <div>
                  <Spanish text={exr.prompt} className="text-[15px] font-medium" />
                  {mode === 'de' && <div className="text-[13px] text-muted">{exr.de}</div>}
                </div>
                <div className="flex flex-wrap gap-2">
                  {order(exr.prompt, exr.options.length).map((j) => exr.options[j]).map((o) => { const j = exr.options.indexOf(o); return (
                    <button key={o} type="button" disabled={a !== null} lang="es" onClick={() => answer(i, j)}
                      className={cn('h-9 rounded-lg border px-3 text-sm font-medium transition-colors',
                        a === null && 'border-line hover:bg-surface-2',
                        a !== null && j === exr.answer && 'border-ok bg-ok-soft text-ok',
                        a === j && j !== exr.answer && 'border-bad bg-bad-soft text-bad',
                        a !== null && j !== exr.answer && a !== j && 'border-line opacity-50')}>
                      {o}
                    </button>
                  ) })}
                </div>
                {a !== null && (
                  <p className={cn('flex items-center gap-2 text-[13px]', ok ? 'text-ok' : 'text-bad')}>
                    {ok ? <Check size={15} /> : <X size={15} />} {mode === 'es' ? exr.why.es : exr.why.de}
                  </p>
                )}
              </li>
            )
          })}
        </ol>
        {done === tp.exercises.length && (
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => setAnswers(tp.exercises.map(() => null))}><RotateCcw size={16} /> {t('Noch einmal', 'Otra vez')}</Button>
            {nextTopic !== null
              ? <Button onClick={() => go(`leccion-${unit}-${nextTopic}`)}>{t('Nächstes Thema', 'Siguiente tema')} <ArrowRight size={16} /></Button>
              : <Button onClick={() => go(`tarjetas-${unit}`)}>{t('Vokabeln lernen', 'Estudiar vocabulario')} <ArrowRight size={16} /></Button>}
          </div>
        )}
      </aside>
    </div>
  )
}

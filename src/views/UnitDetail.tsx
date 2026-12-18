import { ArrowLeft, BookMarked, Check, ChevronRight, Layers, MessageSquareText, Volume2 } from 'lucide-react'
import { UNITS, unitCode } from '@/data/units'
import { getContent } from '@/data/content'
import { UNIT_STATE_LABEL, useSettings, type UnitState } from '@/lib/settings'
import { getTopic, topicKey } from '@/lib/progress'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { unitStats } from '@/lib/unitStats'
import { useWords, wordsFor } from '@/lib/words'
import { cn } from '@/lib/utils'
import { Spanish } from '@/components/Spanish'
import { useLang, useT } from '@/lib/lang'
import { speak } from '@/lib/utils'
import type { View } from '@/App'

const STATES: UnitState[] = ['pendiente', 'ahora', 'repasar', 'hecho']

export function UnitDetail({ n, go }: { n: number; go: (v: View) => void }) {
  const t = useT()
  const { mode } = useLang()
  const { s, update } = useSettings()
  const u = UNITS.find((x) => x.n === n) ?? UNITS[0]
  const c = getContent(u.n)
  const st = s.units[u.n] ?? 'pendiente'
  useWords()
  const k = unitStats(u.n)
  const vocab = [...(c?.vocab ?? []), ...wordsFor(u.n)]

  return (
    <div className="flex flex-col gap-6">
      <div className="pt-2"><Button variant="ghost" size="sm" onClick={() => go('unidades')} className="-ml-2"><ArrowLeft size={16} /> Unidades</Button></div>
      <header className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
        <span className="grid h-16 w-16 place-items-center rounded-2xl bg-cobalt font-display text-3xl font-bold text-on-cobalt tnum">{unitCode(u.n)}</span>
        <div className="min-w-0">
          <h1 className="text-[28px] font-bold leading-tight" lang="es">{u.title}</h1>
          <p className="text-muted">{mode === 'es' ? u.themeEs : u.themeDe}</p>
        </div>
      </header>

      <section className="flex flex-col gap-2">
        <span className="eyebrow">{t('Mein Stand', 'Mi estado')}</span>
        <div role="radiogroup" aria-label="Stand" className="grid grid-cols-2 gap-1 rounded-xl bg-surface-2 p-1 sm:inline-grid sm:grid-cols-4 sm:self-start">
          {STATES.map((x) => (
            <button key={x} type="button" role="radio" aria-checked={st === x} onClick={() => update({ units: { ...s.units, [u.n]: x } })}
              className={cn('h-9 rounded-lg px-3 text-[13px] font-medium', st === x ? 'bg-surface text-ink shadow-sm' : 'text-muted')}>
              {UNIT_STATE_LABEL[x][mode]}
            </button>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-2 rounded-2xl border border-line bg-surface p-4">
          <div className="flex justify-between text-sm"><span className="font-medium">{t('Grammatik geübt', 'Gramática practicada')}</span><span className="tnum text-muted">{k.grammar} %</span></div>
          <Progress value={k.grammar} />
        </div>
        <div className="flex flex-col gap-2 rounded-2xl border border-line bg-surface p-4">
          <div className="flex justify-between text-sm"><span className="font-medium">{t('Wörter gelernt', 'Palabras aprendidas')}</span><span className="tnum text-muted">{k.learned} / {k.total}</span></div>
          <Progress value={k.words} tone="saffron" />
        </div>
      </section>

      {!c && (
        <p className="rounded-2xl border border-dashed border-line bg-surface p-5 text-sm text-muted">
          {t('Für dieses Kapitel gibt es noch keine Lektionen. Unten siehst du die Themen.', 'Esta unidad todavía no tiene lecciones. Abajo ves los temas.')}
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <section className="lg:col-span-7 flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5 min-w-0">
          <div className="flex items-center gap-2 font-medium"><BookMarked size={16} className="text-cobalt" /> {t('Grammatik', 'Gramática')}</div>
          <ul className="flex flex-col divide-y divide-line">
            {c
              ? c.topics.map((tp, i) => {
                  const score = getTopic(topicKey(u.n, tp.id))
                  return (
                    <li key={tp.id}>
                      <button type="button" onClick={() => go(`leccion-${u.n}-${i}`)} className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 text-left hover:text-cobalt">
                        <span className="min-w-0">
                          <span className="block font-medium" lang="es">{tp.title.es}{tp.level && <span className="ml-2 rounded-full bg-cobalt-soft px-2 py-0.5 text-[11px] font-semibold text-cobalt">{tp.level}</span>}</span>
                          {mode === 'de' && <span className="block text-[13px] text-muted">{tp.title.de}</span>}
                        </span>
                        <span className="flex items-center gap-2 text-[13px]">
                          {score && <span className="flex items-center gap-1 rounded-full bg-ok-soft px-2 py-0.5 text-ok tnum"><Check size={13} /> {score.right}/{score.total}</span>}
                          <ChevronRight size={16} className="text-cobalt" />
                        </span>
                      </button>
                    </li>
                  )
                })
              : u.grammar.map((g) => <li key={g} lang="es" className="py-3 font-medium text-muted">{g}</li>)}
          </ul>
        </section>

        <section className="lg:col-span-5 flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-medium"><Layers size={16} className="text-saffron" /> {t('Wortschatz', 'Vocabulario')}</div>
            {c && <span className="text-[13px] text-muted tnum">{vocab.length} {t('Wörter', 'palabras')}</span>}
          </div>
          {c ? (
            <>
              <Button variant="soft" onClick={() => go(`tarjetas-${u.n}`)}>{t('Als Lernkarten üben', 'Practicar con tarjetas')}</Button>
              <ul className="flex max-h-[420px] flex-col divide-y divide-line overflow-y-auto pr-1">
                {vocab.map((w) => (
                  <li key={w.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 py-2">
                    <span className="min-w-0">
                      <span className="block font-medium" lang="es">{w.es} {w.hint && <span className="text-[12px] font-normal text-muted">{w.hint}</span>}</span>
                      <span className="block text-[13px] text-muted">{w.de}</span>
                    </span>
                    <Button variant="ghost" size="icon" aria-label={`${w.es} anhören`} onClick={() => speak(w.es)}><Volume2 size={16} className="text-cobalt" /></Button>
                  </li>
                ))}
              </ul>
            </>
          ) : <p className="text-sm text-muted">{u.vocab}</p>}
        </section>

        {c && (
          <section className="lg:col-span-12 flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5">
            <div className="flex items-center gap-2 font-medium"><MessageSquareText size={16} className="text-cobalt" /> {t('Redemittel zum Auswendiglernen', 'Frases para memorizar')}</div>
            <ul className="grid grid-cols-1 gap-2 md:grid-cols-2">
              {c.phrases.map((p) => (
                <li key={p.es} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2 rounded-xl bg-surface-2 px-3 py-2.5">
                  <span className="min-w-0">
                    <Spanish text={p.es} className="block font-medium" />
                    {mode === 'de' && <span className="block text-[13px] text-muted">{p.de}</span>}
                  </span>
                  <Button variant="ghost" size="icon" aria-label={t('Vorlesen', 'Escuchar')} onClick={() => speak(p.es)}><Volume2 size={16} className="text-cobalt" /></Button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  )
}

import { useMemo, useState } from 'react'
import { fsrs, generatorParameters, Rating, type Grade } from 'ts-fsrs'
import { ArrowLeft, PartyPopper, Volume2 } from 'lucide-react'
import { CONTENT } from '@/data/content'
import { UNITS, isExtra, unitName } from '@/data/units'
import type { VocabCard } from '@/data/types'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Spanish } from '@/components/Spanish'
import { useLang, useT } from '@/lib/lang'
import { useSettings } from '@/lib/settings'
import { cardKey, getCard, isNew, setCard } from '@/lib/progress'
import { cn, speak } from '@/lib/utils'
import { allWords, wordsFor } from '@/lib/words'
import type { View } from '@/App'

const scheduler = fsrs(generatorParameters({ enable_fuzz: true }))

const GRADES: { g: Grade; de: string; es: string; cls: string }[] = [
  { g: Rating.Again, de: 'Noch mal', es: 'Otra vez', cls: 'bg-bad-soft text-bad' },
  { g: Rating.Hard, de: 'Schwer', es: 'Difícil', cls: 'bg-saffron-soft text-ink' },
  { g: Rating.Good, de: 'Gut', es: 'Bien', cls: 'bg-cobalt-soft text-cobalt' },
  { g: Rating.Easy, de: 'Leicht', es: 'Fácil', cls: 'bg-ok-soft text-ok' },
]

function fmt(from: Date, to: Date, es: boolean) {
  const min = Math.round((to.getTime() - from.getTime()) / 60000)
  if (min < 60) return `${Math.max(1, min)} min`
  const h = Math.round(min / 60)
  if (h < 24) return `${h} h`
  const d = Math.round(h / 24)
  return es ? `${d} d` : `${d} T`
}

type Item = VocabCard & { unit: number; key: string }

/** Karten, die heute dran sind: fällige zuerst, dann neue bis zum Tageslimit */
export function dueItems(units: number[], newLimit: number): Item[] {
  const now = Date.now()
  const all: Item[] = units.flatMap((u) => [...(CONTENT[u]?.vocab ?? []), ...wordsFor(u)].map((c) => ({ ...c, unit: u, key: cardKey(u, c.id) })))
  const due = all.filter((c) => !isNew(c.key) && getCard(c.key).due.getTime() <= now)
  const fresh = all.filter((c) => isNew(c.key)).slice(0, newLimit)
  return [...due, ...fresh]
}

export function deckUnits(units: Record<number, string>): number[] {
  const avail = Object.keys(CONTENT).map(Number)
  const book = avail.filter((n) => !isExtra(n))
  const active = avail.filter((n) => units[n] === 'ahora' || units[n] === 'repasar')
  const mine = allWords().some((w) => w.unit === 0) ? [0] : []
  return [...(active.length ? active : book), ...mine]
}

export function Cards({ unit, go }: { unit?: number; go: (v: View) => void }) {
  const t = useT()
  const { mode } = useLang()
  const { s } = useSettings()
  const units = unit !== undefined ? [unit] : deckUnits(s.units)
  const [items] = useState(() => dueItems(units, unit !== undefined ? 999 : s.dailyCards))
  const [queue, setQueue] = useState(() => items.map((i) => i.key))
  const [flipped, setFlipped] = useState(false)
  const [front, setFront] = useState<'es' | 'de'>('de')
  const [rev, setRev] = useState(0)

  const current = items.find((c) => c.key === queue[0])
  const now = new Date()
  const preview = useMemo(() => (current ? scheduler.repeat(getCard(current.key), now) : null), [current?.key, rev]) // eslint-disable-line react-hooks/exhaustive-deps
  const doneCount = items.length - new Set(queue).size
  const title = unit === 0 ? t('Meine Wörter', 'Mis palabras') : unit ? (UNITS.find((u) => u.n === unit)?.title ?? '') : t('Heute fällig', 'Para hoy')

  function rate(g: Grade) {
    if (!current || !preview) return
    const next = preview[g].card
    setCard(current.key, next)
    setRev((r) => r + 1)
    setQueue((q) => {
      const rest = q.slice(1)
      const soon = next.due.getTime() - Date.now() < 20 * 60000
      return soon ? [...rest, current.key] : rest
    })
    setFlipped(false)
  }

  return (
    <div className="mx-auto flex w-full max-w-[560px] flex-col gap-5">
      {unit !== undefined && <div className="pt-2 -mb-3"><Button variant="ghost" size="sm" onClick={() => go(unit === 0 ? 'importar' : `unidad-${unit}`)} className="-ml-2"><ArrowLeft size={16} /> {unit === 0 ? t('Meine Wörter', 'Mis palabras') : unitName(unit)}</Button></div>}
      <header className="flex flex-col gap-3 pt-2">
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <span className="eyebrow">{unit ? `${unitName(unit)} · ${t('Lernkarten', 'Tarjetas')}` : t('Lernkarten', 'Tarjetas')}</span>
            <h1 className="text-[28px] font-bold leading-tight" lang={unit ? 'es' : undefined}>{title}</h1>
          </div>
          <div className="flex shrink-0 rounded-xl bg-surface-2 p-1 text-[12px]">
            {(['de', 'es'] as const).map((f) => (
              <button key={f} type="button" onClick={() => { setFront(f); setFlipped(false) }}
                className={cn('h-7 rounded-lg px-2.5 font-medium whitespace-nowrap', front === f ? 'bg-surface text-ink shadow-sm' : 'text-muted')}>
                {f === 'de' ? 'DE → ES' : 'ES → DE'}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Progress value={items.length ? (doneCount / items.length) * 100 : 100} tone="saffron" />
          <span className="text-[13px] text-muted tnum whitespace-nowrap">{doneCount} / {items.length}</span>
        </div>
      </header>

      {current && preview ? (
        <>
          <button type="button" onClick={() => setFlipped((f) => !f)} aria-label={t('Karte umdrehen', 'Girar tarjeta')} className="flip block w-full text-left">
            <div className={cn('flip-inner relative grid h-[300px]', flipped && 'is-flipped')}>
              <div className="flip-face absolute inset-0 flex flex-col justify-between rounded-3xl border border-line bg-surface p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="eyebrow">{front === 'de' ? 'Deutsch' : 'Español'}</span>
                  {unit === undefined && <span className="text-[12px] text-muted">{current.unit === 0 ? t('Meine Wörter', 'Mis palabras') : unitName(current.unit)}</span>}
                </div>
                <div className="font-display text-[32px] font-bold leading-tight" lang={front}>{front === 'de' ? current.de : current.es}</div>
                <span className="text-[13px] text-muted">{t('Tippen zum Umdrehen', 'Toca para girar')}</span>
              </div>
              <div className="flip-face flip-back absolute inset-0 flex flex-col justify-between rounded-3xl bg-cobalt p-6 text-on-cobalt">
                <div className="flex items-center justify-between">
                  <span className="eyebrow !text-on-cobalt opacity-80">{front === 'de' ? 'Español' : 'Deutsch'}</span>
                  {current.hint && <span className="rounded-full bg-on-cobalt/15 px-2 py-0.5 text-[12px]">{current.hint}</span>}
                </div>
                <div className="font-display text-[32px] font-bold leading-tight" lang={front === 'de' ? 'es' : 'de'}>{front === 'de' ? current.es : current.de}</div>
                <div className="text-sm opacity-90">
                  <div lang="es">{current.example.es}</div>
                  <div className="opacity-80">{current.example.de}</div>
                </div>
              </div>
            </div>
          </button>

          <div className="flex items-center justify-center gap-2">
            <Button variant="outline" size="sm" onClick={() => speak(current.es)}><Volume2 size={15} /> {t('Anhören', 'Escuchar')}</Button>
            {flipped && <span className="text-[13px] text-muted"><Spanish text={current.example.es} /></span>}
          </div>

          <div className={cn('grid grid-cols-4 gap-2 transition-opacity', !flipped && 'pointer-events-none opacity-40')} aria-hidden={!flipped}>
            {GRADES.map(({ g, de, es, cls }) => (
              <button key={g} type="button" onClick={() => rate(g)} tabIndex={flipped ? 0 : -1}
                className={cn('flex flex-col items-center gap-0.5 rounded-xl py-2.5 font-medium', cls)}>
                <span className="text-sm">{mode === 'es' ? es : de}</span>
                <span className="text-[11px] opacity-80 tnum">{fmt(now, preview[g].card.due, mode === 'es')}</span>
              </button>
            ))}
          </div>
          <p className="text-center text-[12px] text-muted">{t('Die Zeit zeigt, wann die Karte wiederkommt.', 'El tiempo indica cuándo vuelve la tarjeta.')}</p>
        </>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-3xl border border-line bg-surface p-8 text-center">
          <PartyPopper className="text-saffron" />
          <h2 className="text-xl font-semibold">{t('Für heute geschafft', '¡Hecho por hoy!')}</h2>
          <p className="text-sm text-muted">{t('Die nächsten Karten kommen wieder, wenn sie fällig sind.', 'Las próximas tarjetas vuelven cuando toque.')}</p>
          <Button variant="soft" onClick={() => go('unidades')}>{t('Zu den Kapiteln', 'Ir a las unidades')}</Button>
        </div>
      )}
    </div>
  )
}

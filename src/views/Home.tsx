import { ArrowRight, BookOpen, Layers, Settings2, Sparkles, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { UNITS, unitCode, unitName } from '@/data/units'
import { daysUntil, fmtDate, UNIT_STATE_LABEL, useSettings } from '@/lib/settings'
import { useLang, useT } from '@/lib/lang'
import { cn } from '@/lib/utils'
import { STATE_PILL } from '@/views/Units'
import { Progress } from '@/components/ui/progress'
import { unitStats } from '@/lib/unitStats'
import type { View } from '@/App'
import { deckUnits, dueItems } from '@/views/Cards'
import { CONTENT, getContent } from '@/data/content'
import { getTopic, topicKey } from '@/lib/progress'

const norm = (x: string) => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zñ0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim()
/** Findet die Lektion, die am besten zu einer selbst eingetragenen Problemregel passt */
function findTopic(rule: string): { unit: number; idx: number } | null {
  const words = norm(rule).split(' ').filter((w) => w.length > 2)
  if (!words.length) return null
  let best: { unit: number; idx: number; score: number } | null = null
  for (const [n, c] of Object.entries(CONTENT)) c.topics.forEach((tp, idx) => {
    const title = norm(`${tp.title.es} ${tp.title.de}`).split(' ')
    const body = norm(`${tp.rule.es} ${tp.rule.de}`).split(' ')
    const has = (list: string[], w: string) => list.some((x) => x === w || (w.length >= 6 && x.startsWith(w.slice(0, 6))))
    const score = words.reduce((a, w) => a + (has(title, w) ? 3 : has(body, w) ? 1 : 0), 0)
    if (score > (best?.score ?? 0)) best = { unit: Number(n), idx, score }
  })
  return best && (best as { score: number }).score >= 3 ? best : null
}

export function Home({ go }: { go: (v: View) => void }) {
  const t = useT()
  const { mode } = useLang()
  const { s, update } = useSettings()
  const days = daysUntil(s.goalDate)
  const focus = UNITS.filter((u) => s.units[u.n] === 'ahora')
  const review = UNITS.filter((u) => s.units[u.n] === 'repasar')
  const next = focus[0] ?? review[0] ?? UNITS.find((u) => !u.extra && s.units[u.n] === 'pendiente') ?? UNITS[0]
  const plan = [...focus, ...review]
  const today = new Date().toLocaleDateString(mode === 'es' ? 'es-ES' : 'de-DE', { weekday: 'long', day: 'numeric', month: 'long' })
  const hello = s.name ? `Hola, ${s.name}.` : 'Hola.'
  const goal = s.goalLabel || t('dein Ziel', 'tu objetivo')
  const setUp = !!s.goalDate || plan.length > 0
  const dueCount = dueItems(deckUnits(s.units), s.dailyCards).length
  const topics = getContent(next.n)?.topics ?? []
  const open = topics.findIndex((tp) => !getTopic(topicKey(next.n, tp.id)))
  const nextTopic = topics.length ? (open >= 0 ? open : 0) : null

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
      <section className="lg:col-span-12 flex flex-col gap-1 pt-2">
        <span className="eyebrow">{today}</span>
        <h1 className="text-[28px] leading-tight font-bold lg:text-4xl">
          {hello}{' '}
          {days !== null && days > 0 && t(`Noch ${days} Tage bis ${goal}.`, `Faltan ${days} días para ${goal}.`)}
          {days === 0 && t(`Heute ist ${goal}.`, `Hoy es ${goal}.`)}
        </h1>
        {days !== null && days < 0 && (
          <div role="status" className="mt-2 flex w-fit max-w-full items-center gap-1 rounded-full bg-surface-2 py-1 pl-3.5 pr-1 text-[13px] text-muted">
            <span className="min-w-0 break-words">{t(`Abgelaufen: ${goal} am ${fmtDate(s.goalDate, mode)}`, `Pasó: ${goal} el ${fmtDate(s.goalDate, mode)}`)}</span>
            <button type="button" aria-label={t('Abgelaufenes Ziel entfernen', 'Quitar el objetivo pasado')} onClick={() => update({ goalDate: '', goalLabel: '' })}
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-ink hover:bg-line"><X size={16} /></button>
          </div>
        )}
      </section>

      {!setUp && (
        <section className="lg:col-span-12 flex flex-col gap-3 rounded-2xl border border-dashed border-cobalt bg-cobalt-soft p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold">{t('Richte deinen Lernplan ein', 'Configura tu plan')}</h2>
            <p className="text-[13px] text-muted">{t('Name, Zieldatum und welche Kapitel du schon kannst. Dauert eine Minute.', 'Nombre, fecha objetivo y qué unidades ya conoces. Un minuto.')}</p>
          </div>
          <Button onClick={() => go('ajustes')}><Settings2 size={16} /> {t('Einrichten', 'Configurar')}</Button>
        </section>
      )}

      <section className="lg:col-span-7 rounded-2xl bg-cobalt p-5 text-on-cobalt lg:p-6 flex flex-col gap-4">
        <div className="flex items-center gap-2 text-[13px] font-medium opacity-90"><BookOpen size={16} /> {t('Weiter mit', 'Seguir con')} {unitName(next.n)}</div>
        <div>
          <h2 className="text-2xl font-bold" lang="es">{next.title}</h2>
          <p className="opacity-90">{mode === 'es' ? next.themeEs : next.themeDe}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {nextTopic !== null && <Button onClick={() => go(`leccion-${next.n}-${nextTopic}` as View)} className="bg-surface text-cobalt hover:brightness-100 hover:bg-cobalt-soft">{t('Nächstes Thema üben', 'Practicar el siguiente tema')} <ArrowRight size={16} /></Button>}
          <Button variant="ghost" onClick={() => go(`unidad-${next.n}` as View)} className="text-on-cobalt hover:bg-on-cobalt/15">{t('Kapitel öffnen', 'Abrir unidad')}</Button>
        </div>
      </section>

      <section className="lg:col-span-5 rounded-2xl border border-line bg-surface p-5 lg:p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-medium"><Layers size={16} className="text-saffron" /> {t('Karten heute', 'Tarjetas de hoy')}</div>
          <span className="font-display text-3xl font-bold tnum">{dueCount}</span>
        </div>
        <p className="text-[13px] text-muted">{t('Fällige Karten und neue Wörter aus den Kapiteln, die du gerade lernst oder wiederholst.', 'Tarjetas pendientes y palabras nuevas de las unidades que estudias o repasas.')}</p>
        <Button variant="soft" onClick={() => go('tarjetas')}>{t('Jetzt lernen', 'Empezar')} <ArrowRight size={16} /></Button>
      </section>

      <section className="lg:col-span-7 rounded-2xl border border-line bg-surface p-5 lg:p-6 flex flex-col gap-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold">{s.goalDate && (days ?? 0) >= 0 ? t(`Dein Plan bis ${fmtDate(s.goalDate, mode)}`, `Tu plan hasta el ${fmtDate(s.goalDate, mode)}`) : t('Dein Plan', 'Tu plan')}</h2>
          <Button variant="ghost" size="sm" onClick={() => go('ajustes')}>{t('Ändern', 'Cambiar')}</Button>
        </div>
        {plan.length === 0 && <p className="text-[13px] text-muted">{t('Markiere in den Einstellungen oder im Kapitel, was du gerade lernst oder wiederholen willst.', 'Marca en los ajustes o en la unidad lo que estudias o quieres repasar.')}</p>}
        <ul className="flex flex-col gap-2">
          {plan.map((u) => {
            const st = s.units[u.n]
            return (
              <li key={u.n}>
                <button type="button" onClick={() => go(`unidad-${u.n}` as View)} className="grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-xl p-1 text-left hover:bg-surface-2">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-surface-2 font-display font-bold tnum">{unitCode(u.n)}</span>
                  <span className="flex min-w-0 flex-col gap-1.5">
                    <span className="flex items-center justify-between gap-2">
                      <span className="min-w-0 truncate text-sm font-medium" lang="es">{u.title}</span>
                      <span className={cn('shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium', STATE_PILL[st])}>{UNIT_STATE_LABEL[st][mode]}</span>
                    </span>
                    <span className="flex items-center gap-2"><Progress value={unitStats(u.n).overall} /><span className="w-9 text-right text-[12px] text-muted tnum">{unitStats(u.n).overall} %</span></span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="lg:col-span-5 rounded-2xl border border-line bg-surface p-5 lg:p-6 flex flex-col gap-3">
        <div className="flex items-center gap-2 font-medium"><Sparkles size={16} className="text-saffron" /> {t('Meine Problemregeln', 'Mis reglas difíciles')}</div>
        {s.weakRules.length === 0
          ? <p className="text-[13px] text-muted">{t('Trag in den Einstellungen Regeln ein, die dir schwerfallen.', 'Añade en los ajustes las reglas que te cuestan.')}</p>
          : <>
              <div className="flex flex-wrap gap-2">{s.weakRules.map((w) => {
                const hit = findTopic(w)
                return hit
                  ? <button key={w} type="button" lang="es" onClick={() => go(`leccion-${hit.unit}-${hit.idx}` as View)} className="inline-flex items-center gap-1 rounded-full bg-saffron-soft px-3 py-1 text-[13px] font-medium hover:brightness-95">{w} <ArrowRight size={13} /></button>
                  : <span key={w} lang="es" className="rounded-full bg-saffron-soft px-3 py-1 text-[13px] font-medium">{w}</span>
              })}</div>
              <p className="text-[12px] text-muted">{t('Tippe eine Regel an, um die passende Lektion zu üben.', 'Toca una regla para practicar la lección.')}</p>
            </>}
      </section>
    </div>
  )
}

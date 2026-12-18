import { ChevronRight } from 'lucide-react'
import { UNITS, unitCode, type Unit } from '@/data/units'
import { UNIT_STATE_LABEL, useSettings, type UnitState } from '@/lib/settings'
import { useT, useLang } from '@/lib/lang'
import { cn } from '@/lib/utils'
import type { View } from '@/App'
import { Progress } from '@/components/ui/progress'
import { unitStats } from '@/lib/unitStats'

export const STATE_PILL: Record<UnitState, string> = {
  hecho: 'bg-ok-soft text-ok',
  ahora: 'bg-cobalt-soft text-cobalt',
  repasar: 'bg-saffron-soft text-ink',
  pendiente: 'bg-surface-2 text-muted',
}

export function Units({ go }: { go: (v: View) => void }) {
  const t = useT()
  const { mode } = useLang()
  const { s } = useSettings()
  const card = (u: Unit) => {
          const st = s.units[u.n] ?? 'pendiente'
          const k = unitStats(u.n)
          return (
            <button key={u.n} type="button" onClick={() => go(`unidad-${u.n}` as View)}
              className={cn('group grid grid-rows-[auto_auto_1fr_auto_auto] gap-2 rounded-2xl border bg-surface p-4 text-left transition-colors hover:bg-surface-2',
                st === 'ahora' ? 'border-cobalt' : 'border-line')}>
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-[32px] font-bold leading-none tnum text-cobalt">{u.extra ? unitCode(u.n) : String(u.n).padStart(2, '0')}</span>
                <span className="flex items-center gap-1.5">
                  {u.level && <span className="rounded-full bg-cobalt-soft px-2 py-0.5 text-[11px] font-semibold text-cobalt">{u.level}</span>}
                  <span className={cn('rounded-full px-2.5 py-0.5 text-[12px] font-medium', STATE_PILL[st])}>{UNIT_STATE_LABEL[st][mode]}</span>
                </span>
              </div>
              <div className="flex flex-col">
                <h2 className="text-[17px] font-semibold" lang="es">{u.title}</h2>
                <span className="text-[13px] text-muted">{mode === 'es' ? u.themeEs : u.themeDe}</span>
              </div>
              <ul className="flex flex-wrap gap-1.5 content-start">
                {u.grammar.map((g) => <li key={g} lang="es" className="rounded-md bg-surface-2 px-2 py-0.5 text-[12px]">{g}</li>)}
              </ul>
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-[12px] text-muted tnum"><span>{t('Grammatik', 'Gramática')} {k.grammar} % · {t('Wörter', 'Palabras')} {k.words} %</span><span className="font-semibold text-ink">{k.overall} %</span></div>
                <Progress value={k.overall} />
              </div>
              <div className="flex items-center justify-between text-[13px] text-cobalt font-medium">
                <span>{st === 'hecho' || st === 'repasar' ? t('Wiederholen', 'Repasar') : t('Öffnen', 'Abrir')}</span>
                <ChevronRight size={16} />
              </div>
            </button>
          )
  }
  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-col gap-1 pt-2">
        <span className="eyebrow">Aula internacional Plus 2</span>
        <h1 className="text-[28px] font-bold leading-tight">Unidades</h1>
        <p className="text-muted max-w-[60ch]">{t('Tippe ein Kapitel an, um es zu lernen oder zu wiederholen. Den Stand jedes Kapitels legst du im Kapitel selbst fest.', 'Toca una unidad para estudiarla o repasarla. El estado de cada unidad lo eliges dentro de ella.')}</p>
      </header>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
        {UNITS.filter((u) => !u.extra).map(card)}
      </div>
      <section className="flex flex-col gap-3 pt-2">
        <div className="flex flex-col gap-1">
          <h2 className="text-[20px] font-bold leading-tight">{t('Zusatzlektionen', 'Lecciones extra')}</h2>
          <p className="text-[13px] text-muted max-w-[60ch]">{t('Themen quer durch das Buch, zum Nachschlagen und Üben: Pronomen, das Wichtigste zum Verständigen, unregelmäßige Verben und alle Zeitformen.', 'Temas transversales para consultar y practicar: pronombres, lo esencial, verbos irregulares y todos los tiempos.')}</p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {UNITS.filter((u) => u.extra).map(card)}
        </div>
      </section>
    </div>
  )
}

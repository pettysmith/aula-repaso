import { ICONS } from '@/components/Icons'
import { useT } from '@/lib/lang'

export function IconDrafts() {
  const t = useT()
  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-col gap-1 pt-2">
        <span className="eyebrow">{t('Stufe 1 · zur Auswahl', 'Fase 1 · para elegir')}</span>
        <h1 className="text-[28px] font-bold leading-tight">{t('Drei Icon-Entwürfe', 'Tres propuestas de icono')}</h1>
        <p className="text-muted max-w-[60ch]">{t('Jeweils groß, mittel und in Favicon-Größe, auf hellem und dunklem Grund.', 'En tamaño grande, mediano y de favicon, sobre fondo claro y oscuro.')}</p>
      </header>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {ICONS.map(({ id, name, de, C }, i) => (
          <article key={id} className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5">
            <div className="flex items-baseline justify-between">
              <h2 className="text-lg font-semibold">{String.fromCharCode(65 + i)} · {name}</h2>
            </div>
            <div className="grid grid-cols-1 overflow-hidden rounded-xl">
              {['#f5f7fb', '#0d1320'].map((bg) => (
                <div key={bg} className="flex items-end justify-center gap-5 p-5" style={{ background: bg }}>
                  <C size={96} /><C size={48} /><C size={24} />
                </div>
              ))}
            </div>
            <p className="text-sm text-muted">{de}</p>
          </article>
        ))}
      </div>
    </div>
  )
}

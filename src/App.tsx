import { useEffect, useState } from 'react'
import { connect } from '@/lib/cloud'
import { hydrateProgress } from '@/lib/progress'
import { hydrateWords } from '@/lib/words'
import { Home as HomeIcon, Import as ImportIcon, Layers, LayoutGrid, Moon, Settings2, Sun, SunMoon } from 'lucide-react'
import { loadSettings, mergeRemoteSettings, saveSettings, SettingsCtx, type Settings as SettingsT } from '@/lib/settings'
import { cn } from '@/lib/utils'
import { Segmented } from '@/components/ui/segmented'
import { AppIcon } from '@/components/Icons'
import { Home } from '@/views/Home'
import { Units } from '@/views/Units'
import { Lesson } from '@/views/Lesson'
import { Cards } from '@/views/Cards'
import { Import } from '@/views/Import'
import { Settings } from '@/views/Settings'
import { UnitDetail } from '@/views/UnitDetail'

export type View = 'inicio' | 'unidades' | 'tarjetas' | 'importar' | 'ajustes' | `unidad-${number}` | `leccion-${number}-${number}` | `tarjetas-${number}`
const BASE: View[] = ['inicio', 'unidades', 'tarjetas', 'importar', 'ajustes']

const NAV: { v: View; de: string; es: string; I: typeof HomeIcon; mobile: boolean }[] = [
  { v: 'inicio', de: 'Heute', es: 'Hoy', I: HomeIcon, mobile: true },
  { v: 'unidades', de: 'Kapitel', es: 'Unidades', I: LayoutGrid, mobile: true },
  { v: 'tarjetas', de: 'Karten', es: 'Tarjetas', I: Layers, mobile: true },
  { v: 'importar', de: 'Import', es: 'Importar', I: ImportIcon, mobile: true },
  { v: 'ajustes', de: 'Einstellungen', es: 'Ajustes', I: Settings2, mobile: true },
]

const readHash = (): View => {
  const h = location.hash.replace('#', '') as View
  if (/^unidad-\d{1,2}$/.test(h) || /^tarjetas-\d{1,2}$/.test(h) || /^leccion-\d{1,2}-\d{1,2}$/.test(h)) return h
  return BASE.includes(h) ? h : 'inicio'
}

export default function App() {
  const [view, setView] = useState<View>(readHash)
  const [settings, setSettings] = useState<SettingsT>(loadSettings)
  const update = (p: Partial<SettingsT>) => setSettings((cur) => { const nx = { ...cur, ...p, updatedAt: Date.now() }; saveSettings(nx); return nx })
  const [, setSynced] = useState(0)
  useEffect(() => {
    connect().then((remote) => {
      if (!remote) return
      hydrateProgress(remote.progress)
      hydrateWords(remote.words)
      setSettings((cur) => mergeRemoteSettings(cur, remote.settings) ?? cur)
      setSynced((n) => n + 1)
    })
  }, [])
  const mode = settings.mode
  const theme = settings.theme ?? 'auto'
  useEffect(() => {
    const root = document.documentElement
    if (theme === 'auto') { if (root.dataset.themeBy === 'app') { delete root.dataset.theme; delete root.dataset.themeBy } }
    else { root.dataset.theme = theme; root.dataset.themeBy = 'app' }
  }, [theme])
  const nextTheme = () => update({ theme: theme === 'auto' ? 'light' : theme === 'light' ? 'dark' : 'auto' })
  const ThemeI = theme === 'light' ? Sun : theme === 'dark' ? Moon : SunMoon
  const themeLabel = { auto: mode === 'es' ? 'Tema: automático' : 'Darstellung: automatisch', light: mode === 'es' ? 'Tema: claro' : 'Darstellung: hell', dark: mode === 'es' ? 'Tema: oscuro' : 'Darstellung: dunkel' }[theme]
  const setMode = (m: SettingsT['mode']) => update({ mode: m })
  const active = (v: View) => view === v || (v === 'unidades' && (view.startsWith('unidad-') || view.startsWith('leccion-'))) || (v === 'tarjetas' && view.startsWith('tarjetas-'))

  useEffect(() => {
    const on = () => setView(readHash())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const go = (v: View) => { location.hash = v; setView(v); window.scrollTo({ top: 0 }) }
  const label = (n: (typeof NAV)[number]) => (mode === 'es' ? n.es : n.de)

  return (
    <SettingsCtx.Provider value={{ s: settings, update }}>
      <div className="min-h-full lg:grid lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="hidden lg:flex sticky top-[env(safe-area-inset-top,0px)] h-[100dvh] flex-col gap-6 border-r border-line bg-surface px-4 py-6">
          <div className="flex items-center gap-3 px-2">
            <AppIcon id={settings.icon} size={36} />
            <div className="leading-tight"><div className="font-display text-[17px] font-bold">Repaso</div><div className="text-[12px] text-muted">Aula Plus 2</div></div>
          </div>
          <nav className="flex flex-col gap-1">
            {NAV.map((n) => (
              <button key={n.v} type="button" onClick={() => go(n.v)} aria-current={active(n.v) ? 'page' : undefined}
                className={cn('flex h-10 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors', active(n.v) ? 'bg-cobalt-soft text-cobalt' : 'text-muted hover:bg-surface-2 hover:text-ink')}>
                <n.I size={18} /> {label(n)}
              </button>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-2 px-2">
            <span className="eyebrow">{mode === 'es' ? 'Explicaciones' : 'Erklärungen'}</span>
            <Segmented label="Erklärsprache" value={mode} onChange={setMode} items={[{ value: 'es', label: 'Español' }, { value: 'de', label: 'Mit Deutsch' }]} />
            <span className="eyebrow mt-2">{mode === 'es' ? 'Tema' : 'Darstellung'}</span>
            <Segmented label="Darstellung" value={theme} onChange={(v) => update({ theme: v })} items={[{ value: 'light', label: mode === 'es' ? 'Claro' : 'Hell' }, { value: 'dark', label: mode === 'es' ? 'Oscuro' : 'Dunkel' }, { value: 'auto', label: 'Auto' }]} />
          </div>
        </aside>

        <div className="flex min-w-0 flex-col">
          <header className="lg:hidden sticky top-[env(safe-area-inset-top,0px)] z-40 border-b border-line bg-surface/95 backdrop-blur gutter">
            <div className="flex h-14 items-center justify-between gap-3">
              <button type="button" onClick={() => go('inicio')} className="flex items-center gap-2" aria-label="Start">
                <AppIcon id={settings.icon} size={28} /><span className="font-display text-[17px] font-bold max-[359px]:hidden">Repaso</span>
              </button>
              <div className="flex items-center gap-1">
                <button type="button" onClick={nextTheme} aria-label={themeLabel} title={themeLabel} className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-surface-2"><ThemeI size={18} /></button>
                <Segmented label="Erklärsprache" value={mode} onChange={setMode} items={[{ value: 'es', label: 'ES' }, { value: 'de', label: 'ES + DE' }]} />
              </div>
            </div>
          </header>

          <main className="gutter mx-auto w-full max-w-[1120px] pt-4 pb-28 lg:px-10 lg:pt-8 lg:pb-12">
            {view === 'inicio' && <Home go={go} />}
            {view === 'unidades' && <Units go={go} />}
            {view.startsWith('leccion-') && <Lesson key={view} unit={Number(view.split('-')[1])} topic={Number(view.split('-')[2])} go={go} />}
            {view === 'tarjetas' && <Cards key="all" go={go} />}
            {view.startsWith('tarjetas-') && <Cards key={view} unit={Number(view.split('-')[1])} go={go} />}
            {view === 'importar' && <Import go={go} />}
            {view === 'ajustes' && <Settings />}
            {view.startsWith('unidad-') && <UnitDetail key={view} n={Number(view.split('-')[1])} go={go} />}
          </main>

          <nav className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 backdrop-blur"
            style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)', paddingLeft: 'max(8px, env(safe-area-inset-left, 0px))', paddingRight: 'max(8px, env(safe-area-inset-right, 0px))' }}>
            <div className="grid grid-cols-5">
              {NAV.filter((n) => n.mobile).map((n) => (
                <button key={n.v} type="button" onClick={() => go(n.v)} aria-current={active(n.v) ? 'page' : undefined}
                  className={cn('flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium', active(n.v) ? 'text-cobalt' : 'text-muted')}>
                  <n.I size={20} /> {label(n)}
                </button>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </SettingsCtx.Provider>
  )
}

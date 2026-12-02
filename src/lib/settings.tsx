import { createContext, useContext } from 'react'
import { store } from '@/lib/utils'
import { push } from '@/lib/cloud'

export type UnitState = 'hecho' | 'ahora' | 'repasar' | 'pendiente'
export type IconId = 'tilde' | 'tarjetas' | 'azulejo'
export type Mode = 'es' | 'de'
export type Theme = 'auto' | 'light' | 'dark'

export interface Settings {
  name: string
  goalLabel: string
  goalDate: string // YYYY-MM-DD
  dailyCards: number
  mode: Mode
  icon: IconId
  theme: Theme
  units: Record<number, UnitState>
  weakRules: string[]
  updatedAt?: number
}

export const DEFAULTS: Settings = {
  name: '',
  goalLabel: '',
  goalDate: '',
  dailyCards: 15,
  mode: 'de',
  icon: 'tilde',
  theme: 'auto',
  units: Object.fromEntries(Array.from({ length: 10 }, (_, i) => [i + 1, 'pendiente'])) as Record<number, UnitState>,
  weakRules: [],
}

export const UNIT_STATE_LABEL: Record<UnitState, { de: string; es: string }> = {
  hecho: { de: 'Erledigt', es: 'Hecho' },
  ahora: { de: 'Gerade dran', es: 'Estudiando' },
  repasar: { de: 'Wiederholen', es: 'Repasar' },
  pendiente: { de: 'Kommt noch', es: 'Pendiente' },
}

const KEY = 'aula.settings.v1'

// Stufe 1: nur in diesem Browser. Ab Stufe 2 privat pro Person auf claude.ai.
export function loadSettings(): Settings {
  try {
    const raw = store.get(KEY)
    if (!raw) return DEFAULTS
    const s = JSON.parse(raw) as Partial<Settings>
    return { ...DEFAULTS, ...s, units: { ...DEFAULTS.units, ...(s.units ?? {}) } }
  } catch {
    return DEFAULTS
  }
}
export function saveSettings(s: Settings) {
  store.set(KEY, JSON.stringify(s))
  push('settings', () => ({ ...s }) as unknown as Record<string, unknown>)
}
/** Gespeicherten Stand übernehmen, wenn er neuer ist als der im Browser */
export function mergeRemoteSettings(local: Settings, remote: Record<string, unknown> | null): Settings | null {
  const r = remote as Partial<Settings> | null
  if (r && (r.updatedAt ?? 0) >= (local.updatedAt ?? 0)) {
    const s = { ...DEFAULTS, ...r, units: { ...DEFAULTS.units, ...(r.units ?? {}) } } as Settings
    store.set(KEY, JSON.stringify(s))
    return s
  }
  if (local.updatedAt) saveSettings(local)
  return null
}

export const SettingsCtx = createContext<{ s: Settings; update: (p: Partial<Settings>) => void }>({ s: DEFAULTS, update: () => {} })
export const useSettings = () => useContext(SettingsCtx)

export function daysUntil(date: string): number | null {
  if (!date) return null
  const d = new Date(date + 'T00:00:00')
  if (isNaN(d.getTime())) return null
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return Math.round((d.getTime() - today.getTime()) / 86400000)
}

export function fmtDate(date: string, mode: Mode) {
  const d = new Date(date + 'T00:00:00')
  return d.toLocaleDateString(mode === 'es' ? 'es-ES' : 'de-DE', { day: 'numeric', month: 'long' })
}

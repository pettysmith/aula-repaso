// Speichert Einstellungen, Fortschritt und eigene Wörter privat im claude.ai-Konto
// (data/users/<id>/…, nur für die Person selbst lesbar). Der Browser-Speicher bleibt als schneller Zwischenspeicher.

type Doc = { get(): Promise<{ exists: boolean; data(): Record<string, unknown> | undefined }>; set(d: Record<string, unknown>): Promise<void> }
type DB = { doc(path: string): Doc }
type UserNs = { id(): Promise<string | null> }
type ClaudeWin = { claude?: { use(name: string): Promise<unknown> } }

export type CloudState = 'connecting' | 'on' | 'off'

let base: string | null = null
let db: DB | null = null
const timers: Record<string, ReturnType<typeof setTimeout>> = {}
const listeners = new Set<(s: CloudState) => void>()
let state: CloudState = 'connecting'

function setState(s: CloudState) { state = s; listeners.forEach((l) => l(s)) }
export const cloudState = () => state
export function onCloudState(fn: (s: CloudState) => void) { listeners.add(fn); return () => listeners.delete(fn) }

/** Verbindet sich mit dem Konto und liefert die gespeicherten Dokumente (oder null ohne Konto) */
export async function connect(): Promise<Record<string, Record<string, unknown> | null> | null> {
  try {
    const c = (window as unknown as ClaudeWin).claude
    if (!c?.use) { setState('off'); return null }
    const [d, u] = await Promise.all([c.use('db') as Promise<DB | null>, c.use('user') as Promise<UserNs | null>])
    const id = u ? await u.id() : null
    if (!d || !id) { setState('off'); return null }
    db = d
    base = `data/users/${id}`
    const names = ['settings', 'progress', 'words']
    const snaps = await Promise.all(names.map((n) => d.doc(`${base}/${n}`).get().catch(() => null)))
    setState('on')
    return Object.fromEntries(names.map((n, i) => [n, snaps[i]?.exists ? (snaps[i]!.data() ?? null) : null]))
  } catch {
    setState('off')
    return null
  }
}

export type SaveState = 'idle' | 'pending' | 'saving' | 'saved' | 'local' | 'error'
let save: SaveState = 'idle'
let savedAt: number | null = null
const saveListeners = new Set<() => void>()
function setSave(s: SaveState) { save = s; if (s === 'saved') savedAt = Date.now(); saveListeners.forEach((l) => l()) }
export const saveState = () => ({ state: save, at: savedAt })
export function onSaveState(fn: () => void) { saveListeners.add(fn); return () => { saveListeners.delete(fn) } }

type Name = 'settings' | 'progress' | 'words'
const pending: Partial<Record<Name, () => Record<string, unknown>>> = {}

async function write(name: Name) {
  const data = pending[name]
  if (!data || !db || !base) return
  delete pending[name]
  setSave('saving')
  try {
    await db.doc(`${base}/${name}`).set(data())
  } catch {
    // einmal kurz später erneut versuchen, danach bleibt der Browser-Speicher
    await new Promise((r) => setTimeout(r, 2000 + Math.random() * 1500))
    try { await db.doc(`${base}/${name}`).set(data()) } catch { setSave('error'); return }
  }
  if (Object.keys(pending).length === 0) setSave('saved')
}

/** Schreibt ein Dokument gebündelt (höchstens alle 1,5 s) */
export function push(name: Name, data: () => Record<string, unknown>) {
  if (!db || !base) { setSave('local'); return }
  pending[name] = data
  setSave('pending')
  clearTimeout(timers[name])
  timers[name] = setTimeout(() => { void write(name) }, 1500)
}

/** Sofort speichern (Knopf „Speichern“) */
export async function flush(): Promise<SaveState> {
  if (!db || !base) { setSave('local'); return 'local' }
  const names = Object.keys(pending) as Name[]
  names.forEach((n) => clearTimeout(timers[n]))
  await Promise.all(names.map(write))
  if (save !== 'error') setSave('saved')
  return save
}

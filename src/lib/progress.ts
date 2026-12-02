import { createEmptyCard, type Card } from 'ts-fsrs'
import { store } from '@/lib/utils'
import { push } from '@/lib/cloud'

const KEY = 'aula.progress.v1'

interface Saved { cards: Record<string, Card>; topics: Record<string, { right: number; total: number }>; updatedAt?: number }

function revive(s: Partial<Saved> | null | undefined): Saved {
  const cards = (s?.cards ?? {}) as Record<string, Card>
  for (const c of Object.values(cards)) {
    c.due = new Date(c.due)
    if (c.last_review) c.last_review = new Date(c.last_review)
  }
  return { cards, topics: s?.topics ?? {}, updatedAt: s?.updatedAt ?? 0 }
}

function load(): Saved {
  try { const raw = store.get(KEY); return revive(raw ? JSON.parse(raw) : null) } catch { return revive(null) }
}

let data = load()
const serial = () => JSON.parse(JSON.stringify(data)) as Record<string, unknown>
const save = () => {
  data.updatedAt = Date.now()
  store.set(KEY, JSON.stringify(data))
  push('progress', serial)
}

/** Übernimmt den Stand aus dem Konto, wenn er neuer ist; sonst lädt der lokale Stand hoch */
export function hydrateProgress(remote: Record<string, unknown> | null) {
  const r = remote ? revive(remote as Partial<Saved>) : null
  if (r && (r.updatedAt ?? 0) >= (data.updatedAt ?? 0)) {
    data = r
    store.set(KEY, JSON.stringify(data))
  } else if (Object.keys(data.cards).length || Object.keys(data.topics).length) {
    push('progress', serial)
  }
}

export const cardKey = (unit: number, id: string) => `${unit}:${id}`
export const getCard = (key: string): Card => data.cards[key] ?? createEmptyCard(new Date())
export const isNew = (key: string) => !data.cards[key]
export function setCard(key: string, c: Card) { data.cards[key] = c; save() }

export const topicKey = (unit: number, id: string) => `${unit}-${id}`
export const getTopic = (key: string) => data.topics[key]
export function setTopic(key: string, right: number, total: number) {
  const prev = data.topics[key]
  if (!prev || right >= prev.right) data.topics[key] = { right, total }
  save()
}
export function unitProgress(unit: number, topicIds: string[]) {
  const done = topicIds.filter((id) => data.topics[topicKey(unit, id)]).length
  return topicIds.length ? Math.round((done / topicIds.length) * 100) : 0
}

/** wie viele Karten schon mindestens einmal gelernt wurden */
export const learnedCount = (keys: string[]) => keys.filter((k) => data.cards[k]).length

/** Für die Datensicherung */
export const exportProgress = () => serial()
export function restoreProgress(obj: Record<string, unknown> | null | undefined) {
  data = revive(obj as Partial<Saved>)
  save()
}

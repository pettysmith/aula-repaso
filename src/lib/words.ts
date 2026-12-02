import { useSyncExternalStore } from 'react'
import type { VocabCard } from '@/data/types'
import { store } from '@/lib/utils'
import { push } from '@/lib/cloud'

// Eigene Wörter aus dem Import. unit 0 = „Meine Wörter“, 1–10 = einem Kapitel zugeordnet.
export type MyWord = VocabCard & { unit: number; added: number }

const KEY = 'aula.words.v1'
let words: MyWord[] = (() => { try { return JSON.parse(store.get(KEY) ?? '[]') as MyWord[] } catch { return [] } })()
let updatedAt = Number(store.get(KEY + '.t') ?? 0)
const subs = new Set<() => void>()

function commit(next: MyWord[]) {
  words = next
  updatedAt = Date.now()
  store.set(KEY, JSON.stringify(words))
  store.set(KEY + '.t', String(updatedAt))
  push('words', () => ({ items: words, updatedAt }))
  subs.forEach((s) => s())
}

export function hydrateWords(remote: Record<string, unknown> | null) {
  const r = remote as { items?: MyWord[]; updatedAt?: number } | null
  if (r?.items && (r.updatedAt ?? 0) >= updatedAt) {
    words = r.items
    updatedAt = r.updatedAt ?? 0
    store.set(KEY, JSON.stringify(words))
    subs.forEach((s) => s())
  } else if (words.length) {
    push('words', () => ({ items: words, updatedAt }))
  }
}

export const allWords = () => words
export const wordsFor = (unit: number) => words.filter((w) => w.unit === unit)
export function addWords(list: Omit<MyWord, 'id' | 'added'>[]) {
  const have = new Set(words.map((w) => `${w.unit}|${w.es.toLowerCase()}`))
  const fresh = list
    .filter((w) => w.es.trim() && w.de.trim() && !have.has(`${w.unit}|${w.es.toLowerCase()}`))
    .map((w, i) => ({ ...w, id: `my-${Date.now().toString(36)}-${i}`, added: Date.now() }))
  commit([...words, ...fresh])
  return fresh.length
}
export function removeWord(id: string) { commit(words.filter((w) => w.id !== id)) }

export function useWords() {
  return useSyncExternalStore((cb) => { subs.add(cb); return () => subs.delete(cb) }, () => words)
}

/** Für die Datensicherung: ersetzt alle eigenen Wörter */
export function restoreWords(items: MyWord[]) {
  commit(Array.isArray(items) ? items.filter((w) => w && typeof w.es === 'string' && typeof w.de === 'string') : [])
}

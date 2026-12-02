import { CONTENT } from '@/data/content'
import { cardKey, learnedCount, unitProgress } from '@/lib/progress'
import { wordsFor } from '@/lib/words'

export function unitStats(n: number) {
  const c = CONTENT[n]
  const vocab = [...(c?.vocab ?? []), ...wordsFor(n)]
  const grammar = c ? unitProgress(n, c.topics.map((t) => t.id)) : 0
  const learned = learnedCount(vocab.map((v) => cardKey(n, v.id)))
  const words = vocab.length ? Math.round((learned / vocab.length) * 100) : 0
  return { grammar, words, learned, total: vocab.length, topics: c?.topics.length ?? 0, overall: Math.round((grammar + words) / 2) }
}

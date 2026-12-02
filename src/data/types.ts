export interface Bi { es: string; de: string }
export interface Example { es: string; de: string }
export interface Exercise { prompt: string; de: string; options: string[]; answer: number; why: Bi }
export interface Table { head: { es: string[]; de: string[] }; rows: string[][] }
export interface Topic {
  id: string
  /** z. B. 'A2+', 'B1' – kommt aus Inhaltspaketen */
  level?: string
  /** id des Inhaltspakets, aus dem das Thema stammt */
  pack?: string
  title: Bi
  rule: Bi
  table?: Table
  examples: Example[]
  trap?: Bi
  exercises: Exercise[]
}
export interface VocabCard { id: string; es: string; de: string; hint?: string; example: Example; pack?: string }
export interface UnitContent { n: number; topics: Topic[]; vocab: VocabCard[]; phrases: Example[] }

// kurze Helfer, damit die Inhaltsdateien gut lesbar bleiben
export const ex = (es: string, de: string): Example => ({ es, de })
export const q = (prompt: string, de: string, options: string[], answer: number, whyDe: string, whyEs: string): Exercise =>
  ({ prompt, de, options, answer, why: { de: whyDe, es: whyEs } })
export const v = (es: string, de: string, hint: string, exEs: string, exDe: string): VocabCard =>
  ({ id: es.replace(/^(el|la|los|las) /, '').replace(/[^a-záéíóúüñ]+/gi, '-').toLowerCase(), es, de, hint, example: { es: exEs, de: exDe } })
export const tbl = (headDe: string[], headEs: string[], rows: string[][]): Table => ({ head: { de: headDe, es: headEs }, rows })

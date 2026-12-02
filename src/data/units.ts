export interface Unit {
  n: number
  title: string
  themeDe: string
  themeEs: string
  grammar: string[]
  vocab: string
  /** Schwierigkeitsgrad, wenn aus einem Inhaltspaket */
  level?: string
  /** id des Inhaltspakets, wenn das Kapitel aus einem Paket stammt */
  pack?: string
}

// Kapitelthemen nach Aula internacional Plus 2 (eigene Zusammenfassung, keine Buchtexte)
export const UNITS: Unit[] = [
  { n: 1, title: 'El español y tú', themeDe: 'Sprachenlernen, Gefühle, Tipps geben', themeEs: 'Aprender lenguas, sentimientos, dar consejos', grammar: ['Presente', 'Verbos reflexivos', 'costar, sentirse', 'desde / desde hace'], vocab: 'Gefühle, dar vergüenza / miedo' },
  { n: 2, title: 'Una vida de película', themeDe: 'Biografien erzählen', themeEs: 'Contar biografías', grammar: ['Pretérito indefinido', 'Marcadores temporales', 'desde, hasta, durante'], vocab: 'Kino, Erfolge, ir / irse' },
  { n: 3, title: 'Yo soy así', themeDe: 'Personen beschreiben, Beziehungen', themeEs: 'Describir personas, relaciones', grammar: ['Presente c → zc', 'este, ese, aquel', 'caer bien / mal'], vocab: 'Aussehen, Charakter, parecerse' },
  { n: 4, title: 'Hogar, dulce hogar', themeDe: 'Wohnung beschreiben, vergleichen', themeEs: 'Describir y comparar viviendas', grammar: ['Comparativos', 'Ubicación (encima de, al lado de…)', 'el mío, el tuyo…', 'ser / estar', 'gustar, encantar, preferir'], vocab: 'Wohnung, Räume, Möbel, Materialien' },
  { n: 5, title: '¿Cómo va todo?', themeDe: 'Höflich bitten, erlauben, sich entschuldigen', themeEs: 'Pedir, dar permiso, excusarse', grammar: ['Gerundio', 'estar + gerundio', '¿Podrías…? ¿Te importa…?'], vocab: 'Begrüßen, Abschied, Höflichkeit' },
  { n: 6, title: 'Guía del ocio', themeDe: 'Freizeit, Erfahrungen, Pläne', themeEs: 'Ocio, experiencias, planes', grammar: ['Perfecto vs. indefinido', 'ya / todavía no', 'ir a / pensar + infinitivo'], vocab: 'Freizeit, Kultur, parecer' },
  { n: 7, title: '¿Comes de todo?', themeDe: 'Essen und Rezepte', themeEs: 'Comida y recetas', grammar: ['Pronombres de OD', 'Construcciones con se', 'soler + infinitivo'], vocab: 'Lebensmittel, Mengen' },
  { n: 8, title: 'Estamos muy bien', themeDe: 'Gesundheit, Stimmung, Ratschläge', themeEs: 'Salud, estados de ánimo, consejos', grammar: ['doler', 'ser / estar', 'Imperativo afirmativo'], vocab: 'Körper, Symptome' },
  { n: 9, title: 'Antes y ahora', themeDe: 'Früher und heute', themeEs: 'Antes y ahora', grammar: ['Pretérito imperfecto', 'ya no / todavía'], vocab: 'Epochen, Lebensphasen' },
  { n: 10, title: 'Momentos especiales', themeDe: 'Anekdoten erzählen', themeEs: 'Contar anécdotas', grammar: ['Indefinido irregular', 'Indefinido vs. imperfecto', 'estaba + gerundio'], vocab: 'Erinnerungen, Gefühle' },
]


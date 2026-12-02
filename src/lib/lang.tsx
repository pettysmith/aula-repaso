import { useSettings, type Mode } from '@/lib/settings'
export type { Mode }
export const useLang = () => {
  const { s, update } = useSettings()
  return { mode: s.mode, setMode: (m: Mode) => update({ mode: m }) }
}
/** wählt den Text passend zum Sprachschalter */
export const useT = () => {
  const { mode } = useLang()
  return (de: string, es: string) => (mode === 'es' ? es : de)
}

import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))

export const store = {
  get(key: string): string | null { try { return localStorage.getItem(key) } catch { return null } },
  set(key: string, v: string) { try { localStorage.setItem(key, v) } catch { /* ohne Speicher weiter */ } },
}

export function speak(text: string) {
  try {
    const s = window.speechSynthesis
    if (!s) return
    s.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'es-ES'
    u.rate = 0.9
    const v = s.getVoices().find((x) => x.lang.startsWith('es'))
    if (v) u.voice = v
    s.speak(u)
  } catch { /* keine Sprachausgabe verfügbar */ }
}

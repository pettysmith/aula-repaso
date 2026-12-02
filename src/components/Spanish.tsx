import * as Popover from '@radix-ui/react-popover'
import { Volume2 } from 'lucide-react'
import { GLOSSARY } from '@/data/glossary'
import { speak } from '@/lib/utils'
import { allWords } from '@/lib/words'

function lookup(key: string): string | undefined {
  if (GLOSSARY[key]) return GLOSSARY[key]
  const w = allWords().find((x) => x.es.toLowerCase().replace(/^(el|la|los|las) /, '').replace(/,.*$/, '') === key)
  return w?.de
}

/** Spanischer Text, bei dem jedes bekannte Wort antippbar ist und übersetzt wird */
export function Spanish({ text, className }: { text: string; className?: string }) {
  const parts = text.split(/([A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)/)
  return (
    <span className={className} lang="es">
      {parts.map((p, i) => {
        const key = p.toLowerCase()
        const de = lookup(key)
        if (!de) return <span key={i}>{p}</span>
        return (
          <Popover.Root key={i}>
            <Popover.Trigger asChild>
              <button type="button" className="rounded-sm underline decoration-dotted decoration-1 underline-offset-[5px] decoration-muted/60 hover:bg-saffron-soft hover:decoration-saffron">{p}</button>
            </Popover.Trigger>
            <Popover.Portal>
              <Popover.Content side="top" sideOffset={6} collisionPadding={12}
                className="z-50 flex items-center gap-3 rounded-xl border border-line bg-surface px-3 py-2 text-sm shadow-lg">
                <span><b lang="es">{p}</b> <span className="text-muted">= {de}</span></span>
                <button type="button" aria-label={`${p} vorlesen`} onClick={() => speak(p)} className="rounded-md p-1 text-cobalt hover:bg-cobalt-soft"><Volume2 size={16} /></button>
                <Popover.Arrow className="fill-surface" />
              </Popover.Content>
            </Popover.Portal>
          </Popover.Root>
        )
      })}
    </span>
  )
}

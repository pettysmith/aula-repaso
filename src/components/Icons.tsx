// Drei Icon-Entwürfe. Feste Markenfarben, damit das Icon in Hell und Dunkel gleich aussieht.
const COBALT = '#1d4ea8'
const SAFFRON = '#f0a92a'
const PAPER = '#ffffff'
const INK = '#0f1a33'

export function IconTilde({ size = 96 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" role="img" aria-label="Icon-Entwurf Tilde">
      <rect width="96" height="96" rx="22" fill={COBALT} />
      <path d="M22 38c6-9 14-9 20-4s14 5 20-4" stroke={SAFFRON} strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M30 76V56c0-7 5-11 11-11s11 4 11 11v20" stroke={PAPER} strokeWidth="8" strokeLinecap="round" fill="none" />
      <circle cx="68" cy="70" r="6" fill={SAFFRON} />
    </svg>
  )
}

export function IconTarjetas({ size = 96 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" role="img" aria-label="Icon-Entwurf Lernkarten">
      <rect width="96" height="96" rx="22" fill={INK} />
      <rect x="26" y="20" width="44" height="56" rx="8" fill={SAFFRON} transform="rotate(-10 48 48)" />
      <rect x="26" y="20" width="44" height="56" rx="8" fill={PAPER} transform="rotate(6 48 48)" />
      <text x="48" y="60" textAnchor="middle" fontFamily="Bricolage Grotesque, system-ui, sans-serif" fontWeight="700" fontSize="30" fill={COBALT} transform="rotate(6 48 48)">¿?</text>
    </svg>
  )
}

export function IconAzulejo({ size = 96 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" role="img" aria-label="Icon-Entwurf Azulejo">
      <defs>
        <clipPath id="az-clip"><rect width="96" height="96" rx="22" /></clipPath>
      </defs>
      <g clipPath="url(#az-clip)">
        <rect width="96" height="96" fill={PAPER} />
        {[0, 48].map((x) => [0, 48].map((y) => (
          <g key={`${x}-${y}`}>
            <path d={`M${x} ${y}h48v48h-48z`} fill="none" stroke={COBALT} strokeWidth="2" />
            <path d={`M${x + 24} ${y + 4}l20 20l-20 20l-20-20z`} fill={COBALT} />
            <circle cx={x + 24} cy={y + 24} r="6" fill={SAFFRON} />
          </g>
        )))}
        <circle cx="48" cy="48" r="17" fill={PAPER} stroke={COBALT} strokeWidth="3" />
        {[0, 90, 180, 270].map((r) => <ellipse key={r} cx="48" cy="39" rx="5" ry="8" fill={SAFFRON} transform={`rotate(${r} 48 48)`} />)}
        <circle cx="48" cy="48" r="4.5" fill={COBALT} />
      </g>
    </svg>
  )
}

import type { IconId } from '@/lib/settings'

export const ICONS: { id: IconId; name: string; de: string; C: (p: { size?: number }) => React.ReactElement }[] = [
  { id: 'tilde', name: 'Tilde', de: 'Ein „ñ“ aus Bogen und Welle. Ruhig und auch ganz klein gut erkennbar.', C: IconTilde },
  { id: 'tarjetas', name: 'Tarjetas', de: 'Zwei Lernkarten mit „¿?“. Zeigt sofort, wofür die App da ist.', C: IconTarjetas },
  { id: 'azulejo', name: 'Azulejo', de: 'Spanische Fliese mit Blüte in der Mitte. Am meisten Charakter, klein etwas unruhiger.', C: IconAzulejo },
]

export function AppIcon({ id, size }: { id: IconId; size?: number }) {
  const C = (ICONS.find((i) => i.id === id) ?? ICONS[0]).C
  return <C size={size} />
}

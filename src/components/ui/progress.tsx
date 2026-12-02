import * as P from '@radix-ui/react-progress'
import { cn } from '@/lib/utils'
export function Progress({ value, className, tone = 'cobalt' }: { value: number; className?: string; tone?: 'cobalt' | 'saffron' }) {
  return (
    <P.Root value={value} className={cn('h-2 w-full overflow-hidden rounded-full bg-surface-2', className)}>
      <P.Indicator className={cn('h-full rounded-full transition-[width]', tone === 'cobalt' ? 'bg-cobalt' : 'bg-saffron')} style={{ width: `${value}%` }} />
    </P.Root>
  )
}

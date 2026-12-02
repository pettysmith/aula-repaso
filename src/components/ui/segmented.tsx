import * as ToggleGroup from '@radix-ui/react-toggle-group'
import { cn } from '@/lib/utils'

export function Segmented<T extends string>({ value, onChange, items, label, className }: {
  value: T; onChange: (v: T) => void; items: { value: T; label: string }[]; label: string; className?: string
}) {
  return (
    <ToggleGroup.Root type="single" value={value} aria-label={label}
      onValueChange={(v) => v && onChange(v as T)}
      className={cn('inline-flex rounded-xl bg-surface-2 p-1 gap-1', className)}>
      {items.map((it) => (
        <ToggleGroup.Item key={it.value} value={it.value}
          className="h-8 px-3 rounded-lg text-[13px] font-medium text-muted data-[state=on]:bg-surface data-[state=on]:text-ink data-[state=on]:shadow-sm transition-colors whitespace-nowrap">
          {it.label}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  )
}

import { Spanish } from '@/components/Spanish'
import { cn } from '@/lib/utils'

/** Tabelle am Laptop, gestapelte Karten auf dem Handy (kein seitliches Scrollen) */
export function FormTable({ head, rows, hide = [], plain = [], byColumn = false }: { head: string[]; rows: string[][]; hide?: number[]; plain?: number[]; byColumn?: boolean }) {
  const cols = head.map((_, i) => i).filter((i) => !hide.includes(i))
  const cell = (c: string, i: number) => (plain.includes(i) ? c : <Spanish text={c} />)
  return (
    <>
      <div className="hidden overflow-hidden rounded-2xl border border-line bg-surface sm:block">
        <table className="w-full table-fixed text-left text-sm">
          <thead className="bg-surface-2 text-[12px] text-muted">
            <tr>{cols.map((i) => <th key={i} className="px-4 py-2 font-medium">{head[i]}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => (
              <tr key={ri} className="border-t border-line align-top">
                {cols.map((i) => (
                  <td key={i} className={cn('px-4 py-2.5 break-words', i === 0 && 'font-semibold text-cobalt', plain.includes(i) && i !== 0 && 'text-muted')}>{cell(r[i], i)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {byColumn ? (
        // Konjugation: auf dem Handy eine kompakte Karte pro Verb
        <ul className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 sm:hidden">
          {cols.slice(1).map((i) => (
            <li key={i} className="rounded-xl border border-line bg-surface px-4 py-3">
              <div className="mb-1.5 font-semibold text-cobalt break-words"><Spanish text={head[i]} /></div>
              <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-sm">
                {rows.map((r, ri) => (
                  <div key={ri} className="contents">
                    <dt className="text-[12px] text-muted pt-0.5">{r[0].replace(/^\((.*)\) /, '')}</dt>
                    <dd className="min-w-0 break-words font-medium">{cell(r[i], i)}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      ) : (
      <ul className="flex flex-col gap-2 sm:hidden">
        {rows.map((r, ri) => (
          <li key={ri} className="rounded-xl border border-line bg-surface px-4 py-3">
            <div className="font-semibold text-cobalt break-words">{cell(r[cols[0]], cols[0])}</div>
            <dl className="mt-1.5 grid grid-cols-[minmax(0,40%)_minmax(0,1fr)] gap-x-3 gap-y-1 text-sm">
              {cols.slice(1).map((i) => (
                <div key={i} className="contents">
                  <dt className="text-[12px] text-muted pt-0.5 break-words">{head[i]}</dt>
                  <dd className={cn('min-w-0 break-words', plain.includes(i) && 'text-muted')}>{cell(r[i], i)}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      )}
    </>
  )
}

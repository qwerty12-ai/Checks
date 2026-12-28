import { useState } from 'react'
import type { BatchResult } from '../../domain/batch/batch.types'
import ResultRow from './ResultRow'
import { getStatus, STATUS_LABELS, toCsv, type ResultStatus } from './result.utils'

type Filter = 'all' | ResultStatus
const FILTERS: Filter[] = ['all', 'valid', 'invalid', 'unknown']
const label = (filter: Filter) => (filter === 'all' ? 'All' : STATUS_LABELS[filter])

export default function ResultsList({ results }: { results: BatchResult[] }) {
  const [filter, setFilter] = useState<Filter>('all')
  const [message, setMessage] = useState('')

  const matching = (value: Filter) =>
    value === 'all' ? results : results.filter((result) => getStatus(result) === value)
  const shown = matching(filter)

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setMessage('Copied to clipboard.')
    } catch {
      setMessage('Could not copy. Select the text and copy it manually.')
    }
  }

  function exportCsv() {
    try {
      const url = URL.createObjectURL(new Blob(['\uFEFF', toCsv(shown)], { type: 'text/csv;charset=utf-8' }))
      const link = document.createElement('a')
      link.href = url
      link.download = `checks-${filter}.csv`
      link.click()
      setTimeout(() => URL.revokeObjectURL(url), 0)
      setMessage(`CSV download started (${shown.length} rows).`)
    } catch {
      setMessage('Could not create the CSV file.')
    }
  }

  return (
    <>
      <div role="group" aria-label="Filter results" className="mb-2 grid grid-cols-2 gap-1 sm:flex">
        {FILTERS.map((value) => (
          <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}
            className="btn aria-pressed:border-brand aria-pressed:bg-brand-soft aria-pressed:text-brand-strong">
            {label(value)} <span className="tabular-nums">{matching(value).length}</span>
          </button>
        ))}
      </div>
      <div className="mb-2 flex flex-wrap gap-2">
        <button type="button" className="btn" disabled={shown.length === 0} onClick={() => copy(shown.map((r) => r.normalized).join('\n'))}>
          Copy shown
        </button>
        <button type="button" className="btn" disabled={shown.length === 0} onClick={exportCsv}>Export CSV</button>
      </div>
      <p role="status" className="min-h-6 text-sm text-ink-muted">{message}</p>
      {shown.length === 0 ? (
        <p className="border border-line bg-surface p-6 text-ink-muted">
          No {label(filter).toLowerCase()} identifiers in this batch.
        </p>
      ) : (
        <ul className="divide-y divide-line border border-line bg-surface">
          {shown.map((result) => <ResultRow key={result.lineNumber} result={result} onCopy={copy} />)}
        </ul>
      )}
    </>
  )
}

import type { BatchSummary } from '../../domain/batch/batch.types'

export default function ResultsSummary({ summary }: { summary: BatchSummary }) {

  const invalid = summary.invalid - summary.unknown
  const parts = [
    { label: 'valid', value: summary.valid, color: 'bg-success' },
    { label: 'invalid', value: invalid, color: 'bg-danger' },
    { label: 'unrecognized', value: summary.unknown, color: 'bg-warning' },
  ]

  return (
    <div className="mb-4">
      <h2 className="font-semibold">
        {summary.total} checked: {parts.map((part) => `${part.value} ${part.label}`).join(', ')}
      </h2>
      <p className="text-sm text-ink-muted">{summary.cin} CIN, {summary.llpin} LLPIN</p>
      <div aria-hidden="true" className="mt-2 flex h-1.5 bg-line">
        {parts.map((part) => (
          <span key={part.label} className={part.color} style={{ flexGrow: part.value }} />
        ))}
      </div>
    </div>
  )
}

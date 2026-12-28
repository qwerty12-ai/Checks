import { Check, ChevronDown, CircleHelp, Copy, X } from 'lucide-react'
import type { BatchResult } from '../../domain/batch/batch.types'
import { CIN_LENGTH, CIN_SEGMENTS } from '../../domain/cin/cin.constants'
import { getStatus, STATUS_LABELS } from './result.utils'

const STYLES = {
  valid: { Icon: Check, text: 'text-success' },
  invalid: { Icon: X, text: 'text-danger' },
  unknown: { Icon: CircleHelp, text: 'text-warning' },
}

/** The CIN split into its parts, with failing parts marked. */
function CinAnatomy({ result }: { result: Extract<BatchResult, { identifierType: 'CIN' }> }) {
  if (result.normalized.length !== CIN_LENGTH) return null
  const failed = new Set<string>(result.issues.map((issue) => issue.segment))

  return (
    <ol aria-label="CIN parts" className="mb-4 flex flex-wrap gap-1 font-mono text-sm">
      {Object.entries(CIN_SEGMENTS).map(([name, { start, end }]) => {
        const label = name.replace(/([A-Z])/g, ' $1').toLowerCase()
        const bad = failed.has(name)
        return (
          <li key={name} className={`border-b-2 px-1.5 py-1 ${bad ? 'border-danger bg-danger-soft' : 'border-brand bg-brand-soft'}`}>
            {result.normalized.slice(start, end)}
            <span className="block font-sans text-xs text-ink-muted">{label}{bad && ' (error)'}</span>
          </li>
        )
      })}
    </ol>
  )
}

function Details({ result }: { result: Exclude<BatchResult, { identifierType: 'UNKNOWN' }> }) {
  if (result.isValid && result.identifierType === 'LLPIN') return null
  const data = result.identifierType === 'CIN' && result.isValid ? result.metadata : null

  return (
    <details className="group col-span-full">
      <summary className="flex min-h-11 list-none items-center gap-1 text-sm font-medium text-brand [&::-webkit-details-marker]:hidden">
        {result.isValid ? 'Decoded details' : `Show ${result.issues.length} ${result.issues.length === 1 ? 'issue' : 'issues'}`}
        <ChevronDown size={16} aria-hidden="true" className="group-open:rotate-180" />
      </summary>
      <div className="pb-3">
        {result.identifierType === 'CIN' && <CinAnatomy result={result} />}
        {data ? (
          <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
            {[
              ['Listing status', data.listingStatus],
              ['Industry code', data.industryCode],
              ['State', `${data.stateName ?? 'Not mapped'} (${data.stateCode})`],
              ['Incorporation year', data.incorporationYear],
              ['Company type', `${data.companyType ?? 'Not mapped'} (${data.companyTypeCode})`],
              ['Registration number', data.registrationNumber],
            ].map(([term, value]) => (
              <div key={term}>
                <dt className="text-ink-muted">{term}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <ul className="list-disc pl-5 text-sm text-danger">
            {result.issues.map((issue, index) => <li key={`${issue.code}-${index}`}>{issue.message}</li>)}
          </ul>
        )}
      </div>
    </details>
  )
}

export default function ResultRow({ result, onCopy }: { result: BatchResult; onCopy: (text: string) => void }) {
  const status = getStatus(result)
  const { Icon, text } = STYLES[status]

  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 px-3 py-2 sm:px-4">
      <div className="min-w-0">
        <code className="block break-all font-mono text-sm font-medium">{result.normalized}</code>
        <p className="text-xs text-ink-muted">
          Line {result.lineNumber}, {{ CIN: 'Company (CIN)', LLPIN: 'LLP (LLPIN)', UNKNOWN: 'type unknown' }[result.identifierType]}
          <span className={`ml-2 inline-flex items-center gap-1 font-semibold ${text}`}>
            <Icon size={13} aria-hidden="true" />{STATUS_LABELS[status]}
          </span>
        </p>
      </div>
      <button type="button" className="btn size-11 border-transparent! p-0" aria-label={`Copy ${result.normalized}`} onClick={() => onCopy(result.normalized)}>
        <Copy size={16} aria-hidden="true" />
      </button>
      {result.isValid && (
        <p className="col-span-full pt-1 text-sm">
          {result.identifierType === 'CIN'
            ? `${result.metadata.listingStatus}, ${result.metadata.stateName ?? 'state not mapped'}, incorporated ${result.metadata.incorporationYear}. ${result.metadata.companyType ?? 'Company type not mapped'}.`
            : 'An LLPIN does not encode state, year or listing status.'}
        </p>
      )}
      {result.identifierType === 'UNKNOWN' ? (
        <p className="col-span-full pb-1 text-sm text-ink-muted">This has {result.normalized.length} characters and matches neither format. A CIN has 21 and an LLPIN has 8.</p>
      ) : (
        <Details result={result} />
      )}
    </li>
  )
}

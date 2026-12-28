import type { BatchResult } from '../../domain/batch/batch.types'

export type ResultStatus = 'valid' | 'invalid' | 'unknown'

export const STATUS_LABELS: Record<ResultStatus, string> = {
  valid: 'Valid',
  invalid: 'Invalid',
  unknown: 'Unrecognized',
}

export function getStatus(result: BatchResult): ResultStatus {
  if (result.identifierType === 'UNKNOWN') return 'unknown'
  return result.isValid ? 'valid' : 'invalid'
}

function csvCell(value: string | number): string {
  const text = String(value)
  // Stop spreadsheet apps from running pasted text as a formula.
  const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text
  return `"${safe.replaceAll('"', '""')}"`
}

export function toCsv(results: BatchResult[]): string {
  const header = ['Line', 'Input', 'Normalized', 'Type', 'Status', 'Issues', 'Listing status',
    'Industry code', 'State', 'Incorporation year', 'Company type', 'Registration number']

  const rows = results.map((result) => {
    const data = result.identifierType === 'CIN' && result.isValid ? result.metadata : null
    return [
      result.lineNumber, result.original, result.normalized, result.identifierType,
      STATUS_LABELS[getStatus(result)], result.issues.map((issue) => issue.message).join('; '),
      data?.listingStatus ?? '', data?.industryCode ?? '', data ? (data.stateName ?? data.stateCode) : '',
      data?.incorporationYear ?? '', data ? (data.companyType ?? data.companyTypeCode) : '',
      data?.registrationNumber ?? '',
    ]
  })

  return [header, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n')
}

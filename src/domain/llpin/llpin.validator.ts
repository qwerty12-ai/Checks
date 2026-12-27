import type {
  LlpInValidationIssue,
  LlpInValidationResult,
} from './llpin.types'

export function validateLlpIn(input: string): LlpInValidationResult {
  const normalized = input.trim().toUpperCase()
  const issues: LlpInValidationIssue[] = []

  const addIssue = (
    code: LlpInValidationIssue['code'],
    segment: LlpInValidationIssue['segment'],
    message: string,
  ) => {
    issues.push({ code, segment, message })
  }

  if (!normalized) {
    addIssue('EMPTY_INPUT', 'length', 'LLPIN cannot be empty.')
  } else if (normalized.length !== 8) {
    addIssue(
      'INVALID_LENGTH',
      'length',
      `LLPIN must contain exactly 8 characters; received ${normalized.length}.`,
    )
  }

  // Only inspect segments when the total length is correct.
  if (issues.length > 0) {
    return {
      original: input,
      normalized,
      isValid: false,
      issues,
    }
  }

  const prefix = normalized.slice(0, 3)
  const separator = normalized.slice(3, 4)
  const serialNumber = normalized.slice(4, 8)

  if (!/^[A-Z]{3}$/.test(prefix)) {
    addIssue(
      'INVALID_PREFIX',
      'prefix',
      'The first three characters must be uppercase letters.',
    )
  }

  if (separator !== '-') {
    addIssue(
      'INVALID_SEPARATOR',
      'separator',
      'The fourth character must be a hyphen (-).',
    )
  }

  if (!/^\d{4}$/.test(serialNumber)) {
    addIssue(
      'INVALID_SERIAL_NUMBER',
      'serialNumber',
      'The last four characters must be digits.',
    )
  }

  if (issues.length > 0) {
    return {
      original: input,
      normalized,
      isValid: false,
      issues,
    }
  }

  return {
    original: input,
    normalized,
    isValid: true,
    issues: [],
  }
}
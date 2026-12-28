import type { IdentifierType } from './batch.types'

export function classifyIdentifier(input: string): IdentifierType {
  const normalized = input.trim().toUpperCase()

  if (!normalized) {
    return 'UNKNOWN'
  }

  // A CIN has 21 characters. Keep malformed CIN-length
  // inputs classified as CIN so the validator can report issues.
  if (normalized.length === 21 || /^[LU]\d{5}/.test(normalized)) {
    return 'CIN'
  }

  // A valid LLPIN has 8 characters. Also recognize common
  // malformed LLPIN shapes so the validator can report errors.
  if (
    normalized.length === 8 ||
    /^[A-Z]{3}[-\d]/.test(normalized)
  ) {
    return 'LLPIN'
  }

  return 'UNKNOWN'
}
import { describe, expect, it } from 'vitest'
import { validateLlpIn } from './llpin.validator'

describe('validateLlpIn', () => {
  it('accepts a structurally valid LLPIN', () => {
    const result = validateLlpIn('AAA-1234')

    expect(result.isValid).toBe(true)
    expect(result.issues).toEqual([])
  })

  it('normalizes lowercase input', () => {
    const result = validateLlpIn('aaa-1234')

    expect(result.normalized).toBe('AAA-1234')
    expect(result.isValid).toBe(true)
  })

  it('trims surrounding whitespace', () => {
    const result = validateLlpIn('  AAA-1234  ')

    expect(result.normalized).toBe('AAA-1234')
    expect(result.isValid).toBe(true)
  })

  it('rejects empty input', () => {
    const result = validateLlpIn('')

    expect(result.isValid).toBe(false)

    if (!result.isValid) {
      expect(result.issues[0].code).toBe('EMPTY_INPUT')
    }
  })

  it('rejects an incorrect length', () => {
    const result = validateLlpIn('AAA1234')

    expect(result.isValid).toBe(false)

    if (!result.isValid) {
      expect(result.issues[0].code).toBe('INVALID_LENGTH')
    }
  })

  it('rejects an invalid three-character prefix', () => {
    const result = validateLlpIn('1AA-1234')

    expect(result.isValid).toBe(false)

    if (!result.isValid) {
      expect(result.issues.map((issue) => issue.code))
        .toContain('INVALID_PREFIX')
    }
  })

  it('rejects an invalid separator', () => {
    const result = validateLlpIn('AAA_1234')

    expect(result.isValid).toBe(false)

    if (!result.isValid) {
      expect(result.issues.map((issue) => issue.code))
        .toContain('INVALID_SEPARATOR')
    }
  })

  it('rejects a non-numeric serial number', () => {
    const result = validateLlpIn('AAA-12AB')

    expect(result.isValid).toBe(false)

    if (!result.isValid) {
      expect(result.issues.map((issue) => issue.code))
        .toContain('INVALID_SERIAL_NUMBER')
    }
  })

  it('reports multiple invalid segments', () => {
    const result = validateLlpIn('1A_+12AB')

    expect(result.isValid).toBe(false)

    if (!result.isValid) {
      const issueCodes = result.issues.map((issue) => issue.code)

      expect(issueCodes).toContain('INVALID_PREFIX')
      expect(issueCodes).toContain('INVALID_SEPARATOR')
      expect(issueCodes).toContain('INVALID_SERIAL_NUMBER')
    }
  })
})
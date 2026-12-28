import { describe, expect, it } from 'vitest'
import { classifyIdentifier } from './identifier.classifier'

describe('classifyIdentifier', () => {
  it('identifies a CIN by its 21-character length', () => {
    expect(classifyIdentifier('L17110MH1973PLC019786')).toBe('CIN')
  })

  it('identifies an LLPIN', () => {
    expect(classifyIdentifier('AAA-1234')).toBe('LLPIN')
  })

  it('identifies a lowercase LLPIN', () => {
    expect(classifyIdentifier('aaa-1234')).toBe('LLPIN')
  })

  it('classifies malformed CIN-length input as CIN', () => {
    expect(classifyIdentifier('XABCDEZZ9999XYZABCDEF')).toBe('CIN')
  })

  it('classifies malformed LLPIN-like input as LLPIN', () => {
    expect(classifyIdentifier('AAA_1234')).toBe('LLPIN')
  })

  it('classifies unrelated input as unknown', () => {
    expect(classifyIdentifier('hello')).toBe('UNKNOWN')
  })

  it('classifies empty input as unknown', () => {
    expect(classifyIdentifier('')).toBe('UNKNOWN')
  })

  it('trims surrounding whitespace before classification', () => {
    expect(classifyIdentifier('  AAA-1234  ')).toBe('LLPIN')
  })
})
import { describe, expect, it } from 'vitest'
import { processBatch } from './batch.processor'

describe('processBatch', () => {
  it('processes a valid CIN', () => {
    const result = processBatch('L17110MH1973PLC019786')

    expect(result.summary.total).toBe(1)
    expect(result.summary.valid).toBe(1)
    expect(result.results[0].identifierType).toBe('CIN')
    expect(result.results[0].isValid).toBe(true)
  })

  it('processes a valid LLPIN', () => {
    const result = processBatch('AAA-1234')

    expect(result.summary.total).toBe(1)
    expect(result.summary.valid).toBe(1)
    expect(result.results[0].identifierType).toBe('LLPIN')
    expect(result.results[0].isValid).toBe(true)
  })

  it('processes mixed CIN and LLPIN inputs', () => {
    const result = processBatch(
      'L17110MH1973PLC019786\nAAA-1234',
    )

    expect(result.summary.total).toBe(2)
    expect(result.summary.cin).toBe(1)
    expect(result.summary.llpin).toBe(1)
    expect(result.summary.valid).toBe(2)
  })

  it('preserves original input order', () => {
    const result = processBatch(
      'AAA-1234\nL17110MH1973PLC019786',
    )

    expect(result.results[0].identifierType).toBe('LLPIN')
    expect(result.results[1].identifierType).toBe('CIN')
  })

  it('preserves duplicate identifiers', () => {
    const result = processBatch(
      'AAA-1234\nAAA-1234',
    )

    expect(result.results).toHaveLength(2)
    expect(result.results[0].original).toBe('AAA-1234')
    expect(result.results[1].original).toBe('AAA-1234')
  })

  it('ignores blank lines but preserves original line numbers', () => {
    const result = processBatch(
      '\nAAA-1234\n\nL17110MH1973PLC019786',
    )

    expect(result.results).toHaveLength(2)
    expect(result.results[0].lineNumber).toBe(2)
    expect(result.results[1].lineNumber).toBe(4)
  })

  it('handles invalid identifiers without stopping the batch', () => {
    const result = processBatch(
      'AAA-12AB\nL17110MH1973PLC019786',
    )

    expect(result.results).toHaveLength(2)
    expect(result.results[0].isValid).toBe(false)
    expect(result.results[1].isValid).toBe(true)
  })

  it('classifies unrelated input as unknown', () => {
    const result = processBatch('hello')

    expect(result.results[0].identifierType).toBe('UNKNOWN')
    expect(result.summary.unknown).toBe(1)
    expect(result.summary.invalid).toBe(1)
  })

  it('calculates summary counts correctly', () => {
    const result = processBatch(
      'L17110MH1973PLC019786\nAAA-1234\nAAA-12AB\nhello',
    )

    expect(result.summary).toEqual({
      total: 4,
      valid: 2,
      invalid: 2,
      cin: 1,
      llpin: 2,
      unknown: 1,
    })
  })
})
import type {
  CinValidationIssue,
} from '../cin/cin.types'

import type {
  DecodedCin,
} from '../cin/cin.decoder'

import type {
  LlpInValidationIssue,
} from '../llpin/llpin.types'

export type IdentifierType = 'CIN' | 'LLPIN' | 'UNKNOWN'

export interface BatchInput {
  lineNumber: number
  original: string
}

interface BatchResultBase {
  lineNumber: number
  original: string
  normalized: string
}

export interface ValidCinBatchResult extends BatchResultBase {
  identifierType: 'CIN'
  isValid: true
  issues: []
  metadata: DecodedCin
}

export interface InvalidCinBatchResult extends BatchResultBase {
  identifierType: 'CIN'
  isValid: false
  issues: CinValidationIssue[]
  metadata: null
}

export interface ValidLlpInBatchResult extends BatchResultBase {
  identifierType: 'LLPIN'
  isValid: true
  issues: []
  metadata: null
}

export interface InvalidLlpInBatchResult extends BatchResultBase {
  identifierType: 'LLPIN'
  isValid: false
  issues: LlpInValidationIssue[]
  metadata: null
}

export interface UnknownBatchResult extends BatchResultBase {
  identifierType: 'UNKNOWN'
  isValid: false
  issues: []
  metadata: null
}

export type BatchResult =
  | ValidCinBatchResult
  | InvalidCinBatchResult
  | ValidLlpInBatchResult
  | InvalidLlpInBatchResult
  | UnknownBatchResult

export interface BatchSummary {
  total: number
  valid: number
  invalid: number
  cin: number
  llpin: number
  unknown: number
}

export interface BatchProcessingResult {
  results: BatchResult[]
  summary: BatchSummary
}
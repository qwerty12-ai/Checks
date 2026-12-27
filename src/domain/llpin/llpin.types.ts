export type LlpInSegment =
  | 'length'
  | 'prefix'
  | 'separator'
  | 'serialNumber'

export type LlpInValidationIssueCode =
  | 'EMPTY_INPUT'
  | 'INVALID_LENGTH'
  | 'INVALID_PREFIX'
  | 'INVALID_SEPARATOR'
  | 'INVALID_SERIAL_NUMBER'

export interface LlpInValidationIssue {
  code: LlpInValidationIssueCode
  segment: LlpInSegment
  message: string
}

interface LlpInValidationBase {
  original: string
  normalized: string
}

export interface ValidLlpIn extends LlpInValidationBase {
  isValid: true
  issues: []
}

export interface InvalidLlpIn extends LlpInValidationBase {
  isValid: false
  issues: LlpInValidationIssue[]
}

export type LlpInValidationResult =
  | ValidLlpIn
  | InvalidLlpIn
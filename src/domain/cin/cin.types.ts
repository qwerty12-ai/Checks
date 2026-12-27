
export type CinSegment =
  | 'length'
  | 'listingStatus'
  | 'industryCode'
  | 'stateCode'
  | 'incorporationYear'
  | 'companyType'
  | 'registrationNumber'

export type CinValidationIssueCode =
  | 'EMPTY_INPUT'
  | 'INVALID_LENGTH'
  | 'INVALID_LISTING_STATUS'
  | 'INVALID_INDUSTRY_CODE'
  | 'INVALID_STATE_CODE'
  | 'INVALID_INCORPORATION_YEAR'
  | 'INVALID_REGISTRATION_NUMBER'

export interface CinValidationIssue {
  code: CinValidationIssueCode
  segment: CinSegment
  message: string
}

interface CinValidationBase {
  original: string
  normalized: string
}

export interface ValidCin extends CinValidationBase {
  isValid: true
  issues: []
}

export interface InvalidCin extends CinValidationBase {
  isValid: false
  issues: CinValidationIssue[]
}

export type CinValidationResult = ValidCin | InvalidCin

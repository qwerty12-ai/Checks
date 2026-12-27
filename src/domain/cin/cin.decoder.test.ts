
import { describe, expect, it } from 'vitest'
import { decodeCin } from './cin.decoder'
import { validateCin } from './cin.validator'

describe('decodeCin', () => {
  it('decodes the segments of a valid CIN', () => {
    const validation = validateCin('L17110MH1973PLC019786')

    if (!validation.isValid) {
      throw new Error('Test CIN should be valid')
    }

    const result = decodeCin(validation)

    expect(result).toEqual({
      listingStatus: 'Listed',
      industryCode: '17110',
      stateCode: 'MH',
      stateName: 'Maharashtra',
      incorporationYear: 1973,
      companyTypeCode: 'PLC',
      companyType: 'Public limited Indian non-government company',
      registrationNumber: '019786',
    })
  })

  it('decodes Telangana state codes', () => {
    const validation = validateCin('U12345TG2020PTC123456')

    if (!validation.isValid) {
      throw new Error('Test CIN should be valid')
    }

    expect(decodeCin(validation).stateName).toBe('Telangana')
  })

  it('preserves an unrecognized state code without guessing its name', () => {
    const validation = validateCin('U12345ZZ2020PTC123456')

    if (!validation.isValid) {
      throw new Error('Test CIN should be valid')
    }

    const result = decodeCin(validation)

    expect(result.stateCode).toBe('ZZ')
    expect(result.stateName).toBeNull()
  })

  it('preserves an unfamiliar company type without guessing its description', () => {
    const validation = validateCin('U12345MH2020XYZ123456')

    if (!validation.isValid) {
      throw new Error('Test CIN should be valid')
    }

    const result = decodeCin(validation)

    expect(result.companyTypeCode).toBe('XYZ')
    expect(result.companyType).toBeNull()
  })
})

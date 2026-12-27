import { describe, expect, it } from 'vitest'
import { validateCin } from './cin.validator'

describe('validateCin', () => {
    it('accepts a structurally valid CIN', () => {
        const result = validateCin('L17110MH1973PLC019786')

        expect(result.isValid).toBe(true)
        expect(result.issues).toHaveLength(0)
    })

    it('normalizes lowercase input', () => {
        const result = validateCin('l17110mh1973plc019786')

        expect(result.isValid).toBe(true)
        expect(result.normalized).toBe('L17110MH1973PLC019786')
    })

    it('trims surrounding whitespace', () => {
        const result = validateCin('  L17110MH1973PLC019786  ')

        expect(result.isValid).toBe(true)
        expect(result.normalized).toBe('L17110MH1973PLC019786')
    })

    it('rejects empty input', () => {
        const result = validateCin('   ')

        expect(result.isValid).toBe(false)

        if (!result.isValid) {
            expect(result.issues[0].code).toBe('EMPTY_INPUT')
        }
    })

    it('rejects an incorrect length', () => {
        const result = validateCin('L17110MH1973PLC')

        expect(result.isValid).toBe(false)

        if (!result.isValid) {
            expect(result.issues[0].code).toBe('INVALID_LENGTH')
        }
    })

    it('reports multiple invalid segments', () => {
        const result = validateCin('XABCDEZZ9999X1#ABCDEF')

        expect(result.isValid).toBe(false)

        if (!result.isValid) {
            const issueCodes = result.issues.map((issue) => issue.code)

            expect(issueCodes).toContain('INVALID_LISTING_STATUS')
            expect(issueCodes).toContain('INVALID_INDUSTRY_CODE')
            expect(issueCodes).toContain('INVALID_INCORPORATION_YEAR')
            expect(issueCodes).toContain('INVALID_REGISTRATION_NUMBER')
        }
    })

    it('rejects a future incorporation year', () => {
        const result = validateCin('L17110MH2099PLC019786', 2026)

        expect(result.isValid).toBe(false)

        if (!result.isValid) {
            expect(result.issues.map((issue) => issue.code)).toContain(
                'INVALID_INCORPORATION_YEAR',
            )
        }
    })

    it('accepts an unknown state code when the CIN structure is valid', () => {
        const result = validateCin('U12345ZZ2020PTC123456')

        expect(result.isValid).toBe(true)
    })

    it('accepts an unfamiliar three-letter company type code', () => {
        const result = validateCin('U12345MH2020XYZ123456')

        expect(result.isValid).toBe(true)
    })
})
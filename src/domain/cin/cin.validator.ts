
import {
    CIN_LENGTH,
    CIN_LISTING_STATUSES,
} from './cin.constants'

import type {
    CinValidationIssue,
    CinValidationResult,
} from './cin.types'

export function validateCin(
    input: string,
    currentYear: number = new Date().getFullYear(),
): CinValidationResult {
    const normalized = input.trim().toUpperCase()
    const issues: CinValidationIssue[] = []

    const addIssue = (
        code: CinValidationIssue['code'],
        segment: CinValidationIssue['segment'],
        message: string,
    ) => {
        issues.push({ code, segment, message })
    }

    if (!normalized) {
        addIssue(
            'EMPTY_INPUT',
            'length',
            'CIN cannot be empty.',
        )
    } else if (normalized.length !== CIN_LENGTH) {
        addIssue(
            'INVALID_LENGTH',
            'length',
            `CIN must contain exactly ${CIN_LENGTH} characters; received ${normalized.length}.`,
        )
    }

    // Segment positions are reliable only after the length check.
    if (issues.length > 0) {
        return {
            original: input,
            normalized,
            isValid: false,
            issues,
        }
    }

    const listingStatus = normalized.slice(0, 1)
    const industryCode = normalized.slice(1, 6)
    const stateCode = normalized.slice(6, 8)
    const incorporationYear = normalized.slice(8, 12)
    const registrationNumber = normalized.slice(15, 21)

    if (!Object.hasOwn(CIN_LISTING_STATUSES, listingStatus)) {
        addIssue(
            'INVALID_LISTING_STATUS',
            'listingStatus',
            `Unknown listing status code "${listingStatus}". Expected L or U.`,
        )
    }

    if (!/^\d{5}$/.test(industryCode)) {
        addIssue(
            'INVALID_INDUSTRY_CODE',
            'industryCode',
            'Industry code must contain exactly five digits.',
        )
    }

    if (!/^[A-Z]{2}$/.test(stateCode)) {
        addIssue(
            'INVALID_STATE_CODE',
            'stateCode',
            'State code must contain exactly two uppercase letters.',
        )
    }

    if (!/^\d{4}$/.test(incorporationYear)) {
        addIssue(
            'INVALID_INCORPORATION_YEAR',
            'incorporationYear',
            'Incorporation year must contain exactly four digits.',
        )
    } else {
        const year = Number(incorporationYear)

        if (year === 0 || year > currentYear) {
            addIssue(
                'INVALID_INCORPORATION_YEAR',
                'incorporationYear',
                `Incorporation year must be between 0001 and ${currentYear}.`,
            )
        }
    }

    if (!/^\d{6}$/.test(registrationNumber)) {
        addIssue(
            'INVALID_REGISTRATION_NUMBER',
            'registrationNumber',
            'ROC registration number must contain exactly six digits.',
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

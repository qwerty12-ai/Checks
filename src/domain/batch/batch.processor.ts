import { decodeCin } from '../cin/cin.decoder'
import { validateCin } from '../cin/cin.validator'
import { validateLlpIn } from '../llpin/llpin.validator'
import { classifyIdentifier } from './identifier.classifier'

import type {
    BatchProcessingResult,
    BatchResult,
} from './batch.types'

export function processBatch(input: string): BatchProcessingResult {
    const lines = input.split(/\r\n|\n|\r/)

    const results: BatchResult[] = []

    lines.forEach((line, index) => {
        // Ignore blank lines but preserve original line numbers.
        if (!line.trim()) {
            return
        }

        const lineNumber = index + 1
        const normalized = line.trim().toUpperCase()
        const identifierType = classifyIdentifier(line)

        if (identifierType === 'CIN') {
            const validation = validateCin(line)

            if (validation.isValid) {
                results.push({
                    lineNumber,
                    original: line,
                    normalized: validation.normalized,
                    identifierType: 'CIN',
                    isValid: true,
                    issues: [],
                    metadata: decodeCin(validation),
                })
            } else {
                results.push({
                    lineNumber,
                    original: line,
                    normalized: validation.normalized,
                    identifierType: 'CIN',
                    isValid: false,
                    issues: validation.issues,
                    metadata: null,
                })
            }

            return
        }

        if (identifierType === 'LLPIN') {
            const validation = validateLlpIn(line)

            if (validation.isValid) {
                results.push({
                    lineNumber,
                    original: line,
                    normalized: validation.normalized,
                    identifierType: 'LLPIN',
                    isValid: true,
                    issues: [],
                    metadata: null,
                })
            } else {
                results.push({
                    lineNumber,
                    original: line,
                    normalized: validation.normalized,
                    identifierType: 'LLPIN',
                    isValid: false,
                    issues: validation.issues,
                    metadata: null,
                })
            }

            return
        }

        results.push({
            lineNumber,
            original: line,
            normalized,
            identifierType: 'UNKNOWN',
            isValid: false,
            issues: [],
            metadata: null,
        })
    })

    const summary = {
        total: results.length,
        valid: results.filter((result) => result.isValid).length,
        invalid: results.filter((result) => !result.isValid).length,
        cin: results.filter((result) => result.identifierType === 'CIN').length,
        llpin: results.filter((result) => result.identifierType === 'LLPIN').length,
        unknown: results.filter((result) => result.identifierType === 'UNKNOWN').length,
    }

    return { results, summary }
}
import { useEffect, useState } from 'react'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import InputPanel from './components/input/InputPanel'
import ResultsList from './components/results/ResultsList'
import ResultsSummary from './components/results/ResultsSummary'
import { processBatch } from './domain/batch/batch.processor'
import type { BatchProcessingResult } from './domain/batch/batch.types'

const DRAFT_KEY = 'checks:draft'

function readDraft(): string {
  try {
    return localStorage.getItem(DRAFT_KEY) ?? ''
  } catch {
    return ''
  }
}

export default function App() {
  const [input, setInput] = useState(readDraft)
  const [batch, setBatch] = useState<BatchProcessingResult | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, input)
    } catch {
      // Storage can be blocked. The app still works without a saved draft.
    }
  }, [input])

  function handleChange(value: string) {
    setInput(value)
    setBatch(null) // Never show results for outdated input.
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:py-8">
        <h1 className="text-xl font-semibold">Check CINs and LLPINs in bulk</h1>
        <p className="mt-1 mb-6 max-w-2xl text-ink-muted">
          Find format errors and read the details encoded in each CIN.
        </p>
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
          <div className="lg:sticky lg:top-6">
            <InputPanel value={input} onChange={handleChange} onValidate={() => setBatch(processBatch(input))} />
          </div>
          <section aria-label="Results" className="min-w-0">
            <p role="status" className="sr-only">
              {batch ? `Checked ${batch.summary.total} identifiers. ${batch.summary.valid} valid.` : ''}
            </p>
            {batch ? (
              <>
                <ResultsSummary summary={batch.summary} />
                <ResultsList results={batch.results} />
              </>
            ) : (
              <p className="border border-dashed border-line p-6 text-ink-muted">
                Results appear here. Paste your list, then select Validate.
              </p>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}

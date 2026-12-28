import { useState, type FormEvent } from 'react'

interface InputPanelProps {
  value: string
  onChange: (value: string) => void
  onValidate: () => void
}

export default function InputPanel({ value, onChange, onValidate }: InputPanelProps) {
  const [cleared, setCleared] = useState('')
  const count = value.split(/\r\n|\r|\n/).filter((line) => line.trim()).length

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (count > 0) onValidate()
  }

  const hint =
    count > 0 ? 'One per line. Blank lines and outer spaces are ignored.'
    : value ? 'Only blank lines so far. Add an identifier to validate.'
    : 'Paste one CIN or LLPIN per line.'

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-2 flex justify-between gap-3 text-sm">
        <label htmlFor="identifiers" className="font-semibold">Identifiers</label>
        <span className="text-ink-muted tabular-nums">{count} {count === 1 ? 'identifier' : 'identifiers'}</span>
      </div>
      <textarea
        id="identifiers"
        value={value}
        rows={10}
        spellCheck={false}
        autoCapitalize="characters"
        aria-describedby="identifiers-hint"
        placeholder={'L17110MH1973PLC019786\nAAA-1234'}
        onChange={(event) => { setCleared(''); onChange(event.target.value) }}
        className="block w-full resize-y rounded-control border border-ink-muted bg-surface p-3 font-mono text-base leading-7 sm:text-sm"
      />
      <p id="identifiers-hint" className="mt-2 text-sm text-ink-muted">{hint}</p>
      <div className="mt-3 flex gap-2">
        <button type="submit" disabled={count === 0} className="btn flex-1 border-brand! bg-brand! text-white">
          Validate
        </button>
        {value ? (
          <button type="button" className="btn" onClick={() => { setCleared(value); onChange('') }}>Clear</button>
        ) : cleared ? (
          <button type="button" className="btn" onClick={() => { onChange(cleared); setCleared('') }}>Undo clear</button>
        ) : null}
      </div>
    </form>
  )
}

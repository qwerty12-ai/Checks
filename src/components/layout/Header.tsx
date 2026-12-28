export default function Header() {
  return (
    <header className="bg-brand-strong text-white">
      <div className="mx-auto flex max-w-6xl items-baseline gap-3 px-4 py-3 sm:px-6">
        <a href="/" className="font-mono text-lg font-medium">Checks</a>
        <span className="text-sm text-white/85">Know what you’re checking.</span>
      </div>
    </header>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 mt-12 py-6 text-sm text-zinc-600">
      <div className="max-w-3xl mx-auto px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
        <p>© 2026 UX/UI Analyse – De Standaard.</p>
        <div className="flex flex-wrap gap-4">
          <span className="hover:underline cursor-default">Oefenproject voor UX/UI‑analyse</span>
          <span className="hover:underline cursor-default">Fictieve content</span>
        </div>
      </div>
    </footer>
  )
}

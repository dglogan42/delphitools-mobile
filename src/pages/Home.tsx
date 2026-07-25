import { useMemo, useState } from 'react'
import { Search, ShieldCheck } from 'lucide-react'
import { AppHeader } from '../components/AppHeader'
import { ToolCard } from '../components/ToolCard'
import { categories, tools, type ToolCategory } from '../data/tools'

export function Home() {
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState<ToolCategory>('all')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return tools.filter((t) => {
      const matchCat = cat === 'all' || t.category === cat
      const matchQ =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
      return matchCat && matchQ
    })
  }, [query, cat])

  const featured = tools.filter((t) => t.featured)

  return (
    <div className="page">
      <AppHeader title="delphitools" subtitle="privacy-first · local-only" />

      <div className="mb-4 flex items-center gap-2 rounded-2xl border border-green-pale bg-green-glow px-3 py-2.5 text-xs text-green">
        <ShieldCheck className="size-4 shrink-0" />
        No logins · no tracking · everything runs in your browser
      </div>

      <div className="relative mb-4">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-faint" />
        <input
          className="input pl-10"
          placeholder="Search tools..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search tools"
        />
      </div>

      <div className="mb-5 flex gap-2 overflow-x-auto scrollbar-none pb-1">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCat(c.id)}
            className={[
              'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors',
              cat === c.id
                ? 'bg-green text-white'
                : 'bg-cream-dark text-ink-muted',
            ].join(' ')}
          >
            {c.label}
          </button>
        ))}
      </div>

      {!query && cat === 'all' ? (
        <section className="mb-6">
          <div className="mb-2 flex items-end justify-between">
            <h2 className="text-sm font-semibold">Featured from redesign</h2>
            <span className="text-[0.65rem] text-ink-faint">iOS UX concept</span>
          </div>
          <div className="flex gap-3 overflow-x-auto scrollbar-none pb-1">
            {featured.map((tool) => (
              <div key={tool.id} className="w-[70%] shrink-0 sm:w-[55%]">
                <ToolCard tool={tool} />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section>
        <h2 className="mb-2 text-sm font-semibold">
          {cat === 'all' ? 'All tools' : categories.find((c) => c.id === cat)?.label}
          <span className="ml-2 text-xs font-normal text-ink-faint">
            {filtered.length}
          </span>
        </h2>
        {filtered.length === 0 ? (
          <p className="card p-6 text-center text-sm text-ink-muted">
            No tools match “{query}”
          </p>
        ) : (
          <div className="tool-grid">
            {filtered.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

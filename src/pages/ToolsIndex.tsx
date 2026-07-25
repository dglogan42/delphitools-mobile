import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { AppHeader } from '../components/AppHeader'
import { ToolCard } from '../components/ToolCard'
import { tools } from '../data/tools'

export function ToolsIndex() {
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return tools
    return tools.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.includes(q),
    )
  }, [query])

  return (
    <div className="page">
      <AppHeader title="All tools" subtitle="Browse the full kit" backTo="/" />
      <div className="relative mb-4">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-faint" />
        <input
          className="input pl-10"
          placeholder="Filter tools..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="tool-grid">
        {filtered.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </div>
  )
}

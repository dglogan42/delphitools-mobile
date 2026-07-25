import { Link } from 'react-router-dom'
import type { ToolDef } from '../data/tools'
import { ToolIcon } from './ToolIcon'

export function ToolCard({ tool }: { tool: ToolDef }) {
  return (
    <Link
      to={tool.path}
      className="card group flex flex-col gap-3 p-3.5 transition-transform active:scale-[0.98]"
    >
      <div className="flex items-start justify-between gap-2">
        <span className="flex size-11 items-center justify-center rounded-2xl bg-green-glow text-green">
          <ToolIcon name={tool.icon} className="size-5" />
        </span>
        {tool.badge ? <span className="chip">{tool.badge}</span> : null}
      </div>
      <div>
        <h3 className="text-sm font-semibold leading-snug">{tool.name}</h3>
        <p className="mt-1 text-xs leading-relaxed text-ink-muted line-clamp-2">
          {tool.description}
        </p>
      </div>
    </Link>
  )
}

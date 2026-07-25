import { NavLink } from 'react-router-dom'
import { Box, Home, Layers, Music2, Wand2 } from 'lucide-react'

const items = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/models', label: 'Models', icon: Box },
  { to: '/svg', label: 'Create', icon: Wand2 },
  { to: '/sfx', label: 'Audio', icon: Music2 },
  { to: '/tools', label: 'All', icon: Layers },
]

export function BottomNav() {
  return (
    <nav
      className="fixed bottom-0 left-1/2 z-40 w-full max-w-[480px] -translate-x-1/2 border-t border-border bg-card/95 backdrop-blur-md"
      style={{ paddingBottom: 'var(--safe-bottom)' }}
      aria-label="Primary"
    >
      <ul className="grid h-[var(--nav-height)] grid-cols-5">
        {items.map(({ to, label, icon: Icon, end }) => (
          <li key={to} className="min-w-0">
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                [
                  'flex h-full flex-col items-center justify-center gap-0.5 text-[0.65rem] font-semibold transition-colors',
                  isActive ? 'text-green' : 'text-ink-faint',
                ].join(' ')
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={[
                      'flex size-9 items-center justify-center rounded-xl transition-colors',
                      isActive ? 'bg-green-pale text-green' : '',
                    ].join(' ')}
                  >
                    <Icon className="size-5" strokeWidth={isActive ? 2.25 : 1.75} />
                  </span>
                  {label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

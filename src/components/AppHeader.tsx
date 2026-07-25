import { Link } from 'react-router-dom'
import { ChevronLeft, Moon, Sun } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'

export function AppHeader({
  title,
  subtitle,
  backTo,
  right,
}: {
  title: string
  subtitle?: string
  backTo?: string
  right?: ReactNode
}) {
  return (
    <header className="sticky top-0 z-30 -mx-4 mb-3 border-b border-border/70 bg-cream/90 px-4 pb-3 pt-3 backdrop-blur-md">
      <div className="flex items-center gap-2">
        {backTo ? (
          <Link
            to={backTo}
            className="flex size-10 items-center justify-center rounded-xl bg-card border border-border text-ink"
            aria-label="Back"
          >
            <ChevronLeft className="size-5" />
          </Link>
        ) : (
          <div className="flex size-10 items-center justify-center rounded-xl bg-green text-white font-bold text-sm border-2 border-green-soft">
            d
          </div>
        )}
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-base font-semibold leading-tight">{title}</h1>
          {subtitle ? (
            <p className="truncate text-xs text-ink-muted">{subtitle}</p>
          ) : null}
        </div>
        {right ?? <ThemeToggle />}
      </div>
    </header>
  )
}

function ThemeToggle() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('dt-theme')
    const preferDark =
      stored === 'dark' ||
      (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches)
    setDark(preferDark)
    document.documentElement.classList.toggle('dark-theme', preferDark)
  }, [])

  const toggle = () => {
    const next = !dark
    setDark(next)
    localStorage.setItem('dt-theme', next ? 'dark' : 'light')
    document.documentElement.classList.toggle('dark-theme', next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="flex size-10 items-center justify-center rounded-xl border border-border bg-card text-ink"
      aria-label="Toggle theme"
    >
      {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  )
}

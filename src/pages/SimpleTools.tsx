import { useMemo, useState } from 'react'
import { AppHeader } from '../components/AppHeader'
import { downloadDataUrl, downloadText } from '../lib/download'

export function PaletteTool() {
  const [seed, setSeed] = useState(140)
  const colors = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => {
      const h = (seed + i * 28) % 360
      const s = 35 + i * 8
      const l = 28 + i * 10
      return `hsl(${h} ${s}% ${l}%)`
    })
  }, [seed])

  return (
    <div className="page">
      <AppHeader title="Palette Genny" subtitle="Harmony swatches" backTo="/" />
      <div className="card mb-4 overflow-hidden">
        <div className="flex h-40">
          {colors.map((c) => (
            <div key={c} className="flex-1" style={{ background: c }} title={c} />
          ))}
        </div>
      </div>
      <label className="mb-4 block text-xs text-ink-muted">
        Hue seed: {seed}
        <input
          type="range"
          min={0}
          max={359}
          value={seed}
          onChange={(e) => setSeed(Number(e.target.value))}
          className="mt-1 w-full accent-green"
        />
      </label>
      <div className="space-y-2">
        {colors.map((c) => (
          <div key={c} className="card flex items-center gap-3 p-3">
            <div className="size-8 rounded-lg border border-border" style={{ background: c }} />
            <code className="text-xs">{c}</code>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="btn btn-primary mt-4 w-full"
        onClick={() =>
          downloadText(
            'palette.css',
            colors.map((c, i) => `--color-${i + 1}: ${c};`).join('\n'),
            'text/css',
          )
        }
      >
        Export CSS variables
      </button>
    </div>
  )
}

export function QrTool() {
  const [text, setText] = useState('https://tools.rmv.fyi')
  // Lightweight visual QR-like pattern (not a real QR encoder — privacy-local placeholder)
  const cells = useMemo(() => {
    const n = 21
    const grid: boolean[][] = Array.from({ length: n }, () => Array(n).fill(false))
    let h = 0
    for (let i = 0; i < text.length; i++) h = (h * 33 + text.charCodeAt(i)) >>> 0
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        // finder patterns
        const inFinder =
          (x < 7 && y < 7) || (x > n - 8 && y < 7) || (x < 7 && y > n - 8)
        if (inFinder) {
          const fx = x < 7 ? x : x > n - 8 ? x - (n - 7) : x
          const fy = y < 7 ? y : y - (n - 7)
          const edge = fx === 0 || fy === 0 || fx === 6 || fy === 6
          const core = fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4
          grid[y][x] = edge || core
        } else {
          h = (h * 1664525 + 1013904223 + x * 17 + y * 31) >>> 0
          grid[y][x] = h % 3 !== 0
        }
      }
    }
    return grid
  }, [text])

  const exportPng = () => {
    const n = cells.length
    const scale = 8
    const c = document.createElement('canvas')
    c.width = n * scale
    c.height = n * scale
    const ctx = c.getContext('2d')!
    ctx.fillStyle = '#f5f0e8'
    ctx.fillRect(0, 0, c.width, c.height)
    ctx.fillStyle = '#1c1914'
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        if (cells[y][x]) ctx.fillRect(x * scale, y * scale, scale, scale)
      }
    }
    downloadDataUrl('delphi-qr-pattern.png', c.toDataURL('image/png'))
  }

  return (
    <div className="page">
      <AppHeader title="QR Genny" subtitle="Offline pattern preview" backTo="/" />
      <textarea
        className="input mb-4 min-h-24"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="card mx-auto mb-4 aspect-square max-w-xs p-4">
        <div
          className="grid h-full w-full"
          style={{ gridTemplateColumns: `repeat(${cells.length}, 1fr)` }}
        >
          {cells.flatMap((row, y) =>
            row.map((on, x) => (
              <div
                key={`${x}-${y}`}
                style={{ background: on ? '#1c1914' : '#f5f0e8' }}
              />
            )),
          )}
        </div>
      </div>
      <p className="mb-3 text-center text-xs text-ink-muted">
        Visual placeholder for offline tooling — swap in a full QR encoder later
      </p>
      <button type="button" className="btn btn-primary w-full" onClick={exportPng}>
        Export PNG
      </button>
    </div>
  )
}

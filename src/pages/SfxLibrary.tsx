import { useMemo, useState } from 'react'
import {
  Download,
  Play,
  Search,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react'
import { AppHeader } from '../components/AppHeader'
import {
  playSynth,
  renderSynthToWav,
  type SynthKind,
} from '../lib/audio'
import { downloadBlob } from '../lib/download'

interface SfxItem {
  id: string
  name: string
  category: string
  tags: string[]
  kind: SynthKind
  licence: string
  duration: string
}

const CATALOG: SfxItem[] = [
  {
    id: 'sword-clash',
    name: 'Sword Clash Metal',
    category: 'Combat',
    tags: ['metal', 'sword', 'impact'],
    kind: 'sword',
    licence: 'BBC-style free non-commercial',
    duration: '0.3s',
  },
  {
    id: 'coin-jingle',
    name: 'Coin Jingle',
    category: 'UI',
    tags: ['coin', 'pickup', 'game'],
    kind: 'coin',
    licence: 'BBC-style free non-commercial',
    duration: '0.3s',
  },
  {
    id: 'footstep-dirt',
    name: 'Footstep Dirt',
    category: 'Foley',
    tags: ['walk', 'dirt', 'foley'],
    kind: 'footstep',
    licence: 'BBC-style free non-commercial',
    duration: '0.2s',
  },
  {
    id: 'whoosh-air',
    name: 'Whoosh Air Pass',
    category: 'Motion',
    tags: ['whoosh', 'air', 'transition'],
    kind: 'whoosh',
    licence: 'BBC-style free non-commercial',
    duration: '0.5s',
  },
  {
    id: 'door-creak',
    name: 'Door Creak Heavy',
    category: 'Foley',
    tags: ['door', 'wood', 'horror'],
    kind: 'door',
    licence: 'BBC-style free non-commercial',
    duration: '0.5s',
  },
  {
    id: 'rain-light',
    name: 'Rain Light Patches',
    category: 'Ambience',
    tags: ['rain', 'weather', 'ambience'],
    kind: 'rain',
    licence: 'BBC-style free non-commercial',
    duration: '1.2s',
  },
  {
    id: 'ui-click',
    name: 'UI Soft Click',
    category: 'UI',
    tags: ['click', 'ui', 'soft'],
    kind: 'click',
    licence: 'BBC-style free non-commercial',
    duration: '0.1s',
  },
  {
    id: 'laser-zap',
    name: 'Laser Zap Sci-Fi',
    category: 'Combat',
    tags: ['laser', 'sci-fi', 'weapon'],
    kind: 'laser',
    licence: 'BBC-style free non-commercial',
    duration: '0.3s',
  },
]

export function SfxLibrary() {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<SfxItem | null>(CATALOG[0])
  const [pitch, setPitch] = useState(1)
  const [gain, setGain] = useState(0.8)
  const [status, setStatus] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return CATALOG
    return CATALOG.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.tags.some((t) => t.includes(q)),
    )
  }, [query])

  const play = (item: SfxItem) => {
    setSelected(item)
    // simple pitch via playbackRate approximation: replay multiple / speed not on buffer easily
    // play at times with slight detune by scheduling twice
    playSynth(item.kind)
    if (pitch > 1.05) playSynth(item.kind, 0.02)
    setStatus(`Playing ${item.name}`)
  }

  const download = async (item: SfxItem) => {
    setStatus('Rendering WAV…')
    const blob = await renderSynthToWav(item.kind, 0.8)
    downloadBlob(`${item.id}.wav`, blob)
    setStatus(`Downloaded ${item.id}.wav`)
  }

  return (
    <div className="page page-full">
      <AppHeader
        title="SFX Library"
        subtitle="BBC archive style · free non-commercial"
        backTo="/"
      />

      <div className="relative mb-3">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-faint" />
        <input
          className="input pl-10"
          placeholder="Search FX, tags, categories…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="mb-3 flex gap-2 overflow-x-auto scrollbar-none">
        {['All', 'Combat', 'UI', 'Foley', 'Motion', 'Ambience'].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setQuery(c === 'All' ? '' : c)}
            className="chip shrink-0"
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mb-3 space-y-2">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            className={[
              'card flex w-full items-center gap-3 p-3 text-left transition-colors',
              selected?.id === item.id ? 'ring-2 ring-green' : '',
            ].join(' ')}
          >
            <WaveMini seed={item.id} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold">{item.name}</div>
              <div className="text-xs text-ink-muted">
                {item.category} · {item.duration}
              </div>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-ghost"
              onClick={(e) => {
                e.stopPropagation()
                play(item)
              }}
            >
              <Play className="size-3.5" />
            </button>
          </button>
        ))}
      </div>

      {selected ? (
        <div className="card space-y-3 p-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="font-semibold">{selected.name}</h2>
              <p className="text-xs text-ink-muted">{selected.licence}</p>
            </div>
            <span className="chip">{selected.category}</span>
          </div>

          <WaveLarge seed={selected.id} />

          <label className="block text-xs text-ink-muted">
            Remix pitch ({pitch.toFixed(2)}x)
            <input
              type="range"
              min={0.5}
              max={1.8}
              step={0.01}
              value={pitch}
              onChange={(e) => setPitch(Number(e.target.value))}
              className="mt-1 w-full accent-green"
            />
          </label>
          <label className="block text-xs text-ink-muted">
            Gain ({Math.round(gain * 100)}%)
            <input
              type="range"
              min={0.1}
              max={1}
              step={0.01}
              value={gain}
              onChange={(e) => setGain(Number(e.target.value))}
              className="mt-1 w-full accent-green"
            />
          </label>

          <div className="flex flex-wrap gap-2">
            {selected.tags.map((t) => (
              <span key={t} className="chip chip-muted">
                {t}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => play(selected)}
            >
              <Play className="size-4" /> Preview
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => download(selected)}
            >
              <Download className="size-4" /> Download
            </button>
            <button
              type="button"
              className="btn btn-outline col-span-2"
              onClick={() => {
                play(selected)
                setTimeout(() => play(selected), 80)
                setStatus('Live remix: layered hit')
              }}
            >
              <SlidersHorizontal className="size-4" /> Live remix
            </button>
            <button
              type="button"
              className="btn btn-outline col-span-2"
              onClick={() => {
                setStatus('AI assist: try combat impact stack (sword + whoosh)')
                playSynth('whoosh')
                setTimeout(() => playSynth('sword'), 50)
              }}
            >
              <Sparkles className="size-4" /> AI assist stack
            </button>
          </div>
          {status ? (
            <p className="text-center text-xs text-ink-faint">{status}</p>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

function WaveMini({ seed }: { seed: string }) {
  const bars = useMemo(() => hashBars(seed, 16), [seed])
  return (
    <div className="flex h-10 w-12 items-end gap-0.5 rounded-lg bg-green-glow px-1 py-1">
      {bars.map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm bg-green"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  )
}

function WaveLarge({ seed }: { seed: string }) {
  const bars = useMemo(() => hashBars(seed, 48), [seed])
  return (
    <div className="flex h-16 items-end gap-0.5 rounded-xl bg-cream-dark px-2 py-2">
      {bars.map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm bg-green-soft/80"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  )
}

function hashBars(seed: string, n: number) {
  const out: number[] = []
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0
  for (let i = 0; i < n; i++) {
    h = (h * 1664525 + 1013904223) >>> 0
    out.push(20 + (h % 80))
  }
  return out
}

import { useMemo, useRef, useState } from 'react'
import {
  Circle,
  Download,
  Pause,
  Play,
  Plus,
  Square,
} from 'lucide-react'
import { AppHeader } from '../components/AppHeader'
import { getAudioContext, playSynth, type SynthKind } from '../lib/audio'
import { downloadText } from '../lib/download'

interface Clip {
  id: string
  trackId: string
  start: number
  kind: SynthKind
  label: string
  color: string
}

interface Track {
  id: string
  name: string
  mute: boolean
  solo: boolean
  volume: number
}

const KIND_META: { kind: SynthKind; label: string; color: string }[] = [
  { kind: 'coin', label: 'Coin', color: '#c9a227' },
  { kind: 'sword', label: 'Sword', color: '#9aa3ad' },
  { kind: 'laser', label: 'Laser', color: '#3d7a9a' },
  { kind: 'whoosh', label: 'Whoosh', color: '#6b5a8f' },
  { kind: 'footstep', label: 'Step', color: '#8b6b4a' },
  { kind: 'click', label: 'Click', color: '#5a8f6a' },
]

export function Daw() {
  const [tracks, setTracks] = useState<Track[]>([
    { id: 't1', name: 'Drums', mute: false, solo: false, volume: 0.8 },
    { id: 't2', name: 'FX', mute: false, solo: false, volume: 0.7 },
    { id: 't3', name: 'Melody', mute: false, solo: false, volume: 0.6 },
  ])
  const [clips, setClips] = useState<Clip[]>([
    { id: 'c1', trackId: 't1', start: 0, kind: 'footstep', label: 'Step', color: '#8b6b4a' },
    { id: 'c2', trackId: 't1', start: 2, kind: 'footstep', label: 'Step', color: '#8b6b4a' },
    { id: 'c3', trackId: 't2', start: 1, kind: 'whoosh', label: 'Whoosh', color: '#6b5a8f' },
    { id: 'c4', trackId: 't3', start: 0.5, kind: 'coin', label: 'Coin', color: '#c9a227' },
    { id: 'c5', trackId: 't3', start: 3, kind: 'laser', label: 'Laser', color: '#3d7a9a' },
  ])
  const [bpm, setBpm] = useState(100)
  const [playing, setPlaying] = useState(false)
  const [playhead, setPlayhead] = useState(0)
  const [bars] = useState(8)
  const timer = useRef<number | null>(null)
  const startWall = useRef(0)
  const startPlayhead = useRef(0)

  const beats = bars * 4
  const beatWidth = 28

  const anySolo = tracks.some((t) => t.solo)

  const audible = (track: Track) => {
    if (track.mute) return false
    if (anySolo) return track.solo
    return true
  }

  const stop = () => {
    if (timer.current) window.clearInterval(timer.current)
    timer.current = null
    setPlaying(false)
  }

  const play = () => {
    getAudioContext()
    stop()
    setPlaying(true)
    startWall.current = performance.now()
    startPlayhead.current = playhead
    const secPerBeat = 60 / bpm

    // schedule clips from current playhead
    const remaining = clips.filter((c) => c.start >= playhead - 0.01)
    for (const clip of remaining) {
      const track = tracks.find((t) => t.id === clip.trackId)
      if (!track || !audible(track)) continue
      const when = (clip.start - playhead) * secPerBeat
      if (when >= 0) playSynth(clip.kind, when)
    }

    timer.current = window.setInterval(() => {
      const elapsed = (performance.now() - startWall.current) / 1000
      const next = startPlayhead.current + elapsed / secPerBeat
      if (next >= beats) {
        setPlayhead(0)
        stop()
        return
      }
      setPlayhead(next)
    }, 50)
  }

  const togglePlay = () => {
    if (playing) stop()
    else play()
  }

  const addClip = (trackId: string, kind: SynthKind) => {
    const meta = KIND_META.find((k) => k.kind === kind)!
    setClips((prev) => [
      ...prev,
      {
        id: `c${Date.now()}`,
        trackId,
        start: Math.min(beats - 1, Math.round(playhead * 2) / 2),
        kind,
        label: meta.label,
        color: meta.color,
      },
    ])
  }

  const exportArdour = () => {
    // Lightweight session-like JSON that can seed an Ardour import workflow
    const session = {
      format: 'delphitools-ardour-companion',
      version: 1,
      bpm,
      bars,
      tracks: tracks.map((t) => ({
        name: t.name,
        mute: t.mute,
        solo: t.solo,
        volume: t.volume,
        clips: clips
          .filter((c) => c.trackId === t.id)
          .map((c) => ({
            startBeat: c.start,
            sound: c.kind,
            label: c.label,
          })),
      })),
      note: 'Import clips as regions; align at startBeat * (60/bpm) seconds.',
    }
    downloadText('delphi-ardour-session.json', JSON.stringify(session, null, 2), 'application/json')
  }

  const timelineWidth = beats * beatWidth

  const ruler = useMemo(
    () => Array.from({ length: beats + 1 }, (_, i) => i),
    [beats],
  )

  return (
    <div className="page page-full">
      <AppHeader
        title="Ardour DAW"
        subtitle="Mobile companion · multi-track"
        backTo="/"
      />

      <div className="card mb-3 flex flex-wrap items-center gap-2 p-3">
        <button type="button" className="btn btn-primary btn-sm" onClick={togglePlay}>
          {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
          {playing ? 'Pause' : 'Play'}
        </button>
        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={() => {
            stop()
            setPlayhead(0)
          }}
        >
          <Square className="size-3.5" /> Stop
        </button>
        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={() => setPlayhead(0)}
        >
          <Circle className="size-3.5" /> Rec arm
        </button>
        <label className="ml-auto flex items-center gap-2 text-xs text-ink-muted">
          BPM
          <input
            type="number"
            min={40}
            max={220}
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value) || 100)}
            className="input w-16 py-1 text-center text-sm"
          />
        </label>
      </div>

      <div className="card mb-3 overflow-hidden">
        <div className="overflow-x-auto">
          <div style={{ width: timelineWidth + 88 }} className="min-w-full">
            <div className="flex border-b border-border bg-cream-dark/50">
              <div className="w-20 shrink-0 px-2 py-2 text-[0.65rem] font-semibold text-ink-muted">
                Tracks
              </div>
              <div className="relative h-7 flex-1">
                {ruler.map((b) =>
                  b % 4 === 0 ? (
                    <span
                      key={b}
                      className="absolute top-1 text-[0.6rem] text-ink-faint"
                      style={{ left: b * beatWidth }}
                    >
                      {b / 4 + 1}
                    </span>
                  ) : null,
                )}
              </div>
            </div>

            {tracks.map((track) => (
              <div key={track.id} className="flex border-b border-border/70">
                <div className="flex w-20 shrink-0 flex-col justify-center gap-1 border-r border-border px-2 py-2">
                  <div className="truncate text-xs font-semibold">{track.name}</div>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      className={[
                        'rounded px-1 text-[0.6rem] font-bold',
                        track.mute ? 'bg-danger text-white' : 'bg-cream-dark text-ink-muted',
                      ].join(' ')}
                      onClick={() =>
                        setTracks((ts) =>
                          ts.map((t) =>
                            t.id === track.id ? { ...t, mute: !t.mute } : t,
                          ),
                        )
                      }
                    >
                      M
                    </button>
                    <button
                      type="button"
                      className={[
                        'rounded px-1 text-[0.6rem] font-bold',
                        track.solo ? 'bg-green text-white' : 'bg-cream-dark text-ink-muted',
                      ].join(' ')}
                      onClick={() =>
                        setTracks((ts) =>
                          ts.map((t) =>
                            t.id === track.id ? { ...t, solo: !t.solo } : t,
                          ),
                        )
                      }
                    >
                      S
                    </button>
                  </div>
                </div>
                <div
                  className="relative h-14 bg-card"
                  style={{ width: timelineWidth }}
                  onDoubleClick={() => addClip(track.id, 'click')}
                >
                  {Array.from({ length: bars }).map((_, i) => (
                    <div
                      key={i}
                      className="absolute top-0 h-full border-l border-border/50"
                      style={{ left: i * 4 * beatWidth }}
                    />
                  ))}
                  {clips
                    .filter((c) => c.trackId === track.id)
                    .map((clip) => (
                      <div
                        key={clip.id}
                        className="absolute top-2 flex h-10 items-center rounded-md px-1.5 text-[0.6rem] font-semibold text-white shadow-sm"
                        style={{
                          left: clip.start * beatWidth,
                          width: beatWidth * 1.5,
                          background: clip.color,
                        }}
                        title={clip.label}
                      >
                        {clip.label}
                      </div>
                    ))}
                  {/* playhead per row visual only once - draw on each for simplicity */}
                  <div
                    className="pointer-events-none absolute top-0 z-10 h-full w-0.5 bg-danger"
                    style={{ left: playhead * beatWidth }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card mb-3 p-3">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-sm font-semibold">Plugin rack / add clip</h3>
          <span className="text-xs text-ink-faint">to selected track start</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {KIND_META.map((k) => (
            <button
              key={k.kind}
              type="button"
              className="btn btn-sm btn-outline"
              onClick={() => addClip(tracks[0].id, k.kind)}
            >
              <Plus className="size-3" />
              {k.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="btn btn-ghost btn-sm mt-3"
          onClick={() =>
            setTracks((t) => [
              ...t,
              {
                id: `t${Date.now()}`,
                name: `Track ${t.length + 1}`,
                mute: false,
                solo: false,
                volume: 0.7,
              },
            ])
          }
        >
          <Plus className="size-3.5" /> Add track
        </button>
      </div>

      <button type="button" className="btn btn-primary w-full" onClick={exportArdour}>
        <Download className="size-4" /> Export Ardour session JSON
      </button>
      <p className="mt-2 text-center text-xs text-ink-faint">
        Privacy-first: playback is local Web Audio only
      </p>
    </div>
  )
}

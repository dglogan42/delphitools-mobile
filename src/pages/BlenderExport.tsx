import { useState } from 'react'
import { Check, Download, Package } from 'lucide-react'
import { AppHeader } from '../components/AppHeader'
import { downloadText } from '../lib/download'

const FORMATS = [
  { id: 'blend', label: '.blend (JSON scene stub)', ext: 'json', mime: 'application/json' },
  { id: 'fbx', label: 'FBX ASCII guide', ext: 'fbx.txt', mime: 'text/plain' },
  { id: 'glb', label: 'GLB manifest', ext: 'glb.json', mime: 'application/json' },
  { id: 'wav', label: 'Audio sidecar list', ext: 'audio.txt', mime: 'text/plain' },
] as const

const SOURCES = [
  { id: 'daw', label: 'DAW timeline' },
  { id: 'pixel', label: 'Pixel sprite' },
  { id: 'svg', label: 'SVG paths' },
  { id: 'wire', label: 'Wireframe mesh' },
] as const

export function BlenderExport() {
  const [format, setFormat] = useState<(typeof FORMATS)[number]['id']>('blend')
  const [sources, setSources] = useState<string[]>(['daw', 'svg'])
  const [includeAudio, setIncludeAudio] = useState(true)
  const [status, setStatus] = useState('')

  const toggleSource = (id: string) => {
    setSources((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  }

  const buildPayload = () => {
    const scene = {
      generator: 'delphitools-mobile',
      target: 'blender',
      format,
      includeAudio,
      sources,
      objects: sources.map((s, i) => ({
        name: s,
        location: [i * 2, 0, 0],
        rotation_euler: [0, 0, 0],
        scale: [1, 1, 1],
        notes:
          s === 'svg'
            ? 'Import SVG as curve, convert to mesh'
            : s === 'pixel'
              ? 'Import PNG as image plane / sprite sheet'
              : s === 'wire'
                ? 'Import OBJ/FBX wireframe'
                : 'Import audio markers as timeline empties',
      })),
      materials: [{ name: 'DelphiGreen', base_color: [0.24, 0.42, 0.31, 1] }],
      instructions: [
        '1. Open Blender → File → Import',
        '2. For JSON stub: run companion script or rebuild empties',
        '3. Parent audio empties to timeline if includeAudio',
      ],
    }

    if (format === 'fbx') {
      return `; delphitools FBX ASCII guide
; Sources: ${sources.join(', ')}
; Rebuild mesh in Blender or use File > Import > FBX after converting.
; Suggested object names:
${sources.map((s) => `;  - Delphi_${s}`).join('\n')}
`
    }
    if (format === 'wav') {
      return sources.map((s) => `audio/${s}_export.wav`).join('\n') + '\n'
    }
    return JSON.stringify(scene, null, 2)
  }

  const exportNow = () => {
    const fmt = FORMATS.find((f) => f.id === format)!
    const body = buildPayload()
    downloadText(`delphi-blender.${fmt.ext}`, body, fmt.mime)
    setStatus(`Exported delphi-blender.${fmt.ext}`)
  }

  return (
    <div className="page">
      <AppHeader
        title="Export to Blender"
        subtitle="One-tap scene package"
        backTo="/"
      />

      <div className="card mb-4 flex flex-col items-center gap-3 p-6 text-center">
        <div className="flex size-16 items-center justify-center rounded-3xl bg-green-glow text-green">
          <Package className="size-8" />
        </div>
        <div>
          <h2 className="font-semibold">Package for Blender</h2>
          <p className="mt-1 text-xs text-ink-muted">
            Bundle DAW / pixel / SVG / wireframe into import-ready files
          </p>
        </div>
      </div>

      <section className="mb-4">
        <h3 className="mb-2 text-sm font-semibold">Sources</h3>
        <div className="space-y-2">
          {SOURCES.map((s) => {
            const on = sources.includes(s.id)
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => toggleSource(s.id)}
                className={[
                  'card flex w-full items-center justify-between p-3 text-left',
                  on ? 'ring-2 ring-green' : '',
                ].join(' ')}
              >
                <span className="text-sm font-medium">{s.label}</span>
                <span
                  className={[
                    'flex size-6 items-center justify-center rounded-full',
                    on ? 'bg-green text-white' : 'bg-cream-dark text-ink-faint',
                  ].join(' ')}
                >
                  {on ? <Check className="size-3.5" /> : null}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      <section className="mb-4">
        <h3 className="mb-2 text-sm font-semibold">Format</h3>
        <div className="space-y-2">
          {FORMATS.map((f) => (
            <label
              key={f.id}
              className={[
                'card flex cursor-pointer items-center gap-3 p-3',
                format === f.id ? 'ring-2 ring-green' : '',
              ].join(' ')}
            >
              <input
                type="radio"
                name="format"
                checked={format === f.id}
                onChange={() => setFormat(f.id)}
                className="accent-green"
              />
              <span className="text-sm">{f.label}</span>
            </label>
          ))}
        </div>
      </section>

      <label className="card mb-4 flex items-center justify-between p-3 text-sm">
        Include audio track
        <input
          type="checkbox"
          checked={includeAudio}
          onChange={(e) => setIncludeAudio(e.target.checked)}
          className="size-4 accent-green"
        />
      </label>

      <button type="button" className="btn btn-primary w-full" onClick={exportNow}>
        <Download className="size-4" /> Export package
      </button>
      {status ? (
        <p className="mt-2 text-center text-xs text-ink-faint">{status}</p>
      ) : null}
    </div>
  )
}

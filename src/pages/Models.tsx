import { useMemo, useState } from 'react'
import {
  Box,
  Download,
  Layers2,
  Move3d,
  SquareStack,
  Upload,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { AppHeader } from '../components/AppHeader'
import { models2d, models3d, type Model2dPreset, type Model3dPreset } from '../data/models'
import { downloadBlob, downloadText } from '../lib/download'
import {
  get2dLayers,
  layersToPngBlob,
  layersToSheetJson,
  layersToSvg,
} from '../lib/models2d'
import {
  exportAvatarVrm,
  getStaticMesh,
  isAvatarPreset,
  meshToGlb,
  meshToObj,
  projectAvatar,
  projectMesh,
} from '../lib/models3d'
import {
  VROID_HUB_UPLOAD_URL,
  VROID_STUDIO_URL,
} from '../lib/vrm'

type Tab = '2d' | '3d'

export function Models() {
  const [tab, setTab] = useState<Tab>('2d')
  const [preset2d, setPreset2d] = useState<Model2dPreset>('hero-front')
  const [preset3d, setPreset3d] = useState<Model3dPreset>('humanoid')
  const [tint, setTint] = useState('#3d6b4f')
  const [transparentBg, setTransparentBg] = useState(false)
  const [hiddenLayers, setHiddenLayers] = useState<string[]>([])
  const [rotY, setRotY] = useState(0.7)
  const [rotX, setRotX] = useState(0.35)
  const [dragging, setDragging] = useState(false)
  const [last, setLast] = useState({ x: 0, y: 0 })
  const [status, setStatus] = useState('')
  const [height, setHeight] = useState(1.6)

  const layers = useMemo(() => {
    const all = get2dLayers(preset2d, tint)
    return all.filter((l) => !hiddenLayers.includes(l.id))
  }, [preset2d, tint, hiddenLayers])

  const allLayers = useMemo(() => get2dLayers(preset2d, tint), [preset2d, tint])

  const svgPreview = useMemo(
    () =>
      layersToSvg(layers, {
        size: 256,
        background: transparentBg ? null : '#f5f0e8',
      }),
    [layers, transparentBg],
  )

  const projected3d = useMemo(() => {
    if (isAvatarPreset(preset3d)) {
      return projectAvatar(preset3d, rotY, rotX, 48, height)
    }
    const mesh = getStaticMesh(preset3d)
    if (!mesh) return { edges: [], points: [] }
    return projectMesh(mesh, rotY, rotX, 48)
  }, [preset3d, rotY, rotX, height])

  const selected2d = models2d.find((m) => m.preset === preset2d)
  const selected3d = models3d.find((m) => m.preset === preset3d)

  const toggleLayer = (id: string) => {
    setHiddenLayers((h) =>
      h.includes(id) ? h.filter((x) => x !== id) : [...h, id],
    )
  }

  const export2dSvg = () => {
    const svg = layersToSvg(layers, {
      size: 512,
      background: transparentBg ? null : '#f5f0e8',
    })
    downloadText(`delphi-2d-${preset2d}.svg`, svg, 'image/svg+xml')
    setStatus(`Downloaded delphi-2d-${preset2d}.svg`)
  }

  const export2dPng = async () => {
    const blob = await layersToPngBlob(
      layers,
      512,
      transparentBg ? null : '#f5f0e8',
    )
    downloadBlob(`delphi-2d-${preset2d}.png`, blob)
    setStatus(`Downloaded delphi-2d-${preset2d}.png`)
  }

  const export2dSheet = () => {
    const json = layersToSheetJson(allLayers, selected2d?.name ?? preset2d)
    downloadText(
      `delphi-2d-${preset2d}.sheet.json`,
      JSON.stringify(json, null, 2),
      'application/json',
    )
    setStatus('Downloaded layered sheet JSON')
  }

  const export3dObj = () => {
    if (isAvatarPreset(preset3d)) {
      setStatus('Avatar: use VRM or open Wireframe for OBJ skeleton')
      return
    }
    const mesh = getStaticMesh(preset3d)!
    downloadText(`delphi-3d-${preset3d}.obj`, meshToObj(mesh), 'text/plain')
    setStatus(`Downloaded delphi-3d-${preset3d}.obj`)
  }

  const export3dGlb = () => {
    if (isAvatarPreset(preset3d)) {
      setStatus('Avatar: use Export VRM for skinned humanoid (or GLB via Blender)')
      return
    }
    const mesh = getStaticMesh(preset3d)!
    const blob = meshToGlb(mesh, tint)
    downloadBlob(`delphi-3d-${preset3d}.glb`, blob)
    setStatus(`Downloaded delphi-3d-${preset3d}.glb`)
  }

  const export3dVrm = () => {
    if (!isAvatarPreset(preset3d)) {
      setStatus('VRM is for humanoid / slim avatars only')
      return
    }
    const { blob, filename } = exportAvatarVrm(
      preset3d,
      { title: selected3d?.name ?? 'Avatar', author: 'delphitools', bodyColor: tint },
      height,
    )
    downloadBlob(filename, blob)
    setStatus(`Downloaded ${filename}`)
  }

  const exportVrmToHub = () => {
    export3dVrm()
    window.open(VROID_HUB_UPLOAD_URL, '_blank', 'noopener,noreferrer')
  }

  const onPointerDown = (e: React.PointerEvent) => {
    setDragging(true)
    setLast({ x: e.clientX, y: e.clientY })
    ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging) return
    setRotY((r) => r + (e.clientX - last.x) * 0.01)
    setRotX((r) =>
      Math.max(-1.2, Math.min(1.2, r + (e.clientY - last.y) * 0.01)),
    )
    setLast({ x: e.clientX, y: e.clientY })
  }
  const onPointerUp = () => setDragging(false)

  return (
    <div className="page page-full">
      <AppHeader
        title="2D / 3D Models"
        subtitle="Sprites · meshes · VRM avatars"
        backTo="/"
      />

      <div className="mb-4 grid grid-cols-2 gap-2 rounded-2xl bg-cream-dark p-1">
        <button
          type="button"
          onClick={() => setTab('2d')}
          className={[
            'flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-colors',
            tab === '2d' ? 'bg-card text-green shadow-sm' : 'text-ink-muted',
          ].join(' ')}
        >
          <Layers2 className="size-4" /> 2D
        </button>
        <button
          type="button"
          onClick={() => setTab('3d')}
          className={[
            'flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-colors',
            tab === '3d' ? 'bg-card text-green shadow-sm' : 'text-ink-muted',
          ].join(' ')}
        >
          <Box className="size-4" /> 3D
        </button>
      </div>

      {tab === '2d' ? (
        <>
          <div className="mb-3 flex gap-2 overflow-x-auto scrollbar-none pb-1">
            {models2d.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setPreset2d(m.preset as Model2dPreset)
                  setHiddenLayers([])
                }}
                className={[
                  'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold',
                  preset2d === m.preset
                    ? 'bg-green text-white'
                    : 'bg-cream-dark text-ink-muted',
                ].join(' ')}
              >
                {m.name}
              </button>
            ))}
          </div>

          <div className="card mb-3 overflow-hidden">
            <div
              className="flex aspect-square items-center justify-center p-4"
              style={{
                background: transparentBg
                  ? 'repeating-conic-gradient(#e0d8c8 0% 25%, #f5f0e8 0% 50%) 50% / 16px 16px'
                  : 'var(--color-cream-dark)',
              }}
              dangerouslySetInnerHTML={{
                __html: svgPreview.replace(
                  /<\?xml[^>]*>/,
                  '',
                ),
              }}
            />
          </div>

          <p className="mb-2 text-xs text-ink-muted">
            {selected2d?.description}
          </p>
          <div className="mb-3 flex flex-wrap gap-1.5">
            {selected2d?.formats.map((f) => (
              <span key={f} className="chip chip-muted">
                {f}
              </span>
            ))}
          </div>

          <div className="card mb-3 space-y-3 p-3">
            <label className="block text-xs text-ink-muted">
              Tint (body)
              <input
                type="color"
                value={tint}
                onChange={(e) => setTint(e.target.value)}
                className="mt-1 h-10 w-full cursor-pointer rounded-lg border border-border"
              />
            </label>
            <label className="flex items-center justify-between text-sm">
              Transparent background
              <input
                type="checkbox"
                checked={transparentBg}
                onChange={(e) => setTransparentBg(e.target.checked)}
                className="size-4 accent-green"
              />
            </label>
            <div>
              <div className="mb-1.5 text-xs font-semibold text-ink-muted">
                Layers
              </div>
              <div className="flex flex-wrap gap-2">
                {allLayers.map((l) => {
                  const on = !hiddenLayers.includes(l.id)
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => toggleLayer(l.id)}
                      className={[
                        'btn btn-sm',
                        on ? 'btn-primary' : 'btn-outline opacity-60',
                      ].join(' ')}
                    >
                      {l.name}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button type="button" className="btn btn-primary" onClick={export2dPng}>
              <Download className="size-4" /> PNG
            </button>
            <button type="button" className="btn btn-ghost" onClick={export2dSvg}>
              <Download className="size-4" /> SVG
            </button>
            <button
              type="button"
              className="btn btn-outline col-span-2"
              onClick={export2dSheet}
            >
              <SquareStack className="size-4" /> Layer sheet JSON
            </button>
            <Link to="/pixel" className="btn btn-outline col-span-2">
              Open Pixel Studio
            </Link>
            <Link to="/svg" className="btn btn-outline col-span-2">
              Open SVG AI Editor
            </Link>
          </div>
        </>
      ) : (
        <>
          <div className="mb-3 flex gap-2 overflow-x-auto scrollbar-none pb-1">
            {models3d.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setPreset3d(m.preset as Model3dPreset)}
                className={[
                  'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold',
                  preset3d === m.preset
                    ? 'bg-green text-white'
                    : 'bg-cream-dark text-ink-muted',
                ].join(' ')}
              >
                {m.name}
              </button>
            ))}
          </div>

          <div
            className="card mb-3 touch-none overflow-hidden"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            <svg viewBox="0 0 200 200" className="h-72 w-full bg-cream-dark/40">
              <defs>
                <pattern
                  id="mgrid"
                  width="10"
                  height="10"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 10 0 L 0 0 0 10"
                    fill="none"
                    stroke="#e0d8c8"
                    strokeWidth="0.5"
                  />
                </pattern>
              </defs>
              <rect width="200" height="200" fill="url(#mgrid)" />
              {projected3d.edges.map((e, i) => (
                <line
                  key={i}
                  x1={e[0]}
                  y1={e[1]}
                  x2={e[2]}
                  y2={e[3]}
                  stroke={tint}
                  strokeWidth={1.8}
                  strokeLinecap="round"
                />
              ))}
              {projected3d.points.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r={2.2} fill={tint} />
              ))}
            </svg>
            <div className="flex items-center justify-center gap-2 border-t border-border px-3 py-2 text-xs text-ink-muted">
              <Move3d className="size-3.5" /> Drag to orbit
            </div>
          </div>

          <p className="mb-2 text-xs text-ink-muted">
            {selected3d?.description}
          </p>
          <div className="mb-3 flex flex-wrap gap-1.5">
            {selected3d?.formats.map((f) => (
              <span key={f} className="chip chip-muted">
                {f}
              </span>
            ))}
          </div>

          <div className="card mb-3 space-y-3 p-3">
            <label className="block text-xs text-ink-muted">
              Material / wire color
              <input
                type="color"
                value={tint}
                onChange={(e) => setTint(e.target.value)}
                className="mt-1 h-10 w-full cursor-pointer rounded-lg border border-border"
              />
            </label>
            {isAvatarPreset(preset3d) ? (
              <label className="block text-xs text-ink-muted">
                Height ({height.toFixed(2)} m)
                <input
                  type="range"
                  min={1.2}
                  max={2}
                  step={0.01}
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="mt-1 w-full accent-green"
                />
              </label>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-2">
            {isAvatarPreset(preset3d) ? (
              <>
                <button
                  type="button"
                  className="btn btn-primary col-span-2"
                  onClick={export3dVrm}
                >
                  <Download className="size-4" /> Export VRM
                </button>
                <button
                  type="button"
                  className="btn btn-outline col-span-2"
                  onClick={exportVrmToHub}
                >
                  <Upload className="size-4" /> VRM → VRoid Hub
                </button>
                <a
                  href={VROID_STUDIO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost col-span-2"
                >
                  VRoid Studio
                </a>
                <Link to="/export/vrm" className="btn btn-outline col-span-2">
                  Full VRM options
                </Link>
              </>
            ) : (
              <>
                <button type="button" className="btn btn-primary" onClick={export3dObj}>
                  <Download className="size-4" /> OBJ
                </button>
                <button type="button" className="btn btn-ghost" onClick={export3dGlb}>
                  <Download className="size-4" /> GLB
                </button>
              </>
            )}
            <Link to="/unity" className="btn btn-outline col-span-2">
              Wireframe editor
            </Link>
            <Link to="/export/blender" className="btn btn-outline col-span-2">
              Blender export package
            </Link>
          </div>
        </>
      )}

      {status ? (
        <p className="mt-3 text-center text-xs text-ink-faint">{status}</p>
      ) : null}
    </div>
  )
}

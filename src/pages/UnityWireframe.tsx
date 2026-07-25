import { useMemo, useState } from 'react'
import { Download, ExternalLink, Move3d, RotateCcw, Upload } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AppHeader } from '../components/AppHeader'
import { downloadBlob, downloadText } from '../lib/download'
import {
  VROID_HUB_UPLOAD_URL,
  VROID_STUDIO_URL,
  buildVrmBlob,
  safeVrmFilename,
  type VrmBodyPreset,
} from '../lib/vrm'

type MeshKind = 'box' | 'pyramid' | 'character' | 'prop'

interface Vec3 {
  x: number
  y: number
  z: number
}

const meshes: Record<MeshKind, { verts: Vec3[]; edges: [number, number][] }> = {
  box: {
    verts: [
      { x: -1, y: -1, z: -1 },
      { x: 1, y: -1, z: -1 },
      { x: 1, y: 1, z: -1 },
      { x: -1, y: 1, z: -1 },
      { x: -1, y: -1, z: 1 },
      { x: 1, y: -1, z: 1 },
      { x: 1, y: 1, z: 1 },
      { x: -1, y: 1, z: 1 },
    ],
    edges: [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ],
  },
  pyramid: {
    verts: [
      { x: -1, y: -1, z: -1 },
      { x: 1, y: -1, z: -1 },
      { x: 1, y: -1, z: 1 },
      { x: -1, y: -1, z: 1 },
      { x: 0, y: 1.2, z: 0 },
    ],
    edges: [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [0, 4], [1, 4], [2, 4], [3, 4],
    ],
  },
  character: {
    verts: [
      { x: 0, y: 1.4, z: 0 }, // head
      { x: 0, y: 1.0, z: 0 }, // neck
      { x: 0, y: 0.4, z: 0 }, // pelvis
      { x: -0.5, y: 0.9, z: 0 },
      { x: 0.5, y: 0.9, z: 0 },
      { x: -0.7, y: 0.4, z: 0 },
      { x: 0.7, y: 0.4, z: 0 },
      { x: -0.25, y: -0.3, z: 0 },
      { x: 0.25, y: -0.3, z: 0 },
      { x: -0.3, y: -1, z: 0 },
      { x: 0.3, y: -1, z: 0 },
    ],
    edges: [
      [0, 1], [1, 2], [1, 3], [1, 4], [3, 5], [4, 6],
      [2, 7], [2, 8], [7, 9], [8, 10],
    ],
  },
  prop: {
    verts: [
      { x: -0.6, y: -1, z: -0.3 },
      { x: 0.6, y: -1, z: -0.3 },
      { x: 0.6, y: -1, z: 0.3 },
      { x: -0.6, y: -1, z: 0.3 },
      { x: -0.4, y: 0.2, z: -0.2 },
      { x: 0.4, y: 0.2, z: -0.2 },
      { x: 0.4, y: 0.2, z: 0.2 },
      { x: -0.4, y: 0.2, z: 0.2 },
      { x: 0, y: 1, z: 0 },
    ],
    edges: [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
      [4, 8], [5, 8], [6, 8], [7, 8],
    ],
  },
}

function project(v: Vec3, rotY: number, rotX: number, scale: number) {
  const cy = Math.cos(rotY)
  const sy = Math.sin(rotY)
  const cx = Math.cos(rotX)
  const sx = Math.sin(rotX)
  let x = v.x
  let y = v.y
  let z = v.z
  // rot Y
  const x1 = x * cy + z * sy
  const z1 = -x * sy + z * cy
  // rot X
  const y2 = y * cx - z1 * sx
  const z2 = y * sx + z1 * cx
  const f = 2.8 / (3.5 + z2)
  return { x: 100 + x1 * scale * f, y: 100 - y2 * scale * f, z: z2 }
}

export function UnityWireframe() {
  const [mesh, setMesh] = useState<MeshKind>('character')
  const [rotY, setRotY] = useState(0.6)
  const [rotX, setRotX] = useState(0.35)
  const [scale, setScale] = useState(42)
  const [color, setColor] = useState('#3d6b4f')
  const [dragging, setDragging] = useState(false)
  const [last, setLast] = useState({ x: 0, y: 0 })
  const [status, setStatus] = useState('')

  const projected = useMemo(() => {
    const m = meshes[mesh]
    return m.verts.map((v) => project(v, rotY, rotX, scale))
  }, [mesh, rotY, rotX, scale])

  const onPointerDown = (e: React.PointerEvent) => {
    setDragging(true)
    setLast({ x: e.clientX, y: e.clientY })
    ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging) return
    const dx = e.clientX - last.x
    const dy = e.clientY - last.y
    setLast({ x: e.clientX, y: e.clientY })
    setRotY((r) => r + dx * 0.01)
    setRotX((r) => Math.max(-1.2, Math.min(1.2, r + dy * 0.01)))
  }
  const onPointerUp = () => setDragging(false)

  const exportObj = () => {
    const m = meshes[mesh]
    const lines = [
      '# delphitools wireframe',
      `o Delphi_${mesh}`,
      ...m.verts.map((v) => `v ${v.x} ${v.y} ${v.z}`),
      ...m.edges.map(([a, b]) => `l ${a + 1} ${b + 1}`),
    ]
    downloadText(`delphi-${mesh}.obj`, lines.join('\n'), 'text/plain')
    setStatus(`Downloaded delphi-${mesh}.obj`)
  }

  const exportUnity = () => {
    const m = meshes[mesh]
    const packageJson = {
      format: 'delphitools-unity-package-manifest',
      version: 1,
      mesh,
      color,
      vertices: m.verts,
      edges: m.edges,
      suggestedImport: [
        'Create empty GameObject',
        'Attach LineRenderer or custom wireframe mesh',
        'Or convert OBJ → FBX via Blender intermediate',
      ],
      materials: [{ name: 'WireGreen', color }],
    }
    downloadText(
      `delphi-${mesh}.unity.json`,
      JSON.stringify(packageJson, null, 2),
      'application/json',
    )
    setStatus(`Downloaded delphi-${mesh}.unity.json`)
  }

  const meshToPreset = (): VrmBodyPreset => {
    if (mesh === 'character') return 'character'
    if (mesh === 'box') return 'box'
    return 'slim'
  }

  const exportVrm = () => {
    const blob = buildVrmBlob({
      preset: meshToPreset(),
      height: 1.4 + (scale - 20) / 100,
      meta: {
        title: `Delphi ${mesh}`,
        author: 'delphitools',
        bodyColor: color,
        reference: 'wireframe-editor',
      },
    })
    const name = safeVrmFilename(`delphi-${mesh}`)
    downloadBlob(name, blob)
    setStatus(`Downloaded ${name} — open in VRoid Studio or upload to Hub`)
  }

  const exportVrmAndHub = () => {
    exportVrm()
    window.open(VROID_HUB_UPLOAD_URL, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="page page-full">
      <AppHeader
        title="Wireframe → Unity"
        subtitle="Drag to orbit · export FBX/OBJ"
        backTo="/"
      />

      <div
        className="card mb-3 touch-none overflow-hidden"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <svg viewBox="0 0 200 200" className="h-72 w-full bg-cream-dark/40">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#e0d8c8" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="200" height="200" fill="url(#grid)" />
          {meshes[mesh].edges.map(([a, b], i) => (
            <line
              key={i}
              x1={projected[a].x}
              y1={projected[a].y}
              x2={projected[b].x}
              y2={projected[b].y}
              stroke={color}
              strokeWidth={1.6}
              strokeLinecap="round"
            />
          ))}
          {projected.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={2.4} fill={color} />
          ))}
        </svg>
        <div className="flex items-center justify-center gap-2 border-t border-border px-3 py-2 text-xs text-ink-muted">
          <Move3d className="size-3.5" /> Drag canvas to rotate
        </div>
      </div>

      <div className="mb-3 flex flex-wrap gap-2">
        {(Object.keys(meshes) as MeshKind[]).map((id) => (
          <button
            key={id}
            type="button"
            className={['btn btn-sm', mesh === id ? 'btn-primary' : 'btn-outline'].join(' ')}
            onClick={() => setMesh(id)}
          >
            {id}
          </button>
        ))}
      </div>

      <div className="card mb-3 space-y-3 p-3">
        <label className="block text-xs text-ink-muted">
          Scale
          <input
            type="range"
            min={20}
            max={70}
            value={scale}
            onChange={(e) => setScale(Number(e.target.value))}
            className="mt-1 w-full accent-green"
          />
        </label>
        <label className="block text-xs text-ink-muted">
          Wire color
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="mt-1 h-10 w-full cursor-pointer rounded-lg border border-border"
          />
        </label>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => {
            setRotX(0.35)
            setRotY(0.6)
            setScale(42)
          }}
        >
          <RotateCcw className="size-3.5" /> Reset view
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button type="button" className="btn btn-primary" onClick={exportObj}>
          <Download className="size-4" /> OBJ
        </button>
        <button type="button" className="btn btn-ghost" onClick={exportUnity}>
          <Download className="size-4" /> Unity JSON
        </button>
        <button type="button" className="btn btn-primary col-span-2" onClick={exportVrm}>
          <Download className="size-4" /> Export VRM
        </button>
        <button type="button" className="btn btn-outline col-span-2" onClick={exportVrmAndHub}>
          <Upload className="size-4" /> VRM + open VRoid Hub
        </button>
        <a
          href={VROID_STUDIO_URL}
          target="_blank"
          rel="noreferrer"
          className="btn btn-ghost col-span-2"
        >
          <ExternalLink className="size-4" /> VRoid Studio
        </a>
        <Link to="/export/vrm" className="btn btn-outline col-span-2">
          Full VRM / VRoid export page
        </Link>
      </div>
      {status ? (
        <p className="mt-2 text-center text-xs text-ink-faint">{status}</p>
      ) : null}
    </div>
  )
}

import { useMemo, useState } from 'react'
import {
  Download,
  ExternalLink,
  Share2,
  Upload,
  UserRound,
} from 'lucide-react'
import { AppHeader } from '../components/AppHeader'
import { downloadBlob } from '../lib/download'
import {
  VROID_HUB_UPLOAD_URL,
  VROID_IMPORT_STEPS,
  VROID_STUDIO_URL,
  buildVrmBlob,
  safeVrmFilename,
  type VrmBodyPreset,
} from '../lib/vrm'

export function VrmExport() {
  const [title, setTitle] = useState('Delphi Avatar')
  const [author, setAuthor] = useState('delphitools')
  const [bodyColor, setBodyColor] = useState('#3d6b4f')
  const [preset, setPreset] = useState<VrmBodyPreset>('character')
  const [height, setHeight] = useState(1.6)
  const [license, setLicense] = useState<'Redistribution_Prohibited' | 'CC0' | 'CC_BY'>(
    'Redistribution_Prohibited',
  )
  const [status, setStatus] = useState('')
  const [lastBlob, setLastBlob] = useState<Blob | null>(null)
  const [lastName, setLastName] = useState('')

  const filename = useMemo(() => safeVrmFilename(title), [title])

  const build = () => {
    const blob = buildVrmBlob({
      preset,
      height,
      meta: {
        title,
        author,
        bodyColor,
        licenseName: license,
        allowedUserName: 'OnlyAuthor',
        violentUssageName: 'Disallow',
        sexualUssageName: 'Disallow',
        commercialUssageName: 'Disallow',
        reference: 'delphitools-mobile',
      },
    })
    setLastBlob(blob)
    setLastName(filename)
    return blob
  }

  const exportVrm = () => {
    const blob = build()
    downloadBlob(filename, blob)
    setStatus(`Downloaded ${filename} (${(blob.size / 1024).toFixed(1)} KB)`)
  }

  const shareToDevice = async () => {
    const blob = lastBlob ?? build()
    const file = new File([blob], lastName || filename, {
      type: 'model/gltf-binary',
    })
    try {
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: title,
          text: 'VRM avatar for VRoid Studio',
        })
        setStatus('Shared via system share sheet — pick Files / VRoid if listed')
        return
      }
    } catch {
      /* user cancelled */
    }
    downloadBlob(lastName || filename, blob)
    setStatus('Share not available — file downloaded instead')
  }

  const openVroidHub = () => {
    // Ensure user has a local file first
    if (!lastBlob) {
      const blob = build()
      downloadBlob(filename, blob)
      setStatus(`Downloaded ${filename} — upload it on VRoid Hub`)
    }
    window.open(VROID_HUB_UPLOAD_URL, '_blank', 'noopener,noreferrer')
  }

  const openVroidStudio = () => {
    if (!lastBlob) {
      const blob = build()
      downloadBlob(filename, blob)
      setStatus(`Downloaded ${filename} — import it in VRoid Studio`)
    }
    window.open(VROID_STUDIO_URL, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="page">
      <AppHeader
        title="VRM → VRoid"
        subtitle="Export avatar · open in Studio / Hub"
        backTo="/"
      />

      <div className="card mb-4 flex flex-col items-center gap-3 p-5 text-center">
        <div className="flex size-16 items-center justify-center rounded-3xl bg-green-glow text-green">
          <UserRound className="size-8" />
        </div>
        <div>
          <h2 className="font-semibold">VRM 0.0 humanoid</h2>
          <p className="mt-1 text-xs text-ink-muted">
            Local .vrm for UniVRM, VRoid Studio import, and VRoid Hub upload
          </p>
        </div>
      </div>

      <section className="card mb-3 space-y-3 p-3">
        <label className="block text-xs text-ink-muted">
          Avatar title
          <input
            className="input mt-1"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        <label className="block text-xs text-ink-muted">
          Author
          <input
            className="input mt-1"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </label>
        <label className="block text-xs text-ink-muted">
          Body color
          <input
            type="color"
            className="mt-1 h-10 w-full cursor-pointer rounded-lg border border-border bg-card"
            value={bodyColor}
            onChange={(e) => setBodyColor(e.target.value)}
          />
        </label>
        <label className="block text-xs text-ink-muted">
          Height ({height.toFixed(2)} m)
          <input
            type="range"
            min={1.2}
            max={2.0}
            step={0.01}
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
            className="mt-1 w-full accent-green"
          />
        </label>
        <div>
          <div className="mb-1.5 text-xs text-ink-muted">Body preset</div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['character', 'Character'],
                ['slim', 'Slim'],
                ['box', 'Boxy'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={[
                  'btn btn-sm',
                  preset === id ? 'btn-primary' : 'btn-outline',
                ].join(' ')}
                onClick={() => setPreset(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <label className="block text-xs text-ink-muted">
          License (VRM meta)
          <select
            className="input mt-1"
            value={license}
            onChange={(e) =>
              setLicense(e.target.value as typeof license)
            }
          >
            <option value="Redistribution_Prohibited">Redistribution prohibited</option>
            <option value="CC0">CC0</option>
            <option value="CC_BY">CC BY</option>
          </select>
        </label>
      </section>

      <VrmPreview preset={preset} color={bodyColor} height={height} />

      <div className="mb-3 grid grid-cols-1 gap-2">
        <button type="button" className="btn btn-primary w-full" onClick={exportVrm}>
          <Download className="size-4" /> Export .vrm
        </button>
        <button type="button" className="btn btn-ghost w-full" onClick={shareToDevice}>
          <Share2 className="size-4" /> Share / send to Files
        </button>
        <button type="button" className="btn btn-outline w-full" onClick={openVroidStudio}>
          <ExternalLink className="size-4" /> Open VRoid Studio site
        </button>
        <button type="button" className="btn btn-outline w-full" onClick={openVroidHub}>
          <Upload className="size-4" /> Upload to VRoid Hub
        </button>
      </div>

      {status ? (
        <p className="mb-3 text-center text-xs text-ink-faint">{status}</p>
      ) : null}

      <section className="card p-4">
        <h3 className="mb-2 text-sm font-semibold">Import into VRoid Studio</h3>
        <ol className="list-decimal space-y-2 pl-4 text-xs leading-relaxed text-ink-muted">
          {VROID_IMPORT_STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="mt-3 text-[0.7rem] text-ink-faint">
          Note: VRoid Studio is a desktop app — browsers cannot push files into it
          directly. Export .vrm here, then open/import the file in Studio or upload on
          VRoid Hub while signed in.
        </p>
      </section>
    </div>
  )
}

function VrmPreview({
  preset,
  color,
  height,
}: {
  preset: VrmBodyPreset
  color: string
  height: number
}) {
  // Simple 2D silhouette that reacts to preset / height
  const w = preset === 'slim' ? 28 : preset === 'box' ? 42 : 34
  const h = 40 + (height - 1.2) * 40

  return (
    <div className="card mb-3 flex items-end justify-center bg-cream-dark/40 p-4" style={{ height: 180 }}>
      <svg viewBox="0 0 100 100" className="h-full w-auto">
        {/* head */}
        <circle cx="50" cy={100 - h + 8} r="8" fill={color} opacity={0.95} />
        {/* torso */}
        <rect
          x={50 - w / 2}
          y={100 - h + 16}
          width={w}
          height={h * 0.35}
          rx={w * 0.2}
          fill={color}
        />
        {/* arms */}
        <rect
          x={50 - w / 2 - 10}
          y={100 - h + 20}
          width={8}
          height={h * 0.28}
          rx={3}
          fill={color}
          opacity={0.85}
        />
        <rect
          x={50 + w / 2 + 2}
          y={100 - h + 20}
          width={8}
          height={h * 0.28}
          rx={3}
          fill={color}
          opacity={0.85}
        />
        {/* legs */}
        <rect
          x={50 - w * 0.28}
          y={100 - h + 16 + h * 0.35}
          width={w * 0.22}
          height={h * 0.4}
          rx={3}
          fill={color}
          opacity={0.9}
        />
        <rect
          x={50 + w * 0.06}
          y={100 - h + 16 + h * 0.35}
          width={w * 0.22}
          height={h * 0.4}
          rx={3}
          fill={color}
          opacity={0.9}
        />
      </svg>
    </div>
  )
}

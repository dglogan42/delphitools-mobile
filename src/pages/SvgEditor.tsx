import { useMemo, useState } from 'react'
import {
  Download,
  Play,
  RotateCcw,
  Sparkles,
  Square,
  Circle,
  Triangle,
} from 'lucide-react'
import { AppHeader } from '../components/AppHeader'
import { downloadText } from '../lib/download'

type ShapeKind = 'blob' | 'star' | 'wave' | 'hex' | 'leaf'

const presets: Record<ShapeKind, string> = {
  blob: 'M60,30 C90,10 120,40 110,80 C100,120 50,130 30,90 C10,50 30,50 60,30 Z',
  star: 'M80,15 L95,55 L140,55 L105,80 L118,120 L80,95 L42,120 L55,80 L20,55 L65,55 Z',
  wave: 'M10,80 C30,40 50,120 70,80 S110,40 130,80 S170,120 190,80',
  hex: 'M80,20 L130,50 L130,110 L80,140 L30,110 L30,50 Z',
  leaf: 'M80,20 C120,40 130,100 80,140 C30,100 40,40 80,20 Z',
}

const aiRecipes: { match: RegExp; shape: ShapeKind; label: string; color: string }[] = [
  { match: /star|spark/i, shape: 'star', label: 'Star', color: '#c9a227' },
  { match: /wave|water|ocean/i, shape: 'wave', label: 'Wave', color: '#3d7a9a' },
  { match: /hex|honey|geo/i, shape: 'hex', label: 'Hex', color: '#5a8f6a' },
  { match: /leaf|plant|nature/i, shape: 'leaf', label: 'Leaf', color: '#3d6b4f' },
  { match: /blob|organic|soft/i, shape: 'blob', label: 'Blob', color: '#6b5a8f' },
]

export function SvgEditor() {
  const [prompt, setPrompt] = useState('soft organic blob with gentle curves')
  const [shape, setShape] = useState<ShapeKind>('blob')
  const [fill, setFill] = useState('#3d6b4f')
  const [stroke, setStroke] = useState('#1c1914')
  const [strokeWidth, setStrokeWidth] = useState(2)
  const [animate, setAnimate] = useState(true)
  const [status, setStatus] = useState('Ready — describe a shape')

  const path = presets[shape]

  const svgMarkup = useMemo(() => {
    const anim = animate
      ? `<animate attributeName="d" values="${presets.blob};${presets.star};${presets.leaf};${presets.blob}" dur="4s" repeatCount="indefinite"/>`
      : ''
    const isStrokeOnly = shape === 'wave'
    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="512" height="512">
  <rect width="160" height="160" fill="#f5f0e8"/>
  <path d="${path}" fill="${isStrokeOnly ? 'none' : fill}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">
    ${anim}
  </path>
</svg>`
  }, [path, fill, stroke, strokeWidth, animate, shape])

  const runAi = () => {
    const recipe =
      aiRecipes.find((r) => r.match.test(prompt)) ??
      aiRecipes[Math.floor(Math.random() * aiRecipes.length)]
    setShape(recipe.shape)
    setFill(recipe.color)
    setStatus(`AI applied: ${recipe.label} · “${prompt.slice(0, 40)}${prompt.length > 40 ? '…' : ''}”`)
  }

  const exportSvg = () => {
    downloadText('delphi-shape.svg', svgMarkup, 'image/svg+xml')
    setStatus('Downloaded delphi-shape.svg')
  }

  return (
    <div className="page page-full">
      <AppHeader
        title="SVG Editor"
        subtitle="AI assist · morph · export"
        backTo="/"
      />

      <div className="card mb-3 overflow-hidden">
        <div className="canvas-grid flex aspect-square items-center justify-center bg-cream-dark/40 p-4">
          <svg viewBox="0 0 160 160" className="h-full w-full max-h-72">
            {shape === 'wave' ? (
              <path
                d={path}
                fill="none"
                stroke={stroke}
                strokeWidth={strokeWidth + 1}
                strokeLinecap="round"
              >
                {animate ? (
                  <animate
                    attributeName="d"
                    values={`${presets.wave};M10,80 C30,120 50,40 70,80 S110,120 130,80 S170,40 190,80;${presets.wave}`}
                    dur="3s"
                    repeatCount="indefinite"
                  />
                ) : null}
              </path>
            ) : (
              <path
                d={path}
                fill={fill}
                stroke={stroke}
                strokeWidth={strokeWidth}
                strokeLinejoin="round"
              >
                {animate ? (
                  <animate
                    attributeName="d"
                    values={`${presets.blob};${presets.star};${presets.leaf};${presets.blob}`}
                    dur="4s"
                    repeatCount="indefinite"
                  />
                ) : null}
              </path>
            )}
          </svg>
        </div>
      </div>

      <div className="mb-3 flex gap-2">
        <input
          className="input flex-1"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="AI prompt: star, wave, leaf…"
          onKeyDown={(e) => e.key === 'Enter' && runAi()}
        />
        <button type="button" className="btn btn-primary" onClick={runAi}>
          <Sparkles className="size-4" />
          AI
        </button>
      </div>

      <div className="mb-3 flex flex-wrap gap-2">
        {(
          [
            ['blob', Square],
            ['star', Sparkles],
            ['wave', Play],
            ['hex', Triangle],
            ['leaf', Circle],
          ] as const
        ).map(([id, Icon]) => (
          <button
            key={id}
            type="button"
            onClick={() => setShape(id)}
            className={[
              'btn btn-sm',
              shape === id ? 'btn-primary' : 'btn-outline',
            ].join(' ')}
          >
            <Icon className="size-3.5" />
            {id}
          </button>
        ))}
      </div>

      <div className="card mb-3 grid grid-cols-2 gap-3 p-3">
        <label className="text-xs text-ink-muted">
          Fill
          <input
            type="color"
            className="mt-1 h-10 w-full cursor-pointer rounded-lg border border-border bg-card"
            value={fill}
            onChange={(e) => setFill(e.target.value)}
          />
        </label>
        <label className="text-xs text-ink-muted">
          Stroke
          <input
            type="color"
            className="mt-1 h-10 w-full cursor-pointer rounded-lg border border-border bg-card"
            value={stroke}
            onChange={(e) => setStroke(e.target.value)}
          />
        </label>
        <label className="col-span-2 text-xs text-ink-muted">
          Stroke width: {strokeWidth}
          <input
            type="range"
            min={0}
            max={8}
            value={strokeWidth}
            onChange={(e) => setStrokeWidth(Number(e.target.value))}
            className="mt-1 w-full accent-green"
          />
        </label>
        <label className="col-span-2 flex items-center justify-between text-sm">
          <span>Morph animation</span>
          <input
            type="checkbox"
            checked={animate}
            onChange={(e) => setAnimate(e.target.checked)}
            className="size-4 accent-green"
          />
        </label>
      </div>

      <div className="flex gap-2">
        <button type="button" className="btn btn-primary flex-1" onClick={exportSvg}>
          <Download className="size-4" />
          Export SVG
        </button>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => {
            setShape('blob')
            setFill('#3d6b4f')
            setStroke('#1c1914')
            setStrokeWidth(2)
            setStatus('Reset to defaults')
          }}
        >
          <RotateCcw className="size-4" />
        </button>
      </div>
      <p className="mt-2 text-center text-xs text-ink-faint">{status}</p>
    </div>
  )
}

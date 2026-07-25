import { useCallback, useEffect, useRef, useState } from 'react'
import { Download, Eraser, Paintbrush, Trash2 } from 'lucide-react'
import { AppHeader } from '../components/AppHeader'
import { downloadDataUrl } from '../lib/download'

const SIZE = 32
const PALETTE = [
  '#1c1914',
  '#3d6b4f',
  '#5a8f6a',
  '#c9a227',
  '#b54a3c',
  '#3d7a9a',
  '#f5f0e8',
  '#ffffff',
  'transparent',
]

export function PixelEditor() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [color, setColor] = useState(PALETTE[1])
  const [tool, setTool] = useState<'draw' | 'erase'>('draw')
  const [pixels, setPixels] = useState<string[]>(() =>
    Array(SIZE * SIZE).fill('transparent'),
  )
  const drawing = useRef(false)

  const paint = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const scale = canvas.width / SIZE
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    // checkerboard for transparency
    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        const i = y * SIZE + x
        const px = pixels[i]
        if (px === 'transparent') {
          ctx.fillStyle = (x + y) % 2 === 0 ? '#ebe4d6' : '#ddd4c2'
          ctx.fillRect(x * scale, y * scale, scale, scale)
        } else {
          ctx.fillStyle = px
          ctx.fillRect(x * scale, y * scale, scale, scale)
        }
      }
    }
  }, [pixels])

  useEffect(() => {
    paint()
  }, [paint])

  const setPixelAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const x = Math.floor(((clientX - rect.left) / rect.width) * SIZE)
    const y = Math.floor(((clientY - rect.top) / rect.height) * SIZE)
    if (x < 0 || y < 0 || x >= SIZE || y >= SIZE) return
    const i = y * SIZE + x
    const next = tool === 'erase' ? 'transparent' : color
    setPixels((prev) => {
      if (prev[i] === next) return prev
      const copy = prev.slice()
      copy[i] = next
      return copy
    })
  }

  const onPointer = (e: React.PointerEvent) => {
    e.preventDefault()
    drawing.current = true
    ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
    setPixelAt(e.clientX, e.clientY)
  }

  const onMove = (e: React.PointerEvent) => {
    if (!drawing.current) return
    setPixelAt(e.clientX, e.clientY)
  }

  const end = () => {
    drawing.current = false
  }

  const exportPng = () => {
    const off = document.createElement('canvas')
    off.width = SIZE
    off.height = SIZE
    const ctx = off.getContext('2d')!
    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        const px = pixels[y * SIZE + x]
        if (px === 'transparent') continue
        ctx.fillStyle = px
        ctx.fillRect(x, y, 1, 1)
      }
    }
    downloadDataUrl('delphi-pixel.png', off.toDataURL('image/png'))
  }

  const stampHero = () => {
    // simple RPG-ish sprite
    const next = Array(SIZE * SIZE).fill('transparent') as string[]
    const put = (x: number, y: number, c: string) => {
      if (x >= 0 && y >= 0 && x < SIZE && y < SIZE) next[y * SIZE + x] = c
    }
    // body
    for (let y = 12; y < 24; y++) for (let x = 11; x < 21; x++) put(x, y, '#3d6b4f')
    // head
    for (let y = 6; y < 13; y++) for (let x = 12; x < 20; x++) put(x, y, '#c9a227')
    // eyes
    put(14, 9, '#1c1914')
    put(17, 9, '#1c1914')
    // legs
    for (let y = 24; y < 29; y++) {
      put(13, y, '#1c1914')
      put(18, y, '#1c1914')
    }
    // sword
    for (let y = 10; y < 26; y++) put(22, y, '#9aa3ad')
    put(22, 9, '#c9a227')
    setPixels(next)
  }

  return (
    <div className="page page-full">
      <AppHeader title="Pixel Studio" subtitle="32×32 RPG canvas" backTo="/" />

      <div className="card mb-3 overflow-hidden p-2">
        <canvas
          ref={canvasRef}
          width={320}
          height={320}
          className="pixel-canvas mx-auto block w-full max-w-[360px] rounded-xl border border-border"
          onPointerDown={onPointer}
          onPointerMove={onMove}
          onPointerUp={end}
          onPointerCancel={end}
          onPointerLeave={end}
        />
      </div>

      <div className="mb-3 flex flex-wrap gap-2">
        {PALETTE.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => {
              setColor(c === 'transparent' ? color : c)
              setTool(c === 'transparent' ? 'erase' : 'draw')
            }}
            className={[
              'size-9 rounded-xl border-2',
              color === c && tool === 'draw' ? 'border-green scale-110' : 'border-border',
            ].join(' ')}
            style={{
              background:
                c === 'transparent'
                  ? 'repeating-conic-gradient(#ddd 0% 25%, #fff 0% 50%) 50% / 12px 12px'
                  : c,
            }}
            aria-label={c}
          />
        ))}
      </div>

      <div className="mb-3 flex flex-wrap gap-2">
        <button
          type="button"
          className={['btn btn-sm', tool === 'draw' ? 'btn-primary' : 'btn-outline'].join(' ')}
          onClick={() => setTool('draw')}
        >
          <Paintbrush className="size-3.5" /> Draw
        </button>
        <button
          type="button"
          className={['btn btn-sm', tool === 'erase' ? 'btn-primary' : 'btn-outline'].join(' ')}
          onClick={() => setTool('erase')}
        >
          <Eraser className="size-3.5" /> Erase
        </button>
        <button type="button" className="btn btn-sm btn-ghost" onClick={stampHero}>
          Stamp hero
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline"
          onClick={() => setPixels(Array(SIZE * SIZE).fill('transparent'))}
        >
          <Trash2 className="size-3.5" /> Clear
        </button>
      </div>

      <button type="button" className="btn btn-primary w-full" onClick={exportPng}>
        <Download className="size-4" /> Export PNG
      </button>
    </div>
  )
}

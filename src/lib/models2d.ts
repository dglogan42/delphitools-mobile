import type { Model2dPreset } from '../data/models'

export interface Layer2d {
  id: string
  name: string
  /** path d in 64x64 viewBox */
  d: string
  fill: string
  stroke?: string
  strokeWidth?: number
}

const presets: Record<Model2dPreset, Layer2d[]> = {
  'hero-front': [
    { id: 'legs', name: 'Legs', d: 'M22 40 h8 v18 h-8 z M34 40 h8 v18 h-8 z', fill: '#1c1914' },
    { id: 'body', name: 'Body', d: 'M20 22 h24 v20 h-24 z', fill: '#3d6b4f' },
    { id: 'arms', name: 'Arms', d: 'M12 24 h8 v16 h-8 z M44 24 h8 v16 h-8 z', fill: '#5a8f6a' },
    { id: 'head', name: 'Head', d: 'M24 8 h16 v16 h-16 z', fill: '#c9a227' },
    { id: 'eyes', name: 'Eyes', d: 'M28 14 h3 v3 h-3 z M35 14 h3 v3 h-3 z', fill: '#1c1914' },
    {
      id: 'sword',
      name: 'Sword',
      d: 'M50 12 h3 v28 h-3 z M48 10 h7 v4 h-7 z',
      fill: '#9aa3ad',
    },
  ],
  'hero-side': [
    { id: 'legs', name: 'Legs', d: 'M28 42 h6 v16 h-6 z M36 42 h5 v16 h-5 z', fill: '#1c1914' },
    { id: 'body', name: 'Body', d: 'M26 22 h16 v22 h-16 z', fill: '#3d6b4f' },
    { id: 'arm', name: 'Arm', d: 'M38 24 h8 v14 h-8 z', fill: '#5a8f6a' },
    { id: 'head', name: 'Head', d: 'M28 8 h14 v16 h-14 z', fill: '#c9a227' },
    { id: 'eye', name: 'Eye', d: 'M36 14 h3 v3 h-3 z', fill: '#1c1914' },
    { id: 'hair', name: 'Hair', d: 'M28 8 h14 v5 h-14 z', fill: '#1c1914' },
  ],
  creature: [
    { id: 'body', name: 'Body', d: 'M16 28 Q32 12 48 28 Q52 48 32 52 Q12 48 16 28 Z', fill: '#6b5a8f' },
    { id: 'horn-l', name: 'Horn L', d: 'M20 22 L16 8 L26 20 Z', fill: '#c9a227' },
    { id: 'horn-r', name: 'Horn R', d: 'M44 22 L48 8 L38 20 Z', fill: '#c9a227' },
    { id: 'eye-l', name: 'Eye L', d: 'M24 32 h5 v5 h-5 z', fill: '#f5f0e8' },
    { id: 'eye-r', name: 'Eye R', d: 'M36 32 h5 v5 h-5 z', fill: '#f5f0e8' },
    { id: 'pupil', name: 'Pupils', d: 'M26 34 h2 v2 h-2 z M38 34 h2 v2 h-2 z', fill: '#1c1914' },
  ],
  'prop-chest': [
    {
      id: 'base',
      name: 'Base',
      d: 'M12 28 h40 v24 h-40 z',
      fill: '#8b6b4a',
      stroke: '#1c1914',
      strokeWidth: 1.5,
    },
    {
      id: 'lid',
      name: 'Lid',
      d: 'M12 20 h40 v10 h-40 z',
      fill: '#a67c52',
      stroke: '#1c1914',
      strokeWidth: 1.5,
    },
    { id: 'lock', name: 'Lock', d: 'M28 30 h8 v10 h-8 z', fill: '#c9a227' },
    { id: 'band', name: 'Band', d: 'M12 36 h40 v3 h-40 z', fill: '#c9a227' },
  ],
  'ui-icon': [
    {
      id: 'plate',
      name: 'Plate',
      d: 'M8 8 h48 a8 8 0 0 1 8 8 v32 a8 8 0 0 1 -8 8 h-48 a8 8 0 0 1 -8 -8 v-32 a8 8 0 0 1 8 -8 z',
      fill: '#d8e8dc',
    },
    {
      id: 'glyph',
      name: 'Glyph',
      d: 'M22 22 h20 v6 h-7 v14 h-6 v-14 h-7 z',
      fill: '#3d6b4f',
    },
  ],
}

export function get2dLayers(preset: Model2dPreset, tint?: string): Layer2d[] {
  const layers = presets[preset].map((l) => ({ ...l }))
  if (!tint) return layers
  // tint primary body-like layers
  return layers.map((l) => {
    if (['body', 'plate', 'base', 'lid'].includes(l.id) || l.name === 'Body') {
      return { ...l, fill: tint }
    }
    return l
  })
}

export function layersToSvg(
  layers: Layer2d[],
  opts?: { size?: number; background?: string | null },
): string {
  const size = opts?.size ?? 256
  const bg =
    opts?.background === null
      ? ''
      : `<rect width="64" height="64" fill="${opts?.background ?? '#f5f0e8'}"/>`
  const paths = layers
    .map((l) => {
      const stroke = l.stroke
        ? ` stroke="${l.stroke}" stroke-width="${l.strokeWidth ?? 1}"`
        : ''
      return `<path d="${l.d}" fill="${l.fill}"${stroke}/>`
    })
    .join('')
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}">
${bg}${paths}
</svg>`
}

export async function layersToPngBlob(
  layers: Layer2d[],
  size = 256,
  background: string | null = '#f5f0e8',
): Promise<Blob> {
  const svg = layersToSvg(layers, { size, background })
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))
  try {
    const img = await loadImage(url)
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')!
    if (background) {
      ctx.fillStyle = background
      ctx.fillRect(0, 0, size, size)
    }
    ctx.drawImage(img, 0, 0, size, size)
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error('PNG encode failed'))),
        'image/png',
      )
    })
    return blob
  } finally {
    URL.revokeObjectURL(url)
  }
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('Image load failed'))
    img.src = src
  })
}

export function layersToSheetJson(layers: Layer2d[], name: string) {
  return {
    format: 'delphitools-2d-sheet',
    version: 1,
    name,
    viewBox: [0, 0, 64, 64],
    layers: layers.map((l) => ({
      id: l.id,
      name: l.name,
      path: l.d,
      fill: l.fill,
      stroke: l.stroke ?? null,
      strokeWidth: l.strokeWidth ?? null,
    })),
  }
}

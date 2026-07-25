/**
 * Local image → prompt reverse analysis (PromptCard-style structure).
 * Color / geometry from the canvas; subject fields filled by the user (or notes).
 */

export interface ImageStats {
  width: number
  height: number
  aspect: string
  orientation: 'portrait' | 'landscape' | 'square'
  palette: string[]
  brightness: 'dark' | 'medium' | 'bright'
  saturation: 'muted' | 'balanced' | 'vivid'
}

export interface ReverseFields {
  subject: string
  composition: string
  style: string
  lighting: string
  materials: string
  mood: string
  camera: string
  extra: string
}

export const defaultReverseFields: ReverseFields = {
  subject: '',
  composition: 'centered subject, clean framing',
  style: 'photoreal / editorial',
  lighting: 'soft even daylight',
  materials: '',
  mood: 'stylish, shareable',
  camera: 'full-body / medium shot',
  extra: '',
}

export function aspectLabel(w: number, h: number): string {
  const r = w / h
  const candidates: [string, number][] = [
    ['1:1', 1],
    ['4:5', 4 / 5],
    ['3:4', 3 / 4],
    ['9:16', 9 / 16],
    ['16:9', 16 / 9],
    ['3:2', 3 / 2],
    ['2:3', 2 / 3],
  ]
  let best = candidates[0]
  let bestD = Math.abs(r - best[1])
  for (const c of candidates) {
    const d = Math.abs(r - c[1])
    if (d < bestD) {
      best = c
      bestD = d
    }
  }
  return best[0]
}

function rgbToHex(r: number, g: number, b: number): string {
  return (
    '#' +
    [r, g, b]
      .map((v) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0'))
      .join('')
  )
}

/** Sample image into dominant-ish palette + brightness/saturation. */
export async function analyzeImageFile(file: File): Promise<{
  stats: ImageStats
  previewUrl: string
}> {
  const previewUrl = URL.createObjectURL(file)
  const img = await loadImage(previewUrl)
  const maxSide = 160
  const scale = Math.min(1, maxSide / Math.max(img.width, img.height))
  const w = Math.max(1, Math.round(img.width * scale))
  const h = Math.max(1, Math.round(img.height * scale))
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!
  ctx.drawImage(img, 0, 0, w, h)
  const { data } = ctx.getImageData(0, 0, w, h)

  // Bucket colors (quantize)
  const buckets = new Map<string, { n: number; r: number; g: number; b: number }>()
  let sumL = 0
  let sumS = 0
  let count = 0
  for (let i = 0; i < data.length; i += 16) {
    // stride for speed
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    const a = data[i + 3]
    if (a < 128) continue
    const rq = Math.round(r / 32) * 32
    const gq = Math.round(g / 32) * 32
    const bq = Math.round(b / 32) * 32
    const key = `${rq},${gq},${bq}`
    const cur = buckets.get(key) || { n: 0, r: 0, g: 0, b: 0 }
    cur.n++
    cur.r += r
    cur.g += g
    cur.b += b
    buckets.set(key, cur)
    const max = Math.max(r, g, b) / 255
    const min = Math.min(r, g, b) / 255
    const l = (max + min) / 2
    const s = max === min ? 0 : (max - min) / (1 - Math.abs(2 * l - 1))
    sumL += l
    sumS += s
    count++
  }

  const sorted = [...buckets.values()].sort((a, b) => b.n - a.n).slice(0, 6)
  const palette = sorted.map((c) =>
    rgbToHex(Math.round(c.r / c.n), Math.round(c.g / c.n), Math.round(c.b / c.n)),
  )

  const avgL = count ? sumL / count : 0.5
  const avgS = count ? sumS / count : 0.3
  const brightness: ImageStats['brightness'] =
    avgL < 0.35 ? 'dark' : avgL > 0.65 ? 'bright' : 'medium'
  const saturation: ImageStats['saturation'] =
    avgS < 0.2 ? 'muted' : avgS > 0.45 ? 'vivid' : 'balanced'

  const aspect = aspectLabel(img.width, img.height)
  const orientation: ImageStats['orientation'] =
    img.width === img.height
      ? 'square'
      : img.width > img.height
        ? 'landscape'
        : 'portrait'

  return {
    previewUrl,
    stats: {
      width: img.width,
      height: img.height,
      aspect,
      orientation,
      palette,
      brightness,
      saturation,
    },
  }
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('Failed to load image'))
    img.src = src
  })
}

export function buildReverseJson(
  stats: ImageStats | null,
  fields: ReverseFields,
): Record<string, unknown> {
  return {
    task: 'image_to_prompt_reverse',
    inspired_by: 'PromptCard · reverse engineering any web image',
    sources: {
      promptcard: 'https://promptcard.net/',
      chrome:
        'https://chromewebstore.google.com/detail/promptcard-image-to-promp/pdiegjclbkenbildadfjggoidpkplbmd',
      writeup_es: 'https://x.com/IA_Quijote/status/2080615129733906842',
    },
    image: stats
      ? {
          width: stats.width,
          height: stats.height,
          aspect: stats.aspect,
          orientation: stats.orientation,
          palette: stats.palette,
          brightness: stats.brightness,
          saturation: stats.saturation,
        }
      : null,
    analysis: {
      estilo_visual: fields.style,
      composicion: fields.composition,
      iluminacion: fields.lighting || guessLighting(stats),
      colores: stats?.palette ?? [],
      materiales: fields.materials,
      ambiente: fields.mood,
      detalles_sujeto: fields.subject || '(describe subject)',
      camara: fields.camera,
      extra: fields.extra,
    },
    generation_prompt_en: buildReverseProseEn(stats, fields),
    generation_prompt_zh: buildReverseProseZh(stats, fields),
    generation_prompt_es: buildReverseProseEs(stats, fields),
  }
}

function guessLighting(stats: ImageStats | null): string {
  if (!stats) return 'natural light'
  if (stats.brightness === 'bright' && stats.saturation === 'vivid')
    return 'bright high-key light, colorful'
  if (stats.brightness === 'dark') return 'low-key dramatic light, deep shadows'
  if (stats.saturation === 'muted') return 'soft diffused light, muted tones'
  return 'soft even daylight'
}

export function buildReverseProseEn(
  stats: ImageStats | null,
  fields: ReverseFields,
): string {
  const pal = stats?.palette?.length
    ? `Color palette: ${stats.palette.join(', ')}.`
    : ''
  const geo = stats
    ? `Aspect ${stats.aspect} (${stats.orientation}, ${stats.width}×${stats.height}), ${stats.brightness} exposure, ${stats.saturation} color.`
    : ''
  const sub = fields.subject.trim() || 'main subject matching the reference image'
  const light = fields.lighting || guessLighting(stats)

  return [
    `${sub}.`,
    `Composition: ${fields.composition}.`,
    `Camera: ${fields.camera}.`,
    `Style: ${fields.style}.`,
    `Lighting: ${light}.`,
    fields.materials ? `Materials: ${fields.materials}.` : '',
    `Mood: ${fields.mood}.`,
    geo,
    pal,
    fields.extra,
    'High detail, coherent identity, no watermark, no text overlay.',
  ]
    .filter(Boolean)
    .join(' ')
}

export function buildReverseProseZh(
  stats: ImageStats | null,
  fields: ReverseFields,
): string {
  const pal = stats?.palette?.length
    ? `配色：${stats.palette.join('、')}。`
    : ''
  const geo = stats
    ? `画幅 ${stats.aspect}（${stats.orientation === 'portrait' ? '竖图' : stats.orientation === 'landscape' ? '横图' : '方图'}，${stats.width}×${stats.height}），${stats.brightness === 'bright' ? '偏亮' : stats.brightness === 'dark' ? '偏暗' : '中等'}曝光，色彩${stats.saturation === 'vivid' ? '鲜明' : stats.saturation === 'muted' ? '低饱和' : '均衡'}。`
    : ''
  const sub = fields.subject.trim() || '与参考图一致的主体'
  const light = fields.lighting || guessLighting(stats)

  return [
    `${sub}。`,
    `构图：${fields.composition}。`,
    `镜头：${fields.camera}。`,
    `风格：${fields.style}。`,
    `光影：${light}。`,
    fields.materials ? `材质：${fields.materials}。` : '',
    `情绪：${fields.mood}。`,
    geo,
    pal,
    fields.extra,
    '高细节，身份一致，无水印无文字。',
  ]
    .filter(Boolean)
    .join('')
}

/** Spanish reverse prompt (PromptCard / @IA_Quijote writeup) */
export function buildReverseProseEs(
  stats: ImageStats | null,
  fields: ReverseFields,
): string {
  const pal = stats?.palette?.length
    ? `Paleta de color: ${stats.palette.join(', ')}.`
    : ''
  const geo = stats
    ? `Formato ${stats.aspect} (${stats.orientation}, ${stats.width}×${stats.height}), exposición ${stats.brightness}, saturación ${stats.saturation}.`
    : ''
  const sub =
    fields.subject.trim() ||
    'sujeto principal según la imagen de referencia'
  const light = fields.lighting || guessLighting(stats)

  return [
    `${sub}.`,
    `Composición: ${fields.composition}.`,
    `Cámara / encuadre: ${fields.camera}.`,
    `Estilo visual: ${fields.style}.`,
    `Iluminación: ${light}.`,
    fields.materials ? `Materiales: ${fields.materials}.` : '',
    `Ambiente / mood: ${fields.mood}.`,
    geo,
    pal,
    fields.extra,
    'Alta definición, coherencia de identidad, sin marca de agua ni texto superpuesto.',
  ]
    .filter(Boolean)
    .join(' ')
}

export function buildReverseAnalysisChecklist(stats: ImageStats | null): string {
  return `PromptCard-style reverse analysis checklist
1. Estilo visual / Visual style
2. Composición / Composition
3. Iluminación / Lighting
4. Colores / Colors${stats?.palette?.length ? ` → ${stats.palette.join(', ')}` : ''}
5. Materiales / Materials
6. Ambiente / Mood / Atmosphere
7. Detalles del sujeto / Subject details
8. Cámara / Camera & aspect${stats ? ` → ${stats.aspect} ${stats.width}×${stats.height}` : ''}

Tip: right-click image in Chrome with PromptCard extension, or upload here for local palette + structured prompt.`
}

export const PROMPTCARD_CHROME =
  'https://chromewebstore.google.com/detail/promptcard-image-to-promp/pdiegjclbkenbildadfjggoidpkplbmd'
export const PROMPTCARD_WEB = 'https://promptcard.net/'
export const PROMPTCARD_POST_ES =
  'https://x.com/IA_Quijote/status/2080615129733906842'

import {
  Box,
  Cuboid,
  Grid3x3,
  Image,
  Palette,
  QrCode,
  SlidersHorizontal,
  Sparkles,
  VectorSquare,
  AudioWaveform,
} from 'lucide-react'

const map = {
  vector: VectorSquare,
  grid: Grid3x3,
  wave: AudioWaveform,
  sliders: SlidersHorizontal,
  box: Box,
  cube: Cuboid,
  palette: Palette,
  qr: QrCode,
  sparkles: Sparkles,
  image: Image,
} as const

export type IconName = keyof typeof map

export function ToolIcon({
  name,
  className = 'size-5',
}: {
  name: string
  className?: string
}) {
  const Icon = map[name as IconName] ?? Sparkles
  return <Icon className={className} strokeWidth={1.75} />
}

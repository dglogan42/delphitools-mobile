export type ToolCategory =
  | 'create'
  | 'audio'
  | 'export'
  | 'design'
  | 'all'

export interface ToolDef {
  id: string
  name: string
  description: string
  path: string
  category: Exclude<ToolCategory, 'all'>
  badge?: string
  icon: string
  featured?: boolean
}

export const tools: ToolDef[] = [
  {
    id: 'models',
    name: '2D / 3D Models',
    description: 'Sprites, layered 2D, meshes, GLB & VRM avatars',
    path: '/models',
    category: 'create',
    badge: '2D/3D',
    icon: 'cube',
    featured: true,
  },
  {
    id: 'prompts',
    name: 'Prompt Pack',
    description: 'Agent Team, FMCG, Scout Cos, Park Swing, Suno, Product…',
    path: '/prompts',
    category: 'create',
    badge: 'AI',
    icon: 'sparkles',
    featured: true,
  },
  {
    id: 'zh-skills',
    name: '中文 Skills ×10',
    description: '老白推荐：去AI味、选题、写作流、配图、二次分发',
    path: '/skills',
    category: 'create',
    badge: 'Skill',
    icon: 'sparkles',
    featured: true,
  },
  {
    id: 'svg-ai',
    name: 'SVG AI Editor',
    description: 'Edit paths with AI prompts & morph animations',
    path: '/svg',
    category: 'create',
    badge: 'AI',
    icon: 'vector',
    featured: true,
  },
  {
    id: 'pixel',
    name: 'Pixel Studio',
    description: 'RPG Maker-style pixel canvas & tilesets',
    path: '/pixel',
    category: 'create',
    badge: 'RPG',
    icon: 'grid',
    featured: true,
  },
  {
    id: 'sfx',
    name: 'SFX Library',
    description: 'BBC-style archive, preview, download & remix',
    path: '/sfx',
    category: 'audio',
    badge: 'BBC',
    icon: 'wave',
    featured: true,
  },
  {
    id: 'daw',
    name: 'Ardour DAW',
    description: 'Multi-track timeline, mixer & session export',
    path: '/daw',
    category: 'audio',
    badge: 'DAW',
    icon: 'sliders',
    featured: true,
  },
  {
    id: 'blender',
    name: 'Blender Export',
    description: 'Send timeline / SVG / pixel art to Blender',
    path: '/export/blender',
    category: 'export',
    icon: 'box',
  },
  {
    id: 'unity',
    name: 'Wireframe → Unity',
    description: '3D wireframe edit & FBX / Unity package',
    path: '/unity',
    category: 'export',
    badge: '3D',
    icon: 'cube',
    featured: true,
  },
  {
    id: 'vrm',
    name: 'VRM → VRoid',
    description: 'Export VRM avatar & open in VRoid Studio / Hub',
    path: '/export/vrm',
    category: 'export',
    badge: 'VRM',
    icon: 'cube',
    featured: true,
  },
  {
    id: 'palette',
    name: 'Palette Genny',
    description: 'Harmony-aware colour palettes',
    path: '/tools/palette',
    category: 'design',
    icon: 'palette',
  },
  {
    id: 'qr',
    name: 'QR Genny',
    description: 'Offline QR codes, no tracking',
    path: '/tools/qr',
    category: 'design',
    icon: 'qr',
  },
]

export const categories: { id: ToolCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'create', label: 'Create' },
  { id: 'audio', label: 'Audio' },
  { id: 'export', label: 'Export' },
  { id: 'design', label: 'Design' },
]

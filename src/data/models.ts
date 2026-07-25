export type ModelKind = '2d' | '3d'

export type Model2dPreset =
  | 'hero-front'
  | 'hero-side'
  | 'creature'
  | 'prop-chest'
  | 'ui-icon'

export type Model3dPreset =
  | 'humanoid'
  | 'box'
  | 'pyramid'
  | 'prop'
  | 'slim'

export interface ModelDef {
  id: string
  name: string
  kind: ModelKind
  description: string
  /** preset key for builders */
  preset: Model2dPreset | Model3dPreset
  tags: string[]
  formats: string[]
}

export const models2d: ModelDef[] = [
  {
    id: 'hero-front',
    name: 'Hero (front)',
    kind: '2d',
    description: 'Layered front-view character for RPG / paper-doll',
    preset: 'hero-front',
    tags: ['character', 'rpg', 'sprite'],
    formats: ['PNG', 'SVG', 'JSON sheet'],
  },
  {
    id: 'hero-side',
    name: 'Hero (side)',
    kind: '2d',
    description: 'Side-view walk-cycle friendly silhouette',
    preset: 'hero-side',
    tags: ['character', 'side-scroller'],
    formats: ['PNG', 'SVG'],
  },
  {
    id: 'creature',
    name: 'Creature',
    kind: '2d',
    description: 'Simple monster blob with horns',
    preset: 'creature',
    tags: ['creature', 'enemy'],
    formats: ['PNG', 'SVG'],
  },
  {
    id: 'prop-chest',
    name: 'Treasure chest',
    kind: '2d',
    description: 'Prop sprite for inventory / maps',
    preset: 'prop-chest',
    tags: ['prop', 'item'],
    formats: ['PNG', 'SVG'],
  },
  {
    id: 'ui-icon',
    name: 'Tool icon',
    kind: '2d',
    description: 'Rounded app icon plate',
    preset: 'ui-icon',
    tags: ['ui', 'icon'],
    formats: ['PNG', 'SVG'],
  },
]

export const models3d: ModelDef[] = [
  {
    id: 'humanoid',
    name: 'Humanoid',
    kind: '3d',
    description: 'Skinned VRM-ready avatar base',
    preset: 'humanoid',
    tags: ['avatar', 'vrm', 'unity'],
    formats: ['VRM', 'OBJ', 'GLB'],
  },
  {
    id: 'slim',
    name: 'Slim avatar',
    kind: '3d',
    description: 'Narrower proportions for anime-style',
    preset: 'slim',
    tags: ['avatar', 'vrm'],
    formats: ['VRM', 'GLB'],
  },
  {
    id: 'box',
    name: 'Box mesh',
    kind: '3d',
    description: 'Primitive cube for blocking',
    preset: 'box',
    tags: ['primitive', 'blockout'],
    formats: ['OBJ', 'GLB'],
  },
  {
    id: 'pyramid',
    name: 'Pyramid',
    kind: '3d',
    description: 'Simple pyramid prop',
    preset: 'pyramid',
    tags: ['primitive'],
    formats: ['OBJ', 'GLB'],
  },
  {
    id: 'prop',
    name: 'Crate prop',
    kind: '3d',
    description: 'Beveled crate-style prop',
    preset: 'prop',
    tags: ['prop'],
    formats: ['OBJ', 'GLB'],
  },
]

export const allModels = [...models2d, ...models3d]

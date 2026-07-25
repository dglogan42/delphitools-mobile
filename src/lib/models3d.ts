import type { Model3dPreset } from '../data/models'
import {
  buildVrmBlob,
  safeVrmFilename,
  type VrmBodyPreset,
  type VrmMeta,
} from './vrm'

export interface Vec3 {
  x: number
  y: number
  z: number
}

export interface Mesh3d {
  name: string
  positions: number[] // xyz
  indices: number[] // triangles
}

const meshes: Record<Exclude<Model3dPreset, 'humanoid' | 'slim'>, Mesh3d> = {
  box: {
    name: 'Box',
    positions: [
      -1, -1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1, 1, 1, -1, 1, 1, 1, 1,
      -1, 1, 1,
    ],
    indices: [
      0, 1, 2, 0, 2, 3, 4, 6, 5, 4, 7, 6, 0, 4, 5, 0, 5, 1, 1, 5, 6, 1, 6, 2, 2,
      6, 7, 2, 7, 3, 3, 7, 4, 3, 4, 0,
    ],
  },
  pyramid: {
    name: 'Pyramid',
    positions: [
      -1, -1, -1, 1, -1, -1, 1, -1, 1, -1, -1, 1, 0, 1.2, 0,
    ],
    indices: [0, 1, 4, 1, 2, 4, 2, 3, 4, 3, 0, 4, 0, 2, 1, 0, 3, 2],
  },
  prop: {
    name: 'Crate',
    positions: [
      -0.7, -1, -0.5, 0.7, -1, -0.5, 0.7, -1, 0.5, -0.7, -1, 0.5, -0.55, 0.3,
      -0.4, 0.55, 0.3, -0.4, 0.55, 0.3, 0.4, -0.55, 0.3, 0.4, 0, 1, 0,
    ],
    indices: [
      0, 1, 5, 0, 5, 4, 1, 2, 6, 1, 6, 5, 2, 3, 7, 2, 7, 6, 3, 0, 4, 3, 4, 7, 0,
      1, 2, 0, 2, 3, 4, 5, 8, 5, 6, 8, 6, 7, 8, 7, 4, 8,
    ],
  },
}

export function isAvatarPreset(p: Model3dPreset): p is 'humanoid' | 'slim' {
  return p === 'humanoid' || p === 'slim'
}

export function getStaticMesh(preset: Model3dPreset): Mesh3d | null {
  if (isAvatarPreset(preset)) return null
  return meshes[preset]
}

export function projectMesh(
  mesh: Mesh3d,
  rotY: number,
  rotX: number,
  scale: number,
): { edges: [number, number, number, number][]; points: { x: number; y: number }[] } {
  const pts = []
  for (let i = 0; i < mesh.positions.length; i += 3) {
    pts.push(
      project(
        { x: mesh.positions[i], y: mesh.positions[i + 1], z: mesh.positions[i + 2] },
        rotY,
        rotX,
        scale,
      ),
    )
  }
  const edgeSet = new Set<string>()
  const edges: [number, number, number, number][] = []
  for (let i = 0; i < mesh.indices.length; i += 3) {
    const tri = [mesh.indices[i], mesh.indices[i + 1], mesh.indices[i + 2]]
    for (const [a, b] of [
      [tri[0], tri[1]],
      [tri[1], tri[2]],
      [tri[2], tri[0]],
    ] as const) {
      const key = a < b ? `${a}-${b}` : `${b}-${a}`
      if (edgeSet.has(key)) continue
      edgeSet.add(key)
      edges.push([pts[a].x, pts[a].y, pts[b].x, pts[b].y])
    }
  }
  return { edges, points: pts }
}

function project(v: Vec3, rotY: number, rotX: number, scale: number) {
  const cy = Math.cos(rotY)
  const sy = Math.sin(rotY)
  const cx = Math.cos(rotX)
  const sx = Math.sin(rotX)
  const x1 = v.x * cy + v.z * sy
  const z1 = -v.x * sy + v.z * cy
  const y2 = v.y * cx - z1 * sx
  const z2 = v.y * sx + z1 * cx
  const f = 2.8 / (3.5 + z2)
  return { x: 100 + x1 * scale * f, y: 100 - y2 * scale * f }
}

export function meshToObj(mesh: Mesh3d): string {
  const lines = [`# delphitools`, `o ${mesh.name}`]
  for (let i = 0; i < mesh.positions.length; i += 3) {
    lines.push(
      `v ${mesh.positions[i]} ${mesh.positions[i + 1]} ${mesh.positions[i + 2]}`,
    )
  }
  for (let i = 0; i < mesh.indices.length; i += 3) {
    const a = mesh.indices[i] + 1
    const b = mesh.indices[i + 1] + 1
    const c = mesh.indices[i + 2] + 1
    lines.push(`f ${a} ${b} ${c}`)
  }
  return lines.join('\n')
}

/** Minimal static GLB (no skins) for Blender / viewers. */
export function meshToGlb(mesh: Mesh3d, color = '#3d6b4f'): Blob {
  const [cr, cg, cb] = hexToRgb(color)
  const positions = new Float32Array(mesh.positions)
  const indices = new Uint16Array(mesh.indices)

  // compute flat normals
  const normals = new Float32Array(positions.length)
  for (let i = 0; i < indices.length; i += 3) {
    const i0 = indices[i] * 3
    const i1 = indices[i + 1] * 3
    const i2 = indices[i + 2] * 3
    const ax = positions[i1] - positions[i0]
    const ay = positions[i1 + 1] - positions[i0 + 1]
    const az = positions[i1 + 2] - positions[i0 + 2]
    const bx = positions[i2] - positions[i0]
    const by = positions[i2 + 1] - positions[i0 + 1]
    const bz = positions[i2 + 2] - positions[i0 + 2]
    let nx = ay * bz - az * by
    let ny = az * bx - ax * bz
    let nz = ax * by - ay * bx
    const len = Math.hypot(nx, ny, nz) || 1
    nx /= len
    ny /= len
    nz /= len
    for (const base of [i0, i1, i2]) {
      normals[base] += nx
      normals[base + 1] += ny
      normals[base + 2] += nz
    }
  }
  for (let i = 0; i < normals.length; i += 3) {
    const len = Math.hypot(normals[i], normals[i + 1], normals[i + 2]) || 1
    normals[i] /= len
    normals[i + 1] /= len
    normals[i + 2] /= len
  }

  let minX = Infinity,
    minY = Infinity,
    minZ = Infinity
  let maxX = -Infinity,
    maxY = -Infinity,
    maxZ = -Infinity
  for (let i = 0; i < positions.length; i += 3) {
    minX = Math.min(minX, positions[i])
    minY = Math.min(minY, positions[i + 1])
    minZ = Math.min(minZ, positions[i + 2])
    maxX = Math.max(maxX, positions[i])
    maxY = Math.max(maxY, positions[i + 1])
    maxZ = Math.max(maxZ, positions[i + 2])
  }

  const bin: number[] = []
  const pushU16 = (v: number) => {
    bin.push(v & 0xff, (v >> 8) & 0xff)
  }
  const pushF32 = (v: number) => {
    const b = new ArrayBuffer(4)
    new DataView(b).setFloat32(0, v, true)
    bin.push(...new Uint8Array(b))
  }
  const align4 = () => {
    while (bin.length % 4) bin.push(0)
  }

  const indexOffset = 0
  for (let i = 0; i < indices.length; i++) pushU16(indices[i])
  align4()
  const posOffset = bin.length
  for (let i = 0; i < positions.length; i++) pushF32(positions[i])
  const normOffset = bin.length
  for (let i = 0; i < normals.length; i++) pushF32(normals[i])

  const binBytes = new Uint8Array(bin)

  const gltf = {
    asset: { version: '2.0', generator: 'delphitools-mobile' },
    scene: 0,
    scenes: [{ nodes: [0] }],
    nodes: [{ mesh: 0, name: mesh.name }],
    meshes: [
      {
        name: mesh.name,
        primitives: [
          {
            attributes: { POSITION: 1, NORMAL: 2 },
            indices: 0,
            material: 0,
          },
        ],
      },
    ],
    materials: [
      {
        name: 'DelphiMat',
        pbrMetallicRoughness: {
          baseColorFactor: [cr, cg, cb, 1],
          metallicFactor: 0,
          roughnessFactor: 0.8,
        },
        doubleSided: true,
      },
    ],
    accessors: [
      {
        bufferView: 0,
        componentType: 5123,
        count: indices.length,
        type: 'SCALAR',
      },
      {
        bufferView: 1,
        componentType: 5126,
        count: positions.length / 3,
        type: 'VEC3',
        min: [minX, minY, minZ],
        max: [maxX, maxY, maxZ],
      },
      {
        bufferView: 2,
        componentType: 5126,
        count: normals.length / 3,
        type: 'VEC3',
      },
    ],
    bufferViews: [
      {
        buffer: 0,
        byteOffset: indexOffset,
        byteLength: indices.byteLength,
        target: 34963,
      },
      {
        buffer: 0,
        byteOffset: posOffset,
        byteLength: positions.byteLength,
        target: 34962,
      },
      {
        buffer: 0,
        byteOffset: normOffset,
        byteLength: normals.byteLength,
        target: 34962,
      },
    ],
    buffers: [{ byteLength: binBytes.byteLength }],
  }

  return packGlb(JSON.stringify(gltf), binBytes)
}

function packGlb(json: string, binBytes: Uint8Array): Blob {
  const jsonBytes = new TextEncoder().encode(json)
  const pad = (n: number) => (4 - (n % 4)) % 4
  const jsonPad = pad(jsonBytes.length)
  const binPad = pad(binBytes.length)
  const total =
    12 + 8 + jsonBytes.length + jsonPad + 8 + binBytes.length + binPad
  const out = new ArrayBuffer(total)
  const view = new DataView(out)
  const u8 = new Uint8Array(out)
  view.setUint32(0, 0x46546c67, true)
  view.setUint32(4, 2, true)
  view.setUint32(8, total, true)
  let o = 12
  view.setUint32(o, jsonBytes.length + jsonPad, true)
  o += 4
  view.setUint32(o, 0x4e4f534a, true)
  o += 4
  u8.set(jsonBytes, o)
  o += jsonBytes.length
  for (let i = 0; i < jsonPad; i++) u8[o++] = 0x20
  view.setUint32(o, binBytes.length + binPad, true)
  o += 4
  view.setUint32(o, 0x004e4942, true)
  o += 4
  u8.set(binBytes, o)
  o += binBytes.length
  for (let i = 0; i < binPad; i++) u8[o++] = 0
  return new Blob([out], { type: 'model/gltf-binary' })
}

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  const full =
    h.length === 3
      ? h
          .split('')
          .map((c) => c + c)
          .join('')
      : h
  const n = parseInt(full, 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

export function exportAvatarVrm(
  preset: 'humanoid' | 'slim',
  meta: Partial<VrmMeta> & { title: string; author: string },
  height = 1.6,
): { blob: Blob; filename: string } {
  const body: VrmBodyPreset = preset === 'slim' ? 'slim' : 'character'
  const blob = buildVrmBlob({
    preset: body,
    height,
    meta: {
      title: meta.title,
      author: meta.author,
      bodyColor: meta.bodyColor ?? '#3d6b4f',
      licenseName: meta.licenseName,
    },
  })
  return { blob, filename: safeVrmFilename(meta.title) }
}

/** Avatar wireframe points for 3D preview (same as VRM skeleton bones). */
export function avatarPreviewEdges(
  preset: 'humanoid' | 'slim',
  height = 1.6,
): { verts: Vec3[]; edges: [number, number][] } {
  const s = height / 1.6
  const w = preset === 'slim' ? 0.85 : 1
  const verts: Vec3[] = [
    { x: 0, y: 0.92 * s, z: 0 }, // hips
    { x: 0, y: 1.22 * s, z: 0 }, // chest
    { x: 0, y: 1.52 * s, z: 0 }, // head
    { x: -0.2 * s * w, y: 1.32 * s, z: 0 },
    { x: -0.68 * s * w, y: 0.98 * s, z: 0 },
    { x: 0.2 * s * w, y: 1.32 * s, z: 0 },
    { x: 0.68 * s * w, y: 0.98 * s, z: 0 },
    { x: -0.1 * s * w, y: 0.48 * s, z: 0 },
    { x: -0.1 * s * w, y: 0.08 * s, z: 0 },
    { x: 0.1 * s * w, y: 0.48 * s, z: 0 },
    { x: 0.1 * s * w, y: 0.08 * s, z: 0 },
  ]
  const edges: [number, number][] = [
    [0, 1],
    [1, 2],
    [1, 3],
    [3, 4],
    [1, 5],
    [5, 6],
    [0, 7],
    [7, 8],
    [0, 9],
    [9, 10],
  ]
  return { verts, edges }
}

export function projectAvatar(
  preset: 'humanoid' | 'slim',
  rotY: number,
  rotX: number,
  scale: number,
  height = 1.6,
) {
  const { verts, edges } = avatarPreviewEdges(preset, height)
  const pts = verts.map((v) => project(v, rotY, rotX, scale))
  return {
    edges: edges.map(
      ([a, b]) =>
        [pts[a].x, pts[a].y, pts[b].x, pts[b].y] as [
          number,
          number,
          number,
          number,
        ],
    ),
    points: pts,
  }
}

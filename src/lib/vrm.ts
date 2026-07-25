/**
 * Minimal VRM 0.0 (glTF 2.0 + VRM extension) exporter.
 * Produces a downloadable .vrm humanoid suitable for UniVRM / VRoid Hub / Studio import.
 */

export interface VrmMeta {
  title: string
  author: string
  version?: string
  contactInformation?: string
  reference?: string
  /** hex color for body material, e.g. #3d6b4f */
  bodyColor?: string
  allowedUserName?: 'OnlyAuthor' | 'ExplicitlyLicensedPerson' | 'Everyone'
  violentUssageName?: 'Disallow' | 'Allow'
  sexualUssageName?: 'Disallow' | 'Allow'
  commercialUssageName?: 'Disallow' | 'Allow'
  licenseName?:
    | 'Redistribution_Prohibited'
    | 'CC0'
    | 'CC_BY'
    | 'CC_BY_NC'
    | 'CC_BY_SA'
    | 'CC_BY_NC_SA'
    | 'CC_BY_ND'
    | 'CC_BY_NC_ND'
    | 'Other'
}

export type VrmBodyPreset = 'character' | 'box' | 'slim'

export interface VrmExportOptions {
  meta: VrmMeta
  preset?: VrmBodyPreset
  /** scale multiplier (default ~1.6m tall humanoid) */
  height?: number
}

interface Vec3 {
  x: number
  y: number
  z: number
}

interface BoneDef {
  name: string
  humanoid: string
  parent: string | null
  head: Vec3
  tail: Vec3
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

/** Bone chain in meters, Y-up, hips at origin-ish (VRM humanoid). */
function buildSkeleton(preset: VrmBodyPreset, height: number): BoneDef[] {
  const s = height / 1.6
  const w = preset === 'slim' ? 0.85 : preset === 'box' ? 1.15 : 1

  const hips: Vec3 = { x: 0, y: 0.92 * s, z: 0 }
  const spine: Vec3 = { x: 0, y: 1.05 * s, z: 0 }
  const chest: Vec3 = { x: 0, y: 1.22 * s, z: 0 }
  const neck: Vec3 = { x: 0, y: 1.38 * s, z: 0 }
  const head: Vec3 = { x: 0, y: 1.52 * s, z: 0 }
  const headTop: Vec3 = { x: 0, y: 1.65 * s, z: 0 }

  const lShoulder: Vec3 = { x: -0.12 * s * w, y: 1.34 * s, z: 0 }
  const rShoulder: Vec3 = { x: 0.12 * s * w, y: 1.34 * s, z: 0 }
  const lUpperArm: Vec3 = { x: -0.2 * s * w, y: 1.32 * s, z: 0 }
  const rUpperArm: Vec3 = { x: 0.2 * s * w, y: 1.32 * s, z: 0 }
  const lLowerArm: Vec3 = { x: -0.48 * s * w, y: 1.12 * s, z: 0 }
  const rLowerArm: Vec3 = { x: 0.48 * s * w, y: 1.12 * s, z: 0 }
  const lHand: Vec3 = { x: -0.68 * s * w, y: 0.98 * s, z: 0 }
  const rHand: Vec3 = { x: 0.68 * s * w, y: 0.98 * s, z: 0 }
  const lHandEnd: Vec3 = { x: -0.78 * s * w, y: 0.95 * s, z: 0 }
  const rHandEnd: Vec3 = { x: 0.78 * s * w, y: 0.95 * s, z: 0 }

  const lUpperLeg: Vec3 = { x: -0.1 * s * w, y: 0.92 * s, z: 0 }
  const rUpperLeg: Vec3 = { x: 0.1 * s * w, y: 0.92 * s, z: 0 }
  const lLowerLeg: Vec3 = { x: -0.1 * s * w, y: 0.48 * s, z: 0 }
  const rLowerLeg: Vec3 = { x: 0.1 * s * w, y: 0.48 * s, z: 0 }
  const lFoot: Vec3 = { x: -0.1 * s * w, y: 0.08 * s, z: 0 }
  const rFoot: Vec3 = { x: 0.1 * s * w, y: 0.08 * s, z: 0 }
  const lToe: Vec3 = { x: -0.1 * s * w, y: 0.02 * s, z: 0.1 * s }
  const rToe: Vec3 = { x: 0.1 * s * w, y: 0.02 * s, z: 0.1 * s }

  return [
    { name: 'Hips', humanoid: 'hips', parent: null, head: hips, tail: spine },
    { name: 'Spine', humanoid: 'spine', parent: 'Hips', head: spine, tail: chest },
    { name: 'Chest', humanoid: 'chest', parent: 'Spine', head: chest, tail: neck },
    { name: 'Neck', humanoid: 'neck', parent: 'Chest', head: neck, tail: head },
    { name: 'Head', humanoid: 'head', parent: 'Neck', head: head, tail: headTop },
    {
      name: 'Left_shoulder',
      humanoid: 'leftShoulder',
      parent: 'Chest',
      head: lShoulder,
      tail: lUpperArm,
    },
    {
      name: 'Left_upper_arm',
      humanoid: 'leftUpperArm',
      parent: 'Left_shoulder',
      head: lUpperArm,
      tail: lLowerArm,
    },
    {
      name: 'Left_lower_arm',
      humanoid: 'leftLowerArm',
      parent: 'Left_upper_arm',
      head: lLowerArm,
      tail: lHand,
    },
    {
      name: 'Left_hand',
      humanoid: 'leftHand',
      parent: 'Left_lower_arm',
      head: lHand,
      tail: lHandEnd,
    },
    {
      name: 'Right_shoulder',
      humanoid: 'rightShoulder',
      parent: 'Chest',
      head: rShoulder,
      tail: rUpperArm,
    },
    {
      name: 'Right_upper_arm',
      humanoid: 'rightUpperArm',
      parent: 'Right_shoulder',
      head: rUpperArm,
      tail: rLowerArm,
    },
    {
      name: 'Right_lower_arm',
      humanoid: 'rightLowerArm',
      parent: 'Right_upper_arm',
      head: rLowerArm,
      tail: rHand,
    },
    {
      name: 'Right_hand',
      humanoid: 'rightHand',
      parent: 'Right_lower_arm',
      head: rHand,
      tail: rHandEnd,
    },
    {
      name: 'Left_upper_leg',
      humanoid: 'leftUpperLeg',
      parent: 'Hips',
      head: lUpperLeg,
      tail: lLowerLeg,
    },
    {
      name: 'Left_lower_leg',
      humanoid: 'leftLowerLeg',
      parent: 'Left_upper_leg',
      head: lLowerLeg,
      tail: lFoot,
    },
    {
      name: 'Left_foot',
      humanoid: 'leftFoot',
      parent: 'Left_lower_leg',
      head: lFoot,
      tail: lToe,
    },
    {
      name: 'Right_upper_leg',
      humanoid: 'rightUpperLeg',
      parent: 'Hips',
      head: rUpperLeg,
      tail: rLowerLeg,
    },
    {
      name: 'Right_lower_leg',
      humanoid: 'rightLowerLeg',
      parent: 'Right_upper_leg',
      head: rLowerLeg,
      tail: rFoot,
    },
    {
      name: 'Right_foot',
      humanoid: 'rightFoot',
      parent: 'Right_lower_leg',
      head: rFoot,
      tail: rToe,
    },
  ]
}

function sub(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z }
}

function add(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z }
}

function scale(a: Vec3, s: number): Vec3 {
  return { x: a.x * s, y: a.y * s, z: a.z * s }
}

function length(a: Vec3): number {
  return Math.hypot(a.x, a.y, a.z) || 1e-6
}

function normalize(a: Vec3): Vec3 {
  const l = length(a)
  return { x: a.x / l, y: a.y / l, z: a.z / l }
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  }
}

/** Local translation of bone relative to parent (glTF Y-up). */
function localTranslation(bone: BoneDef, byName: Map<string, BoneDef>): Vec3 {
  if (!bone.parent) return { ...bone.head }
  const parent = byName.get(bone.parent)!
  return sub(bone.head, parent.head)
}

function pad4(n: number): number {
  return (4 - (n % 4)) % 4
}

function align4(bytes: number[]): void {
  const p = pad4(bytes.length)
  for (let i = 0; i < p; i++) bytes.push(0)
}

function pushF32(bytes: number[], v: number): void {
  const buf = new ArrayBuffer(4)
  new DataView(buf).setFloat32(0, v, true)
  bytes.push(...new Uint8Array(buf))
}

function pushU16(bytes: number[], v: number): void {
  bytes.push(v & 0xff, (v >> 8) & 0xff)
}

function pushU32(view: DataView, offset: number, v: number): void {
  view.setUint32(offset, v, true)
}

/** Build a skinned limb/body segment as a capsule-ish prism. */
function appendSegment(
  positions: number[],
  normals: number[],
  joints: number[],
  weights: number[],
  indices: number[],
  a: Vec3,
  b: Vec3,
  radius: number,
  jointIndex: number,
  sides = 6,
): void {
  const dir = normalize(sub(b, a))
  let helper: Vec3 =
    Math.abs(dir.y) < 0.9 ? { x: 0, y: 1, z: 0 } : { x: 1, y: 0, z: 0 }
  const u = normalize(cross(dir, helper))
  const v = normalize(cross(dir, u))
  const base = positions.length / 3

  for (const center of [a, b]) {
    for (let i = 0; i < sides; i++) {
      const ang = (i / sides) * Math.PI * 2
      const ox = Math.cos(ang) * radius
      const oy = Math.sin(ang) * radius
      const p = add(center, add(scale(u, ox), scale(v, oy)))
      const n = normalize(add(scale(u, ox), scale(v, oy)))
      positions.push(p.x, p.y, p.z)
      normals.push(n.x, n.y, n.z)
      joints.push(jointIndex, 0, 0, 0)
      weights.push(1, 0, 0, 0)
    }
  }

  for (let i = 0; i < sides; i++) {
    const i0 = base + i
    const i1 = base + ((i + 1) % sides)
    const i2 = base + sides + i
    const i3 = base + sides + ((i + 1) % sides)
    indices.push(i0, i2, i1, i1, i2, i3)
  }
}

function buildBodyMesh(bones: BoneDef[]): {
  positions: Float32Array
  normals: Float32Array
  joints: Uint16Array
  weights: Float32Array
  indices: Uint16Array
} {
  const byName = new Map(bones.map((b) => [b.name, b]))
  const positions: number[] = []
  const normals: number[] = []
  const joints: number[] = []
  const weights: number[] = []
  const indices: number[] = []

  const radiusFor = (name: string) => {
    if (name === 'Head') return 0.1
    if (name.includes('hand')) return 0.03
    if (name.includes('foot')) return 0.04
    if (name.includes('arm') || name.includes('leg')) return 0.045
    if (name === 'Hips') return 0.1
    if (name === 'Chest' || name === 'Spine') return 0.11
    return 0.05
  }

  bones.forEach((bone, jointIndex) => {
    const r = radiusFor(bone.name)
    // Head gets a sphere-ish by short segment + thicker radius
    if (bone.name === 'Head') {
      appendSegment(
        positions,
        normals,
        joints,
        weights,
        indices,
        bone.head,
        bone.tail,
        0.11,
        jointIndex,
        8,
      )
    } else {
      appendSegment(
        positions,
        normals,
        joints,
        weights,
        indices,
        bone.head,
        bone.tail,
        r,
        jointIndex,
        6,
      )
    }
  })

  // Torso fill between hips and chest for solid body
  const hips = byName.get('Hips')!
  const chest = byName.get('Chest')!
  appendSegment(
    positions,
    normals,
    joints,
    weights,
    indices,
    hips.head,
    chest.head,
    0.12,
    bones.findIndex((b) => b.name === 'Hips'),
    8,
  )

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    joints: new Uint16Array(joints),
    weights: new Float32Array(weights),
    indices: new Uint16Array(indices),
  }
}

function mat4Identity(): number[] {
  return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]
}

/** Column-major inverse bind: translate by -world position of bone head. */
function inverseBind(world: Vec3): number[] {
  const m = mat4Identity()
  m[12] = -world.x
  m[13] = -world.y
  m[14] = -world.z
  return m
}

export function buildVrmBlob(options: VrmExportOptions): Blob {
  const meta = options.meta
  const preset = options.preset ?? 'character'
  const height = options.height ?? 1.6
  const bones = buildSkeleton(preset, height)
  const byName = new Map(bones.map((b) => [b.name, b]))
  const mesh = buildBodyMesh(bones)
  const [cr, cg, cb] = hexToRgb(meta.bodyColor ?? '#3d6b4f')

  // --- binary buffer layout ---
  // [0] INDEX (u16) aligned
  // [1] POSITION f32
  // [2] NORMAL f32
  // [3] JOINTS_0 u16
  // [4] WEIGHTS_0 f32
  // [5] inverseBindMatrices f32 (16 * jointCount)

  const bin: number[] = []

  const indexOffset = 0
  for (let i = 0; i < mesh.indices.length; i++) pushU16(bin, mesh.indices[i])
  align4(bin)

  const positionOffset = bin.length
  for (let i = 0; i < mesh.positions.length; i++) pushF32(bin, mesh.positions[i])
  // already f32 aligned

  const normalOffset = bin.length
  for (let i = 0; i < mesh.normals.length; i++) pushF32(bin, mesh.normals[i])

  const jointsOffset = bin.length
  for (let i = 0; i < mesh.joints.length; i++) pushU16(bin, mesh.joints[i])
  align4(bin)

  const weightsOffset = bin.length
  for (let i = 0; i < mesh.weights.length; i++) pushF32(bin, mesh.weights[i])

  const ibmOffset = bin.length
  for (const bone of bones) {
    for (const v of inverseBind(bone.head)) pushF32(bin, v)
  }

  const binBytes = new Uint8Array(bin)

  // accessors min/max for positions
  let minX = Infinity,
    minY = Infinity,
    minZ = Infinity
  let maxX = -Infinity,
    maxY = -Infinity,
    maxZ = -Infinity
  for (let i = 0; i < mesh.positions.length; i += 3) {
    minX = Math.min(minX, mesh.positions[i])
    minY = Math.min(minY, mesh.positions[i + 1])
    minZ = Math.min(minZ, mesh.positions[i + 2])
    maxX = Math.max(maxX, mesh.positions[i])
    maxY = Math.max(maxY, mesh.positions[i + 1])
    maxZ = Math.max(maxZ, mesh.positions[i + 2])
  }

  const nodeIndexByName = new Map<string, number>()
  bones.forEach((b, i) => nodeIndexByName.set(b.name, i))

  const nodes = bones.map((bone) => {
    const t = localTranslation(bone, byName)
    const children = bones
      .map((b, i) => (b.parent === bone.name ? i : -1))
      .filter((i) => i >= 0)
    const node: Record<string, unknown> = {
      name: bone.name,
      translation: [t.x, t.y, t.z],
    }
    if (children.length) node.children = children
    return node
  })

  // Skin root is Hips (0). Attach mesh to a skinned node under root armature.
  // Standard: scene root → Armature → Hips hierarchy; mesh on Hips or separate skin node.
  // We put skin on node 0 (Hips) by adding mesh+skin to Hips.
  nodes[0] = {
    ...nodes[0],
    mesh: 0,
    skin: 0,
  }

  const humanBones = bones.map((b) => ({
    bone: b.humanoid,
    node: nodeIndexByName.get(b.name)!,
    useDefaultValues: true,
  }))

  const gltf = {
    asset: {
      version: '2.0',
      generator: 'delphitools-mobile-vrm',
    },
    extensionsUsed: ['VRM'],
    extensions: {
      VRM: {
        exporterVersion: 'delphitools-mobile/1.0',
        specVersion: '0.0',
        meta: {
          title: meta.title,
          version: meta.version ?? '1.0',
          author: meta.author,
          contactInformation: meta.contactInformation ?? '',
          reference: meta.reference ?? 'https://tools.rmv.fyi',
          texture: -1,
          allowedUserName: meta.allowedUserName ?? 'OnlyAuthor',
          violentUssageName: meta.violentUssageName ?? 'Disallow',
          sexualUssageName: meta.sexualUssageName ?? 'Disallow',
          commercialUssageName: meta.commercialUssageName ?? 'Disallow',
          otherPermissionUrl: '',
          licenseName: meta.licenseName ?? 'Redistribution_Prohibited',
          otherLicenseUrl: '',
        },
        humanoid: {
          humanBones,
          armStretch: 0.05,
          legStretch: 0.05,
          upperArmTwist: 0.5,
          lowerArmTwist: 0.5,
          upperLegTwist: 0.5,
          lowerLegTwist: 0.5,
          feetSpacing: 0,
          hasTranslationDoF: false,
        },
        firstPerson: {
          firstPersonBone: nodeIndexByName.get('Head') ?? 0,
          firstPersonBoneOffset: { x: 0, y: 0.06, z: 0 },
          meshAnnotations: [{ mesh: 0, firstPersonFlag: 'Auto' }],
          lookAtTypeName: 'Bone',
          lookAtHorizontalInner: { curve: [0, 0, 0, 1, 1, 1, 1, 0], xRange: 90, yRange: 10 },
          lookAtHorizontalOuter: { curve: [0, 0, 0, 1, 1, 1, 1, 0], xRange: 90, yRange: 10 },
          lookAtVerticalDown: { curve: [0, 0, 0, 1, 1, 1, 1, 0], xRange: 90, yRange: 10 },
          lookAtVerticalUp: { curve: [0, 0, 0, 1, 1, 1, 1, 0], xRange: 90, yRange: 10 },
        },
        blendShapeMaster: { blendShapeGroups: [] },
        secondaryAnimation: { boneGroups: [], colliderGroups: [] },
        materialProperties: [
          {
            name: 'DelphiBody',
            shader: 'VRM/MToon',
            renderQueue: 2000,
            floatProperties: {
              _MToonVersion: 38,
              _Cutoff: 0.5,
              _BumpScale: 1,
              _ReceiveShadowRate: 1,
              _ShadingGradeRate: 1,
              _ShadeShift: 0,
              _ShadeToony: 0.9,
              _LightColorAttenuation: 0,
              _IndirectLightIntensity: 0.1,
              _RimLightingMix: 0,
              _RimFresnelPower: 1,
              _RimLift: 0,
              _OutlineWidth: 0.5,
              _OutlineScaledMaxDistance: 1,
              _OutlineLightingMix: 1,
              _UvAnimScrollX: 0,
              _UvAnimScrollY: 0,
              _UvAnimRotation: 0,
              _DebugMode: 0,
              _BlendMode: 0,
              _OutlineWidthMode: 0,
              _OutlineColorMode: 0,
              _CullMode: 2,
              _OutlineCullMode: 1,
              _SrcBlend: 1,
              _DstBlend: 0,
              _ZWrite: 1,
            },
            vectorProperties: {
              _Color: [cr, cg, cb, 1],
              _ShadeColor: [cr * 0.6, cg * 0.6, cb * 0.6, 1],
              _MainTex: [0, 0, 1, 1],
              _ShadeTexture: [0, 0, 1, 1],
              _BumpMap: [0, 0, 1, 1],
              _ReceiveShadowTexture: [0, 0, 1, 1],
              _ShadingGradeTexture: [0, 0, 1, 1],
              _RimColor: [0, 0, 0, 1],
              _RimTexture: [0, 0, 1, 1],
              _SphereAdd: [0, 0, 1, 1],
              _EmissionColor: [0, 0, 0, 1],
              _EmissionMap: [0, 0, 1, 1],
              _OutlineWidthTexture: [0, 0, 1, 1],
              _OutlineColor: [0, 0, 0, 1],
              _UvAnimMaskTexture: [0, 0, 1, 1],
            },
            textureProperties: {},
            keywordMap: {},
            tagMap: { RenderType: 'Opaque' },
          },
        ],
      },
    },
    scene: 0,
    scenes: [{ name: 'Scene', nodes: [0] }],
    nodes,
    materials: [
      {
        name: 'DelphiBody',
        pbrMetallicRoughness: {
          baseColorFactor: [cr, cg, cb, 1],
          metallicFactor: 0,
          roughnessFactor: 0.85,
        },
        doubleSided: true,
      },
    ],
    meshes: [
      {
        name: 'Body',
        primitives: [
          {
            attributes: {
              POSITION: 1,
              NORMAL: 2,
              JOINTS_0: 3,
              WEIGHTS_0: 4,
            },
            indices: 0,
            material: 0,
          },
        ],
      },
    ],
    skins: [
      {
        name: 'Armature',
        inverseBindMatrices: 5,
        skeleton: 0,
        joints: bones.map((_, i) => i),
      },
    ],
    accessors: [
      {
        bufferView: 0,
        componentType: 5123,
        count: mesh.indices.length,
        type: 'SCALAR',
      },
      {
        bufferView: 1,
        componentType: 5126,
        count: mesh.positions.length / 3,
        type: 'VEC3',
        max: [maxX, maxY, maxZ],
        min: [minX, minY, minZ],
      },
      {
        bufferView: 2,
        componentType: 5126,
        count: mesh.normals.length / 3,
        type: 'VEC3',
      },
      {
        bufferView: 3,
        componentType: 5123,
        count: mesh.joints.length / 4,
        type: 'VEC4',
      },
      {
        bufferView: 4,
        componentType: 5126,
        count: mesh.weights.length / 4,
        type: 'VEC4',
      },
      {
        bufferView: 5,
        componentType: 5126,
        count: bones.length,
        type: 'MAT4',
      },
    ],
    bufferViews: [
      {
        buffer: 0,
        byteOffset: indexOffset,
        byteLength: mesh.indices.byteLength,
        target: 34963,
      },
      {
        buffer: 0,
        byteOffset: positionOffset,
        byteLength: mesh.positions.byteLength,
        target: 34962,
      },
      {
        buffer: 0,
        byteOffset: normalOffset,
        byteLength: mesh.normals.byteLength,
        target: 34962,
      },
      {
        buffer: 0,
        byteOffset: jointsOffset,
        byteLength: mesh.joints.byteLength,
        target: 34962,
      },
      {
        buffer: 0,
        byteOffset: weightsOffset,
        byteLength: mesh.weights.byteLength,
        target: 34962,
      },
      {
        buffer: 0,
        byteOffset: ibmOffset,
        byteLength: bones.length * 16 * 4,
      },
    ],
    buffers: [{ byteLength: binBytes.byteLength }],
  }

  const json = JSON.stringify(gltf)
  const jsonBytes = new TextEncoder().encode(json)
  const jsonPadding = pad4(jsonBytes.length)
  const binPadding = pad4(binBytes.length)

  const totalLength =
    12 +
    8 +
    jsonBytes.length +
    jsonPadding +
    8 +
    binBytes.length +
    binPadding

  const out = new ArrayBuffer(totalLength)
  const view = new DataView(out)
  const u8 = new Uint8Array(out)

  // GLB header
  pushU32(view, 0, 0x46546c67) // glTF
  pushU32(view, 4, 2) // version
  pushU32(view, 8, totalLength)

  // JSON chunk
  let o = 12
  pushU32(view, o, jsonBytes.length + jsonPadding)
  o += 4
  pushU32(view, o, 0x4e4f534a) // JSON
  o += 4
  u8.set(jsonBytes, o)
  o += jsonBytes.length
  for (let i = 0; i < jsonPadding; i++) u8[o++] = 0x20

  // BIN chunk
  pushU32(view, o, binBytes.length + binPadding)
  o += 4
  pushU32(view, o, 0x004e4942) // BIN\0
  o += 4
  u8.set(binBytes, o)
  o += binBytes.length
  for (let i = 0; i < binPadding; i++) u8[o++] = 0

  return new Blob([out], { type: 'model/gltf-binary' })
}

export function safeVrmFilename(title: string): string {
  const base = title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return `${base || 'delphi-avatar'}.vrm`
}

/** VRoid Hub model upload page (requires account). */
export const VROID_HUB_UPLOAD_URL = 'https://hub.vroid.com/'

/** VRoid Studio product page / download. */
export const VROID_STUDIO_URL = 'https://vroid.com/en/studio'

export const VROID_IMPORT_STEPS = [
  'Export the .vrm file from this app (stays on your device).',
  'Open VRoid Studio on desktop.',
  'Use File → Open / Import and choose the .vrm (UniVRM / VRM 0.x).',
  'Or upload the same file to VRoid Hub for cloud sharing.',
  'Tweak body proportions, textures, and hair inside VRoid Studio.',
]

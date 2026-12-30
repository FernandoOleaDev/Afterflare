import * as T from 'three'

const { sin, cos, exp, PI } = Math
const turn = 2 * PI

// Each line describes a section of the rolled edge. The axial pleats travel
// continuously across faces, preserving their silhouette at grazing angles.
type Profile = [radius: number, height: number, shade: number, fold: number]
export function rolledEdge(radius: number, inverted = false, metal = false) {
  const layers: Profile[] = metal
    ? [
        [0.96, -0.032, 0.38, 0],
        [0.994, -0.028, 0.77, 0.1],
        [1, -0.002, 1, 0.04],
        [0.992, 0.007, 1, 0.06],
        [0.967, 0.012, 0.81, 0.04],
        [0.958, 0.008, 0.42, 0],
        [0.95, -0.016, 0.26, 0],
      ]
    : [
        [0.976, -0.113, 0.32, 0.11],
        [1, -0.094, 0.61, 0.29],
        [1.003, -0.085, 0.84, 0.26],
        [1, 0.014, 0.99, 0.42],
        [0.993, 0.035, 1, 0.53],
        [0.979, 0.045, 0.84, 0.67],
        [0.955, 0.046, 1, 0.76],
        [0.943, 0.044, 0.6, 0.87],
        [0.925, 0.038, 0.93, 1],
        [0.906, 0.032, 0.87, 1.3],
        [0.877, 0.026, 0.64, 1.5],
        [0.856, 0.015, 0.43, 1.69],
        [0.845, -0.007, 0.22, 0.85],
        [0.82, -0.013, 0.14, 0.08],
      ]
  const geometry = new T.LatheGeometry(
    layers.map(([r, y]) => new T.Vector2(radius * r, y * radius)),
    256,
  )
  const p = geometry.attributes.position,
    ink = []
  for (let i = 0; i < p.count; i++) {
    const [r, h, shade, gain] = layers[i % layers.length]
    const a = (turn * Math.floor(i / layers.length)) / 256
    const wrinkle = a * 27 + sin(a * 9) * 0.74 + cos(a * 13) * 0.75 + r * 6
    const peak = Math.max(0, cos(wrinkle)) ** 4
    const valley = Math.max(0, -sin(wrinkle + 0.91)) ** 8
    const wave = sin(a * 6) * 0.004 + cos(a * 17) * 0.002 + cos(a * 65) * 0.0017
    const lift = (0.019 * peak - 0.012 * valley + wave) * gain
    const size = radius * (r + gain * wave + lift * 0.43)
    p.setXYZ(i, sin(a) * size, radius * (h + lift), cos(a) * size)
    const value = shade * (1 + gain * (peak * 0.09 - valley * 0.29) + wave * 4)
    ink.push(value, value * (1 - 0.062 * valley), value * (1 - 0.095 * valley))
  }
  geometry.setAttribute('color', new T.Float32BufferAttribute(ink, 3))
  geometry.computeVertexNormals()
  if (inverted) geometry.rotateX(PI)
  return geometry
}

// One thin printed shell. Pressure marks near either end break up the
// specular stripe, and a narrow overlapping flap casts a visible seam.
export function creaseLabel(geometry: T.CylinderGeometry) {
  const { position: p, uv } = geometry.attributes
  const { radiusTop, radiusBottom, height, heightSegments, radialSegments } = geometry.parameters
  const a = turn
  for (let i = 0; i < p.count; i++) {
    const s = uv.getX(i),
      v = uv.getY(i)
    const phase = (s - 0.5) * a
    const edge = exp(-19 * Math.min(v, 1 - v))
    const fold = sin(21 * phase + 3 * sin(v * 9) + 0.39 * sin(phase * 9)) * cos(11 * phase - v * 2.7)
    const seam = s - 0.358 + v * 0.025 - 0.0013 * sin(v * 7)
    const lap = exp(-Math.abs(seam) * 36) * Math.tanh(290 * seam)
    const pinched = exp(-14 * Math.abs(v - 0.12 - 0.085 * sin(7 * phase + 1.24))) * sin(13 * phase + 1.36)
    const diagonal = exp(-12 * Math.abs(v - 0.88 - 0.12 * cos(5 * phase + 1.31))) * sin(19 * phase - 0.69)
    const crease = exp(-28 * Math.abs(v - 0.72 + 0.32 * sin(phase * 3 + 0.68)))
    const shift =
      0.0091 * pinched +
      0.0061 * diagonal +
      0.0053 * crease +
      0.0039 * sin(7 * phase + 3 * v) +
      0.0023 * fold +
      0.012 * edge * sin(32 * phase - 6 * v + sin(phase * 12)) +
      0.0027 * sin(13 * phase + 4 * v) +
      0.008 * lap
    const radius = (radiusBottom + (radiusTop - radiusBottom) * v) * (1 + shift)
    const y = height * (v - 0.5) + Math.min(0.00089, 0.0045 * height) * sin(phase * 13 + 2 * v)
    p.setXYZ(i, sin(phase) * radius, y, cos(phase) * radius)
    uv.setXY(i, s + 0.0016 * fold + 0.0011 * lap, v + 0.0007 * fold + 0.0009 * edge * sin(phase * 19))
  }
  geometry.computeVertexNormals()
  // Keep the rear cut in the UV atlas from splitting the shading.
  const normals = geometry.attributes.normal
  for (let i = 0; i <= heightSegments; i++) {
    const j = i * (radialSegments + 1),
      k = j + radialSegments
    const n = new T.Vector3()
      .fromBufferAttribute(normals, j)
      .add(new T.Vector3().fromBufferAttribute(normals, k))
      .normalize()
    normals.setXYZ(j, n.x, n.y, n.z)
    normals.setXYZ(k, n.x, n.y, n.z)
  }
}

// A fibrous contact patch varies radially, with a darker edge against the
// rolled lip. Concavity and the raised pulp ridges are actual geometry.
export function pressedCard(radius: number) {
  const profile: Profile[] = [
    [0.001, -0.034, 0.23, 0],
    [0.13, -0.031, 0.31, 0.16],
    [0.27, -0.015, 0.56, 0.35],
    [0.34, -0.012, 0.73, 0.46],
    [0.41, -0.009, 0.8, 0.42],
    [0.52, -0.003, 0.94, 0.33],
    [0.65, 0.002, 0.96, 0.25],
    [0.73, 0.004, 1, 0.39],
    [0.814, 0.004, 0.89, 0.41],
    [0.837, 0.003, 0.6, 0.33],
    [0.865, -0.009, 0.42, 0.3],
    [0.88, -0.011, 0.32, 0.17],
    [0.91, -0.029, 0.25, 0.23],
  ]
  const surface = new T.LatheGeometry(
    profile.map(([r, y]) => new T.Vector2(r * radius, y * radius)),
    128,
  )
  const p = surface.attributes.position,
    color = []
  for (let i = 0; i < p.count; i++) {
    const [r, h, shade, gain] = profile[i % profile.length],
      a = (turn * Math.floor(i / profile.length)) / 128
    const fibre = 0.01 * sin(a * 22 - 27 * r) + 0.003 * cos(a * 51 + 4 * r) + 0.007 * cos(a * 11 + r)
    const value = shade * (1 + fibre * 4)
    p.setY(i, (h + gain * fibre) * radius)
    color.push(value, value, value * 0.98)
  }
  surface.setAttribute('color', new T.Float32BufferAttribute(color, 3))
  surface.computeVertexNormals()
  return surface
}

// A small fringe attached to the retreating cut. This mesh follows the
// moving cap; it uses the cap's squashed coordinates to stay in contact.
export function fray(width: number) {
  const vertices: number[] = [],
    indices: number[] = [],
    uv: number[] = [],
    colors: number[] = []
  let seed = 41235
  const rand = () => (seed = Math.imul(seed, 16807) >>> 0) / 4294967296
  for (let n = 0; n < 73; n++) {
    const a = turn * rand()
    const base = rand() ** 0.34
    const splay = (rand() - 0.34) * 0.42
    const feather = (rand() - 0.5) * 0.51
    const length = 0.45 + rand() ** 2 * 1.38
    const start = Math.sqrt(1 - base * base) * 0.8 - 0.22
    const w = rand() * 0.034 + 0.013
    const color = new T.Color(base > 0.78 ? (n % 3 ? '#5c7935' : '#b4b96c') : n % 2 ? '#a29872' : '#544b38')
    for (let i = 0; i <= 7; i++) {
      const t = i / 7
      const axis = base + splay * t + 0.057 * sin(5 * t + 7 * a) * t
      const y = start + t * length + 0.119 * t * sin(5 * t + 11 * a)
      for (const side of [-1, 1]) {
        const v = side * w * (1 - t * 0.94) + feather * t * t + 0.064 * sin(t * 6) * cos(a * 9)
        vertices.push(width * (axis * sin(a) + v * cos(a)), width * y, width * (axis * cos(a) - v * sin(a)))
        uv.push(t, side * 0.5 + 0.5)
        colors.push(color.r, color.g, color.b)
      }
      if (i) {
        const k = vertices.length / 3 - 4
        indices.push(k, k + 1, k + 3, k, k + 3, k + 2)
      }
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}

// Bend a single continuous carton across all six faces. Sampling folds in
// object space (including at the UV cuts) keeps the corners watertight.
export function carton(width: number, height: number, depth: number) {
  const band = height < 0.5
  const body = new T.BoxGeometry(width, height, depth, 58, 43, band ? 14 : 38)
  const { position: p, uv, normal } = body.attributes
  const half = new T.Vector3(width, height, depth).multiplyScalar(0.5)
  const bevel = band ? 0.009 : 0.013
  const edge = half.clone().subScalar(bevel)
  const a = new T.Vector3(),
    b = new T.Vector3(),
    n = new T.Vector3()
  const tints = new Float32Array(p.count * 3)
  for (let i = 0; i < p.count; i++) {
    a.fromBufferAttribute(p, i)
    const x = a.x / half.x,
      y = a.y / half.y,
      z = a.z / half.z
    b.set(
      Math.sign(x) * Math.min(Math.abs(a.x), edge.x),
      Math.sign(y) * Math.min(Math.abs(a.y), edge.y),
      Math.sign(z) * Math.min(Math.abs(a.z), edge.z),
    )
    n.subVectors(a, b).normalize()
    const crease = sin(9 * x + 2 * y + 0.47 * sin(12 * y) + 3 * z) * sin(31 * x - 13 * y + 21 * z)
    const ends = Math.abs(y) ** 4,
      corner = Math.abs(x) ** 3
    const fold = exp(-19 * Math.abs(y - 0.63 * x - 0.22 + 0.026 * sin(6 * x)))
    const pleat = sin(21 * y + 8 * x - 0.51 * sin(13 * x))
    const wear = sin(44 * x - 6 * y + 11 * z + 4 * pleat) * sin(14 * y + 4 * x)
    const shift = band
      ? 0.00125 * crease +
        0.0018 * fold +
        0.0011 * wear * ends +
        0.00142 * pleat * corner -
        0.014 * exp(-20 * x * x)
      : 0.0008 * crease + 0.0024 * fold + 0.0019 * wear * ends + 0.0016 * pleat * corner
    b.addScaledVector(n, bevel + shift)
    if (band) {
      // Printed band is wrapped snugly over the row. Its outer corners curl
      // inward, and the leading lip lifts where the central thread emerges.
      b.z *= 1 - 0.16 * corner
      b.y += 0.0018 * sin(9 * x + z * 2) * ends
    } else {
      b.y = Math.max(-half.y, b.y)
    }
    p.setXYZ(i, b.x, b.y, b.z)
    const lighting = 0.99 + 0.08 * fold + 0.12 * pleat * corner + 0.067 * crease + 0.12 * wear * ends
    tints[i * 3] = lighting
    tints[i * 3 + 1] = lighting * 0.99
    tints[i * 3 + 2] = lighting * 0.966
    const u = uv.getX(i),
      v = uv.getY(i)
    // The title belongs to the broad faces, not to the narrow folded hem.
    if (Math.abs(normal.getY(i)) > 0.5) uv.setXY(i, u, 0.014 + 0.059 * v)
    else if (band && Math.abs(normal.getX(i)) > 0.5) uv.setXY(i, 0.01 + 0.17 * u, v)
    else uv.setXY(i, u + 0.0014 * crease, v + 0.0018 * wear)
  }
  body.setAttribute('color', new T.BufferAttribute(tints, 3))
  body.computeVertexNormals()
  return body
}

// A lumpy, compressed paper patch at the entry point, with a dark occlusion
// ring and smaller raised creases radiating away from the contact.
export function socket(radius: number, height: number) {
  const layers: Profile[] = [
    [1, -1, 0.6, 0],
    [1, 0.09, 0.75, 0.38],
    [0.963, 0.21, 0.97, 0.56],
    [0.83, 0.24, 0.92, 0.79],
    [0.65, 0.28, 0.8, 0.9],
    [0.51, 0.39, 0.69, 0.94],
    [0.43, 0.57, 0.53, 0.76],
    [0.36, 0.74, 0.46, 1],
    [0.28, 0.97, 0.29, 0.76],
    [0.17, 0.92, 0.12, 0.19],
    [0, 0, 0.03, 0],
  ]
  const patch = new T.LatheGeometry(
    layers.map(([r, y]) => new T.Vector2(radius * r, height * y)),
    112,
  )
  const p = patch.attributes.position
  const colors = new Float32Array(p.count * 3)
  for (let i = 0; i < p.count; i++) {
    const [r, h, t, g] = layers[i % layers.length]
    const theta = (turn * Math.floor(i / layers.length)) / 112
    const wave = sin(5 * theta) * 0.041 + cos(13 * theta) * 0.024 + 0.027 * sin(31 * theta + 4 * r)
    const ridge = sin(8 * theta + 1.4 * r) * 0.34 + cos(23 * theta - 3 * r) * 0.28 + 0.17 * sin(37 * theta + 5 * r)
    const diameter = r * radius * (1 + wave)
    p.setXYZ(i, sin(theta) * diameter, height * (h + 0.52 * ridge * g), cos(theta) * diameter)
    const value = t * (1 + 0.58 * ridge * g)
    colors[i * 3] = value
    colors[i * 3 + 1] = value * 0.93
    colors[i * 3 + 2] = value * 0.88
  }
  patch.setAttribute('color', new T.BufferAttribute(colors, 3))
  patch.computeVertexNormals()
  return patch
}

// A continuous kraft sleeve. A compressed paper tail has two flat lips;
// the waist twists while the central ink plate stays comparatively taut.
export function gatheredSleeve(detailed: boolean, variant: number) {
  const sections = detailed ? 132 : 36
  const shape = new T.CylinderGeometry(0.213, 0.213, 0.815, detailed ? 132 : 48, sections, true, -PI)
  const { position: p, uv } = shape.attributes
  const tint = new Float32Array(p.count * 3)
  const { smoothstep } = T.MathUtils
  const neck = 0.304 + 0.018 * variant
  for (let i = 0; i < p.count; i++) {
    const u = uv.getX(i)
    const v = uv.getY(i)
    const a = turn * (u - 0.5)
    const opening = 1 - smoothstep(v, neck - 0.158, neck + 0.025)
    const wrap = smoothstep(v, neck + 0.007, neck + 0.124)
    const shoulder = smoothstep(v, 0.874, 1)
    const twist = sin(9 * a + 3 * sin(a * 2) + 11 * v)
    const gathered = sin(a * 23 + v * 5) * 0.8 + cos(13 * a - v * 8) * 0.6
    const wrinkle = sin(a * 13 + 1.3 * sin(6 * a) + v * 27) * sin(a * 3 + 9 * v)
    const seam = exp(-134 * Math.abs(u - 0.357 + 0.01 * v))
    const fold = exp(-36 * Math.abs(v - 0.54 - 0.17 * sin(3 * a + variant)))
    const width = 0.054 + 0.143 * wrap + 0.184 * opening - 0.162 * shoulder
    const stress = 0.035 + 0.69 * (1 - wrap) + 0.69 * shoulder
    const r = width * (1 + 0.066 * stress * gathered + 0.013 * wrinkle + 0.018 * seam - 0.018 * fold)
    const theta = a + (0.68 + 0.15 * variant) * (1 - wrap) + 0.46 * shoulder
    const x = r * sin(theta)
    const z = r * cos(theta) * (1 - 0.83 * opening) + 0.017 * opening * sin(x * 43 + v * 7)
    const h =
      0.815 * (v - 0.5) + 0.011 * stress * twist + 0.004 * shoulder * gathered + 0.008 * opening * sin(a * 41)
    p.setXYZ(i, x + 0.009 * opening * sin(13 * v), h, z)
    const light = 1 + 0.096 * gathered * stress + 0.046 * wrinkle + 0.096 * seam - 0.152 * fold
    tint.set([light, light * 0.983, light * 0.949], 3 * i)
    uv.setXY(i, u + 0.001 * twist, T.MathUtils.clamp((v - neck - 0.099) / (0.901 - neck - 0.114), 0.011, 0.989))
  }
  shape.setAttribute('color', new T.BufferAttribute(tint, 3))
  shape.computeVertexNormals()
  return shape
}

// Matched outline for a hexagonal drum and the paper folded over its ends.
// The zero-angle ray hits the middle of the front face.
export function facets(mesh: T.BufferGeometry) {
  const p = mesh.attributes.position
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = p.getZ(i)
    const a = Math.atan2(x, z)
    const local = a - (Math.round((a * 3) / PI) * PI) / 3
    const d = Math.cos(PI / 6) / Math.cos(local)
    p.setXYZ(i, x * d, p.getY(i), z * d)
  }
  mesh.computeVertexNormals()
}

export function foldedLid(radius: number, detailed: boolean, hexagonal = false) {
  const rings = [
    [1, -0.068],
    [1.003, -0.032],
    [1, -0.012],
    [0.995, -0.005],
    [0.977, 0.001],
    [0.945, 0.005],
    [0.89, 0.003],
    [0.82, 0.003],
    [0.68, 0.005],
    [0.55, 0.006],
    [0.47, 0.007],
    [0.33, 0.005],
    [0.18, 0.003],
    [0.045, 0.001],
    [0, 0],
  ]
  const sections = detailed ? 216 : 48
  const geo = new T.LatheGeometry(
    rings.map(([r, y]) => new T.Vector2(radius * r, y)),
    sections,
  )
  const p = geo.attributes.position
  const colors = new Float32Array(p.count * 3)
  for (let i = 0; i < p.count; i++) {
    const a = (turn * Math.floor(i / rings.length)) / sections
    const [r, y] = rings[i % rings.length]
    const flute = sin(a * 27 + 5 * r + cos(a * 13)) * sin(a * 15 - 8 * r)
    const crinkle = 0.57 * cos(17 * a + 2.7 * r) + 0.9 * flute + 0.43 * sin(68 * a - r * 4)
    const h = crinkle * r * r * (y < -0.01 ? 0.002 : 0.014)
    const shade = 0.96 + crinkle * r * 0.096
    p.setY(i, radius * (y + h))
    colors.set([shade, 0.982 * shade, 0.991 * shade], i * 3)
  }
  geo.setAttribute('color', new T.BufferAttribute(colors, 3))
  if (hexagonal) facets(geo)
  else geo.computeVertexNormals()
  return geo
}

// A small, tileable surface sample generated from the same press marks for
// colour-independent bump (red) and varnish roughness (green). The macro
// shader adds heat, abrasion and carbon on top of this stock.
export function paperGrain() {
  const size = 256
  const pixels = new Uint8Array(4 * size * size)
  let state = 201603
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = 4 * (y * size + x)
      const u = (x * turn) / size,
        v = (y * turn) / size
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0
      const grit = state / 4294967296 - 0.5
      const ridges = sin(23 * u + 3 * sin(7 * v) + sin(19 * u + 2 * v)) * cos(31 * u + 11 * v)
      const crease = sin(5 * u + 3 * v + cos(3 * v)) * cos(3 * u + v)
      pixels[i] = 128 + 53 * grit + 11 * ridges + 6 * crease
      pixels[i + 1] = 191 + 72 * grit + 15 * ridges + 8 * crease
      pixels[i + 2] = pixels[i + 3] = 255
    }
  }
  const map = new T.DataTexture(pixels, size, size)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.repeat.set(5, 4)
  map.generateMipmaps = true
  map.minFilter = T.LinearMipmapLinearFilter
  map.magFilter = T.LinearFilter
  map.needsUpdate = true
  return map
}

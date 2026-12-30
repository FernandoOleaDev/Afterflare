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
    const shift =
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
    const length = 0.32 + rand() ** 2 * 1.52
    const start = Math.sqrt(1 - base * base) * 0.8 - 0.22
    const w = rand() * 0.041 + 0.014
    const color = new T.Color(base > 0.78 ? (n % 3 ? '#5c7935' : '#b4b96c') : n % 2 ? '#a29872' : '#544b38')
    for (let i = 0; i < 4; i++) {
      const t = i / 3
      const axis = base + splay * t
      const y = start + t * length
      for (const side of [-1, 1]) {
        const v = side * w * (1 - t * 0.94) + feather * t * t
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

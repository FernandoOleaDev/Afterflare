import * as T from 'three'
import { seed, print, rect, sheet, tooth, word, narrow } from './printwork'

// Visual proportions in local display space. Only the outside silhouettes
// and colours are estimated from retail images. Hidden faces are illustrative.
type Profile = {
  bottom: number
  collar: number
  rim: number
  shaft: number
  tail: number
  cord: number
  endX: number
  endZ: number
  green: string
  guard?: string
}
const show: Profile = {
  bottom: 0.473,
  collar: 0.639,
  rim: 0.818,
  shaft: 0.036,
  tail: 0.053,
  cord: 0.00278,
  endX: 0.008,
  endZ: 0.005,
  green: '#2c674d',
  guard: '#cf402b',
}
const small: Profile = {
  bottom: 0.627,
  collar: 0.642,
  rim: 0.818,
  shaft: 0.039,
  tail: 0.037,
  cord: 0.00194,
  endX: 0.003,
  endZ: 0.002,
  green: '#285643',
}
const designs: Record<string, Profile> = {
  'color-show': show,
  unicorn: { ...small, bottom: 0.47, collar: 0.495, rim: 0.815, shaft: 0.038, guard: '#f56327' },
  falcon: { ...small, bottom: 0.513, collar: 0.534, rim: 0.859, shaft: 0.041, tail: 0.063, cord: 0.00244 },
  'bomba-triple': { ...small, bottom: 0.426, collar: 0.458, rim: 0.849, shaft: 0.039, tail: 0.078, cord: 0.00272 },
  'space-x': { ...show, bottom: 0.527, collar: 0.666, rim: 0.844, guard: '#bf1625' },
  thunder: {
    ...show,
    bottom: 0.49,
    collar: 0.651,
    tail: 0.063,
    cord: 0.00254,
    endX: 0.003,
    endZ: 0.004,
    green: '#305446',
    guard: '#b63832',
  },
  roncador: { ...small, tail: 0.033, endX: 0.001, endZ: 0.002 },
  volador: {
    ...small,
    bottom: 0.623,
    collar: 0.638,
    rim: 0.815,
    tail: 0.041,
    endX: 0.004,
    endZ: 0.003,
    green: '#215345',
  },
  'trueno-rojo': {
    ...small,
    bottom: 0.527,
    collar: 0.561,
    tail: 0.073,
    cord: 0.00248,
    endX: 0.012,
    endZ: 0.007,
    green: '#385537',
  },
  carcajada: { ...small, bottom: 0.599, collar: 0.624, tail: 0.051, endX: 0.006, endZ: 0.004 },
}
export function silhouette(id: string) {
  const profile = designs[id] ?? {
    ...show,
    guard: undefined,
    bottom: 0.468,
    collar: 0.599,
    tail: 0.075,
    endX: 0.013,
    endZ: 0.008,
  }
  if (!id.startsWith('af-')) return profile
  const rand = seed('sleeve:' + id)
  return {
    ...profile,
    bottom: 0.416 + 0.052 * rand(),
    collar: 0.547 + rand() * 0.055,
    rim: 0.809 + rand() * 0.038,
  }
}

// Bends are intentionally shallow. Each model retains its own crease and
// twist when resetting, while instances in play have independent wear.
export function tailPath(id: string, p: Profile) {
  const rng = seed('crease-' + id)
  const points: [number, number, number][] = []
  const dx = 0.00064 + rng() * 0.0015
  const dz = 0.00046 + rng() * 0.0011
  const phase = rng() * Math.PI
  for (let i = 0; i < 8; i++) {
    const u = i / 7
    const x = p.endX * u * (0.39 + 0.61 * u) + dx * Math.sin(5.2 * u) * u
    const z = p.endZ * u + dz * Math.sin(7 * u + phase) * u
    points.push([x, p.bottom - p.tail * u, z])
  }
  return points
}

// The red retail guard is a display part only. It follows the very same
// curve as the exposed braid, leaving no loose cylinder beside the stick.
export function displayGuard(path: T.CatmullRomCurve3, width: number, id: string) {
  const tip = path.getPoint(1)
  const axis = path.getTangentAt(1)
  const bend = new T.CatmullRomCurve3([...path.points, tip.clone().addScaledVector(axis, 1.8 * width)])
  const base = new T.TubeGeometry(bend, 48, width * 1.95, 28)
  const centers = bend.getSpacedPoints(48)
  const vertex = base.attributes.position
  const n = new T.Vector3(),
    rgb = new Float32Array(vertex.count * 3)
  const { smoothstep } = T.MathUtils
  for (let i = 0; i < vertex.count; i++) {
    const row = Math.floor(i / 29),
      u = row / 48
    const a = (2 * Math.PI * (i % 29)) / 28
    const fold = 1 - (id === 'thunder' ? 0.15 : 0.19) * u
    const ridge = 0.022 * Math.sin(3 * a + u) + 0.013 * Math.cos(8 * a - u)
    const crimp = smoothstep(u, 0.91, 1)
    const r = (fold + ridge) * (1 + 0.18 * (1 - smoothstep(u, 0.025, 0.146))) * (1 - 0.998 * crimp)
    n.fromBufferAttribute(vertex, i).sub(centers[row]).multiplyScalar(r).add(centers[row])
    vertex.setXYZ(i, n.x, n.y, n.z)
    const shade = 0.91 + ridge * 2 - 0.25 * Math.exp(-42 * u) - 0.075 * crimp
    rgb[i * 3] = rgb[i * 3 + 1] = rgb[i * 3 + 2] = shade
  }
  // No second TubeGeometry for the wick tracker to mistake for the core.
  const cover = new T.BufferGeometry().copy(base)
  cover.setAttribute('color', new T.BufferAttribute(rgb, 3))
  cover.computeVertexNormals()
  return cover
}

// Printed stock on the lower section, including the shadow of an overlapping
// strip of paper. The small type is original in-game artwork.
export function bootPaper(id: string) {
  const g = sheet(896, 960),
    r = seed('boot-' + id)
  const yellow = id === 'color-show'
  const ink = yellow ? '#28242a' : '#d9ddea'
  rect(g, yellow ? '#f8db29' : '#191e2f')
  for (let j = 0; j < 90; j++) {
    rect(g, r() < 0.5 ? '#5c441009' : '#f9f4d00a', r() * 990, 0, 1 + r() * 3, 1000)
  }
  if (yellow) {
    word(g, 'COLOR SHOW', 469, 499, 779, 46, ink, [], -Math.PI / 2, narrow)
    word(g, 'AFTERFLARE', 534, 622, 537, 27, ink, [], -Math.PI / 2, narrow)
    word(g, 'NO. 269', 535, 215, 221, 31, ink, [], -Math.PI / 2, narrow)
    word(g, 'VOLADORES DE COLOR', 591, 498, 785, 29, ink, [], -Math.PI / 2, narrow)
    for (let j = 0; j < 6; j++) {
      let y = 104
      while (y < 865) {
        const w = 2 + r() * 57
        rect(g, '#231830cd', 636 + j * 16, y, 8, w)
        y += w + 5 + r() * 12
      }
    }
    rect(g, '#cf663c', 285, 29, 13, 935)
    rect(g, '#e79559', 304, 29, 5, 935)
  }
  rect(g, '#30140038', 182, 0, 13, 1000)
  rect(g, '#ffffeb4c', 175, 0, 5, 1000)
  rect(g, '#29132d41', 0, 0, 1000, 18)
  rect(g, '#1c152e23', 0, 18, 1000, 37)
  tooth(g, r, true)
  return print(g)
}

export function grain(geometry: T.BufferGeometry, id: string) {
  const p = geometry.attributes.position
  const colors = new Float32Array(p.count * 3)
  const offset = seed(id)() * 50
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i)
    const phase = offset + x * 783 + z * 573 + Math.cos(14 * y) * 0.68
    const vein = Math.sin(phase + 0.75 * Math.cos(2.1 * phase)) * 0.063 + Math.cos(phase * 4 - 12 * y) * 0.047
    const shade = 0.97 + vein + 0.046 * Math.cos(y * 29) + 0.055 * Math.sin(y * 17 + offset)
    colors[i * 3] = shade
    colors[i * 3 + 1] = shade * (1 + 0.35 * vein)
    colors[i * 3 + 2] = shade * (1 + 0.71 * vein)
  }
  geometry.setAttribute('color', new T.BufferAttribute(colors, 3))
}

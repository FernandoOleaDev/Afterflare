import { Color, Float32BufferAttribute, LatheGeometry, Vector2 } from 'three'
import type { Product } from '../catalog'
import { mix, seed } from './printwork'

// Local display coordinates. The folded foil and its crimp share one mesh;
// the metallic bands stay aligned as the prop tumbles.
export function skyCap(p: Product, detailed: boolean) {
  const rand = seed('cap:' + p.id)
  const shape = Math.floor(rand() * 4)
  const ribs = 6 + Math.floor(rand() * 6) * 2
  const height = [0.091, 0.114, 0.071, 0.093][shape]
  const segments = detailed ? ribs * 8 : ribs * 3
  const sections: [number, number][] = [
    [0, -0.002],
    [0.111, -0.002],
    [0.113, -0.003],
    [0.117, -0.001],
    [0.117, 0.003],
    [0.115, 0.004],
    [0.1155, 0.009],
    [0.117, 0.01],
    [0.117, 0.012],
    [0.114, 0.014],
    [0.112, 0.014],
  ]
  const base = sections.length - 1
  const finish = [0.9, 1.08, 0.56, 0.78][shape]
  const tint = new Color(mix(p.wrap, p.colors[0], 0.27))
  const foil = new Color(mix(p.colors[1] ?? p.colors[0], '#fff4ce', 0.48))
  for (let i = 1; i <= 16; i++) {
    const t = i / 16
    const radius = shape === 2 ? Math.sqrt(1 - t * t) : 1 - t ** (1 / finish)
    sections.push([0.002 + radius * 0.11, 0.014 + t * height])
  }
  sections.push([0, 0.015 + height])
  const surface = new LatheGeometry(
    sections.map(([r, y]) => new Vector2(r, y)),
    segments,
  )
  const v = surface.attributes.position
  const palette = new Float32Array(v.count * 3)
  for (let i = 0; i < v.count; i++) {
    const j = i % sections.length
    const t = (j - base) / 16
    const a = (2 * Math.PI * Math.floor(i / sections.length)) / segments
    const crease = Math.sin(a * ribs + 0.95 * t + Math.sin(5 * a) * 0.27)
    const fold = 0.052 * Math.pow(Math.max(0, crease), 6) * Math.sin(Math.PI * Math.max(0, t))
    const r = 1 + (shape === 1 ? 0.31 : 1) * fold
    v.setXYZ(i, v.getX(i) * r, v.getY(i), v.getZ(i) * r)
    const band = (shape === 3 && j >= base + 3 && j <= base + 5) || j >= base + 15 || j === 3 || j === 4 || j === 8
    const shade = (j === 5 || j === 9 ? 0.54 : 1) + 0.04 * crease + 1.9 * fold
    const c = band ? foil : tint
    palette.set([shade * c.r, shade * c.g, shade * c.b], i * 3)
  }
  surface.setAttribute('color', new Float32BufferAttribute(palette, 3))
  surface.computeVertexNormals()
  return surface
}

// Scale the whole model to preserve the alignment of the rendered mouth,
// braid and thermal field independently of the series' illustration.
export function seriesWidth(p: Product) {
  const k = seed('profile:' + p.id)()
  return p.kind === 'cake' ? 0.77 + k * 0.18 : 0.47 + k * 0.14
}

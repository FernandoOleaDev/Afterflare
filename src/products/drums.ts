// Exposed footprint of each non-conical fountain in normalized model space.
// Print, rolled lip, supporting card and thermal surface use one contour.
import type { BufferGeometry } from 'three'
interface Drum {
  radius: number
  top: string
  shape?: 'square' | 'hex'
}
export const drums: Record<string, Drum> = {
  kilauea: { radius: 0.374, top: '#b64236', shape: 'hex' },
  yellowstone: { radius: 0.235, top: '#ac695a' },
  moai: { radius: 0.239, top: '#a03229', shape: 'square' },
  discobolo: { radius: 0.231, top: '#b73928' },
  etna: { radius: 0.145, top: '#bd4a30' },
  krakatoa: { radius: 0.148, top: '#772f24' },
  vesubio: { radius: 0.204, top: '#b84d31' },
  teide: { radius: 0.137, top: '#cb5035' },
  atlantis: { radius: 0.27, top: '#2f6179' },
}
export function rimScale(shape: Drum['shape'], a: number) {
  if (shape === 'hex') {
    const facet = Math.PI / 3
    return Math.cos(facet / 2) / Math.cos(a - Math.round(a / facet) * facet)
  }
  // Folded board with softened square corners, inside the lid chart.
  if (shape === 'square')
    return 0.802 / Math.pow(Math.abs(Math.cos(a)) ** 5.2 + Math.abs(Math.sin(a)) ** 5.2, 1 / 5.2)
  return 1
}
export function squareDrum(mesh: BufferGeometry) {
  const p = mesh.attributes.position
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = p.getZ(i)
    const d = rimScale('square', Math.atan2(x, z))
    p.setXYZ(i, x * d, p.getY(i), z * d)
  }
  mesh.computeVertexNormals()
}

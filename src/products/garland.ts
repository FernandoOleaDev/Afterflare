import * as T from 'three'
import type { ChainUnit } from '../fx/chain'

const { PI, sin, cos, exp } = Math
const tau = 2 * PI

// The coloured paper, crimped head and rolled end have a common silhouette.
// Each instance is a single rigid piece, so a loose one retains all its trim.
function sleeve(r: number, wrap: string) {
  type Ring = [radius: number, y: number, ink: string, shade: number]
  const kraft = '#bd8553',
    foil = '#e4ad51'
  const rings: Ring[] = [
    [0, -0.126, kraft, 0.37],
    [0.53, -0.126, kraft, 0.83],
    [0.74, -0.127, kraft, 0.74],
    [0.8, -0.128, kraft, 0.37],
    [0.89, -0.131, kraft, 1.14],
    [0.94, -0.131, kraft, 0.68],
    [0.989, -0.13, kraft, 0.92],
    [1, -0.128, kraft, 1.05],
    [0.996, -0.126, kraft, 0.56],
    [1.01, -0.125, foil, 0.92],
    [1.016, -0.117, foil, 0.93],
    [1.012, -0.116, wrap, 0.74],
    [1.005, -0.113, wrap, 0.88],
    [1.013, -0.113, foil, 0.91],
    [1.013, -0.111, foil, 0.88],
    [1, -0.111, wrap, 0.87],
  ]
  for (let i = 0; i < 21; i++) rings.push([1, -0.109 + i * 0.01, wrap, 1])
  rings.push(
    [0.976, 0.095, wrap, 0.96],
    [0.84, 0.102, wrap, 0.87],
    [0.65, 0.108, wrap, 0.64],
    [0.53, 0.11, wrap, 0.74],
    [0.51, 0.112, foil, 0.89],
    [0.49, 0.117, foil, 0.81],
    [0.52, 0.118, foil, 0.62],
    [0.52, 0.119, kraft, 0.69],
    [0.63, 0.127, wrap, 0.72],
    [0.58, 0.129, kraft, 0.89],
    [0.32, 0.127, kraft, 0.36],
    [0, 0.128, kraft, 0.24],
  )
  const radial = 56
  const mesh = new T.LatheGeometry(
    rings.map(([x, y]) => new T.Vector2(x * r, y)),
    radial,
  )
  const { position: p } = mesh.attributes
  const tint = new Float32Array(p.count * 3)
  const rgb = new T.Color()
  for (let i = 0; i < p.count; i++) {
    const [size, y, ink, value] = rings[i % rings.length]
    const angle = (tau * Math.floor(i / rings.length)) / radial
    const pleat =
      sin(9 * angle + sin(3 * angle) * 1.32 + y * 38) * 0.44 +
      cos(21 * angle - y * 29) * 0.29 +
      0.27 * sin(4 * angle + 23 * y)
    const pressure = T.MathUtils.smoothstep(y, 0.078, 0.126)
    const rim = T.MathUtils.smoothstep(-y, 0.1, 0.13)
    const pinch = pressure * 0.22 + rim * 0.073
    const line = cos(angle + 0.28 + y * 7.7)
    const seam = exp((line - 1) * 123)
    const dip = exp((cos(angle + 0.41 + y * 7.7) - 1) * 95)
    const wrinkle = sin(12 * angle + 0.38 * sin(35 * y) + y * 16) * sin(5 * angle - 9 * y)
    const radius = size * r * (1 + pinch * pleat + 0.016 * wrinkle + 0.018 * seam - 0.012 * dip)
    const shift = (0.003 * pressure + 0.001 * rim) * pleat * size
    p.setXYZ(i, sin(angle) * radius, y + shift, cos(angle) * radius)
    const stain =
      1 + 0.56 * pinch * pleat + 0.038 * wrinkle + 0.09 * seam - 0.13 * dip + 0.06 * sin(23 * angle + 109 * y)
    rgb
      .set(ink)
      .multiplyScalar(value * stain)
      .toArray(tint, i * 3)
  }
  mesh.setAttribute('color', new T.BufferAttribute(tint, 3))
  mesh.computeVertexNormals()
  return mesh
}

const batches = new WeakMap<T.Object3D, { parts: T.InstancedMesh; rest: T.Matrix4[] }>()
export function garland(parent: T.Group, r: number, step: number, count: number, wrap: string) {
  const mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.65 })
  const parts = new T.InstancedMesh(sleeve(r, wrap), mat, count)
  parts.instanceMatrix.setUsage(T.DynamicDrawUsage)
  const rest: T.Matrix4[] = []
  for (let i = 0; i < count; i++) {
    const sign = i % 2 ? 1 : -1
    const y = 0.104 + step * Math.floor(i / 2)
    const pose = new T.Matrix4().makeRotationFromEuler(
      new T.Euler(0.041 * cos(i * 17), i * 2.39, sign * (1.02 + 0.059 * sin(i * 8.15 + 0.62)), 'ZXY'),
    )
    // Keep the nominal port on its original anchor. Roll the seam away from
    // adjacent seams, and introduce slight variations in length and girth.
    const bulk = 0.977 + 0.039 * cos(i * 37.24)
    pose.scale(new T.Vector3(bulk, 1 + 0.034 * sin(i * 19.42), bulk)).setPosition(sign * 0.113, y, 0)
    parts.setMatrixAt(i, pose)
    parts.setColorAt(
      i,
      new T.Color().setRGB(0.95 + 0.099 * sin(i * 14), 0.92 + 0.19 * cos(i * 13.4), 0.96 + 0.12 * sin(i * 7)),
    )
    rest.push(pose)
  }
  parts.userData.ports = true
  parts.userData.finish = 0.205
  parent.add(parts)
  batches.set(parent, { parts, rest })
}

const shrink = new T.Vector3(0.00001, 0.00001, 0.00001)
const inverse = new T.Matrix4(),
  current = new T.Matrix4(),
  delta = new T.Matrix4()

/** Port order runs from the free end back along the garland. The physics
 * supplies a rotation delta in world space, not a local replacement pose.
 * An empty list restores all original matrices before the next run. */
export function poseChain(prop: T.Object3D, units: readonly ChainUnit[]) {
  const batch = batches.get(prop.children[0])
  if (!batch) return
  const { parts, rest } = batch
  parts.updateWorldMatrix(true, false)
  inverse.copy(parts.matrixWorld).invert()
  for (let i = 0; i < rest.length; i++) {
    const unit = units[rest.length - 1 - i]
    if (!unit) parts.setMatrixAt(i, rest[i])
    else {
      current.multiplyMatrices(parts.matrixWorld, rest[i])
      delta.makeRotationFromQuaternion(unit.rotation)
      current.premultiply(delta).setPosition(unit.position).premultiply(inverse)
      if (unit.spent) current.scale(shrink)
      parts.setMatrixAt(i, current)
    }
  }
  parts.instanceMatrix.needsUpdate = true
  parts.boundingBox = null
  parts.boundingSphere = null
}

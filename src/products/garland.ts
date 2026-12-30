import * as T from 'three'
import type { ChainUnit, ChainPorts } from '../fx/chain'
import { braid, cutEnd } from './weave'
import { fray } from './paper'
import { seed } from './printwork'

const { PI, sin, cos, exp } = Math
const tau = 2 * PI

// The coloured paper, crimped head and rolled end have a common silhouette.
// Each instance is a single rigid piece, so a loose one retains all its trim.
function sleeve(r: number, wrap: string, detailed: boolean) {
  type Ring = [radius: number, y: number, ink: string, shade: number]
  const kraft = '#bd8553',
    foil = '#dda862'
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
  const radial = detailed ? 52 : 14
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
    p.setXYZ(i, sin(angle) * radius, (y + shift) * 0.266, cos(angle) * radius)
    const stain =
      1 +
      0.56 * pinch * pleat +
      0.038 * wrinkle +
      0.09 * seam -
      0.13 * dip +
      0.075 * sin(23 * angle + 109 * y) +
      0.092 * cos(527 * angle + y * 711)
    rgb
      .set(ink)
      .multiplyScalar(value * stain)
      .toArray(tint, i * 3)
  }
  mesh.setAttribute('color', new T.BufferAttribute(tint, 3))
  mesh.computeVertexNormals()
  return mesh
}

const radius = 0.0109,
  half = 0.034
const forward = new T.Vector3(0, 0, 1),
  up = new T.Vector3(0, 1, 0)
const tiny = new T.Vector3(0.00001, 0.00001, 0.00001)
const inverse = new T.Matrix4(),
  current = new T.Matrix4(),
  delta = new T.Matrix4()
const point = new T.Vector3(),
  along = new T.Vector3(),
  lateral = new T.Vector3(),
  normal = new T.Vector3()
const ink = new T.Color()
const socket = new T.Vector3(0, 0.886, 0.0079)

// A continuous creased jacket with a tapered, darker branch at each knot.
// The tube frames follow each new span, including the ends torn loose in flight.
class Lacing {
  geometry = new T.BufferGeometry()
  mesh: T.Mesh
  private count = 0
  private readonly facets: number
  private readonly steps: number
  private readonly xyz: T.BufferAttribute
  private readonly rgb: T.BufferAttribute
  private readonly normals: T.BufferAttribute
  private readonly variance: Float32Array

  constructor(count: number, detailed: boolean) {
    this.steps = detailed ? 11 : 5
    this.facets = detailed ? 12 : 7
    const n = count * 2 * (this.steps + 1) * this.facets
    const index: number[] = []
    this.xyz = new T.BufferAttribute(new Float32Array(3 * n), 3).setUsage(T.DynamicDrawUsage)
    this.rgb = this.xyz.clone()
    this.normals = this.xyz.clone()
    this.variance = new Float32Array(n)
    const random = seed('paper')
    for (let i = 0; i < n; i++) {
      this.variance[i] = random() * 0.165 + 0.91
      const next = (i + 1) % this.facets ? i + 1 : i + 1 - this.facets
      const back = i - this.facets
      if (Math.floor(i / this.facets) % (this.steps + 1))
        index.push(back, next - this.facets, i, i, next - this.facets, next)
    }
    this.geometry.setAttribute('position', this.xyz)
    this.geometry.setAttribute('normal', this.normals)
    this.geometry.setAttribute('color', this.rgb)
    this.geometry.setIndex(index)
    this.mesh = new T.Mesh(
      this.geometry,
      new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: 0.89 }),
    )
    this.mesh.userData.loose = true
  }

  span(a: T.Vector3, b: T.Vector3, branch: boolean, hot: number, spent: boolean, id: number, torn = false) {
    along.subVectors(b, a)
    const length = along.length()
    if (length < 0.000001) along.copy(up)
    else along.normalize()
    lateral.crossVectors(along, Math.abs(along.z) > 0.92 ? up : forward).normalize()
    normal.crossVectors(lateral, along)
    const width = branch ? 0.00228 : 0.00404
    const start = 2 * id + Number(branch)
    const wobble = sin(start * 2.7) * 0.006
    for (let k = 0; k <= this.steps; k++) {
      const t = k / this.steps
      const bend = sin(t * PI)
      point.lerpVectors(a, b, t).addScaledVector(lateral, bend * (wobble + sin(19 * t + start) * 0.00044))
      point.z = Math.max(width * (spent ? 0.46 : 1), point.z - bend * Math.min(0.009, 0.17 * length))
      const neck = branch ? 1 : k === 0 || k === this.steps ? 1.22 : k === 1 ? 0.9 : 1
      const scorch = spent ? 1 : Math.max(0, Math.min(1, hot * 2.8 - 1 + t))
      const charcoal = 0.32 + 0.32 * Math.pow(sin(16 * t + id), 2)
      const scale = width * neck * (spent ? charcoal : 1 - 0.34 * scorch) * (torn ? 1 - 0.7 * t : 1)
      // Some outer fibres retain the turquoise marker on the first fold.
      const band = !branch && start === 0 && k < this.steps * 0.64
      ink.set(band ? '#007e91' : branch ? '#85734e' : '#c59156')
      ink.lerp(black, scorch)
      const glow = spent ? hot * hot * Math.max(0, cos(32 * t + start)) : scorch * scorch
      if (spent) ink.multiplyScalar(0.59 + 2.7 * Math.pow(sin(16 * t + id), 4))
      for (let j = 0; j < this.facets; j++) {
        const angle = (j / this.facets) * tau + t * 1.3
        const sn = sin(angle),
          cs = cos(angle)
        const nx = cs * lateral.x + sn * normal.x,
          ny = cs * lateral.y + sn * normal.y,
          nz = cs * lateral.z + sn * normal.z
        const fold = this.variance[start * (this.steps + 1) * this.facets + k * this.facets + j]
        const seam = j === 0 ? 1.17 : j === 1 ? 0.94 : 1
        // The start marker is flattened foil with a crimp and two lifted ears.
        const fins = band ? 1.52 + 0.71 * cos(angle * 2.0) + 0.26 * sin(angle * 7 + t * 16) : 1
        const r = scale * fold * seam * fins
        const tint = fold * fold * (j === 1 ? 0.59 : seam)
        this.xyz.setXYZ(this.count, point.x + r * nx, point.y + r * ny, Math.max(0.00002, point.z + r * nz))
        this.normals.setXYZ(this.count, nx, ny, nz)
        this.rgb.setXYZ(this.count++, (ink.r + 3.1 * glow) * tint, (ink.g + 0.22 * glow) * tint, ink.b * tint)
      }
    }
  }

  finish() {
    this.geometry.setDrawRange(0, 6 * this.steps * this.facets * (this.count / ((this.steps + 1) * this.facets)))
    // Box3.setFromObject(..., true) inspects even vertices outside drawRange.
    // Park unused spans on the first knot instead of stretching bounds to zero.
    const filled = 3 * this.count
    for (let i = filled; i < this.xyz.array.length; i++) this.xyz.array[i] = this.xyz.array[i % 3]
    this.count = 0
    this.xyz.needsUpdate = this.rgb.needsUpdate = this.normals.needsUpdate = true
    this.geometry.boundingBox = this.geometry.boundingSphere = null
  }
}

const black = new T.Color('#40352c')
function shred() {
  const g = new T.PlaneGeometry(1, 1, 5, 7).rotateX(-PI * 0.5)
  const p = g.attributes.position
  const colors: number[] = []
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = p.getZ(i)
    const edge = Math.abs(x) > 0.49 || Math.abs(z) > 0.49
    const bite = edge ? sin(i * 59) * 0.104 : 0
    p.setXYZ(i, x * 0.56 + bite, 0.035 * sin(i * 11) + 0.17 * x * x + 0.21 * z * z, z + bite)
    const stain = (edge ? 0.27 : 0.62) + 0.19 * cos(i * 27)
    colors.push(stain, stain * 0.93, stain * 0.86)
  }
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.computeVertexNormals()
  return g
}

interface Binding {
  parts: T.InstancedMesh
  lace: Lacing
  debris: T.InstancedMesh
  restBounds: T.Box3
  rest: T.Matrix4[]
  knots: T.Vector3[]
  tips: T.Vector3[]
}

const batches = new WeakMap<T.Object3D, Binding>()

function place(b: Binding, random: () => number) {
  const count = b.rest.length
  b.restBounds.makeEmpty()
  const local = new T.Box3()
  const vertices = b.parts.geometry.attributes.position
  const phase = random() * tau,
    kink = random() * tau,
    sway = 0.036 + random() * 0.04
  for (let i = 0; i < count; i++) {
    const v = i / Math.max(1, count - 1),
      side = i % 2 ? -1 : 1
    const distance = 0.808 * v
    const x = (sway * sin(9 * v + phase) + 0.013 * sin(23 * v + kink)) * Math.min(1, 4 * v)
    // Uneven folds from storage: alternate the knots across the meandering
    // centreline, keeping the terminal tuft aligned with the ignition stroke.
    const sweep = side * (0.053 + 0.035 * random())
    const knot = b.knots[i].set(x + sweep, socket.y - distance, 0.0042 + 0.002 * random())
    if (!i) knot.copy(socket)
    else knot.y += (random() - 0.5) * 0.014
    let angle = (random() - 0.5) * 1.15
    const r = radius * (i === count - 1 ? 1.34 : 0.88 + 0.21 * random())
    const h = half * (i === count - 1 ? 1.31 : 0.86 + random() * 0.24)
    const lead = 0.014 + random() * 0.017
    // Avoid starting with two crossed bodies on the same side. Respect the
    // lower lip of the preceding rolled sleeve when choosing the next angle.
    if (i > 1) {
      const prev = b.rest[i - 2].elements
      const clearance = prev[13] - Math.abs(prev[5]) * half - prev[14] - 1.12 * r - knot.y
      angle = Math.min(
        angle,
        Math.asin(T.MathUtils.clamp(clearance / (clearance > 0 ? lead + 2 * h : lead), -0.43, 1)),
      )
    }
    const pos = point.set(knot.x + side * (lead + h) * cos(angle), knot.y + (lead + h) * sin(angle), r + 0.00042)
    const rot = new T.Euler(0, random() * tau, side * (PI * 0.5 + angle), 'ZXY')
    const m = b.rest[i].makeRotationFromEuler(rot)
    m.scale(along.set(r / radius, h / half, r / radius)).setPosition(pos)
    // A rotated bounding prism overestimates a rolled paper cylinder. Measure
    // the true lowest crimp on each instance once, while laying it down.
    local.makeEmpty()
    for (let k = 0; k < vertices.count; k++)
      local.expandByPoint(normal.fromBufferAttribute(vertices, k).applyMatrix4(m))
    pos.z -= local.min.z
    m.setPosition(pos)
    b.restBounds.union(local.translate(normal.set(0, 0, -local.min.z)))
    b.tips[i].set(0, half, 0).applyMatrix4(m)
    const index = count - 1 - i
    b.parts.setMatrixAt(index, m)
    if (index === 0) ink.setRGB(0.032, 1.52, 6.42)
    else ink.setRGB(0.77 + 0.21 * random(), 0.81 + 0.21 * random(), 0.92 + 0.32 * random())
    b.parts.setColorAt(index, ink)
  }
  b.parts.instanceColor!.needsUpdate = true
}

// The short free end uses the same braided mesh and thermal coordinates as
// the other articles. The moving string starts exactly at its socket.
function freeEnd(parent: T.Group, detailed: boolean) {
  const path = new T.CatmullRomCurve3([
    socket.clone(),
    new T.Vector3(0.013, 0.923, 0.009),
    new T.Vector3(-0.007, 0.966, 0.016),
    new T.Vector3(-0.039, 1, 0.022),
  ])
  const width = 0.0052
  const yarn = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.91, side: T.DoubleSide })
  const coreMat = new T.MeshStandardMaterial({ color: '#32613a', roughness: 0.9 })
  if (detailed) {
    const { core, cloth } = braid(path, width)
    const threads = new T.Mesh(cloth, yarn)
    threads.userData.threads = true
    parent.add(new T.Mesh(core, coreMat), threads)
  } else parent.add(new T.Mesh(new T.TubeGeometry(path, 24, width, 10), coreMat))
  const end = new T.Mesh(cutEnd(width), yarn)
  end.position.copy(path.getPoint(1))
  end.quaternion.setFromUnitVectors(up, path.getTangentAt(1))
  end.userData.terminal = true
  if (detailed) {
    const fluff = new T.Mesh(fray(width), yarn)
    fluff.userData.finish = 3.24
    end.add(fluff)
  }
  parent.add(end)
}

// The two legacy dimensions are accepted for older test and preview clients.
// Physical dimensions now follow the actual, nonuniform set of shell poses.
export function garland(
  parent: T.Group,
  _r: number,
  _step: number,
  count: number,
  wrap: string,
  detailed = true,
  print?: T.MeshStandardMaterial,
) {
  // The printed sales carton belongs to the shop. It is not under the rope.
  print?.map?.dispose()
  print?.bumpMap?.dispose()
  print?.dispose()
  const stock = wrap === '#e83713' ? '#d09a5a' : wrap
  const parts = new T.InstancedMesh(
    sleeve(radius, stock, detailed),
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.83 }),
    count,
  )
  const lace = new Lacing(count, detailed)
  const debris = new T.InstancedMesh(
    shred(),
    new T.MeshStandardMaterial({ side: T.DoubleSide, vertexColors: true, roughness: 0.96 }),
    6 * count,
  )
  parts.instanceMatrix.setUsage(T.DynamicDrawUsage)
  debris.instanceMatrix.setUsage(T.DynamicDrawUsage)
  parts.userData.ports = true
  parts.userData.finish = 0.205
  debris.userData.loose = true
  debris.visible = false
  debris.count = 0
  parent.add(parts, lace.mesh, debris)
  freeEnd(parent, detailed)
  const b: Binding = {
    parts,
    lace,
    debris,
    restBounds: new T.Box3(),
    rest: Array.from({ length: count }, () => new T.Matrix4()),
    knots: Array.from({ length: count }, () => new T.Vector3()),
    tips: Array.from({ length: count }, () => new T.Vector3()),
  }
  batches.set(parent, b)
  place(b, seed('Traca Valenciana'))
  draw(b, [])
}

export function bindChain(prop: T.Object3D, ports: ChainPorts) {
  const b = batches.get(prop.children[0])
  if (!b) return
  b.parts.updateWorldMatrix(true, false)
  const world = b.parts.matrixWorld
  ports.anchors = b.rest.map((m, i) => ({
    tip: b.tips[i].clone().applyMatrix4(world),
    knot: b.knots[i].clone().applyMatrix4(world),
    radius: m.elements[14] * point.setFromMatrixColumn(world, 2).length(),
  }))
}

const a = new T.Vector3(),
  bEnd = new T.Vector3(),
  end = new T.Vector3(),
  unitScale = new T.Vector3()
function draw(b: Binding, units: readonly ChainUnit[]) {
  const { parts, rest, lace, debris } = b
  parts.updateWorldMatrix(true, false)
  inverse.copy(parts.matrixWorld).invert()
  let fragments = 0
  for (let i = 0; i < rest.length; i++) {
    const u = units[i]
    const index = rest.length - 1 - i
    if (!u) parts.setMatrixAt(index, rest[i])
    else {
      current.multiplyMatrices(parts.matrixWorld, rest[i])
      delta.makeRotationFromQuaternion(u.rotation)
      current.premultiply(delta).setPosition(u.position).premultiply(inverse)
      if (u.spent) current.scale(tiny)
      parts.setMatrixAt(index, current)
      for (const scrap of u.scraps) {
        const scale = scrap.size * scrap.radius * 5.2
        current.compose(scrap.position, scrap.rotation, unitScale.setScalar(scale)).premultiply(inverse)
        debris.setMatrixAt(fragments, current)
        const heat = scrap.heat
        ink.set(fragments % 4 === 0 ? '#ab805b' : fragments % 3 === 0 ? '#382b25' : '#948478')
        ink.r += heat * heat * 4
        ink.g += heat * heat * 0.33
        debris.setColorAt(fragments++, ink)
      }
    }
    if (u) a.copy(u.knot).applyMatrix4(inverse)
    else a.copy(b.knots[i])
    if (i + 1 < rest.length && !u?.severed) {
      if (u) bEnd.copy(units[i + 1].knot).applyMatrix4(inverse)
      else bEnd.copy(b.knots[i + 1])
      lace.span(a, bEnd, false, u?.spent ? u.embers : (u?.energy ?? 0), !!u?.spent, i)
    }
    if (u?.spent) continue
    if (u) end.copy(u.tip).applyMatrix4(inverse)
    else end.copy(b.tips[i])
    if (u?.detached) a.set(0, 0.055, 0).applyMatrix4(current)
    lace.span(a, end, true, u?.energy ?? 0, false, i, u?.detached)
  }
  lace.finish()
  debris.visible = fragments > 0
  debris.count = fragments
  if (fragments) {
    debris.instanceMatrix.needsUpdate = true
    debris.instanceColor!.needsUpdate = true
  }
  parts.instanceMatrix.needsUpdate = true
  parts.boundingBox = units.length ? null : b.restBounds
  parts.boundingSphere = debris.boundingBox = debris.boundingSphere = null
}

/** Reroll only when placing a fresh article. Resetting the solver alone must
 * reproduce its initial poses, even after the last few scraps have landed. */
export function poseChain(prop: T.Object3D, units: readonly ChainUnit[], reroll = false) {
  const b = batches.get(prop.children[0])
  if (!b) return
  if (reroll && !units.length) place(b, Math.random)
  draw(b, units)
}

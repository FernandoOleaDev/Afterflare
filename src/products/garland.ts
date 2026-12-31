import { chainStyle, type ChainStyle } from './tracas'
import * as T from 'three'
import type { ChainUnit, ChainPorts } from '../fx/chain'
import { braid, cutEnd } from './weave'
import { fray } from './paper'
import { seed } from './printwork'

const { PI, sin, cos, exp } = Math
const tau = 2 * PI

// The coloured paper, crimped head and rolled end have a common silhouette.
// Each instance is a single rigid piece, so a loose one retains all its trim.
function sleeve(r: number, wrap: string, detailed: boolean, style: ChainStyle) {
  type Ring = [radius: number, y: number, ink: string, shade: number]
  const strip = style.layout === 'pairs'
  const kraft = strip ? '#73372a' : '#bd8553',
    foil = strip ? wrap : '#dda862'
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
  if (strip) {
    // Crushed paper caps and recessed scroll of rolled paper on the exposed row.
    const tip = style.flash ? '#a64b34' : '#be8453'
    rings.splice(
      0,
      16,
      [0, -0.126, tip, 0.61],
      [0.34, -0.126, tip, 0.84],
      [0.56, -0.125, tip, 0.74],
      [0.66, -0.124, tip, 0.89],
      [0.72, -0.122, tip, 0.47],
      [0.79, -0.122, tip, 0.93],
      [0.86, -0.124, wrap, 0.71],
      [0.91, -0.129, wrap, 1.15],
      [1, -0.129, wrap, 0.81],
      [1, -0.124, wrap, 0.56],
      [1, -0.121, wrap, 1.1],
    )
    rings.splice(
      -12,
      12,
      [0.98, 0.095, wrap, 0.96],
      [0.94, 0.11, wrap, 0.71],
      [0.83, 0.12, wrap, 1.16],
      [0.73, 0.124, wrap, 0.81],
      [0.43, 0.123, tip, 0.53],
      [0, 0.124, tip, 0.23],
    )
  }
  const radial = detailed ? (strip ? 28 : 52) : 14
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
    const pinch = pressure * (strip ? 0.11 : 0.22) + rim * (strip ? 0.14 : 0.073)
    const line = cos(angle + 0.28 + y * 7.7)
    const seam = exp((line - 1) * 123)
    const dip = exp((cos(angle + 0.41 + y * 7.7) - 1) * 95)
    const wrinkle = sin(12 * angle + 0.38 * sin(35 * y) + y * 16) * sin(5 * angle - 9 * y)
    const radius = size * r * (1 + pinch * pleat + 0.016 * wrinkle + 0.018 * seam - 0.012 * dip)
    const shift = (0.003 * pressure + (strip ? 0.008 : 0.001) * rim) * pleat * size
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

  constructor(
    count: number,
    detailed: boolean,
    private style: ChainStyle,
  ) {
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
        index.push(back, i, next - this.facets, i, next, next - this.facets)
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
    const width = this.style.jacket * (branch ? 0.59 : 1)
    const strip = this.style.layout === 'pairs'
    const start = 2 * id + Number(branch)
    const wobble = sin(start * 2.7) * (strip ? width * 0.18 : 0.006)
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
      const band = !strip && !branch && start === 0 && k < this.steps * 0.64
      ink.set(
        strip ? (this.style.flash ? '#bc8365' : '#e5d7a8') : band ? '#007e91' : branch ? '#85734e' : '#c59156',
      )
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
        const thread = strip ? Math.cos(3 * angle + 8 * t) : 0
        const r = scale * fold * seam * fins * (1 + 0.12 * thread)
        const tint = fold * fold * (j === 1 ? 0.59 : seam)
        this.xyz.setXYZ(this.count, point.x + r * nx, point.y + r * ny, Math.max(0.00002, point.z + r * nz))
        this.normals.setXYZ(this.count, nx, ny, nz)
        const stripe = strip && thread < -0.13 && !spent
        this.rgb.setXYZ(
          this.count++,
          (ink.r * (stripe ? 0.085 : 1) + 3.1 * glow) * tint,
          (ink.g * (stripe ? 0.31 : 1) + 0.22 * glow) * tint,
          ink.b * (stripe ? 0.23 : 1) * tint,
        )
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
  style: ChainStyle
  socket: T.Vector3
  wrap: string
  parts: T.InstancedMesh
  lace: Lacing
  debris: T.InstancedMesh
  restBounds: T.Box3
  rest: T.Matrix4[]
  knots: T.Vector3[]
  tips: T.Vector3[]
}

const batches = new WeakMap<T.Object3D, Binding>()

// Alternate the two rows about a continuous crease. The centre thread passes
// between the rows, while a little colour, paper roll and stagger vary by port.
function paired(b: Binding, i: number, random: () => number, phase: number, kink: number) {
  const { style } = b,
    count = b.rest.length
  const side = i % 2 ? -1 : 1
  const pitch = 0.801 / (count / 2 - 1)
  const v = (i >> 1) / (count / 2 - 1)
  const folded = style.flash
  const bend = folded ? 5.2 : 3.4
  const wave = Math.sin(v * bend + phase) - Math.sin(phase)
  const slack = Math.sin(v * 13 + kink) - Math.sin(kink)
  const x = style.curve * (wave + 0.077 * slack)
  const y = socket.y - v * 0.801
  const r = pitch * (0.426 + random() * 0.009)
  const h = style.body * (0.967 + 0.058 * random())
  const split = r * (0.14 + random() * 0.047)
  const knot = b.knots[i].set(x, y + side * r * 0.35 - r * 0.35, style.jacket * 1.08)
  if (i === 0) knot.copy(b.socket)
  const lead = r * (0.82 + 0.11 * random())
  // A hint of fan under the fold, small enough to preserve sleeve clearance.
  const angle = (random() - 0.5) * 0.012 + side * 0.017 * sin(phase + v * 5)
  const pos = point.set(x + side * (lead + h) * cos(angle), y + side * split + (lead + h) * sin(angle), r)
  return { r, h, angle, pos }
}

// A looser folded garland and a shorter open line with larger, widely
// separated side branches. The terminal tuft stays aligned when re-placed.
function spaced(b: Binding, i: number, random: () => number, phase: number, kink: number, sway: number) {
  const { style } = b,
    count = b.rest.length
  const open = style.layout === 'open'
  const v = i / Math.max(1, count - 1),
    side = i % 2 ? -1 : 1
  const distance = 0.808 * v
  const x = (sway * sin((open ? 6 : 9) * v + phase) + 0.013 * sin(23 * v + kink)) * Math.min(1, 4 * v)
  const sweep = side * (open ? 0.008 + 0.011 * random() : 0.053 + 0.035 * random())
  const knot = b.knots[i].set(x + sweep, socket.y - distance, style.jacket + 0.002 * random())
  if (!i) knot.copy(b.socket)
  else knot.y += (random() - 0.5) * (open ? 0.025 : 0.014)
  let angle = (random() - 0.5) * (open ? 1.69 : 1.15)
  const r =
    radius * (i === count - 1 ? 1.34 : 0.88 + 0.21 * random()) * (open ? 1.44 : Math.min(1, style.body / 0.034))
  const h = style.body * (i === count - 1 ? 1.31 : 0.86 + random() * 0.24)
  const lead = open ? 0.049 + random() * 0.042 : 0.014 + random() * 0.017
  // Avoid starting with two crossed bodies on the same side. Respect the
  // lower lip of the preceding rolled sleeve when choosing the next angle.
  if (i > 1) {
    const prev = b.rest[i - 2].elements
    const clearance = prev[13] - Math.abs(prev[5]) * half - prev[14] - 1.12 * r - knot.y
    // The highest end is the far cap for positive slopes and the near
    // cap for negative slopes. If the knot is already past the available
    // space, slide its branch down the fold rather than forcing a steeper
    // angle that crowds every following link. Keep the lead length intact.
    angle = Math.min(angle, Math.asin(T.MathUtils.clamp(clearance / (lead + 2 * h), 0, 1)))
    if (clearance < 0) knot.y += Math.min(0, clearance - lead * sin(angle))
  }
  const pos = point.set(knot.x + side * (lead + h) * cos(angle), knot.y + (lead + h) * sin(angle), r)
  return { r, h, angle, pos }
}

function place(b: Binding, random: () => number) {
  const count = b.rest.length
  b.restBounds.makeEmpty()
  const local = new T.Box3()
  const vertices = b.parts.geometry.attributes.position
  const phase = random() * tau,
    kink = random() * tau,
    sway = b.style.curve * (0.51 + 0.58 * random())
  const strip = b.style.layout === 'pairs'
  for (let i = 0; i < count; i++) {
    const side = i % 2 ? -1 : 1
    const { r, h, angle, pos } = strip
      ? paired(b, i, random, phase, kink)
      : spaced(b, i, random, phase, kink, sway)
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
    if (index === 0 && !strip) ink.setRGB(0.032, 1.52, 6.42)
    else ink.setRGB(0.77 + 0.21 * random(), 0.81 + 0.21 * random(), 0.92 + 0.32 * random())
    b.parts.setColorAt(index, ink)
  }
  b.parts.instanceColor!.needsUpdate = true
}

// The short free end uses the same braided mesh and thermal coordinates as
// the other articles. The moving string starts exactly at its socket.
function freeEnd(parent: T.Group, detailed: boolean, socket: T.Vector3, width: number) {
  const path = new T.CatmullRomCurve3([
    socket.clone(),
    new T.Vector3(0.013, 0.923, Math.max(0.009, width * 1.42)),
    new T.Vector3(-0.007, 0.966, Math.max(0.016, width * 1.47)),
    new T.Vector3(-0.039, 1, Math.max(0.022, width * 1.48)),
  ])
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
  id = 'traca',
) {
  // The printed sales carton belongs to the shop. It is not under the rope.
  print?.map?.dispose()
  print?.bumpMap?.dispose()
  print?.dispose()
  const style = chainStyle(id)
  const stock = wrap === '#e83713' ? '#d09a5a' : wrap
  const parts = new T.InstancedMesh(
    sleeve(radius, stock, detailed, style),
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.83 }),
    count,
  )
  const lace = new Lacing(count, detailed, style)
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
  const plug = socket.clone()
  const width = Math.max(0.0052, style.jacket * 0.67)
  plug.z = Math.max(plug.z, width * 1.61)
  freeEnd(parent, detailed, plug, width)
  const b: Binding = {
    style,
    socket: plug,
    wrap: stock,
    parts,
    lace,
    debris,
    restBounds: new T.Box3(),
    rest: Array.from({ length: count }, () => new T.Matrix4()),
    knots: Array.from({ length: count }, () => new T.Vector3()),
    tips: Array.from({ length: count }, () => new T.Vector3()),
  }
  batches.set(parent, b)
  place(b, seed(id === 'traca' ? 'Traca Valenciana' : id))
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
        ink.set(fragments % 4 === 0 ? b.wrap : fragments % 3 === 0 ? '#382b25' : '#948478')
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

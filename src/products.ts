import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { creaseLabel, rolledEdge, pressedCard, fray } from './products/paper'
import type { Product } from './catalog'
import { accent, wingPrint, wrapper } from './products/art'

const pi = Math.PI
const gold = '#e6ae4e'
const black = '#221c2b'
const card = '#b27c50'
type Surface = THREE.MeshStandardMaterial | string
type Point = [number, number, number]

function paper(texture: THREE.Texture) {
  return new THREE.MeshStandardMaterial({ map: texture, roughness: 0.42 })
}

// Decorative props use local, unitless coordinates. The front of a printed sleeve is always +Z.
class Prop {
  constructor(readonly detailed: boolean) {}
  group = new THREE.Group()
  palette = new Map<string, THREE.MeshStandardMaterial>()

  surface(finish: Surface) {
    if (typeof finish !== 'string') return finish
    if (!this.palette.has(finish)) {
      const metallic = finish === gold || finish === '#bcc4ce'
      this.palette.set(
        finish,
        new THREE.MeshStandardMaterial({
          color: finish,
          metalness: metallic ? 0.34 : 0.03,
          roughness: metallic ? 0.26 : 0.54,
        }),
      )
    }
    return this.palette.get(finish)!
  }

  part(geometry: THREE.BufferGeometry, finish: Surface, x: number, y: number, z: number) {
    const mesh = new THREE.Mesh(geometry, this.surface(finish))
    mesh.position.set(x, y, z)
    mesh.castShadow = true
    mesh.receiveShadow = true
    this.group.add(mesh)
    return mesh
  }

  lip(y: number, radius: number, color: string, inverted = false, metal = false) {
    if (!this.detailed) return
    const m = new THREE.MeshStandardMaterial({
      color,
      vertexColors: true,
      roughness: metal ? 0.39 : 0.67,
      metalness: metal ? 0.52 : 0.036,
    })
    const part = this.part(rolledEdge(radius, inverted, metal), m, 0, y, 0)
    part.userData.finish = metal ? 0.44 : 0.31
  }
  card(y: number, radius: number, color: string, inverted = false) {
    if (!this.detailed) return
    const m = new THREE.MeshStandardMaterial({ color, vertexColors: true, roughness: 0.89 })
    const part = this.part(pressedCard(radius), m, 0, y, 0)
    part.userData.finish = 0.34
    if (inverted) part.rotation.x = Math.PI
  }

  tube(y: number, height: number, radius: number, finish: Surface, top = radius, open = false) {
    // Long paper sleeves need enough axial rings to crumple progressively.
    const rings = this.detailed && open ? Math.max(28, Math.ceil(height * 74)) : 1
    const geometry = new THREE.CylinderGeometry(
      top,
      radius,
      height,
      this.detailed ? (open ? 156 : 96) : 48,
      rings,
      open,
      -pi,
    )
    if (this.detailed && open) creaseLabel(geometry)
    return this.part(geometry, finish, 0, y + height / 2, 0)
  }

  box(y: number, height: number, width: number, depth: number, finish: Surface) {
    return this.part(new RoundedBoxGeometry(width, height, depth, 2, 0.016), finish, 0, y + height / 2, 0)
  }

  cord(points: Point[], width = 0.019) {
    const path = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)))
    const pitch = path.getLength() / (width * 6.4)
    const turns = this.detailed ? Math.min(384, Math.ceil(pitch * 81)) : 26
    const cable = new THREE.TubeGeometry(path, turns, width, this.detailed ? 60 : 9)
    if (this.detailed) {
      // Six helical ribs give the braided yarn a lobed silhouette at macro range.
      const { position, normal, uv } = cable.attributes
      const pt = new THREE.Vector3(),
        out = new THREE.Vector3()
      for (let i = 0; i < position.count; i++) {
        const s = uv.getX(i),
          t = uv.getY(i)
        const a = 12 * pi * (t + s * pitch)
        const b = 12 * pi * (t - s * pitch * 0.84)
        const lay = 0.5 + 0.5 * Math.cos(a * 0.5) * Math.cos(b * 0.5)
        const ridge = lay * Math.cos(a) + (1 - lay) * Math.cos(b)
        const loft = 0.013 * Math.sin(16 * pi * t - s * 13) + 0.011 * Math.cos(8 * pi * t + s * 31)
        const relief = width * (0.065 * ridge + 0.012 * Math.sin(42 * pi * t + 56 * s) + loft)
        pt.fromBufferAttribute(position, i).addScaledVector(out.fromBufferAttribute(normal, i), relief)
        position.setXYZ(i, pt.x, pt.y, pt.z)
      }
      cable.computeVertexNormals()
    }
    this.part(cable, this.detailed ? '#208054' : '#15ab66', 0, 0, 0)
    if (this.detailed) {
      // Loose paper fibres bow away from the jacket and end in frayed tips.
      // UV.x keeps individual threads attached to the retreating cut line.
      const positions: number[] = [],
        uv: number[] = [],
        indices: number[] = []
      let seed = 68197
      const rand = () => (seed = Math.imul(seed, 16807) >>> 0) / 4294967296
      const n = new THREE.Vector3(),
        b = new THREE.Vector3(),
        pt = new THREE.Vector3()
      for (let i = 0; i < Math.round(pitch * 53); i++) {
        const s = rand(),
          a = rand() * pi * 2,
          length = ((0.57 + rand() * 1.8) * width) / path.getLength()
        const height = 0.14 + rand() * 0.32,
          tilt = rand() - 0.34,
          span = 0.014 + 0.033 * rand()
        for (let j = 0; j <= 6; j++) {
          const t = j / 6,
            u = Math.min(1, s + t * length)
          const m = Math.min(turns - 1, Math.floor(u * turns)),
            w = u * turns - m
          n.lerpVectors(cable.normals[m], cable.normals[m + 1], w)
          b.lerpVectors(cable.binormals[m], cable.binormals[m + 1], w)
          const angle = a + tilt * t
          for (const side of [-1, 1]) {
            const theta = angle + side * span * (1 - 0.98 * t)
            const radius = width * (0.945 + height * Math.sin(t * 2.35))
            path
              .getPointAt(u, pt)
              .addScaledVector(n, -Math.cos(theta) * radius)
              .addScaledVector(b, Math.sin(theta) * radius)
            positions.push(...pt.toArray())
            uv.push(u, theta / (pi * 2))
          }
          if (j > 0) {
            const k = positions.length / 3 - 4
            indices.push(k, k + 1, k + 3, k, k + 3, k + 2)
          }
        }
      }
      const fibres = new THREE.BufferGeometry()
      fibres.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
      fibres.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
      fibres.setIndex(indices)
      fibres.computeVertexNormals()
      this.part(fibres, '#73bc72', 0, 0, 0).userData.threads = true
    }
    const tip = path.getPoint(1)
    const end = new THREE.SphereGeometry(width, this.detailed ? 36 : 10, this.detailed ? 20 : 8)
    if (this.detailed) {
      const p = end.attributes.position
      for (let i = 0; i < p.count; i++) {
        const bumps = 0.93 + 0.064 * Math.sin(p.getX(i) * 1917 + p.getY(i) * 1377 + p.getZ(i) * 1889)
        p.setXYZ(i, bumps * p.getX(i), bumps * p.getY(i), bumps * p.getZ(i))
      }
      end.computeVertexNormals()
    }
    const surface = this.part(end, this.detailed ? '#463c29' : card, tip.x, tip.y, tip.z)
    surface.userData.terminal = true
    if (this.detailed) {
      const tuft = new THREE.Mesh(
        fray(width),
        new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.89 }),
      )
      tuft.userData.finish = 3.24
      surface.add(tuft)
      surface.scale.y = 0.39
      surface.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), path.getTangentAt(1))
    }
  }
}

function cake(prop: Prop, print: Surface, count: number) {
  const rows = Math.max(1, Math.floor(Math.sqrt(count)))
  const columns = Math.ceil(count / rows)
  const width = 0.54 + 0.18 * columns
  const depth = 0.38 + 0.17 * rows
  const stepX = (width - 0.04) / columns
  const stepZ = (depth - 0.04) / rows
  prop.box(0, 0.95, width, depth, print)
  prop.box(0.94, 0.027, width, depth, black)
  if (prop.detailed) {
    const x = -width * 0.34,
      z = depth * 0.5
    prop.cord(
      [
        [x, 0.83, z - 0.025],
        [x, 0.843, z + 0.044],
        [x - 0.06, 0.902, z + 0.098],
        [x - 0.11, 0.874, z + 0.17],
      ],
      0.017,
    )
  }
  // Recessed, rolled paper rims. Instancing keeps the perforated top to a single draw.
  const profile = [
    [0.124, 0],
    [0.124, 0.044],
    [0.12, 0.05],
    [0.096, 0.05],
    [0.093, 0.044],
    [0.093, 0],
  ]
  const radiusScale = Math.min(stepX, stepZ) / 0.26
  const rim = new THREE.LatheGeometry(
    profile.map(([r, y]) => new THREE.Vector2(r * radiusScale, y)),
    24,
  )
  if (prop.detailed) {
    const p = rim.attributes.position
    for (let i = 0; i < p.count; i++) {
      const a = i / 6
      const x = p.getX(i),
        z = p.getZ(i)
      p.setXYZ(
        i,
        x * (1 + 0.012 * Math.sin(5.1 * a)),
        p.getY(i) + 0.0018 * Math.cos(a * 1.3),
        z * (1 + 0.01 * Math.sin(8.7 * a)),
      )
    }
    rim.computeVertexNormals()
  }
  const shades = [card, card, '#ebbd80', '#ffe2b5', '#684435', '#0b090f']
  const tint: number[] = []
  for (let i = 0; i < rim.attributes.position.count; i++) {
    tint.push(...new THREE.Color(shades[i % profile.length]).toArray())
  }
  rim.setAttribute('color', new THREE.Float32BufferAttribute(tint, 3))
  const rims = new THREE.InstancedMesh(rim, new THREE.MeshStandardMaterial({ vertexColors: true }), count)
  for (let i = 0; i < count; i++) {
    const x = ((i % columns) - (columns - 1) / 2) * stepX
    const z = (Math.floor(i / columns) - (rows - 1) / 2) * stepZ
    rims.setMatrixAt(i, new THREE.Matrix4().makeTranslation(x, 0.962, z))
  }
  rims.userData.ports = true
  rims.userData.finish = 0.34
  prop.group.add(rims)
}

function rocket(prop: Prop, print: Surface, wrap: string) {
  const shaft = prop.part(
    new RoundedBoxGeometry(0.035, 0.7, 0.033, 2, prop.detailed ? 0.002 : 0.016),
    '#deb073',
    -0.049,
    0.35,
    -0.075,
  )
  shaft.userData.finish = 0.23
  prop.cord(
    [
      [0, 0.405, 0],
      [0.008, 0.338, 0.008],
      [0.061, 0.308, 0.03],
      [0.079, 0.268, 0.03],
    ],
    0.012,
  )
  prop.tube(0.367, 0.058, 0.084, black, 0.105)
  prop.tube(0.39, 0.418, 0.111, print, 0.111, true)
  prop.tube(0.379, 0.019, 0.114, gold)
  prop.tube(0.783, 0.035, 0.114, black)
  prop.tube(0.797, 0.023, 0.15, gold)
  prop.tube(0.819, 0.202, 0.154, wrap, 0.005).userData.finish = 0.274
  prop.tube(0.835, 0.014, 0.145, '#fff3cc', 0.134)
  prop.lip(0.379, 0.1154, '#c38f48', true)
  prop.card(0.367, 0.092, '#a77848', true)
  prop.lip(0.801, 0.15, '#dfa04e')
}

function fountain(prop: Prop, print: Surface, trim: string) {
  prop.tube(0, 0.082, 0.463, black, 0.441)
  prop.tube(0.032, 0.024, 0.469, trim)
  prop.tube(0.079, 0.816, 0.444, print, 0.055, true)
  prop.tube(0.891, 0.035, 0.058, gold, 0.052)
  prop.lip(0.926, 0.053, '#d99c57')
  prop.card(0.927, 0.053, '#b08260')
  prop.cord([
    [0, 0.923, 0],
    [-0.023, 0.975, 0],
    [-0.106, 0.996, 0],
    [-0.165, 0.981, 0],
  ])
}

function spinner(prop: Prop, product: Product, print: Surface) {
  if (product.id === 'ojos-locos') {
    if (prop.detailed)
      prop.cord(
        [
          [-0.423, 0.49, 0.032],
          [-0.512, 0.52, 0.039],
          [-0.57, 0.607, 0.07],
          [-0.675, 0.615, 0.101],
        ],
        0.02,
      )
    // Illustrated spinning disc, front towards +Z in the catalogue.
    const disc = prop.part(new THREE.CylinderGeometry(0.49, 0.49, 0.15, 48), print, 0, 0.49, 0)
    disc.rotation.x = Math.PI / 2
    const ring = prop.part(new THREE.TorusGeometry(0.466, 0.033, 10, 48), gold, 0, 0.49, 0.067)
    ring.rotation.z = 0.2
    for (const sign of [-1, 1]) {
      const eye = prop.part(new THREE.SphereGeometry(0.192, 24, 16), '#ffffef', sign * 0.188, 0.51, 0.092)
      eye.scale.z = 0.3
      const center = prop.part(
        new THREE.SphereGeometry(0.104, 24, 16),
        black,
        sign * 0.15,
        0.51 + sign * 0.055,
        0.146,
      )
      center.scale.z = 0.22
      prop.part(
        new THREE.SphereGeometry(0.036, 12, 12),
        '#ffffff',
        sign * 0.15 - 0.028,
        0.54 + sign * 0.055,
        0.165,
      )
    }
    return
  }
  const shape = new THREE.Shape()
    .moveTo(0, 0.31)
    .lineTo(0.61, 0.036)
    .quadraticCurveTo(0.95, -0.055, 0.88, 0.342)
    .bezierCurveTo(1.13, 0.975, 0.99, 1.17, 0.55, 0.9)
    .lineTo(0, 0.67)
    .lineTo(0, 0.31)
  const wing = new THREE.ExtrudeGeometry(shape, { depth: 0.039, bevelEnabled: false })
  const pattern = paper(wingPrint(product))
  for (const sign of [-1, 1]) {
    const part = prop.part(wing, pattern, 0, 0.06, -0.01)
    part.scale.set(sign * 0.924, 0.82, 1)
    part.rotation.y = -sign * 0.32
  }
  prop.tube(0.044, 0.78, 0.154, print, 0.154, true)
  prop.tube(0, 0.074, 0.158, gold)
  prop.lip(0.002, 0.1595, '#ca9255', true)
  prop.card(-0.005, 0.154, '#a67850', true)
  if (prop.detailed) prop.tube(-0.008, 0.01, 0.031, black).userData.finish = 0.39
  prop.tube(0.814, 0.167, 0.159, accent(product), 0.004)
  prop.cord([
    [0, 0.016, 0.03],
    [0, -0.061, 0.055],
    [-0.089, -0.125, 0.058],
  ])
}

function chain(prop: Prop, product: Product, print: Surface) {
  prop.cord([
    [0, 0, 0],
    [0, 0.93, 0],
    [0.06, 1.01, 0],
    [0.15, 1.017, 0.03],
  ])
  const count = product.shots
  const step = 0.78 / Math.ceil(count / 2)
  const r = Math.min(0.047, step * 0.41)
  const sticks = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(r, r, 0.258, 18),
    prop.surface(product.wrap),
    count,
  )
  const ends = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(r * 1.03, r * 1.03, 0.036, 18),
    prop.surface(gold),
    count,
  )
  for (let i = 0; i < count; i++) {
    const sign = i % 2 ? 1 : -1
    const matrix = new THREE.Matrix4().makeRotationZ(sign * 1.02)
    const y = 0.104 + step * Math.floor(i / 2)
    sticks.setMatrixAt(i, matrix.setPosition(sign * 0.113, y, 0))
    ends.setMatrixAt(i, matrix.setPosition(sign * 0.21, y - 0.059, 0))
  }
  sticks.userData.ports = true
  prop.group.add(sticks, ends)
  prop.box(0.615, 0.27, 0.469, 0.109, print)
}

function sparkler(prop: Prop, print: Surface) {
  prop.tube(0, 0.54, 0.143, print, 0.143, true)
  prop.tube(0, 0.022, 0.145, gold)
  prop.tube(0.519, 0.031, 0.146, black)
  prop.lip(0.549, 0.147, '#845438')
  const rod = new THREE.CylinderGeometry(0.016, 0.017, 0.5, prop.detailed ? 20 : 6, prop.detailed ? 98 : 26)
  const vertices = rod.attributes.position
  for (let i = 0; i < vertices.count; i++) {
    const phi = Math.atan2(vertices.getX(i), vertices.getZ(i)),
      height = vertices.getY(i)
    const jitter =
      Math.sin(Math.round(vertices.getX(i) * 1e5) + Math.round(vertices.getZ(i) * 1e5) * 19 + height * 251.31) *
      12857.24
    const r = prop.detailed
      ? 1 +
        0.067 * Math.sin(7 * phi + height * 298) +
        0.27 * (jitter - Math.floor(jitter) - 0.5) +
        0.048 * Math.sin(height * 121)
      : 1 + 0.16 * Math.sin(i * 1234)
    vertices.setXYZ(i, r * vertices.getX(i), height, r * vertices.getZ(i))
  }
  rod.computeVertexNormals()
  const stick = new THREE.MeshStandardMaterial({ color: '#b5ae9f', flatShading: !prop.detailed })
  for (let i = -2; i < 3; i++) {
    const rodMesh = prop.part(rod, stick, i * 0.11, 0.747 - Math.abs(i) * 0.026, 0.018 * (i % 2))
    rodMesh.rotation.z = -i * 0.22
    // Coating joins the base even where the outer wires splay away from it.
    if (prop.detailed && Math.abs(i) === 2) {
      const adjusted = rod.clone()
      const v = adjusted.attributes.position
      for (let j = 0; j < v.count; j++) {
        const a = THREE.MathUtils.smoothstep(-v.getY(j), 0.13, 0.221)
        v.setX(j, v.getX(j) - i * a * 0.018)
      }
      adjusted.computeVertexNormals()
      rodMesh.geometry = adjusted
    }
  }
}

function smoke(prop: Prop, print: Surface) {
  prop.tube(0, 0.05, 0.308, '#bcc4ce')
  prop.tube(0.048, 0.7, 0.302, print, 0.302, true)
  prop.tube(0.744, 0.04, 0.308, '#bcc4ce')
  prop.tube(0.782, 0.044, 0.289, black, 0.17).userData.finish = 0.44
  prop.tube(0.824, prop.detailed ? 0.041 : 0.044, 0.109, gold)
  prop.lip(0.784, 0.309, '#bbbdc4', false, true)
  prop.lip(0.868, 0.111, '#bc8f5a')
  prop.card(0.87, 0.111, '#a07352')
  prop.cord(
    [
      [0, 0.862, 0],
      [0.026, 0.95, 0.041],
      [0.144, 0.97, 0],
      [0.239, 0.942, 0],
    ],
    0.023,
  )
}

function cylinder(prop: Prop, print: Surface, slender: boolean) {
  const radius = slender ? 0.102 : 0.213
  const top = slender ? 0.863 : 0.786
  prop.tube(0, 0.052, radius, black)
  prop.tube(0.048, top - 0.049, radius, print, radius, true)
  prop.tube(top - 0.012, 0.03, radius * (prop.detailed ? 1.003 : 1.008), gold)
  prop.tube(top + 0.018, prop.detailed ? 0.002 : 0.01, radius * 0.89, card)
  prop.lip(top + 0.021, radius * 1.019, '#cd9956')
  prop.card(top + 0.026, radius, '#be966a')
  prop.lip(radius * 0.054, radius * 1.01, '#4e3e39', true)
  prop.tube(
    top + (prop.detailed ? 0.023 : 0.027),
    0.009,
    radius * (prop.detailed ? 0.32 : 0.36),
    black,
  ).userData.finish = 0.39
  prop.cord(
    [
      [0, top + 0.032, 0],
      [0.004, 0.952, 0.024],
      [-0.087, 1.013, 0],
      [-0.171, 1.019, -0.02],
    ],
    slender ? 0.016 : 0.025,
  )
}

/** A free-standing, 1 unit tall prop, with the origin on the ground. */
export function createProduct(product: Product, detailed = true): THREE.Group {
  const prop = new Prop(detailed)
  const print = paper(wrapper(product, detailed))
  switch (product.kind) {
    case 'rocket':
      rocket(prop, print, product.wrap)
      break
    case 'cake':
      cake(prop, print, product.shots)
      break
    case 'fountain':
      fountain(prop, print, accent(product))
      break
    case 'spinner':
      spinner(prop, product, print)
      break
    case 'sparkler':
      sparkler(prop, print)
      break
    case 'chain':
      chain(prop, product, print)
      break
    case 'smoke':
      smoke(prop, print)
      break
    default:
      cylinder(prop, print, product.kind === 'roman' && product.id !== 'rafaga')
  }
  const model = new THREE.Group()
  const bounds = new THREE.Box3().setFromObject(prop.group, true)
  const height = bounds.max.y - bounds.min.y
  prop.group.scale.setScalar(1 / height)
  prop.group.position.y = -bounds.min.y / height
  model.add(prop.group)
  model.name = product.id
  return model
}

// Actual world-space origins from instanced props, including angled cases.
export function shotPorts(prop: THREE.Object3D, kind: Product['kind']) {
  const ports: THREE.Vector3[] = []
  prop.updateWorldMatrix(true, true)
  const m = new THREE.Matrix4()
  prop.traverse((o) => {
    if (!(o instanceof THREE.InstancedMesh) || !o.userData.ports) return
    for (let i = 0; i < o.count; i++) {
      o.getMatrixAt(i, m)
      const port = new THREE.Vector3(0, kind === 'cake' ? 0.044 : 0, 0).applyMatrix4(m).applyMatrix4(o.matrixWorld)
      ports.push(port)
    }
  })
  if (kind === 'chain') ports.reverse()
  return ports
}

export function disposeProduct(model: THREE.Group): void {
  const surfaces = new Set<THREE.MeshStandardMaterial>()
  const geometries = new Set<THREE.BufferGeometry>()
  model.traverse((child) => {
    if (child instanceof THREE.InstancedMesh) child.dispose()
    if (child instanceof THREE.Mesh) {
      geometries.add(child.geometry)
      surfaces.add(child.material)
    }
  })
  for (const geometry of geometries) geometry.dispose()
  for (const mat of surfaces) {
    mat.map?.dispose()
    mat.dispose()
  }
}

function setUpStudio() {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 12)
  camera.position.z = 5
  const key = new THREE.DirectionalLight('#fff8e9', 2.8)
  const fill = new THREE.DirectionalLight('#d5e8ff', 1.16)
  const rim = new THREE.DirectionalLight('#fff3c8', 3.65)
  key.position.set(-4, 5, 4)
  fill.position.set(4, 0.8, 3)
  rim.position.set(2, 3, -3)
  scene.add(key, fill, rim, new THREE.HemisphereLight('#fff', '#a597aa', 1.12))
  const thumbnail = document.createElement('canvas').getContext('2d')!
  return { renderer, scene, camera, thumbnail }
}

let studio: ReturnType<typeof setUpStudio> | undefined

/** Reuse the same context for the entire catalogue. The canvas is read immediately after drawing. */
export function renderProductIcon(product: Product, size = 240): string {
  const { renderer, scene, camera, thumbnail } = (studio ??= setUpStudio())
  if (thumbnail.canvas.width !== size || thumbnail.canvas.height !== size) {
    renderer.setSize(2 * size, 2 * size, false)
    thumbnail.canvas.width = thumbnail.canvas.height = size
    thumbnail.imageSmoothingQuality = 'high'
  }
  const pivot = new THREE.Group()
  const model = createProduct(product, false)
  pivot.add(model)
  const tilt = {
    rocket: -0.7,
    cracker: -0.58,
    roman: -0.72,
    cake: 0,
    fountain: -0.1,
    sparkler: -0.43,
    spinner: -0.48,
    chain: -0.33,
    smoke: -0.22,
  }
  const box = product.kind === 'cake'
  pivot.rotation.set(box ? 0.47 : 0.23, box ? -0.52 : 0, tilt[product.kind], 'XZY')
  const bounds = new THREE.Box3().setFromObject(pivot, true)
  const center = bounds.getCenter(new THREE.Vector3())
  const extent = bounds.getSize(new THREE.Vector3())
  pivot.position.copy(center).negate()
  camera.zoom = 1.87 / Math.max(extent.x, extent.y)
  camera.updateProjectionMatrix()
  scene.add(pivot)
  try {
    renderer.render(scene, camera)
    thumbnail.clearRect(0, 0, size, size)
    thumbnail.drawImage(renderer.domElement, 0, 0, size, size)
    return thumbnail.canvas.toDataURL('image/png')
  } finally {
    scene.remove(pivot)
    disposeProduct(model)
  }
}

export function disposeIconRenderer(): void {
  if (studio) {
    studio.renderer.dispose()
    studio.renderer.forceContextLoss()
    studio = undefined
  }
}

import { foil } from './products/foil'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import {
  carton,
  creaseLabel,
  rolledEdge,
  pressedCard,
  fray,
  socket,
  gatheredSleeve,
  paperGrain,
  foldedLid,
  facets,
} from './products/paper'
import { mark } from './products/anchors'
import { garland, bindChain } from './products/garland'
import { braid, cutEnd } from './products/weave'
import type { Product } from './catalog'
import { accent, stock, wingPrint, wrapper } from './products/art'

export { poseChain } from './products/garland'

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
  lid(y: number, r: number, color: string, hexagon = false) {
    const m = new THREE.MeshStandardMaterial({ color, vertexColors: true, roughness: 0.5 })
    const lid = this.part(foldedLid(r, this.detailed, hexagon), m, 0, y, 0)
    lid.userData.finish = 0.34
    return lid
  }
  trim(y: number, r: number, w: number, color: string) {
    const trim = this.part(
      new THREE.TorusGeometry(r, w, this.detailed ? 9 : 5, this.detailed ? 104 : 48),
      color,
      0,
      y,
      0,
    )
    trim.rotation.x = Math.PI / 2
  }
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
    if (this.detailed && typeof finish !== 'string') {
      finish.vertexColors = true
      return this.part(carton(width, height, depth), finish, 0, y + height / 2, 0)
    }
    return this.part(new RoundedBoxGeometry(width, height, depth, 2, 0.016), finish, 0, y + height / 2, 0)
  }

  mouth(y: number, height: number, radius: number, finish: string) {
    // Recessed centre and rolled fibre lip. The final row of the mesh
    // and the dye injector share this exact plane.
    const wall = this.tube(y, height, radius, finish, radius, true)
    wall.userData.finish = 0.34
    const inside = this.tube(y + height * 0.48, height * 0.44, radius * 0.92, '#160d0a')
    inside.userData.finish = 0.39
    this.trim(y + height, radius * 0.9, radius * 0.098, finish)
    mark(wall, 'origin', 0, height * 0.5, 0)
  }
  cord(points: Point[], width = 0.019) {
    const path = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)))
    if (this.detailed) {
      const { core, cloth } = braid(path, width)
      this.part(core, '#24452c', 0, 0, 0)
      const yarn = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.89 })
      this.part(cloth, yarn, 0, 0, 0).userData.threads = true
    } else {
      this.part(new THREE.TubeGeometry(path, 26, width, 9), '#15ab66', 0, 0, 0)
    }
    const tip = path.getPoint(1)
    const end = this.detailed ? cutEnd(width) : new THREE.SphereGeometry(width, 10, 8)
    const material = this.detailed ? new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.89 }) : card
    const surface = this.part(end, material, tip.x, tip.y, tip.z)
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
  mark(prop.box(0.94, 0.027, width, depth, black), 'origin', 0, 0.0135)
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
      const a = (2 * pi * Math.floor(i / profile.length)) / 24
      const x = p.getX(i),
        z = p.getZ(i)
      p.setXYZ(
        i,
        x * (1 + 0.012 * Math.sin(19 * a)),
        p.getY(i) + 0.0018 * Math.cos(a * 5),
        z * (1 + 0.01 * Math.sin(13 * a)),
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
    const pose = new THREE.Matrix4().makeRotationY(prop.detailed ? (i % 4) * pi * 0.5 : 0)
    rims.setMatrixAt(i, pose.setPosition(x, 0.962, z))
  }
  rims.userData.ports = true
  rims.userData.finish = 0.34
  prop.group.add(rims)
}

function rocket(prop: Prop, print: Surface, product: Product) {
  const { id } = product
  const flat = id === 'roncador' || id === 'trueno-rojo' || id === 'carcajada'
  const color = id === 'color-show'
  const cap = flat
    ? id === 'roncador'
      ? black
      : stock(product)
    : color
      ? '#293b76'
      : id === 'thunder'
        ? '#234b87'
        : id === 'volador'
          ? '#9c2735'
          : product.wrap
  const lower = color ? '#f7d22c' : id === 'trueno-rojo' ? '#962324' : id === 'carcajada' ? '#be1e22' : '#222533'
  const shaft = prop.part(new RoundedBoxGeometry(0.034, 0.608, 0.032, 2, 0.002), '#deb073', -0.049, 0.304, -0.062)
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
  // The sleeve, narrow boot and pressed cap each catch light differently.
  const collar = flat ? 0.464 : color ? 0.558 : 0.524
  prop.tube(0.367, collar - 0.349, 0.061, lower, 0.064)
  prop.trim(0.373, 0.061, 0.003, lower)
  prop.tube(collar - 0.017, 0.026, 0.064, lower, 0.106)
  prop.tube(collar, 0.809 - collar, 0.111, print, 0.111, true)
  prop.lip(collar, 0.111, lower, true)
  prop.card(0.367, 0.061, '#845e48', true)
  const throat = prop.tube(0.364, 0.003, 0.022, '#261917')
  mark(throat, 'origin', 0, -0.0015)
  prop.trim(collar + 0.002, 0.11, 0.003, lower)
  if (flat) {
    prop.tube(0.806, 0.019, 0.112, cap)
    prop.lid(0.826, 0.112, cap)
    prop.trim(0.818, 0.111, 0.004, cap)
  } else {
    prop.tube(0.805, 0.014, 0.114, cap)
    prop.tube(0.818, id === 'volador' ? 0.133 : 0.113, 0.114, cap, 0.006).userData.finish = 0.274
    prop.trim(0.818, 0.113, 0.0029, cap)
    prop.trim(0.804, 0.111, 0.0018, color ? '#be6c65' : '#c3ab8b')
  }
}

function fountain(prop: Prop, print: Surface, product: Product) {
  const hexagon = product.id === 'kilauea'
  if (hexagon || product.id === 'yellowstone') {
    const r = hexagon ? 0.374 : 0.235
    const base = prop.tube(0.059, 0.026, r * 1.024, '#ad7f54')
    const top = prop.tube(0.079, 0.816, r, print, r, true)
    if (hexagon) {
      facets(base.geometry)
      facets(top.geometry)
    }
    if (prop.detailed) {
      const lining = prop.tube(0.069, 0.826, r * 0.961, '#7f5746', r * 0.961, true)
      if (hexagon) facets(lining.geometry)
      lining.userData.support = true
    }
    prop.lid(0.898, r * 1.03, hexagon ? '#b64236' : '#ac695a', hexagon)
    prop.mouth(0.897, 0.029, 0.035, '#64473a')
  } else {
    prop.tube(0, 0.082, 0.463, '#ab5032', 0.441)
    prop.tube(0.032, 0.024, 0.469, '#efbb17')
    if (prop.detailed) prop.tube(0.065, 0.853, 0.401, '#7c5c49', 0.046, true).userData.support = true
    const sleeve = prop.tube(0.079, 0.816, 0.444, print, 0.055, true)
    // Fit the lettering to a tapered face while leaving the seam fixed.
    const uv = sleeve.geometry.attributes.uv
    for (let i = 0; i < uv.count; i++) {
      const u = uv.getX(i) - 0.5
      const weight = 1 - THREE.MathUtils.smoothstep(Math.abs(u), 0.12, 0.34)
      uv.setX(i, 0.5 + u * (1 + weight * (0.5 - uv.getY(i)) * 0.86))
    }
    prop.mouth(0.891, 0.035, 0.053, '#c4286d')
    prop.lip(0.926, 0.053, '#cd2678')
  }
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
    const disc = prop.part(new THREE.CylinderGeometry(0.49, 0.49, 0.108, 72), print, 0, 0.49, 0)
    disc.rotation.x = Math.PI / 2
    mark(disc, 'origin')
    mark(disc, 'edge0', -0.486)
    mark(disc, 'edge1', 0.486)
    for (const [r, h, tone] of [
      [0.476, 0.043, '#ffd400'],
      [0.395, 0.058, '#059dda'],
      [0.332, 0.064, '#da0c76'],
    ] as const) {
      const rim = prop.part(new THREE.TorusGeometry(r, 0.012, 9, 72), tone, 0, 0.49, h)
      rim.rotation.z = 0.2
    }
    const crown = prop.part(new THREE.SphereGeometry(0.291, 48, 20), '#ce1366', 0, 0.49, 0.057)
    crown.scale.z = 0.52
    return
  }
  const bee = product.id === 'abejitas'
  const shape = bee
    ? new THREE.Shape()
        .moveTo(0, 0.31)
        .bezierCurveTo(0.36, 0.113, 0.77, -0.064, 0.84, 0.12)
        .bezierCurveTo(0.89, 0.271, 0.754, 0.382, 0.565, 0.451)
        .bezierCurveTo(1.02, 0.468, 1.15, 0.848, 0.847, 0.948)
        .bezierCurveTo(0.54, 1.07, 0.31, 0.744, 0, 0.624)
        .lineTo(0, 0.31)
    : new THREE.Shape().moveTo(0, 0.061).bezierCurveTo(1.37, 0.14, 1.37, 0.838, 0, 0.93).lineTo(0, 0.061)
  const wing = new THREE.ExtrudeGeometry(shape, {
    depth: 0.021,
    bevelEnabled: true,
    bevelSize: 0.005,
    bevelThickness: 0.004,
    bevelSegments: 2,
    curveSegments: prop.detailed ? 38 : 14,
  })
  const pattern = paper(wingPrint(product))
  for (const sign of [-1, 1]) {
    const part = prop.part(wing, pattern, 0, 0.06, -0.01)
    part.scale.set(sign * 0.924, 0.82, 1)
    part.rotation.y = -sign * (bee ? 0.23 : 0.078)
  }
  const hub = prop.tube(0.044, 0.78, 0.154, print, 0.154, true)
  mark(hub, 'origin')
  for (const sign of [-1, 1]) {
    const edge = prop.tube(0.28, 0.023, 0.024, '#473025')
    edge.rotation.z = (sign * Math.PI) / 2
    edge.position.set(sign * 0.151, 0.415, 0)
    mark(edge, sign < 0 ? 'edge0' : 'edge1', 0, -0.0115)
  }
  prop.tube(0, 0.074, 0.158, bee ? '#321e1c' : '#0d535d')
  prop.lip(0.002, 0.1595, '#ca9255', true)
  prop.card(-0.005, 0.154, '#a67850', true)
  if (prop.detailed) prop.tube(-0.008, 0.01, 0.031, black).userData.finish = 0.39
  prop.tube(0.814, bee ? 0.075 : 0.131, 0.158, accent(product), bee ? 0.14 : 0.053)
  prop.trim(0.81, 0.157, 0.007, bee ? '#312526' : '#119a7c')
  if (bee) prop.lid(0.891, 0.141, '#51321a')
  prop.cord([
    [0, 0.016, 0.03],
    [0, -0.061, 0.055],
    [-0.089, -0.125, 0.058],
  ])
}

function chain(prop: Prop, product: Product, print: THREE.MeshStandardMaterial) {
  garland(prop.group, 0, 0, product.shots, product.wrap, prop.detailed, print, product.id)
}

function sparkler(prop: Prop, print: Surface) {
  prop.tube(0, 0.54, 0.143, print, 0.143, true)
  prop.tube(0, 0.022, 0.145, '#bd7537')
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
  const tone = []
  for (let i = 0; i < vertices.count; i++) {
    const grit = 0.24 + 0.69 * Math.abs(Math.sin(127.61 * i) * Math.cos(49.617 * i))
    tone.push(grit, grit * 0.977, grit * 0.935)
  }
  rod.setAttribute('color', new THREE.Float32BufferAttribute(tone, 3))
  const stick = new THREE.MeshStandardMaterial({
    color: '#aaa391',
    vertexColors: true,
    roughness: 0.74,
    metalness: 0.22,
    flatShading: !prop.detailed,
  })
  for (let i = -2; i < 3; i++) {
    const rodMesh = prop.part(rod, stick, i * 0.11, 0.747 - Math.abs(i) * 0.026, 0.018 * (i % 2))
    rodMesh.rotation.z = -i * 0.22
    rodMesh.name = 'af:wire' + (i + 2)
    if (i === 0) mark(rodMesh, 'origin', 0, 0.25)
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

function smoke(prop: Prop, print: Surface, product: Product) {
  const hue = stock(product)
  prop.tube(0, 0.05, 0.302, hue)
  prop.tube(0.048, 0.7, 0.302, print, 0.302, true)
  prop.tube(0.744, 0.098, 0.302, hue)
  mark(prop.lid(0.848, 0.304, hue), 'wall', 0.304, 0, 0)
  prop.trim(0.818, 0.301, 0.004, hue)
  prop.lip(0.845, 0.304, hue)
  prop.mouth(0.845, 0.023, 0.042, '#99644b')
  // Spiral seam, crimped safety band and small creases where paper
  // folds onto the lid. These catch glancing light at the macro lens.
  if (prop.detailed) {
    const seam = new THREE.CylinderGeometry(0.303, 0.303, 0.694, 4, 50, true, 2.45, 0.036)
    creaseLabel(seam)
    const m = new THREE.MeshStandardMaterial({ color: hue, transparent: true, opacity: 0.43, roughness: 0.27 })
    prop.part(seam, m, 0, 0.397, 0).userData.finish = 0.14
    prop.trim(0.038, 0.3015, 0.0031, '#392831')
    prop.trim(0.739, 0.302, 0.0036, '#26171d')
    for (let i = 0; i < 2; i++) prop.trim(0.853 + 0.006 * i, 0.0415, 0.0029, '#694137')
  }
  prop.cord(
    [
      [0, 0.868, 0],
      [0.026, 0.95, 0.041],
      [0.144, 0.97, 0],
      [0.239, 0.942, 0],
    ],
    0.023,
  )
}

function cracker(prop: Prop, product: Product, print: THREE.MeshStandardMaterial) {
  print.side = THREE.DoubleSide
  print.roughness = 0.81
  print.vertexColors = true
  if (product.id === 'bola-atomica') {
    print.metalness = 0.54
    print.roughness = 0.37
    print.flatShading = true
    const ball = prop.part(foil(prop.detailed), print, 0, 0.32, 0)
    mark(ball, 'origin')
    ball.userData.finish = 0.125
    for (let i = 0; i < 4; i++) prop.trim(0.648 + i * 0.012, 0.065 - 0.003 * i, 0.009, '#b9b5b4')
    prop.cord(
      [
        [0, 0.665, 0],
        [0.015, 0.747, 0],
        [0.084, 0.793, 0.02],
        [0.176, 0.844, 0.017],
      ],
      0.016,
    )
    return
  }
  if (product.id === 'chen-chins') {
    print.vertexColors = false
    const tube = prop.tube(0.005, 0.735, 0.085, print, 0.085, true)
    tube.userData.finish = 0.125
    mark(tube, 'origin')
    prop.card(0.006, 0.085, '#695041', true)
    prop.card(0.742, 0.085, '#5b402a')
    prop.lip(0.004, 0.085, '#ab8563', true)
    prop.lip(0.739, 0.085, '#bb956e')
    prop.cord(
      [
        [0, 0.737, 0],
        [-0.016, 0.847, 0.008],
        [-0.017, 0.94, 0.011],
        [-0.029, 1.04, 0.015],
      ],
      0.0125,
    )
    return
  }
  const index = product.id === 'nitro' ? 0 : product.id === 'storm' ? 1 : -1
  const kraft = product.id === 'mega-folloneros',
    ochre = product.id === 'terminators'
  const g = gatheredSleeve(prop.detailed, ochre ? 2 : index)
  if (kraft || ochre) {
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i)
      const shoulder = Math.max(0, y - 0.2) * 3.2
      const scale = kraft ? 0.535 + 0.16 * shoulder : 0.681 + 0.1 * shoulder
      p.setXYZ(i, p.getX(i) * scale, y, p.getZ(i) * scale)
    }
    g.computeVertexNormals()
  }
  const sleeve = prop.part(g, print, 0, 0.4075, 0)
  if (ochre || kraft)
    for (let i = 0; i < 5; i++)
      prop.trim(0.787 + i * 0.007, 0.036 + i * 0.0018, 0.0057, kraft ? '#966b49' : '#e2cb92')
  sleeve.userData.finish = 0.125
  mark(sleeve, 'origin', 0, 0.102, 0)
  const glue = new THREE.MeshStandardMaterial({ color: '#644730', roughness: 0.84, vertexColors: true })
  prop.part(socket(0.037, 0.013), glue, 0, 0.809, 0).userData.finish = 0.39
  prop.cord(
    [
      [0, 0.818, 0],
      [0.004, 0.952, 0.024],
      [-0.087, 1.013, 0],
      [-0.171, 1.019, -0.02],
    ],
    0.025,
  )
}

function candle(prop: Prop, print: Surface, p: Product) {
  const amazon = p.id === 'amazon'
  const heavy = p.id === 'rafaga'
  const r = amazon ? 0.1 : heavy ? 0.213 : 0.102
  const top = amazon ? 0.95 : heavy ? 0.786 : 0.863
  const low = amazon ? 0.04 : 0.048
  const border = amazon ? '#bb2827' : black
  if (amazon || heavy) prop.tube(-0.176, 0.208, 0.009, black, r * 0.85)
  prop.tube(0, 0.052, r * 1.028, border)
  if (prop.detailed) prop.tube(0.029, top - 0.009, r * 0.92, '#785347', r * 0.92, true).userData.support = true
  prop.tube(low, top - low, r, print, r, true)
  prop.tube(top - 0.012, 0.03, r * 1.032, border)
  prop.lid(top + 0.019, r, '#c9a981')
  prop.lip(top + 0.021, r * 1.019, '#cd9956')
  prop.lip(r * 0.054, r * 1.01, border, true)
  if (prop.detailed) {
    const adhesive = new THREE.MeshStandardMaterial({ color: '#3b3028', roughness: 0.83, vertexColors: true })
    prop.part(socket(r * 0.32, 0.009), adhesive, 0, top + 0.023, 0).userData.finish = 0.39
  } else prop.tube(top + 0.021, 0.009, r * 0.36, black)
  prop.mouth(top + 0.022, 0.011, r * 0.31, '#633e27')
  prop.cord(
    [
      [0, top + 0.03, 0],
      [0.004, top + 0.1, 0.024],
      [-0.087, top + 0.15, 0],
      [-0.171, top + 0.156, -0.02],
    ],
    heavy ? 0.025 : 0.016,
  )
  if (amazon) prop.group.userData.singlePort = p.shots
}

// Horizontal proportions are part of the article. The wrapper, wick,
// thermal chart and instanced origins share this transform.
const profiles: Record<string, number> = {
  'color-show': 0.55,
  thunder: 0.52,
  roncador: 0.43,
  volador: 0.46,
  carcajada: 0.364,
  'trueno-rojo': 0.424,
  sauce: 0.58,
  halo: 0.52,
  corazon: 0.54,
  nitro: 0.521,
  storm: 0.604,
  apocalypse: 0.583,
  jamaica: 0.79,
  petra: 0.72,
  bogota: 0.735,
  plata: 0.94,
  'xxl-rosa': 1.135,
  'xxl-verde': 1.135,
  'xxl-azul': 1.135,
  'xxl-negro': 1.135,
  imperial: 0.68,
  kilauea: 0.99,
  yellowstone: 0.94,
  candela: 0.372,
  rafaga: 0.451,
  amazon: 0.945,
  aurora: 0.48,
}

/** A free-standing, 1 unit tall prop, with the origin on the ground. */
export function createProduct(product: Product, detailed = true): THREE.Group {
  const prop = new Prop(detailed)
  const print = paper(wrapper(product, detailed))
  if (detailed) {
    print.bumpMap = print.roughnessMap = paperGrain()
    print.bumpScale = 0.00023
    print.roughness = product.kind === 'smoke' ? 0.43 : 0.64
  }
  switch (product.kind) {
    case 'rocket':
      rocket(prop, print, product)
      break
    case 'cake':
      if (product.id === 'amazon') candle(prop, print, product)
      else cake(prop, print, product.shots)
      break
    case 'fountain':
      fountain(prop, print, product)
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
      smoke(prop, print, product)
      break
    case 'cracker':
      cracker(prop, product, print)
      break
    default:
      candle(prop, print, product)
  }
  const model = new THREE.Group()
  const bounds = new THREE.Box3().setFromObject(prop.group, true)
  const height = bounds.max.y - bounds.min.y
  const width = profiles[product.id] ?? (product.kind === 'rocket' ? 0.55 : 1)
  prop.group.scale.set(width / height, 1 / height, width / height)
  prop.group.position.y = -bounds.min.y / height
  model.add(prop.group)
  model.name = product.id
  return model
}

// Actual world-space origins from instanced props, including angled cases.
export function shotPorts(prop: THREE.Object3D, kind: Product['kind']) {
  const ports: THREE.Vector3[] = []
  prop.updateWorldMatrix(true, true)
  const group = prop.children[0]
  const single = group.userData.singlePort
  if (single) {
    const centre = prop.getObjectByName('af:origin')!.getWorldPosition(new THREE.Vector3())
    return Array.from({ length: single }, () => centre.clone())
  }
  const m = new THREE.Matrix4()
  prop.traverse((o) => {
    if (!(o instanceof THREE.InstancedMesh) || !o.userData.ports) return
    for (let i = 0; i < o.count; i++) {
      o.getMatrixAt(i, m)
      const port = new THREE.Vector3(0, kind === 'cake' ? 0.044 : 0, 0).applyMatrix4(m).applyMatrix4(o.matrixWorld)
      ports.push(port)
    }
  })
  if (kind === 'chain') bindChain(prop, ports.reverse())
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
    mat.bumpMap?.dispose()
    if (mat.roughnessMap !== mat.bumpMap) mat.roughnessMap?.dispose()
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

import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import type { Product } from '../catalog'
import { printPanel, type Panel } from './packagePrint'

const pi = Math.PI
const { sin, cos } = Math
const black = '#191621'
type Material = T.MeshStandardMaterial
export function add(
  parent: T.Group,
  geometry: T.BufferGeometry,
  surface: Material | string,
  x: number,
  y: number,
  z: number,
) {
  const mat =
    typeof surface === 'string' ? new T.MeshStandardMaterial({ color: surface, roughness: 0.71 }) : surface
  const obj = new T.Mesh(geometry, mat)
  obj.position.set(x, y, z)
  obj.receiveShadow = obj.castShadow = true
  parent.add(obj)
  return obj
}
export function slab(
  parent: T.Group,
  w: number,
  h: number,
  d: number,
  surface: Material | string,
  x: number,
  y: number,
  z: number,
  r = 0.003,
) {
  return add(parent, new RoundedBoxGeometry(w, h, d, 2, r), surface, x, y, z)
}

function ink(p: Product, face: Panel, ratio: number) {
  const mat = new T.MeshStandardMaterial({ map: printPanel(p, face, ratio), roughness: 0.55 })
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <emissivemap_fragment>',
      /* glsl */ `
      #include <emissivemap_fragment>
      {
      vec2 uvp=vMapUv;
      vec2 edge=min(uvp,1.-uvp);
      float rim=1.-smoothstep(.0,.015,min(edge.x,edge.y));
      float tooth=fract(sin(dot(floor(uvp*vec2(710.,490.)),vec2(12.7,31.47)))*2571.);
      float fibre=abs(sin(187.*uvp.x+sin(93.*uvp.y)+.83*sin(45.*uvp.x)));
      float coverage=1.-smoothstep(.002,.011,length(fwidth(uvp)));
      float scuff=rim*(.079+.73*smoothstep(.71,.95,tooth));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.54,.36),scuff*coverage);
      diffuseColor.rgb*=1.+coverage*((tooth-.5)*.177+(fibre-.5)*.085);
      roughnessFactor=.43+.19*tooth+.15*rim;
      }
    `,
    )
  }
  return mat
}

type Cut = 'plain' | 'slot' | 'notch'
function outline(w: number, h: number, cut: Cut) {
  const s = new T.Shape()
  const x = w / 2,
    y = h / 2
  const r = Math.min(w, h) * (cut === 'slot' ? 0.046 : 0.021)
  s.moveTo(r - x, -y)
  s.lineTo(x - r, -y)
  s.quadraticCurveTo(x, -y, x, r - y)
  s.lineTo(x, y - r)
  s.quadraticCurveTo(x, y, x - r, y)
  if (cut === 'notch') {
    const a = Math.min(w, h) * 0.093
    s.lineTo(a, y)
    s.absarc(0, y, a, 0, -pi, true)
  }
  s.lineTo(r - x, y)
  s.quadraticCurveTo(-x, y, -x, y - r)
  s.lineTo(-x, r - y)
  s.quadraticCurveTo(-x, -y, r - x, -y)
  s.closePath()
  if (cut === 'slot') {
    const cx = w * 0.103,
      cy = y - Math.min(h * 0.11, w * 0.076),
      v = Math.min(h * 0.019, w * 0.016)
    const hole = new T.Path()
    hole.moveTo(-cx, cy - v)
    hole.absarc(-cx, cy, v, -pi / 2, -1.5 * pi, true)
    hole.lineTo(-v * 1.14, cy + v)
    hole.absarc(0, cy + v, v * 1.14, pi, 0, true)
    hole.lineTo(cx, cy + v)
    hole.absarc(cx, cy, v, pi / 2, -pi / 2, true)
    hole.closePath()
    s.holes.push(hole)
  }
  return s
}

// The die cut, its unprinted fibre core and the paper skins share a contour.
// The hanging hole and the thumb cutout pass all the way through the stock.
export function board(
  parent: T.Group,
  p: Product,
  w: number,
  h: number,
  thickness: number,
  face: Panel,
  cut: Cut = 'plain',
  reverse = false,
) {
  const group = new T.Group()
  const shape = outline(w, h, cut)
  const bevel = thickness * 0.18
  const stock = new T.ExtrudeGeometry(shape, {
    depth: thickness - 2 * bevel,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 9,
  })
  // Only draw the bevel and cut surfaces of the core. Keeping two
  // near-coplanar caps causes deep, intermittent gaps at grazing angles.
  const sides = stock.groups[1]
  stock.setDrawRange(sides.start, sides.count)
  add(group, stock, '#946944', 0, 0, bevel - thickness / 2)
  function skin(panel: Panel | null, back: boolean) {
    const geometry = new T.ShapeGeometry(shape, 9)
    const { position, uv } = geometry.attributes
    for (let i = 0; i < position.count; i++) {
      uv.setXY(i, position.getX(i) / w + 0.5, position.getY(i) / h + 0.5)
    }
    const sign = back ? -1 : 1
    const front = add(group, geometry, panel ? ink(p, panel, w / h) : '#bd935f', 0, 0, sign * thickness * 0.5)
    if (back) front.rotation.y = pi
  }
  skin(face, false)
  skin(reverse ? 'back' : null, true)
  parent.add(group)
  return group
}

export function carton(parent: T.Group, p: Product, w: number, h: number, d: number) {
  const t = Math.min(h, d) * 0.017
  slab(parent, w - 2 * t, h - 2 * t, d - 2 * t, black, 0, h * 0.5, 0, t)
  const front = board(parent, p, w, h, t, 'front')
  front.position.set(0, h / 2, d / 2)
  const back = board(parent, p, w, h, t, 'back', 'notch')
  back.position.set(0, h / 2, -d / 2)
  back.rotation.y = pi
  for (const sign of [-1, 1]) {
    const end = board(parent, p, d - 0.002, h * 0.991, t, 'leaf')
    end.position.set((sign * w) / 2, h / 2, 0)
    end.rotation.y = (sign * pi) / 2
    const flap = board(parent, p, w - 0.006, d, t, 'spine')
    flap.position.set(0, sign === 1 ? h : 0, 0)
    flap.rotation.x = (-sign * pi) / 2
    // A folded edge catches the light on both sides of the tuck.
    const edge = new T.CylinderGeometry(t * 0.46, t * 0.46, w - 0.008, 9)
    edge.rotateZ(pi * 0.5)
    add(parent, edge, p.wrap, 0, sign === 1 ? h : 0, d / 2)
  }
  const tongue = board(parent, p, w * 0.89, h * 0.19, t, 'leaf')
  tongue.position.set(0, h * 0.899, -d / 2 + t * 1.3)
  tongue.rotation.y = pi
}

// Clear, crinkled PET with an analytic studio reflection. Reflections follow
// the eye and the surface normal, so they also work in the thumbnail rig.
function film(clear = false) {
  const m = new T.MeshStandardMaterial({
    roughness: 0.23,
    metalness: 0.09,
    transparent: true,
    opacity: 0.08,
    depthWrite: false,
    side: T.DoubleSide,
  })
  m.forceSinglePass = true
  m.customProgramCacheKey = () => (clear ? 'wrap' : 'blister')
  m.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      /* glsl */ `
      vec3 eyeRay=normalize(vViewPosition);
      vec3 reflected=reflect(-eyeRay,normal);
      float grazing=pow(1.-abs(dot(eyeRay,normal)),3.);
      float x=reflected.x+.19*reflected.y;
      float left=exp(-430.*pow(abs(x+.46),2.));
      float right=exp(-65.*pow(abs(x-.59),2.));
      float key=.64*left+.21*right+.46*exp(-190.*pow(abs(reflected.y-.71),2.));
      outgoingLight=vec3(.57,.71,.86)+key*.41;
      diffuseColor.a=clamp(.052+key*.55+grazing*.22,.038,.72)*${clear ? '.43' : '1.'};
      #include <opaque_fragment>
    `,
    )
  }
  return m
}

// The rim remains attached to the backing. Moving inward, the film rises to
// wrap around the goods. The flexible bag has a second, reversed wall.
export function blister(
  parent: T.Group,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  loose = false,
) {
  const wall = new T.PlaneGeometry(w, h, 52, 84)
  const points = wall.attributes.position
  for (let i = 0; i < points.count; i++) {
    const u = (2 * points.getX(i)) / w,
      v = (2 * points.getY(i)) / h
    const edge = Math.max(Math.abs(u), Math.abs(v))
    const seal = 1 - T.MathUtils.smoothstep(edge, 0.951, 1)
    const bulge = 1 - T.MathUtils.smoothstep(edge, 0.755, 0.966)
    const pinch = sin(21 * u + 15 * v + 2 * sin(9 * v)) * cos(14 * v + 3 * u)
    const crease = sin(35 * u + sin(13 * v)) * cos(56 * v - 14 * u)
    const wave = loose ? 0.068 * pinch + 0.023 * crease : 0.012 * pinch + 0.003 * crease
    const depth = d * (0.012 + seal * (0.054 + 0.919 * bulge + wave * (edge + 0.24)))
    const lip = loose ? 0.006 * edge ** 5 : 0
    points.setXYZ(
      i,
      u * w * 0.5 + lip * sin(v * 28),
      v * h * 0.5 + lip * 0.4 * sin(u * 36),
      Math.max(0.0005, depth),
    )
  }
  wall.computeVertexNormals()
  const material = film()
  for (const sign of loose ? [1, -1] : [1]) {
    const shell = add(parent, wall, material, x, y, z)
    if (sign < 0) shell.rotation.y = pi
    shell.castShadow = false
    shell.renderOrder = 2
  }
  for (const sign of [-1, 1]) {
    const ridge = slab(parent, w * 0.977, 0.0019, 0.0019, material, x, y + sign * h * 0.49, z + 0.0017, 0.00081)
    ridge.castShadow = false
    ridge.renderOrder = 2
  }
}

// A red tissue membrane, with a folded return on the outside of the carton.
export function lid(parent: T.Group, w: number, d: number, y: number, color: string, map?: T.Texture) {
  const g = new T.PlaneGeometry(w, d, 61, 55).rotateX(-pi * 0.5)
  const p = g.attributes.position
  const values = new Float32Array(p.count * 3)
  for (let i = 0; i < p.count; i++) {
    const u = (2 * p.getX(i)) / w,
      v = (2 * p.getZ(i)) / d
    const near = Math.max(Math.abs(u), Math.abs(v)) ** 9
    const grain = 0.43 * sin(72 * u + 4 * cos(21 * v)) + 0.41 * sin(89 * v - 17 * u) + 0.16 * sin(125 * u + 93 * v)
    const crumple = 0.62 * sin(22 * v + 4 * sin(11 * u)) * cos(5 * u) + 0.38 * cos(19 * u - 7 * v)
    const wrinkle = 0.63 * grain + 0.37 * crumple
    const lift = (0.0032 + 0.0054 * near) * wrinkle + 0.003 * crumple
    // Fold the printed edge back over the rounded lid. The outermost
    // row tucks into the board so the seal meets it even in profile.
    if (map) {
      const hem = Math.max(Math.abs(u), Math.abs(v)) > 0.99
      const x = Math.abs(u) > 0.99 ? u * 0.996 : u * (1 + 0.039 * Math.abs(u) ** 4)
      const z = Math.abs(v) > 0.99 ? v * 0.996 : v * (1 + 0.044 * Math.abs(v) ** 4)
      p.setXYZ(i, x * w * 0.5, hem ? -0.024 + 0.23 * lift : lift, z * d * 0.5)
    } else p.setY(i, lift)
    const shade = 0.96 + 0.14 * grain + 0.14 * near * wrinkle
    values.set([shade, shade * 0.96, shade * 0.94], 3 * i)
  }
  g.setAttribute('color', new T.BufferAttribute(values, 3))
  g.computeVertexNormals()
  add(
    parent,
    g,
    new T.MeshStandardMaterial({
      color: map ? '#fff' : color,
      map: map ?? null,
      vertexColors: true,
      side: T.DoubleSide,
      roughness: 0.53,
    }),
    0,
    y,
    0,
  )
  slab(parent, w, 0.022, d, color, 0, y - (map ? 0.023 : 0.011), 0, 0.005)
}

// A soft folded packet with a printed square pasted over the creased stock.
// Both sides follow the same deformation, so the lettering hugs the paper.
function foldedPacket(parent: T.Group, p: Product) {
  const bird = p.id === 'traca-pajaro'
  const h = bird ? 0.79 : 1
  const d = bird ? 0.125 : 0.151
  const stock = new T.BoxGeometry(1, h, d, 96, 96, 8)
  const core = new T.Vector3(),
    curve = new T.Vector3()
  const inset = new T.Vector3(0.471, h * 0.5 - 0.029, d * 0.5 - 0.029)
  const min = inset.clone().negate()
  function wave(x: number, y: number) {
    const fold = sin(x * 14 + y * 7) * 0.006 + sin(x * 36 - y * 11) * 0.0028
    const seam = sin(x * 131 - y * 9) * sin(y * 65 + x * 22)
    const pressure = Math.min(1, Math.pow(2 * x, 8) + Math.pow((2 * y) / h, 8))
    return fold + pressure * (seam * 0.009 + 0.006 * sin(y * 76 + x * 47))
  }
  const ridge = stock.attributes.position
  for (let i = 0; i < ridge.count; i++) {
    curve.fromBufferAttribute(ridge, i)
    core.copy(curve).clamp(min, inset)
    const { x, y, z } = curve.sub(core).normalize().multiplyScalar(0.029).add(core)
    ridge.setXYZ(i, x + 0.005 * sin(y * 12), y + 0.005 * cos(x * 18), z + wave(x, y))
  }
  stock.computeVertexNormals()
  const red = new T.MeshStandardMaterial({ color: '#a21128', roughness: 0.43 })
  add(parent, stock, red, 0, h * 0.5, 0)
  for (const s of [-1, 1]) {
    const face = new T.PlaneGeometry(0.881, 0.892 * h, 72, 72)
    const v = face.attributes.position
    for (let i = 0; i < v.count; i++) {
      const x = v.getX(i),
        y = v.getY(i)
      v.setZ(i, wave(x * s, y) * s + 0.006 + 0.011 * Math.pow(Math.abs(x) * 2.22, 7))
    }
    face.computeVertexNormals()
    const label = add(parent, face, ink(p, s > 0 ? 'front' : 'back', 0.881 / (0.892 * h)), 0, h * 0.5, s * d * 0.5)
    label.rotation.y = s > 0 ? 0 : pi
    const ridge = new T.TubeGeometry(
      new T.CatmullRomCurve3(
        Array.from({ length: 24 }, (_, j) => {
          const x = 0.948 * (j / 23 - 0.5),
            y = s * (h * 0.5 - 0.021)
          return new T.Vector3(x, y + 0.005 * cos(x * 18), d * 0.39 + wave(x, y))
        }),
      ),
      64,
      0.003,
      6,
    )
    add(parent, ridge, '#6d1922', 0, h * 0.5, 0)
  }
}

// Concentric crushed paper ends under the circular label. Each ring has a
// different population. Slight radial runout breaks the mechanical grid.
function spool(parent: T.Group, p: Product) {
  const large = p.id === 'luz-5000'
  const h = large ? 0.274 : 0.381,
    cover = large ? 0.213 : 0.354
  const side = ink(p, 'front', Math.PI / h / 3)
  side.map!.wrapS = T.RepeatWrapping
  side.map!.repeat.x = 3
  const outside = new T.CylinderGeometry(0.496, 0.497, h * 0.965, 192, 15, true, -pi)
  const surface = outside.attributes.position
  for (let i = 0; i < surface.count; i++) {
    const a = outside.attributes.uv.getX(i) * 2 * pi
    const y = surface.getY(i)
    const r = 1 + 0.0018 * Math.cos(21 * a + 16 * y) + 0.0023 * Math.sin(a * 7 - 4 * y)
    surface.setXYZ(i, surface.getX(i) * r, y + 0.0011 * sin(a * 13), surface.getZ(i) * r)
  }
  outside.computeVertexNormals()
  const shadow = large ? '#63231e' : '#501723'
  add(parent, new T.CylinderGeometry(0.494, 0.494, h, 148), shadow, 0, h * 0.5, 0)
  add(parent, outside, side, 0, h * 0.49, 0)
  // Place the repeating print on the cylinder, respecting its seam.
  const positions: number[] = [],
    colors: number[] = [],
    triangles: number[] = []
  const color = new T.Color(large ? '#ac3925' : '#922935')
  const rows = large ? 15 : 5
  const spacing = (0.496 - cover + 0.01) / rows
  const vertex = (a: number, r: number, y: number, brightness: number) => {
    positions.push(sin(a) * r, y, cos(a) * r)
    colors.push(color.r * brightness, color.g * brightness, color.b * brightness)
  }
  for (let j = 0; j < rows; j++) {
    const radius = 0.496 - spacing * (j + 0.5)
    const count = Math.floor((pi * 2 * radius) / spacing)
    for (let i = 0; i < count; i++) {
      const base = positions.length / 3,
        a = (2 * pi * (i + 0.083 * j)) / count,
        tick = pi / count
      const light = 0.63 + 0.42 * sin(i * 131 + j * 39) ** 2
      const lift = 0.006 + 0.0025 * cos(16 * i + j * 14)
      for (let k = 0; k < 8; k++) {
        const angle = a + tick * 0.94 * cos((k * pi) / 4 + 0.37)
        const r = radius + spacing * 0.48 * sin((k * pi) / 4 + 0.37)
        const rim = 0.001 * sin(k * 20 + i * 9)
        vertex(angle, r, -0.009, 0.61 * light)
        vertex(angle, r, lift + rim, light)
        vertex(
          a + (angle - a) * 0.64,
          radius + (r - radius) * 0.61,
          lift + 0.002 + rim,
          light * (1.07 + 0.15 * sin(k * 7)),
        )
      }
      vertex(a, radius, lift - 0.0002, light * 0.63)
      for (let k = 0; k < 8; k++) {
        const f = base + k * 3,
          t = base + ((k + 1) % 8) * 3
        triangles.push(
          f,
          f + 1,
          t,
          t,
          f + 1,
          t + 1,
          f + 1,
          f + 2,
          t + 1,
          t + 1,
          f + 2,
          t + 2,
          f + 2,
          base + 24,
          t + 2,
        )
      }
    }
  }
  const paper = new T.BufferGeometry()
  paper.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  paper.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  paper.setIndex(triangles)
  paper.computeVertexNormals()
  add(
    parent,
    paper,
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.58, side: T.DoubleSide }),
    0,
    h,
    0,
  )
  const seal = add(parent, new T.CircleGeometry(cover, 124), ink(p, 'board', 1), 0, h + 0.012, 0)
  seal.rotation.x = -pi * 0.5
  const underside = add(parent, new T.CircleGeometry(0.476, 92), ink(p, 'back', 1), 0, -0.0001, 0)
  underside.rotation.x = pi * 0.5
  // Catch a grazing studio highlight without tinting the paper underneath.
  const skin = film(true)
  add(parent, new T.CylinderGeometry(0.499, 0.499, h + 0.017, 168), skin, 0, h * 0.5 + 0.005, 0)
}

export function stringPack(set: T.Group, p: Product) {
  switch (p.id) {
    case 'traca-pajaro':
    case 'traca-chinos':
      foldedPacket(set, p)
      break
    case 'traca-bambi':
      carton(set, p, 1, 0.594, 0.161)
      break
    case 'traca-corta':
      carton(set, p, 1, 0.107, 0.099)
      break
    case 'luz-500':
      carton(set, p, 1, 0.11, 0.286)
      break
    case 'luz-1500':
    case 'luz-5000':
      spool(set, p)
      break
    default:
      carton(set, p, 1, 0.132, 0.115)
  }
}

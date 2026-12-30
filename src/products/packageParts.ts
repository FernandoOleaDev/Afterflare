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
function film() {
  const m = new T.MeshStandardMaterial({
    roughness: 0.23,
    metalness: 0.09,
    transparent: true,
    opacity: 0.08,
    depthWrite: false,
    side: T.DoubleSide,
  })
  m.forceSinglePass = true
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
      diffuseColor.a=clamp(.052+key*.55+grazing*.22,.038,.72);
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
export function lid(parent: T.Group, w: number, d: number, y: number, color: string) {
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
    p.setY(i, (0.0032 + 0.0054 * near) * wrinkle + 0.003 * crumple)
    const shade = 0.96 + 0.14 * grain + 0.14 * near * wrinkle
    values.set([shade, shade * 0.96, shade * 0.94], 3 * i)
  }
  g.setAttribute('color', new T.BufferAttribute(values, 3))
  g.computeVertexNormals()
  add(
    parent,
    g,
    new T.MeshStandardMaterial({ color, vertexColors: true, side: T.DoubleSide, roughness: 0.53 }),
    0,
    y,
    0,
  )
  slab(parent, w, 0.022, d, color, 0, y - 0.011, 0, 0.005)
}

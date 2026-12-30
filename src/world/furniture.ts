import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

// A clear central corridor along each pavement. The benches occupy three
// collision points apiece, shared with the walking camera.
const seats = [
  [-1, -32.1],
  [-1, -10.6],
  [-1, 5.2],
  [-1, 26.9],
  [1, -30.8],
  [1, -17.1],
  [1, -2.6],
  [1, 13.7],
  [1, 28.5],
]
const bins = [
  [1, -8.6],
  [-1, -18.3],
  [1, -33.5],
  [-1, 12.4],
  [1, 21],
]
const crossings = [
  [1, -49],
  [-1, -55.1],
  [-1, 37.1],
  [1, 43.2],
]
export const streetObstacles = [
  ...seats.flatMap(([side, z]) => [-0.66, 0, 0.66].map((dz) => ({ x: side * 7.68, z: z + dz }))),
  ...bins.map(([side, z]) => ({ x: side * 7.57, z })),
  ...crossings.map(([side, z]) => ({ x: side * 7.51, z })),
]

function enamel() {
  const panel = document.createElement('canvas')
  panel.width = panel.height = 256
  const p = panel.getContext('2d')!
  p.fillStyle = '#094896'
  p.fillRect(0, 0, 256, 256)
  p.lineWidth = 7
  p.strokeStyle = '#fffcf0'
  p.strokeRect(7, 7, 242, 242)
  p.fillStyle = p.strokeStyle
  p.fill(new Path2D('M128 25L235 225H21Z'))
  p.fillStyle = p.strokeStyle = '#121519'
  p.fill(
    new Path2D(
      'M131 92L163 117L162 154L151 151L149 126L141 122L132 150L157 181L144 189L119 157L96 189L84 182L109 144L119 117L105 126L92 141L84 134L97 114Z',
    ),
  )
  p.beginPath()
  p.arc(128, 80, 11, 0, 2 * Math.PI)
  p.fill()
  for (let i = -3; i <= 3; i++) {
    p.beginPath()
    p.moveTo(117 + i * 25, 215)
    p.lineTo(120 + i * 21, 193)
    p.lineTo(135 + i * 21, 193)
    p.lineTo(138 + i * 25, 215)
    p.fill()
  }
  const map = new T.CanvasTexture(panel)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}

// Merge each type once, instance along the avenue. Colours are baked at
// board joints, beneath the rails and inside the folded lip of the bin.
export function streetFurniture(scene: T.Scene, timber: T.Texture) {
  const parts: T.BufferGeometry[] = []
  const iron = '#26302e'
  function paint(g: T.BufferGeometry, tint: string, shadow = 0) {
    const tone = new T.Color(tint)
    const points = g.getAttribute('position')
    const rgb = new Float32Array(3 * points.count)
    for (let i = 0; i < points.count; i++) {
      const light = (0.61 + 0.39 * T.MathUtils.smoothstep(points.getY(i), 0, 0.38)) * (1 - shadow)
      rgb[3 * i] = tone.r * light
      rgb[3 * i + 1] = tone.g * light
      rgb[3 * i + 2] = tone.b * light
    }
    g.setAttribute('color', new T.BufferAttribute(rgb, 3))
    parts.push(g.index ? g.toNonIndexed() : g)
  }
  function strip(x: number, y: number, z: number, w: number, h: number, d: number, tint: string, angle = 0) {
    const g = new RoundedBoxGeometry(w, h, d, 1, Math.min(w, h, d) * 0.17)
    paint(g.rotateX(angle).translate(x, y, z), tint)
  }
  function lathe(x: number, y: number, z: number, r: number, bottom: number, h: number, tint: string, sides = 12) {
    paint(new T.CylinderGeometry(r, bottom, h, sides).translate(x, y, z), tint)
  }
  function finish(rows: number[][], x: number, name: string, map?: T.Texture, byCrossing = false) {
    const geometry = mergeGeometries(parts)
    parts.length = 0
    const material = new T.MeshStandardMaterial({
      vertexColors: true,
      metalness: map ? 0 : 0.26,
      roughness: map ? 0.74 : 0.49,
      map: map ?? null,
    })
    const row = new T.InstancedMesh(geometry, material, rows.length)
    rows.forEach(([side, z], i) => {
      const rotation = byCrossing ? (side > 0 ? 0 : Math.PI) : (-side * Math.PI) / 2
      row.setMatrixAt(i, new T.Matrix4().makeRotationY(rotation).setPosition(side * x, 0.141, z))
    })
    row.name = name
    row.castShadow = row.receiveShadow = true
    scene.add(row)
  }
  for (const sign of [-1, 1]) {
    const x = sign * 0.716
    for (const z of [-0.21, 0.21]) {
      strip(x, 0.033, z, 0.102, 0.056, 0.139, iron)
      strip(x, 0.222, z, 0.063, 0.389, 0.072, iron, 0.13 * Math.sign(-z))
      lathe(x, 0.083, z, 0.043, 0.045, 0.086, '#394746')
    }
    strip(x, 0.416, 0, 0.072, 0.062, 0.61, iron)
    strip(x, 0.658, -0.309, 0.065, 0.601, 0.049, iron, -0.213)
    strip(x, 0.538, 0.16, 0.046, 0.202, 0.048, iron)
    strip(x, 0.647, -0.052, 0.06, 0.049, 0.52, iron)
    strip(x, 0.625, -0.271, 0.072, 0.074, 0.073, '#42504a')
    for (let i = 0; i < 4; i++) lathe(x, 0.486, -0.193 + i * 0.135, 0.008, 0.01, 0.004, '#7c735e', 6)
  }
  strip(0, 0.281, -0.171, 1.44, 0.05, 0.047, iron)
  finish(seats, 7.68, 'Patas y pasamanos de fundición')
  for (let i = 0; i < 4; i++) {
    strip(0, 0.466, -0.193 + i * 0.135, 1.85, 0.039, 0.123, ['#cc8857', '#e7ac7c', '#dc9160', '#dda674'][i])
    strip(
      0,
      0.563 + i * 0.116,
      -0.249 - i * 0.025,
      1.85,
      0.103,
      0.044,
      ['#cb865b', '#e9b282', '#db9d6b', '#df9c68'][i],
      -0.213,
    )
  }
  finish(seats, 7.68, 'Listones de madera', timber)
  lathe(0, 0.03, 0, 0.159, 0.186, 0.06, iron)
  lathe(0, 0.19, 0, 0.075, 0.088, 0.334, iron)
  lathe(0, 0.538, 0, 0.202, 0.159, 0.583, '#101918', 24)
  for (let i = 0; i < 28; i++) {
    const a = (2 * Math.PI * i) / 28
    paint(
      new T.BoxGeometry(0.033, 0.531, 0.017).rotateX(0.072).translate(0, 0.563, 0.193).rotateY(a),
      i % 3 ? '#3e5349' : '#39493e',
    )
  }
  for (const [y, r] of [
    [0.301, 0.182],
    [0.788, 0.219],
    [0.859, 0.227],
  ])
    lathe(0, y, 0, r, r - 0.003, 0.046, iron, 32)
  lathe(0, 0.88, 0, 0.216, 0.216, 0.013, '#101212', 32)
  paint(new T.TorusGeometry(0.221, 0.015, 8, 32).rotateX(Math.PI / 2).translate(0, 0.887, 0), '#58625a')
  finish(bins, 7.57, 'Papeleras')
  lathe(0, 1.32, 0, 0.037, 0.039, 2.64, '#a7a9a4')
  lathe(0, 0.091, 0, 0.054, 0.072, 0.18, '#77786f')
  strip(0, 2.541, 0.062, 0.823, 0.823, 0.039, '#c8c8c4')
  for (const y of [2.28, 2.78]) strip(0, y, -0.002, 0.341, 0.074, 0.086, '#7b827d')
  finish(crossings, 7.51, 'Postes de los pasos de peatones', undefined, true)
  paint(new T.PlaneGeometry(0.795, 0.795).translate(0, 2.541, 0.085), '#ffffff')
  finish(crossings, 7.51, 'Pasos de peatones', enamel(), true)
}

// A small, signed strip per pavement gives the feet a tight contact shadow
// even when the automatic sky bake uses a coarse resolution. Work in metres.
export function pavingWear(surface: T.MeshStandardMaterial) {
  const tile = document.createElement('canvas')
  tile.width = 512
  tile.height = 2048
  const p = tile.getContext('2d')!
  p.fillStyle = '#fff'
  p.fillRect(0, 0, tile.width, tile.height)
  p.scale(64, 2048 / 112)
  p.translate(0, 62)
  function shade(x: number, z: number, r: number, d: number, alpha: number) {
    p.save()
    p.translate(Math.abs(x) - 7 + (x > 0 ? 4 : 0), z)
    p.scale(r, d)
    const g = p.createRadialGradient(0, 0, 0, 0, 0, 1)
    g.addColorStop(0, 'rgba(0,0,0,' + alpha + ')')
    g.addColorStop(0.4, 'rgba(0,0,0,' + alpha * 0.53 + ')')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    p.fillStyle = g
    p.fillRect(-1, -1, 2, 2)
    p.restore()
  }
  for (const [side, z] of seats) {
    shade(side * 7.68, z, 0.622, 1.55, 0.47)
    for (const dir of [-1, 1])
      for (const x of [7.47, 7.89]) {
        shade(side * x, z + 0.716 * dir, 0.174, 0.213, 0.87)
      }
  }
  for (const [side, z] of [...bins, ...crossings]) shade(side * 7.57, z, 0.39, 0.45, 0.82)
  for (const side of [-1, 1]) for (let z = -51; z <= 39; z += 15) shade(side * 7.55, z, 0.47, 0.47, 0.81)
  const map = new T.CanvasTexture(tile)
  map.flipY = false
  map.anisotropy = 4
  surface.onBeforeCompile = (shader) => {
    shader.uniforms.contactWear = { value: map }
    shader.fragmentShader =
      'uniform sampler2D contactWear;\n' +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
        #include <map_fragment>
        vec3 curbLoc=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
        vec2 pavement=vec2(abs(curbLoc.x)-7.+4.*step(0.,curbLoc.x),curbLoc.z+62.)/vec2(8.,112.);
        float darkening=texture2D(contactWear,pavement).r;
        vec3 runoff=texture2D(map,curbLoc.xz*.281+vec2(.4,.13)).rgb;
        float stain=smoothstep(8.76,10.48,abs(curbLoc.x)+runoff.g);
        float verge=1.-smoothstep(7.21,7.53,abs(curbLoc.x));
        diffuseColor.rgb*=darkening*mix(vec3(1.),vec3(.39,.349,.23),stain)*(1.-.52*verge);
      `,
      )
  }
}

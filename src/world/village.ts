import { streetFurniture } from './furniture'
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

type Point = [number, number, number]
type UV = [number, number, number, number]
type Ink = string | T.Color
const full: UV = [0, 0, 1, 1]
const shade = (color: Ink, f: number) => new T.Color(color).multiplyScalar(f)
const tau = Math.PI * 2

// Bake the contact shadows of projecting details into four rows of a
// single-channel lightmap. The sun and street lights remain fully dynamic.
const density = 36
const rowHeight = 444
const pitch = 2048
const rows = 4
class Occlusion {
  private pixels = new Uint8Array(pitch * rowHeight * rows).fill(255)
  readonly map = new T.DataTexture(this.pixels, pitch, rowHeight * rows, T.RedFormat)
  constructor() {
    this.map.channel = 1
    this.map.magFilter = T.LinearFilter
    this.map.minFilter = T.LinearMipmapLinearFilter
    this.map.generateMipmaps = true
    this.map.needsUpdate = true
  }
  // Returns atlas coordinates and a rectangle painter in local metres.
  section(row: number, origin: number) {
    const u = (x: number) => density * (x - origin) + 48
    const v = (y: number) => row * rowHeight + 12 + density * y
    const shadow = (x: number, y: number, w: number, h: number, r: number, power: number) => {
      const x0 = u(x),
        y0 = v(y),
        x1 = u(x + w),
        y1 = v(y + h),
        reach = density * r
      const start = Math.max(row * rowHeight, Math.floor(y0 - reach))
      const end = Math.min((row + 1) * rowHeight, Math.ceil(y1 + reach))
      for (let j = start; j < end; j++) {
        const dy = Math.max(0, y0 - j, j - y1)
        for (let i = Math.floor(x0 - reach); i < x1 + reach; i++) {
          const dx = Math.max(0, x0 - i, i - x1)
          const strength = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / reach)
          this.pixels[j * pitch + i] *= 1 - strength * strength * power
        }
      }
    }
    const uv = (x: number, y: number, z: number, nz: number): [number, number] =>
      z < -0.5 || nz < 0.99 ? [0, 0] : [u(x) / pitch, v(y) / (rowHeight * rows)]
    return { shadow, uv }
  }
}

// One indexed mesh per material and street section. Local +Z points into the
// street on both sides. Texture coordinates are in metres, except atlas regions.
class Mason {
  private p: number[] = []
  private uv: number[] = []
  private tint: number[] = []
  private ix: number[] = []
  private scale = 1
  constructor(scale = 1) {
    this.scale = scale
  }
  quad(a: Point, b: Point, c: Point, d: Point, color: Ink, uv: UV = full, top?: Ink) {
    const i = this.p.length / 3,
      [s, t, u, v] = uv
    const l = new T.Color(color),
      h = top ? new T.Color(top) : l
    this.p.push(...a, ...b, ...c, ...d)
    this.tint.push(l.r, l.g, l.b, l.r, l.g, l.b, h.r, h.g, h.b, h.r, h.g, h.b)
    this.uv.push(s, t, u, t, u, v, s, v)
    this.ix.push(i, i + 1, i + 2, i, i + 2, i + 3)
  }
  face(x: number, y: number, z: number, w: number, h: number, color: Ink, uv?: UV, top?: Ink) {
    const k = this.scale
    if (w < 0.0001 || h < 0.0001) return
    this.quad(
      [x, y, z],
      [x + w, y, z],
      [x + w, y + h, z],
      [x, y + h, z],
      color,
      uv ?? [x / k, y / k, (x + w) / k, (y + h) / k],
      top,
    )
  }
  // Coordinates indicate the middle in X, bottom in Y, outer face in Z.
  block(cx: number, y: number, z: number, w: number, h: number, d: number, color: Ink, back = false) {
    const l = cx - w * 0.5,
      r = cx + w * 0.5,
      t = y + h,
      b = z - d,
      k = this.scale
    const side: UV = [b / k, y / k, z / k, t / k],
      cap: UV = [l / k, b / k, r / k, z / k]
    this.face(l, y, z, w, h, color)
    this.quad([r, y, z], [r, y, b], [r, t, b], [r, t, z], color, side)
    this.quad([l, y, b], [l, y, z], [l, t, z], [l, t, b], color, side)
    this.quad([l, t, z], [r, t, z], [r, t, b], [l, t, b], color, cap)
    this.quad([l, y, b], [r, y, b], [r, y, z], [l, y, z], shade(color, 0.74), cap)
    if (back) this.quad([r, y, b], [l, y, b], [l, t, b], [r, t, b], color, [r / k, y / k, l / k, t / k])
  }
  tube(x: number, y: number, z: number, r: number, h: number, color: Ink, steps = 8, base = r) {
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * tau,
        b = ((i + 1) / steps) * tau
      const ca = Math.cos(a),
        sa = Math.sin(a),
        cb = Math.cos(b),
        sb = Math.sin(b)
      this.quad(
        [x + base * cb, y, z + base * sb],
        [x + base * ca, y, z + base * sa],
        [x + r * ca, y + h, z + r * sa],
        [x + r * cb, y + h, z + r * sb],
        color,
      )
    }
  }
  // Forged hoops use a four-sided section. The front ridge catches the sun.
  hoop(cx: number, cy: number, z: number, radius: number, thickness: number, color: Ink) {
    const p = (angle: number, r: number, depth: number): Point => [
      cx + Math.cos(angle) * r,
      cy + Math.sin(angle) * r,
      z + depth,
    ]
    for (let i = 0; i < 12; i++) {
      const a = (i * tau) / 12,
        b = ((i + 1) * tau) / 12
      const u = p(a, radius, thickness),
        v = p(b, radius, thickness)
      this.quad(p(a, radius + thickness, 0), p(b, radius + thickness, 0), v, u, color)
      this.quad(u, v, p(b, radius - thickness, 0), p(a, radius - thickness, 0), color)
      this.quad(
        p(b, radius + thickness, 0),
        p(a, radius + thickness, 0),
        p(a, radius, -thickness),
        p(b, radius, -thickness),
        color,
      )
      this.quad(
        p(b, radius, -thickness),
        p(a, radius, -thickness),
        p(a, radius - thickness, 0),
        p(b, radius - thickness, 0),
        color,
      )
    }
  }
  finish(
    parent: T.Group,
    name: string,
    material: T.Material,
    cast = true,
    bake?: ReturnType<Occlusion['section']>['uv'],
  ) {
    if (!this.ix.length) return
    const geo = new T.BufferGeometry()
    geo.setIndex(this.ix)
    geo.setAttribute('position', new T.Float32BufferAttribute(this.p, 3))
    geo.setAttribute('color', new T.Float32BufferAttribute(this.tint, 3))
    geo.setAttribute('uv', new T.Float32BufferAttribute(this.uv, 2))
    geo.computeVertexNormals()
    if (bake) {
      const uv1: number[] = []
      const normal = geo.getAttribute('normal')
      for (let i = 0; i < normal.count; i++) {
        uv1.push(...bake(this.p[i * 3], this.p[i * 3 + 1], this.p[i * 3 + 2], normal.getZ(i)))
      }
      geo.setAttribute('uv1', new T.Float32BufferAttribute(uv1, 2))
    }
    const mesh = new T.Mesh(geo, material)
    mesh.name = name
    mesh.castShadow = cast
    mesh.receiveShadow = true
    parent.add(mesh)
  }
}
function canvas(w: number, h: number) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c.getContext('2d')!
}
function painted(p: CanvasRenderingContext2D, wrap = false) {
  const map = new T.CanvasTexture(p.canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  if (wrap) map.wrapS = map.wrapT = T.RepeatWrapping
  return map
}
function panes(random: () => number) {
  // Eight interiors. Deep window recesses, sashes, rails and blinds are built
  // separately so their overlap varies when viewed from the pavement.
  const p = canvas(1024, 1024)
  for (let n = 0; n < 8; n++) {
    p.save()
    p.translate((n % 4) * 256, Math.floor(n / 4) * 512)
    p.beginPath()
    p.rect(0, 0, 256, 512)
    p.clip()
    const light = p.createRadialGradient(50 + random() * 150, 92 + random() * 180, 4, 125, 179, 340)
    light.addColorStop(0, '#fff9e6')
    light.addColorStop(0.33, '#ddd1bd')
    light.addColorStop(0.85, '#887764')
    light.addColorStop(1, '#655549')
    p.fillStyle = light
    p.fillRect(0, 0, 256, 512)
    const edge = random() * 145
    p.fillStyle = '#372c2380'
    p.fillRect(edge, 291, 170, 230)
    p.fillStyle = '#271f1a66'
    p.fillRect(edge - 7, 286, 180, 11)
    p.fillRect(43, 133, 67, 84)
    p.fillStyle = '#ffc98750'
    p.fillRect(47, 137, 59, 76)
    if (n === 0) {
      // A hanging pendant, shelf and plant silhouettes behind the sheers.
      const lampX = 84
      p.fillStyle = '#231d18bb'
      p.fillRect(lampX - 2, 0, 4, 91)
      p.beginPath()
      p.ellipse(lampX, 130, 49, 46, 0, Math.PI, Math.PI * 2)
      p.fill()
      p.fillStyle = '#fff7e2'
      p.beginPath()
      p.ellipse(lampX, 131, 43, 9, 0, 0, Math.PI * 2)
      p.fill()
      const x = 192
      p.fillStyle = '#4337299b'
      p.fillRect(x - 25, 372, 51, 55)
      for (let j = 0; j < 7; j++) {
        p.beginPath()
        p.ellipse(x + Math.sin(j) * 25, 343 + 19 * Math.cos(j), 9, 45, Math.sin(j) * 0.85, 0, Math.PI * 2)
        p.fill()
      }
      p.fillRect(0, 421, 256, 11)
    } else if (n === 6) {
      // A softly backlit café counter with bottles and staggered shelves.
      p.fillStyle = '#23170f66'
      p.fillRect(0, 346, 256, 169)
      for (let shelf = 0; shelf < 2; shelf++) {
        const y = 188 + 158 * shelf
        p.fillStyle = '#352419b3'
        p.fillRect(0, y, 256, 10)
        for (let i = 0; i < 8; i++) {
          const x = 23 + i * 29,
            h = 31 + 18 * Math.sin(i * 52 + shelf)
          p.fillStyle = i % 2 ? '#38331aa3' : '#4e231680'
          p.fillRect(x - 9, y - h, 18, h)
          p.fillRect(x - 4, y - h - 23, 8, 24)
          p.fillStyle = '#d3b67780'
          p.fillRect(x - 7, y - h * 0.81, 13, h * 0.5)
        }
      }
    }
    for (let x = 0; x < 256; x++) {
      const loose = n % 3 !== 1
      const density = n % 3 === 0 ? 0.032 : loose && x > 64 && x < 192 ? 0.115 : 0.42
      const lum = Math.cos(x * 0.235) + 0.25 * Math.sin(0.53 * x) + Math.sin(0.113 * x)
      p.fillStyle = lum > 0 ? '#fffbdc' : '#3e2e22'
      p.globalAlpha = Math.min(0.74, Math.abs(lum) * density)
      if (n === 2 || n === 4) {
        p.beginPath()
        p.moveTo(x, 0)
        p.quadraticCurveTo(x + (x < 128 ? -31 : 31), 317, x, 512)
        p.strokeStyle = p.fillStyle
        p.lineWidth = 1.3
        p.stroke()
      } else p.fillRect(x, 0, 1, 512)
    }
    p.globalAlpha = 1
    if (n % 2) {
      const limit = [0, 44, 0, 213, 0, 146, 0, 328][n]
      p.fillStyle = '#473e36'
      p.fillRect(0, 0, 256, limit)
      for (let y = 0; y < limit; y += 9) {
        p.fillStyle = '#92867a'
        p.fillRect(0, y, 256, 6)
        p.fillStyle = '#cbc1ae'
        p.fillRect(0, y, 256, 1)
      }
    }
    const shade = p.createLinearGradient(0, 0, 0, 512)
    shade.addColorStop(0, '#130d0a99')
    shade.addColorStop(0.12, '#00000000')
    shade.addColorStop(0.88, '#00000000')
    shade.addColorStop(1, '#0c090730')
    p.fillStyle = shade
    p.fillRect(0, 0, 256, 512)
    p.restore()
  }
  return painted(p)
}

function oak(random: () => number) {
  const p = canvas(256, 512)
  p.fillStyle = '#ded5c9'
  p.fillRect(0, 0, 256, 512)
  for (let x = 0; x < 256; x++) {
    p.fillStyle = 'rgba(62,41,20,' + (0.03 + random() * 0.22) + ')'
    p.fillRect(x, 0, 1, 512)
  }
  for (let i = 0; i < 850; i++) {
    const x = random() * 256,
      y = random() * 680 - 170
    p.beginPath()
    p.moveTo(x, y)
    p.quadraticCurveTo(x + random() * 6, y + 52, x, y + 74 + random() * 91)
    p.lineWidth = random() * 2
    p.strokeStyle = 'rgba(58,38,19,' + random() * 0.25 + ')'
    p.stroke()
  }
  return painted(p, true)
}

// One shared transfer sheet for the six shopfronts. The clear part is
// cut out so the changing reflection and the view inside survive.
function lettering() {
  const p = canvas(1024, 1536)
  const descriptions = ['CAFÉS Y TÉS', 'PANADERÍA', 'VINOS Y TAPAS', 'RESTAURANTE', 'FLORES', 'ULTRAMARINOS']
  const names = ['Alma', 'La Tahona', 'La Plazuela', 'Casa Luna', 'El Azahar', 'Hnos. Solís']
  for (let i = 0; i < 6; i++) {
    p.save()
    p.translate(256 + (i % 2) * 512, 256 + Math.floor(i / 2) * 512)
    p.fillStyle = p.strokeStyle = '#ffedcd'
    p.textAlign = 'center'
    p.lineWidth = 4
    p.beginPath()
    p.arc(0, 0, 188, 0.4, Math.PI - 0.4)
    p.stroke()
    p.beginPath()
    p.arc(0, 0, 188, -Math.PI + 0.4, -0.4)
    p.stroke()
    p.font = 'italic bold 75px Georgia, serif'
    p.fillText(names[i], 0, 18, 458)
    p.font = 'bold 31px Georgia, serif'
    p.fillText(descriptions[i], 0, 75, 278)
    for (const sign of [-1, 1]) {
      p.beginPath()
      p.moveTo(32 * sign, -96)
      p.lineTo(95 * sign, -96)
      p.stroke()
    }
    p.fill(new Path2D('M0 -137L8 -104L24 -96L8 -88L0 -59L-8 -88L-24 -96L-8 -104Z'))
    p.restore()
  }
  return painted(p)
}

const shops = ['ALMA · CAFÉ', 'LA TAHONA', 'LA PLAZUELA', 'CASA LUNA', 'EL AZAHAR', 'HERMANOS SOLÍS']
function ceramic() {
  const p = canvas(1024, 1024)
  p.fillStyle = '#e6e1d0'
  p.fillRect(0, 0, 1024, 1024)
  for (let i = 0; i < 32; i++) {
    const x = (i % 8) * 128,
      y = Math.floor(i / 8) * 128
    p.strokeStyle = '#1f405a'
    p.fillStyle = '#1f405a'
    p.lineWidth = 5
    p.strokeRect(x + 8, y + 8, 112, 112)
    p.lineWidth = 2
    p.strokeRect(x + 14, y + 14, 100, 100)
    p.textAlign = 'center'
    p.font = 'bold 69px Georgia, serif'
    p.fillText(String(i + 1), x + 64, y + 86)
  }
  for (let i = 0; i < 8; i++) {
    const x = (i % 2) * 512,
      y = 512 + Math.floor(i / 2) * 128
    p.fillStyle = i >= 6 ? '#ebdfce' : ['#24382d', '#6d3025', '#233c53', '#74573b'][i % 4]
    p.fillRect(x, y, 512, 128)
    p.strokeStyle = i >= 6 ? '#103a5b' : '#e3c484'
    p.lineWidth = 2
    p.strokeRect(x + 10, y + 10, 492, 108)
    if (i >= 6) {
      p.lineWidth = 7
      p.strokeRect(x + 5, y + 5, 502, 118)
      p.lineWidth = 2
      p.strokeRect(x + 17, y + 17, 478, 94)
      for (let j = 1; j < 4; j++) {
        p.fillStyle = '#41414152'
        p.fillRect(x + j * 128 - 1, y, 2, 128)
      }
    }
    p.fillStyle = i >= 6 ? '#113958' : '#ffefd2'
    p.font = i < 6 ? 'bold 42px Georgia, serif' : 'bold 43px Georgia, serif'
    p.fillText(shops[i] ?? (i === 6 ? 'CALLE DEL SOL' : 'CALLE DEL OLIVO'), x + 256, y + 80, 446)
  }
  return painted(p)
}

function atlas(i: number, columns: number, rows: number, g = 0.003): UV {
  const x = (i % columns) / columns,
    y = 1 - Math.floor(i / columns) / rows
  return [x + g, y - 1 / rows + g, x + 1 / columns - g, y - g]
}

export function makeVillage(scene: T.Scene, plaster: T.Texture, stone: T.Texture, tiles: T.Texture) {
  let seed = 75219
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const choice = <A>(values: A[]) => values[Math.floor(random() * values.length)]
  const standard = (map?: T.Texture, bump = 0, roughness = 0.91) =>
    new T.MeshStandardMaterial({
      vertexColors: true,
      roughness,
      ...(map ? { map } : {}),
      ...(bump ? { bumpMap: map, bumpScale: bump } : {}),
    })
  const windowMap = panes(random)
  const wallMat = standard(plaster, 0.008)
  const baseMat = standard(stone, 0.024)
  const tileMat = standard(tiles, 0.038)
  const contacts = new Occlusion()
  wallMat.aoMap = baseMat.aoMap = contacts.map
  wallMat.shadowSide = tileMat.shadowSide = T.DoubleSide
  // Rain-darkened limewash and uneven mineral deposits. Map in world
  // coordinates so seams between the panels don't stop vertical streaks.
  for (const mat of [wallMat, baseMat]) {
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.weather = { value: plaster }
      shader.fragmentShader =
        'uniform sampler2D weather;\n' +
        shader.fragmentShader.replace(
          '#include <map_fragment>',
          `
        #include <map_fragment>
        vec3 place=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
        vec2 st=vec2(place.z+place.x,place.y);
        float grime=texture2D(weather,st*vec2(.13,.061)).g;
        float wash=texture2D(weather,st*vec2(1.47,.087)).g;
        float base=1.-smoothstep(.21,.98+grime,place.y+wash*.38);
        float mineral=smoothstep(.21,.6,grime*.68+wash*.32);
        float pore=texture2D(weather,st*vec2(.81,.74)).g;
        float trace=smoothstep(.36,.57,texture2D(weather,st*vec2(.51,.089)).g);
        float salts=(1.-smoothstep(.12,1.44+mineral,place.y+.54*pore))*(1.-trace);
        diffuseColor.rgb*=mix(vec3(.64,.62,.48),vec3(1.),1.-salts);
        diffuseColor.rgb*=.71+.61*pore;
        // Eroded patches around exposed corners of the lime render.
        diffuseColor.rgb*=mix(vec3(.53,.44,.33),vec3(1.),smoothstep(.22,.38,pore+.09*trace));
        diffuseColor.rgb*=mix(vec3(.62,.54,.48),vec3(1.21,1.18,1.15),mineral);
        diffuseColor.rgb*=1.-base*(.68-.45*wash);
      `,
        )
    }
  }
  const trimMat = standard(plaster, 0.004)
  const timberMat = standard(oak(random), 0.003, 0.66)
  streetFurniture(scene, timberMat.map!)
  const metalMat = standard(undefined, 0, 0.43)
  metalMat.metalness = 0.29
  const porcelainMat = standard(ceramic(), 0, 0.52)
  const letteringMat = standard(lettering(), 0, 0.47)
  letteringMat.alphaTest = 0.36
  letteringMat.emissive.setHex(0x352819)

  const glass = standard(windowMap, 0, 0.19)
  glass.userData.window = true
  glass.color.setHex(0x3e4c51)
  glass.emissiveMap = windowMap
  const warm = glass.clone()
  warm.emissive.setHex(0xffa245)
  const neutral = glass.clone()
  neutral.emissive.setHex(0xffe6cb)
  for (const mat of [warm, neutral]) {
    mat.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `
        vec3 room=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
        vec2 grid=vec2(4.,2.);
        vec2 pane=floor(vEmissiveMapUv*grid);
        vec2 coords=vEmissiveMapUv;
        float falloff=1.;
        // In the open shop windows intersect the viewing ray with the
        // inside of a shallow room. Curtains stay anchored to the glass.
        if((pane.x==0. && pane.y==1.)||(pane.x==2. && pane.y==0.)){
          vec2 entry=fract(coords*grid)-.5;
          vec3 travel=room-cameraPosition;
          vec2 ray=travel.zy*vec2(sign(room.x)*.66,.46)/max(.001,abs(travel.x));
          vec2 bounds=vec2(.86,.64);
          vec2 hit=(bounds-sign(ray)*entry)/max(abs(ray),vec2(.0001));
          float t=min(.79,min(hit.x,hit.y));
          vec2 plane=(entry+t*ray)/bounds;
          // Shade the jambs and ceiling separately to avoid stretching the
          // rear plane across the side walls at grazing angles.
          falloff=.29+.71*smoothstep(.72,1.,t/.79);
          coords=(pane+.5+.478*plane)/grid;
        }
        totalEmissiveRadiance*=texture2D(emissiveMap,coords).rgb*falloff;
        float variation=fract(dot(pane,vec2(.618,.23))+step(3.69,room.y)*.27);
        totalEmissiveRadiance*=mix(vec3(.31,.36,.33),vec3(1.34,1.18,.98),variation);
        if(pane.x==3. && pane.y<1.)totalEmissiveRadiance*=vec3(.39,.66,1.23);
      `,
      )
    }
  }
  const reveals = standard()
  reveals.emissive.setHex(0xff9a41)
  const leaves = standard()
  leaves.side = T.DoubleSide

  const village = new T.Group()
  village.name = 'Barrio del Olivo'
  scene.add(village)
  const drops = new Map<number, T.Vector3>()
  const spans = [
    [7, 17],
    [10, 14],
    [3, 21],
  ]
  const offwhite = '#f6ead7',
    iron = '#2d2b2a',
    black = '#181719',
    brass = '#bf9043'
  for (const side of [-1, 1]) {
    for (let section = 0; section < 2; section++) {
      const group = new T.Group()
      group.name = 'Manzana ' + side + '/' + section
      group.rotation.y = (-side * Math.PI) / 2
      group.position.set(side * 9.9, 0.14, -6)
      village.add(group)
      const wall = new Mason(2.15),
        base = new Mason(3.2),
        roof = new Mason(2),
        trim = new Mason(),
        wood = new Mason(0.96)
      const bars = new Mason(),
        signs = new Mason(),
        letters = new Mason(),
        light = new Mason(),
        dark = new Mason(),
        pearl = new Mason(),
        litTrim = new Mason(),
        leaf = new Mason()
      const origin = section ? 0 : -54
      const { shadow, uv } = contacts.section(section + (side > 0 ? 2 : 0), origin)
      const cuts = [
        0,
        9.5 + random() * 1.8,
        17.6 + random() * 1.6,
        26.2 + random() * 2,
        34.6 + random() * 2,
        44.8 + random() * 1.6,
        54,
      ]
      for (let lot = 0; lot < 6; lot++) {
        const number = lot + 6 * section + (side > 0 ? 12 : 0)
        const left = origin + cuts[lot],
          right = origin + cuts[lot + 1],
          w = right - left,
          mid = (left + right) * 0.5
        const z = -random() * 0.34
        const attic = [1, 4, 8, 12, 16, 19, 23].includes(number)
        const lower = 6.64 + random() * 1.34 + (number % 7 === 1 ? 0.4 : 0)
        const h = lower + (attic ? 2.16 + 0.33 * Math.sin(number) : 0)
        const depth = 8 + random() * 2.9
        const ridge = h + 1.25 + random() * 0.61
        const col = choice([
          '#f8f2e6',
          '#b77850',
          '#f2dcbc',
          '#fbf4df',
          '#e3b985',
          '#f6eddb',
          '#f8e4c8',
          '#f1e7d6',
          '#bb8d71',
        ])
        const stoneTone = choice(['#e4d7bd', '#aea498', '#c09a74', '#ebe3d5', '#c6bdab'])
        const jamb = choice([offwhite, '#c7ac82', '#ddd1be', '#b8a78d'])
        const timber = choice(['#825136', '#653e2c', '#674430', '#546653', '#485e59', '#543729', '#814839'])
        const trimTone = choice(['#c8b596', '#f6e8d2', '#c9a179', offwhite])
        const tilesTone = choice(['#f1d2b4', '#efceb7', '#eabe9f', '#eddfc9', '#e2bd9c'])
        const belt = 3.45 + random() * 0.33
        const plinth = 0.53 + random() * 0.37
        const bays = w > 9.6 ? 4 : w > 7.05 ? 3 : 2
        const gap = w / bays
        const entry = choice([0, bays - 1, Math.floor(bays * 0.5)])
        const shutters = random() < 0.64,
          sills = random() < 0.55
        const shop = (number + (side > 0 ? 1 : 0)) % 4 === 2,
          central = random() < 0.58
        const edge = shade(col, 0.87)
        shadow(left, 0, w, 0.028, 0.37, 0.45)
        shadow(left, plinth - 0.07, w, 0.06, 0.12, 0.43)
        shadow(left, h - 0.23, w, 0.23, 0.55, 0.42)
        shadow(left + 0.083, 0.04, 0.089, h - 0.19, 0.17, 0.55)
        if (sills || shop) shadow(left, belt - 0.198, w, 0.123, 0.176, 0.52)
        const panel = (x: number, start: number, width: number, finish: number) => {
          if (finish <= start) return
          if (start < plinth) {
            const hi = Math.min(plinth, finish)
            const a = Math.min(hi, 0.16)
            if (a > start)
              base.face(x, start, z + 0.033, width, a - start, shade(stoneTone, 0.43), undefined, stoneTone)
            if (hi > Math.max(a, start))
              base.face(x, Math.max(a, start), z + 0.033, width, hi - Math.max(a, start), stoneTone)
            if (finish > plinth)
              trim.block(x + width / 2, plinth - 0.05, z + 0.066, width, 0.063, 0.078, stoneTone)
          }
          const begin = Math.max(start, plinth)
          if (finish > begin) wall.face(x, begin, z, width, finish - begin, col)
        }
        // Side and rear walls join a solid gabled volume behind the cut facade.
        for (const sign of [-1, 1]) {
          const x = sign === 1 ? right : left
          const a = sign === 1 ? z : z - depth,
            b = sign === 1 ? z - depth : z
          wall.quad([x, -0.15, a], [x, -0.15, b], [x, h, b], [x, h, a], edge, [0, 0, depth / 3, h / 3])
          wall.quad(
            [x, h - 0.01, a],
            [x, h - 0.01, b],
            [x, ridge, z - depth * 0.5],
            [x, ridge, z - depth * 0.5],
            edge,
            [0, 0, depth / 3, 0.55],
          )
        }
        wall.quad(
          [right, -0.15, z - depth],
          [left, -0.15, z - depth],
          [left, h, z - depth],
          [right, h, z - depth],
          edge,
          [0, 0, w / 3, h / 3],
        )
        if (sills || shop) trim.block(mid, belt - 0.19, z + 0.085, w, 0.115, 0.109, trimTone)
        wall.face(left, h - 0.61, z, w, 0.53, col, undefined, shade(col, 0.39))
        trim.block(mid, h - 0.18, z + 0.19, w, 0.14, 0.21, trimTone)
        wood.block(mid, h - 0.068, z + 0.4, w, 0.134, 0.46, timber)
        wood.block(mid, h - 0.064, z - depth + 0.014, w, 0.222, 0.31, shade(timber, 0.75), true)
        for (let x = left + 0.25; x < right - 0.14; x += 0.535)
          wood.block(x, h - 0.254, z + 0.37, 0.11, 0.203, 0.39, timber)
        // Sloping roof planes, clay ridge caps and individual half-round tile ends.
        const margin = 0.011,
          lo = left - margin,
          hi = right + margin,
          peak = z - depth * 0.5
        const frontZ = z + 0.44,
          rearZ = z - depth - 0.3,
          eaves = h + 0.045
        // A fascia closes the overhang where the pitch rises above the gables.
        wood.block(mid, h + 0.014, z + 0.432, w, 0.042, 0.65, shade(timber, 0.66))
        for (const x of [lo, hi]) {
          const sign = x === lo ? -1 : 1
          const a = sign < 0 ? rearZ : frontZ,
            b = sign < 0 ? frontZ : rearZ
          trim.quad(
            [x, eaves - 0.207, a],
            [x, ridge - 0.207, peak],
            [x, ridge, peak],
            [x, eaves, a],
            shade(col, 0.73),
          )
          trim.quad(
            [x, ridge - 0.207, peak],
            [x, eaves - 0.207, b],
            [x, eaves, b],
            [x, ridge, peak],
            shade(col, 0.73),
          )
        }
        roof.quad([lo, eaves, frontZ], [hi, eaves, frontZ], [hi, ridge, peak], [lo, ridge, peak], tilesTone, [
          lo / 2,
          0,
          hi / 2,
          depth * 0.265,
        ])
        roof.quad([hi, eaves, rearZ], [lo, eaves, rearZ], [lo, ridge, peak], [hi, ridge, peak], tilesTone, [
          lo / 2,
          0,
          hi / 2,
          depth * 0.265,
        ])
        trim.block(mid, ridge - 0.084, peak + 0.096, w + 0.04, 0.159, 0.192, '#975339', true)
        const n = Math.ceil(w / 0.216)
        for (let j = 0; j < n; j++) {
          const x = left + ((j + 0.5) * w) / n
          const color = shade('#b76542', 0.66 + random() * 0.6)
          for (let q = 0; q < 4; q++) {
            const t = (q * Math.PI) / 4,
              u = t + Math.PI / 4
            const a = x + Math.cos(t) * 0.083,
              b = x + Math.cos(u) * 0.083
            const r = eaves + Math.sin(t) * 0.083,
              s = eaves + Math.sin(u) * 0.083
            trim.quad(
              [a, r, frontZ + 0.025],
              [a, r + 0.092, frontZ - 0.34],
              [b, s + 0.092, frontZ - 0.34],
              [b, s, frontZ + 0.025],
              color,
            )
            trim.quad(
              [a, eaves - 0.02, frontZ],
              [a, r, frontZ],
              [b, s, frontZ],
              [b, eaves - 0.02, frontZ],
              shade(color, 0.25),
            )
          }
        }
        if (number % 3 !== 0) {
          const x = mid - w * 0.24,
            az = peak - 0.32
          wall.block(x, ridge - 0.42, az, 0.62, 1.3, 0.54, col, true)
          trim.block(x, ridge + 0.8, az + 0.06, 0.74, 0.1, 0.66, '#b77754', true)
          for (const d of [-1, 1])
            trim.block(x + d * 0.226, ridge + 0.88, az - 0.04, 0.088, 0.277, 0.44, col, true)
          trim.block(x, ridge + 1.15, az + 0.05, 0.78, 0.073, 0.64, '#ac6548', true)
          if (number % 2 === 1) {
            bars.tube(x + 0.38, ridge - 0.43, az - 0.1, 0.018, 2.38, '#555452', 6)
            bars.block(x + 0.38, ridge + 1.86, az - 0.1, 1.15, 0.016, 0.018, iron, true)
            for (let i = 0; i < 4; i++)
              bars.block(x + i * 0.265, ridge + 1.84, az + 0.162, 0.013, 0.044, 0.52, iron, true)
          }
        }
        const down = left + 0.13
        bars.tube(down, 0, z + 0.087, 0.054, h - 0.11, '#63544a', 9)
        for (let y = 0.4; y < h - 0.25; y += 1.75) bars.tube(down, y, z + 0.087, 0.065, 0.044, iron)
        // Old porcelain stand-offs sit below the roofline. Store the end
        // points in world coordinates after applying each block's rotation.
        if (spans.some((pair) => pair.includes(number))) {
          const x = left + 0.37,
            y = lower - 0.466
          bars.block(x, y - 0.082, z + 0.316, 0.061, 0.084, 0.331, iron, true)
          for (const d of [0.146, 0.284]) {
            bars.tube(x, y, z + d, 0.027, 0.093, offwhite)
            bars.tube(x, y + 0.045, z + d, 0.047, 0.029, offwhite)
          }
          drops.set(number, group.localToWorld(new T.Vector3(x, y + 0.082, z + 0.284)))
        }
        // A couple of shops have cast iron sign brackets perpendicular to
        // the wall. Their ceramic lettering is readable from either side.
        if (shop) {
          const x = left + 0.432
          const a = z + 0.14,
            b = z + 1.23,
            y = belt - 0.99
          bars.block(x, y + 0.472, b + 0.093, 0.053, 0.041, b - z + 0.12, iron, true)
          bars.block(x, y + 0.153, z + 0.043, 0.097, 0.46, 0.072, iron, true)
          for (const v of [a + 0.131, b - 0.131]) {
            bars.tube(x, y + 0.31, v, 0.015, 0.183, iron, 6)
            bars.tube(x, y + 0.33, v, 0.023, 0.052, brass, 8)
          }
          bars.block(x, y - 0.019, b + 0.026, 0.085, 0.346, b - a + 0.052, iron, true)
          const art = atlas(8 + Math.floor(number / 4), 2, 8)
          for (const sign of [-1, 1]) {
            const u = x + sign * 0.044,
              m = sign > 0 ? b : a,
              n = sign > 0 ? a : b
            signs.quad([u, y, m], [u, y, n], [u, y + 0.31, n], [u, y + 0.31, m], '#fff', art)
          }
          bars.block(x, y - 0.012, b + 0.027, 0.09, 0.014, b - a + 0.054, brass, true)
        }
        // Aged ceramic plaques are offset from the corner downpipes.
        if ([0, 5, 8, 11, 12, 16, 19, 23].includes(number)) {
          const y = belt + 0.063
          const x = left + 0.303
          trim.block(x + 0.694, y - 0.022, z + 0.062, 1.434, 0.373, 0.07, shade(offwhite, 0.68))
          signs.face(x, y, z + 0.064, 1.388, 0.328, '#fff', atlas(15, 2, 8))
          shadow(x, y - 0.008, 1.393, 0.34, 0.087, 0.58)
        }
        // Surface-mounted conduits and junction boxes on the older houses.
        if (!shop && number % 3 !== 1) {
          const y = belt - 0.258,
            x = left + 0.286
          const enamel = shade('#847c6e', 1.18)
          bars.block(x, y - 0.127, z + 0.079, 0.184, 0.236, 0.086, enamel, true)
          bars.block(x, y - 0.112, z + 0.093, 0.16, 0.212, 0.023, shade(enamel, 1.24))
          bars.tube(x + 0.013, plinth, z + 0.019, 0.016, y - plinth, shade(iron, 1.6), 6)
          shadow(x - 0.07, y - 0.15, 0.19, 0.243, 0.16, 0.61)
          for (let i = 0; i < 10; i++) {
            const l = x + (i * (right - x)) / 10,
              r = x + ((i + 1) * (right - x)) / 10
            const f = (t: number) => y - 0.055 * Math.abs(Math.sin(t * 0.63))
            bars.quad(
              [l, f(i), z + 0.025],
              [r, f(i + 1), z + 0.025],
              [r, f(i + 1) + 0.018, z + 0.025],
              [l, f(i) + 0.018, z + 0.025],
              iron,
            )
          }
        }
        // Some houses gained an attic conversion. Its narrower lights sit
        // behind a second cornice and a thicker, deeply recessed stucco wall.
        if (attic) {
          const y = lower - 0.61
          const c = shade(col, 0.94)
          trim.block(mid, y + 0.22, z + 0.182, w, 0.127, 0.21, trimTone)
          shadow(left, y + 0.205, w, 0.147, 0.326, 0.56)
          for (let i = 0; i < bays; i++) {
            const start = left + gap * i,
              x = start + gap * 0.5
            const width = number % 2 ? 0.861 : 1.168
            const l = x - width / 2,
              r = x + width / 2
            const sill = y + 0.628,
              head = h - 0.958
            wall.face(start, y, z, gap, 0.628, c)
            wall.face(start, sill, z, l - start, head - sill, c)
            wall.face(r, sill, z, start + gap - r, head - sill, c)
            wall.face(start, head, z, gap, h - 0.61 - head, c)
            const inset = z - 0.171
            const frame = number % 3 ? timber : shade(trimTone, 0.61)
            const pane = (i + number) % 4 === 0 ? pearl : dark
            pane.face(l, sill, inset, width, head - sill, '#dcdadd', atlas((i + number) % 8, 4, 2))
            for (const xx of [l, r]) {
              trim.block(xx, sill, z + 0.034, 0.078, head - sill, 0.235, jamb)
              wood.block(xx, sill, inset + 0.072, 0.097, head - sill, 0.076, frame)
            }
            wood.block(x, sill, inset + 0.061, 0.063, head - sill, 0.064, frame)
            for (const yy of [sill, head - 0.063]) {
              wood.block(x, yy, inset + 0.06, width, 0.066, 0.071, frame)
              trim.block(x, yy - 0.026, z + 0.115, width + 0.19, 0.088, 0.294, trimTone)
            }
            if ((number + i) % 3 === 1) {
              const rows = ((number * 7 + i) % 9) + 4
              for (let j = 0; j < rows; j++)
                wood.block(
                  x,
                  head - 0.058 - j * 0.058,
                  z - 0.046,
                  width - 0.066,
                  0.053,
                  0.041,
                  shade(frame, 0.97 - 0.017 * j),
                )
            }
            shadow(l - 0.097, sill - 0.022, width + 0.194, 0.081, 0.22, 0.52)
          }
        }
        // Distinct openings with deep shadowed reveals and rebated woodwork.
        for (let bay = 0; bay < bays; bay++) {
          const x0 = left + gap * bay,
            cx = x0 + gap * 0.5
          for (const upper of [false, true]) {
            const door = !upper && bay === entry
            const storefront = shop && !upper && !door
            const balcony = upper && (central ? bay === entry : bay % 2 === 0)
            const blind = !door && !storefront && !balcony && shutters && random() > 0.27
            const fl = upper ? belt : 0
            const foot = fl + (door ? 0.025 : storefront ? 0.33 : balcony ? 0.04 : upper ? 0.714 : 0.925)
            const head = upper ? lower - 0.952 : belt - 0.537
            const bw = Math.min(
              gap * (blind ? 0.44 : 0.65),
              door ? 1.37 : storefront ? 1.97 : balcony ? 1.18 : 1.04 + random() * 0.11,
            )
            const bh = head - foot,
              l = cx - bw * 0.5,
              r = cx + bw * 0.5,
              inset = z - 0.193
            const trimW = door ? 0.145 : 0.09
            const top = upper ? lower - 0.61 : belt
            panel(x0, fl, l - x0, top)
            panel(r, fl, x0 + gap - r, top)
            panel(l, fl, bw, foot)
            panel(l, head, bw, top)
            const surround = door || sills || storefront
            const lit = door && !shop ? false : storefront || random() < 0.49
            const revealTrim = lit ? litTrim : trim
            const reveal = shade(jamb, 0.47)
            if (surround) shadow(l - trimW, foot, bw + trimW * 2, bh + 0.124, 0.14, 0.53)
            if (blind) shadow(cx - bw - 0.099, foot, bw * 2 + 0.198, bh, 0.215, 0.65)
            if (storefront) shadow(l - 0.146, head - 0.275, bw + 0.292, 0.325, 0.378, 0.42)
            if (balcony) shadow(l - 0.33, foot - 0.224, bw + 0.66, 0.25, 0.5, 0.68)
            else shadow(l - 0.124, foot - 0.075, bw + 0.248, 0.073, 0.237, 0.62)
            if (door) shadow(r + 0.217, 1.79, 0.215, 0.22, 0.07, 0.37)
            for (const sign of [-1, 1]) {
              const x = cx + bw * 0.5 * sign
              const d1 = sign === 1 ? inset : z,
                d2 = sign === 1 ? z : inset
              revealTrim.quad(
                [x, foot, d1],
                [x, foot, d2],
                [x, head, d2],
                [x, head, d1],
                reveal,
                full,
                shade(reveal, 0.5),
              )
              if (surround) trim.block(x + sign * trimW * 0.5, foot, z + 0.052, trimW, bh, 0.086, jamb)
            }
            revealTrim.quad([l, foot, z], [r, foot, z], [r, foot, inset], [l, foot, inset], jamb)
            revealTrim.quad([l, head, inset], [r, head, inset], [r, head, z], [l, head, z], reveal)
            if (surround) {
              trim.block(cx, head, z + 0.055, bw + trimW * 2, 0.124, 0.084, jamb)
              if (door || balcony)
                trim.block(cx, head + 0.114, z + 0.126, bw + trimW * 2 + 0.154, 0.087, 0.15, trimTone)
            }
            trim.block(
              cx,
              foot - 0.065,
              z + (door ? 0.24 : 0.141),
              bw + 0.268,
              0.084,
              door ? 0.471 : 0.345,
              trimTone,
            )
            if (door) {
              const value = side > 0 ? 2 * (number - 11) : 2 * (11 - number) + 1
              trim.block(r + 0.317, 1.774, z + 0.024, 0.268, 0.268, 0.04, offwhite)
              signs.face(r + 0.197, 1.788, z + 0.026, 0.24, 0.24, '#fff', atlas(value - 1, 8, 8))
              trim.block(r + 0.265, 1.365, z + 0.03, 0.091, 0.14, 0.045, iron)
              bars.block(r + 0.265, 1.399, z + 0.047, 0.054, 0.047, 0.03, brass)
              if (number === 3 || number === 20) {
                signs.face(
                  cx - 0.59,
                  head + 0.269,
                  z + 0.019,
                  1.18,
                  0.295,
                  '#fff',
                  atlas(number === 3 ? 14 : 15, 2, 8),
                )
              }
            }
            if (door && !shop) {
              const accent = shade(timber, 1.31)
              wood.face(l, foot, inset, bw, bh, timber)
              const panelH = (bh - 0.49) / 3
              for (const sign of [-1, 1]) {
                const x = cx + sign * bw * 0.25
                wood.block(x, foot + 0.046, inset + 0.043, bw * 0.5 - 0.013, bh - 0.404, 0.065, timber)
                for (let j = 0; j < 3; j++) {
                  const y = foot + 0.142 + j * panelH
                  wood.block(x, y, inset + 0.055, bw * 0.5 - 0.163, panelH - 0.119, 0.019, shade(timber, 0.6))
                  wood.block(x, y + 0.046, inset + 0.071, bw * 0.5 - 0.242, panelH - 0.21, 0.021, accent)
                }
                const handle = cx + sign * 0.109,
                  finish = number % 2 ? brass : '#946d48'
                bars.block(handle, 1.059, inset + 0.096, 0.05, 0.193, 0.038, finish)
                bars.block(handle, 1.193, inset + 0.145, 0.033, 0.031, 0.071, finish, true)
                bars.hoop(handle, 1.145, inset + 0.137, 0.061, 0.012, finish)
                bars.block(handle, 1.078, inset + 0.099, 0.011, 0.029, 0.006, iron)
                if (sign === -1) {
                  bars.block(x, 0.866, inset + 0.089, 0.316, 0.102, 0.034, finish)
                  bars.block(x, 0.899, inset + 0.093, 0.272, 0.038, 0.009, black)
                }
              }
              wood.block(cx, head - 0.386, inset + 0.073, bw, 0.078, 0.084, timber)
              dark.face(l, head - 0.304, inset + 0.022, bw, 0.302, '#abb9d5', atlas(2, 4, 2))
              if (number % 3 !== 1) {
                // Stone voussoirs around a recessed, barred, elliptical fanlight.
                const cy = head - 0.308,
                  rx = bw * 0.5
                const point = (angle: number, r: number, depth: number): Point => [
                  cx + (rx + r) * Math.cos(angle),
                  cy + (0.309 + r) * Math.sin(angle),
                  depth,
                ]
                for (let i = 0; i < 22; i++) {
                  const a = (i * Math.PI) / 22,
                    b = ((i + 1) * Math.PI) / 22
                  const p = point(a, 0, z + 0.061),
                    q = point(b, 0, z + 0.061)
                  const r = point(a, 0.132, z + 0.061),
                    s = point(b, 0.132, z + 0.061)
                  trim.quad(p, r, s, q, shade(jamb, i % 4 < 2 ? 0.92 : 1.04))
                  trim.quad(q, point(b, 0, inset + 0.03), point(a, 0, inset + 0.03), p, shade(jamb, 0.39))
                  trim.quad(r, [r[0], head + 0.136, r[2]], [s[0], head + 0.136, s[2]], s, jamb)
                  if (i % 2 === 1 && i < 21) {
                    const d = inset + 0.06
                    bars.quad(
                      [cx + 0.011, cy, d],
                      point(a - 0.018, 0, d),
                      point(a + 0.018, 0, d),
                      [cx - 0.011, cy, d],
                      iron,
                    )
                  }
                }
                for (const sign of [-1, 1])
                  trim.block(cx + sign * (rx + 0.072), cy - 0.04, z + 0.108, 0.204, 0.077, 0.131, trimTone)
                trim.block(cx, head - 0.023, z + 0.099, 0.116, 0.174, 0.07, trimTone)
              } else {
                for (let i = 1; i < 6; i++)
                  bars.block(l + (i * bw) / 6, head - 0.314, inset + 0.078, 0.03, 0.349, 0.036, black)
              }
            } else {
              const glassTint = lit
                ? choice(['#ffeed9', '#fff6ec', '#f2c07f', '#e0c49d'])
                : choice(['#aebaca', '#b2cded', '#8799a6'])
              const frame = storefront ? choice([iron, timber]) : timber
              const warmRoom = (number + bay + (upper ? 1 : 0)) % 3 !== 0
              const recess = lit ? (warmRoom ? light : pearl) : dark
              const fabric = Math.floor(random() * 8)
              const panel = storefront ? [0, 6, 2][(number + bay) % 3] : fabric
              recess.face(l, foot, inset, bw, bh, glassTint, atlas(panel, 4, 2))
              for (const x of [l + 0.035, r - 0.035, cx])
                wood.block(x, foot, inset + 0.084, 0.071, bh, 0.097, frame)
              for (const y of [foot, head - 0.087, foot + bh * 0.7])
                wood.block(cx, y, inset + 0.067, bw, 0.089, 0.073, frame)
              if (!storefront && number % 3 === 0)
                wood.block(cx, foot + bh * 0.38, inset + 0.056, bw, 0.043, 0.052, frame)
              if (blind) {
                for (const sign of [-1, 1]) {
                  const x = cx + sign * (bw * 0.75 + 0.104)
                  const d = z + 0.117
                  wood.block(x, foot, d, bw * 0.47, bh, 0.062, timber, true)
                  const slats = Math.floor((bh - 0.18) / 0.067)
                  for (let j = 0; j < slats; j++) {
                    const y = foot + 0.087 + j * 0.067
                    wood.quad(
                      [x - bw * 0.186, y, d + 0.032],
                      [x + bw * 0.186, y, d + 0.032],
                      [x + bw * 0.186, y + 0.055, d + 0.001],
                      [x - bw * 0.186, y + 0.055, d + 0.001],
                      shade(timber, 1.37),
                      [0, 0, 0.39, 0.066],
                    )
                  }
                  for (const y of [foot + 0.065, head - 0.12])
                    bars.block(x, y, d + 0.041, bw * 0.365, 0.043, 0.039, iron)
                }
              }
              if (!upper && !storefront && !door && number % 3 !== 2) {
                for (let i = 0; i < 9; i++)
                  bars.block(l + 0.028 + (i * (bw - 0.056)) / 8, foot, z + 0.129, 0.019, bh, 0.022, iron, true)
                if (number % 3 === 0)
                  for (let i = 1; i <= 7; i += 2) {
                    bars.hoop(l + 0.028 + (i * (bw - 0.056)) / 8, head - 0.279, z + 0.143, 0.111, 0.008, iron)
                  }
                for (const y of [foot + 0.14, head - 0.16, foot + bh * 0.59])
                  bars.block(cx, y, z + 0.151, bw + 0.09, 0.035, 0.038, iron, true)
              }
            }
            if (balcony) {
              const d = z + 0.811
              const half = bw * 0.5 + 0.322
              const y = foot + 0.019
              trim.block(cx, foot - 0.159, d + 0.078, half * 2 + 0.117, 0.178, 0.923, shade(trimTone, 0.93), true)
              trim.block(cx, foot - 0.223, d + 0.021, half * 2, 0.068, 0.852, shade(trimTone, 0.73), true)
              for (const sign of [-1, 1]) {
                const x = cx + sign * half
                for (const offset of [0, 0.83]) {
                  bars.block(x, y + offset, d + 0.023, 0.041, 0.039, 0.84, iron, true)
                }
                for (let j = 1; j <= 7; j++) bars.block(x, y, d + 0.02 - 0.108 * j, 0.021, 0.84, 0.022, iron, true)
                // Projecting brackets under each side of the balcony.
                const tx = x - sign * 0.182
                bars.block(tx, y - 0.289, d, 0.058, 0.056, 0.824, iron, true)
                bars.block(tx, y - 0.614, z + 0.055, 0.058, 0.361, 0.056, iron)
                for (const s of [-1, 1]) {
                  const a = tx + s * 0.022,
                    b = tx - s * 0.022
                  bars.quad(
                    [a, y - 0.59, z],
                    [a, y - 0.296, d - 0.13],
                    [b, y - 0.296, d - 0.13],
                    [b, y - 0.59, z],
                    iron,
                  )
                  bars.quad(
                    [a, y - 0.635, z],
                    [a, y - 0.34, d - 0.13],
                    [a, y - 0.296, d - 0.13],
                    [a, y - 0.59, z],
                    iron,
                  )
                }
              }
              for (const offset of [0.025, 0.683, 0.839]) {
                bars.block(
                  cx,
                  y + offset,
                  d + 0.026,
                  half * 2 + 0.068,
                  offset === 0.839 ? 0.047 : 0.033,
                  0.051,
                  iron,
                  true,
                )
              }
              const rods = 2 * Math.ceil(half / 0.119)
              for (let j = 0; j <= rods; j++) {
                const x = cx - half + (j * 2 * half) / rods
                const wide = j === 0 || j === rods || j === rods / 2
                bars.block(x, y, d + 0.016, wide ? 0.042 : 0.018, 0.879, wide ? 0.045 : 0.028, iron, true)
                if (wide) bars.block(x, y + 0.886, d + 0.033, 0.069, 0.056, 0.068, iron, true)
                else if (j % 2 === 1) {
                  bars.block(x, y + 0.301, d + 0.023, 0.043, 0.105, 0.044, iron, true)
                  if (number % 3 !== 0) {
                    for (let k = 0; k < 8; k++) {
                      const u = (k * tau) / 8,
                        v = ((k + 1) * tau) / 8
                      const p = (a: number, s: number): Point => [
                        x + Math.sin(a) * 0.098 * s,
                        y + 0.362 + Math.cos(a) * 0.222 * s,
                        d + 0.021,
                      ]
                      bars.quad(p(u, 1), p(v, 1), p(v, 0.88), p(u, 0.88), iron)
                    }
                  }
                }
              }
              // Geraniums and hanging foliage in tapered earthenware pots.
              const flowers = choice(['#d3314c', '#d65479', '#db492f', '#fff7db'])
              for (const sign of [-1, 1]) {
                if (random() > 0.72) continue
                const x = cx + sign * (half - 0.232),
                  a = z + 0.523
                const terra = choice(['#b7512e', '#995839', '#a25437', '#e8d5b9'])
                trim.tube(x, y, a, 0.163, 0.264, terra, 9, 0.111)
                trim.tube(x, y + 0.226, a, 0.177, 0.054, shade(terra, 1.14), 9)
                for (let k = 0; k < 9; k++) {
                  const t = (k * tau) / 9,
                    u = t + tau / 9
                  const center: Point = [x, y + 0.264, a]
                  trim.quad(
                    center,
                    [x + Math.cos(u) * 0.165, y + 0.264, a + Math.sin(u) * 0.165],
                    [x + Math.cos(t) * 0.165, y + 0.264, a + Math.sin(t) * 0.165],
                    center,
                    '#3f2a1e',
                  )
                }
                const plant = choice(['#3f6026', '#476732', '#41663b', '#52714c'])
                for (let j = 0; j < 52; j++) {
                  const angle = j * 2.39
                  const dx = Math.cos(angle),
                    dz = Math.sin(angle)
                  const r = 0.088 + 0.257 * random(),
                    h = 0.72 - r * 0.98 + random() * 0.22
                  const stem: Point = [x + dx * 0.059, y + 0.254, a + dz * 0.059]
                  const px = x + r * dx,
                    pz = a + r * dz
                  const w = 0.026 + 0.052 * random(),
                    m = 0.74 * r
                  const l: Point = [x + dx * m + dz * w, y + h - 0.035, a + dz * m - dx * w]
                  const b: Point = [x + dx * m - dz * w, y + h - 0.045, a + dz * m + dx * w]
                  leaf.quad(
                    stem,
                    l,
                    [px, y + h, pz],
                    b,
                    shade(plant, 0.42),
                    full,
                    shade(plant, 0.48 + 1.53 * random()),
                  )
                  if (j % 5 === 0) {
                    const c = shade(flowers, 0.63 + random() * 0.8)
                    leaf.quad(
                      [px - 0.029, y + h, pz],
                      [px + 0.025, y + h - 0.013, pz + 0.019],
                      [px + 0.046, y + h + 0.035, pz],
                      [px - 0.011, y + h + 0.069, pz - 0.024],
                      c,
                    )
                  }
                }
              }
            }
            if (storefront && (bay === 0 || bay === entry + 1)) {
              const mark = Math.min(0.718, bw * 0.423)
              letters.face(
                cx - 0.25 * bw - mark * 0.5,
                1.68 - mark * 0.5,
                inset + 0.003,
                mark,
                mark,
                '#fff5df',
                atlas(Math.floor(number / 4), 2, 3),
              )
            }
            if (storefront) {
              const d = z + 0.918,
                a = head + 0.08,
                b = head - 0.308
              const awning = choice(['#9d3627', '#0a614d', '#2a4e7a', '#b77628'])
              const stripes = 11,
                width = bw + 0.296
              for (let j = 0; j < stripes; j++) {
                const x = cx - width * 0.5 + (j * width) / stripes
                const x2 = x + width / stripes
                const color = j % 2 ? offwhite : awning
                const A: Point = [x, b, d],
                  B: Point = [x2, b, d],
                  C: Point = [x2, a, z + 0.024],
                  D: Point = [x, a, z + 0.024]
                trim.quad(A, B, C, D, color)
                trim.quad(D, C, B, A, shade(color, 0.59))
                // Canvas hangs in shallow scallops between the seams.
                const point = (u: number): Point => [
                  x + (x2 - x) * u,
                  b - 0.119 - 0.043 * Math.sin(u * Math.PI),
                  d + 0.016 * Math.sin(u * Math.PI),
                ]
                for (let k = 0; k < 4; k++) {
                  const m = point(k * 0.25),
                    n = point((k + 1) * 0.25)
                  trim.quad(
                    m,
                    n,
                    [n[0], b, d],
                    [m[0], b, d],
                    shade(color, 0.86 + 0.044 * k),
                    [m[0], 0, n[0], 0.15],
                    color,
                  )
                  trim.quad([m[0], m[1] - 0.009, m[2]], [n[0], n[1] - 0.009, n[2]], n, m, shade(color, 0.51))
                }
              }
              for (const sign of [-1, 1]) {
                bars.block(
                  cx + sign * (width * 0.5 - 0.026),
                  b - 0.036,
                  d - 0.002,
                  0.026,
                  0.032,
                  0.913,
                  iron,
                  true,
                )
              }
              bars.block(cx, b - 0.036, d - 0.014, width, 0.027, 0.039, iron, true)
            }
            if (shop && door) {
              const width = Math.min(2.16, gap - 0.111)
              wood.block(cx, head - 0.043, z + 0.173, width, 0.403, 0.196, timber)
              signs.face(
                cx - width * 0.5 + 0.029,
                head - 0.02,
                z + 0.179,
                width - 0.058,
                0.357,
                '#fff',
                atlas(8 + Math.floor(number / 4), 2, 8),
              )
            }
          }
        }
      }
      wall.finish(group, 'Revoco', wallMat, true, uv)
      base.finish(group, 'Zócalos', baseMat, true, uv)
      roof.finish(group, 'Tejados', tileMat)
      trim.finish(group, 'Cornisas, aleros y toldos', trimMat)
      wood.finish(group, 'Carpintería', timberMat)
      bars.finish(group, 'Forja', metalMat)
      signs.finish(group, 'Azulejos y comercios', porcelainMat, false)
      letters.finish(group, 'Rotulación en vidrio', letteringMat, false)
      dark.finish(group, 'Cristales', glass, false)
      light.finish(group, 'Interiores', warm, false)
      pearl.finish(group, 'Visillos', neutral, false)
      litTrim.finish(group, 'Dinteles iluminados', reveals, false)
      leaf.finish(group, 'Geranios', leaves)
    }
  }
  const wires: T.BufferGeometry[] = []
  for (const [a, b] of spans) {
    const from = drops.get(a)!,
      to = drops.get(b)!
    for (let i = 0; i < 2; i++) {
      const lo = from.clone().add(new T.Vector3(-i * 0.138, 0, 0))
      const hi = to.clone().add(new T.Vector3(i * 0.138, 0, 0))
      const middle = lo.clone().lerp(hi, 0.5)
      middle.y -= i === 0 ? 1.39 : 1.75
      const line = new T.QuadraticBezierCurve3(lo, middle, hi)
      const gauge = i === 0 ? 0.012 : 0.007
      const cable = new T.TubeGeometry(line, 30, gauge, 8)
      cable.setAttribute(
        'gauge',
        new T.BufferAttribute(new Float32Array(cable.attributes.position.count).fill(gauge), 1),
      )
      wires.push(cable)
    }
  }
  // Thin cylinders can fall between pixels. Expand only subpixel wires
  // in the colour pass and compensate with fractional surface coverage.
  const jacket = new T.MeshStandardMaterial({
    color: 0x282728,
    roughness: 0.7,
    transparent: true,
    depthWrite: false,
  })
  const viewport = new T.Uniform(new T.Vector4())
  jacket.onBeforeCompile = (shader) => {
    shader.uniforms.windowSize = viewport
    shader.vertexShader =
      'uniform vec4 windowSize; attribute float gauge; varying float wireAlpha;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        float depthW=(projectionMatrix*modelViewMatrix*vec4(position,1.)).w;
        float widthWorld=max(gauge,1.98*depthW/(projectionMatrix[1][1]*windowSize.w));
        transformed+=normal*(widthWorld-gauge);
        wireAlpha=gauge/widthWorld;
      `,
      )
    shader.fragmentShader =
      'varying float wireAlpha;\n' +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
        float facing=max(0.,dot(normal,normalize(vViewPosition)));
        diffuseColor.a*=min(1.,wireAlpha*(.28+1.01*facing*facing));
        #include <opaque_fragment>
      `,
      )
  }
  const lines = new T.Mesh(mergeGeometries(wires), jacket)
  lines.onBeforeRender = (renderer) => {
    renderer.getCurrentViewport(viewport.value)
  }
  lines.name = 'Cables de acometida'
  lines.castShadow = true
  village.add(lines)
  const update = (day: number) => {
    const evening = (1 - day) ** 2
    warm.emissiveIntensity = 0.084 + 1.21 * evening
    neutral.emissiveIntensity = 0.067 + 0.74 * evening
    reveals.emissiveIntensity = 0.126 * evening
  }
  update(0)
  return update
}

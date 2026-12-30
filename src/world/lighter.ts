import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const tau = Math.PI * 2
const { sin, cos } = Math

// A small HDR reflection probe for this prop only. Blue skylight, warm pavement
// and narrow highlights from either side read on the curved, brushed metal.
function reflection() {
  const width = 512,
    height = 256
  const pixels = new Uint16Array(width * height * 4)
  const half = T.DataUtils.toHalfFloat
  const strip = (x: number, r: number) => Math.exp(-((x / r) ** 2))
  for (let y = 0; y < height; y++) {
    const v = y / height - 0.5
    for (let x = 0; x < width; x++) {
      const u = x / width
      const sky = T.MathUtils.smoothstep(v, -0.026, 0.03)
      const glow = 0.15 + sky * 0.62 + 0.7 * strip(v, 0.083)
      const walls = 1 - 0.86 * T.MathUtils.smoothstep(Math.abs(v), 0.03, 0.22)
      const cool =
        strip(v - 0.118, 0.175) *
        (6.6 * strip(u - 0.26, 0.036) + 2.4 * strip(u - 0.702, 0.065) + 8 * strip(u - 0.608, 0.009))
      const warm = strip(v + 0.019, 0.128) * (3.1 * strip(u - 0.81, 0.035) + 11 * strip(u - 0.94, 0.012))
      const dark =
        walls * (0.78 * strip(u - 0.48, 0.033) + 0.83 * strip(u - 0.73, 0.029) + 0.97 * strip(u - 0.881, 0.044))
      const i = (y * width + x) * 4
      pixels[i] = half(glow * (1 - dark) * (0.89 - 0.21 * sky) + cool * 0.82 + warm)
      pixels[i + 1] = half(glow * (1 - dark) * (0.73 + 0.08 * sky) + cool * 0.95 + warm * 0.8)
      pixels[i + 2] = half(glow * (1 - dark) * (0.52 + 0.48 * sky) + cool + warm * 0.57)
      pixels[i + 3] = half(1)
    }
  }
  const probe = new T.DataTexture(pixels, width, height, T.RGBAFormat, T.HalfFloatType)
  probe.mapping = T.EquirectangularReflectionMapping
  probe.magFilter = probe.minFilter = T.LinearFilter
  probe.needsUpdate = true
  return probe
}

function grain() {
  let seed = 3819
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const n = 512,
    pixels = new Uint8Array(n * n * 4)
  for (let y = 0; y < n; y++) {
    const line = 113 + random() * 84
    for (let x = 0; x < n; x++) {
      const value = line + random() * 48
      const i = (y * n + x) * 4
      pixels[i] = pixels[i + 1] = pixels[i + 2] = value
      pixels[i + 3] = 255
    }
  }
  const map = new T.DataTexture(pixels, n, n)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.magFilter = T.LinearFilter
  map.minFilter = T.LinearMipmapLinearFilter
  map.generateMipmaps = true
  map.needsUpdate = true
  return map
}

// The ink is printed directly into the albedo of the curved shell.
function enamel() {
  const canvas = document.createElement('canvas')
  canvas.width = 768
  canvas.height = 1792
  const p = canvas.getContext('2d')!
  const lacquer = p.createLinearGradient(0, 0, 0, 1792)
  lacquer.addColorStop(0, '#10151d')
  lacquer.addColorStop(0.055, '#243248')
  lacquer.addColorStop(0.55, '#1b2433')
  lacquer.addColorStop(1, '#101520')
  p.fillStyle = lacquer
  p.fillRect(0, 0, 768, 1792)
  p.save()
  p.translate(384, 281)
  p.fillStyle = '#ffb126'
  for (let i = 0; i < 8; i++) {
    p.rotate(Math.PI / 4)
    for (const [angle, d] of [
      [0, 115],
      [0.38, 84],
    ]) {
      p.save()
      p.rotate(angle)
      p.beginPath()
      p.moveTo(0, -26)
      p.lineTo(-8, -d)
      p.arc(0, -d, 8, Math.PI, tau)
      p.fill()
      if (angle === 0) {
        p.beginPath()
        p.arc(0, -144, 8, 0, tau)
        p.fill()
      }
      p.restore()
    }
  }
  p.restore()
  p.save()
  p.translate(384, 467)
  p.rotate(Math.PI / 2)
  p.textBaseline = 'middle'
  p.font = 'italic 800 223px "Barlow Condensed", "Arial Narrow", sans-serif'
  const first = p.measureText('AFTER').width
  p.scale(1007 / (first + p.measureText('FLARE').width), 1)
  p.fillStyle = '#fff9e6'
  p.fillText('AFTER', 0, 0)
  p.fillStyle = '#ffb126'
  p.fillText('FLARE', first, 0)
  p.restore()
  for (let i = 0; i < 3; i++) {
    p.fillStyle = i === 0 ? '#d18b30' : '#8c602e'
    p.fillRect(0, 1682 + i * 19, 768, i === 0 ? 10 : 4)
  }
  // Scattered enamel rubs and tiny hairline abrasions, biased to the rim.
  let seed = 49
  const rand = () => (seed = Math.imul(seed, 16807) >>> 0) / 4294967296
  for (let i = 0; i < 2900; i++) {
    const edge = rand()
    const x = i % 3 ? rand() * 768 : 384 + (i % 2 ? -1 : 1) * 384 * (1 - edge ** 3)
    const y = rand() * 1792
    p.globalAlpha = (0.06 + rand() ** 3 * 0.4) * (0.37 + (0.63 * Math.abs(384 - x)) / 384)
    p.strokeStyle = i % 4 ? '#dfd2b2' : '#141313'
    p.lineWidth = rand() * 1.28 + 0.32
    p.beginPath()
    p.moveTo(x, y)
    p.lineTo(x + (rand() - 0.5) * 12, y + rand() ** 9 * 67)
    p.stroke()
  }
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 8
  return map
}

// Rounded capsule with independently bevelled top and bottom lips.
function shell(width: number, depth: number, height: number, round: number) {
  const pos: number[] = [],
    uv: number[] = [],
    ix: number[] = []
  const radius = depth / 2,
    flat = width / 2 - radius
  const steps = 24,
    n = 2 * (steps + 1)
  const ring = (y: number, r: number) => {
    for (let j = 0; j < n; j++) {
      const right = j <= steps
      const a = right ? (j * Math.PI) / steps : Math.PI + ((j - steps - 1) * Math.PI) / steps
      const x = (right ? flat : -flat) + r * sin(a)
      pos.push(x, y, r * cos(a))
      uv.push(x / width + 0.5, y / height + 0.5)
    }
  }
  for (const s of [-1, 1]) {
    for (let j = 0; j <= 4; j++) {
      const t = ((s === -1 ? 4 - j : j) * Math.PI) / 8
      ring(s * (height / 2 - round + round * sin(t)), radius - round + round * cos(t))
    }
  }
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < n; j++) {
      const a = i * n + j,
        b = i * n + ((j + 1) % n)
      ix.push(a, b, b + n, a, b + n, a + n)
    }
  }
  for (let j = 1; j < n - 1; j++) {
    ix.push(0, j + 1, j, 9 * n, 9 * n + j, 9 * n + j + 1)
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.setIndex(ix)
  g.computeVertexNormals()
  return g
}

// All dimensions in this model's local coordinates are millimetres. The outer
// group gives the animation code a stable pivot at the flame's origin in metres.
export function makeLighter(): T.Group {
  const pivot = new T.Group(),
    body = new T.Group()
  pivot.name = 'Afterflare · mechero'
  pivot.add(body)
  body.rotation.set(0.293, 0.345, 0.419, 'ZXY')
  body.scale.setScalar(0.001)
  const probe = reflection(),
    brushed = grain()
  const finish = (color: number, metalness: number, roughness: number, envMapIntensity = 0.78) => {
    return new T.MeshStandardMaterial({ color, metalness, roughness, envMap: probe, envMapIntensity })
  }
  const paint = finish(0xffffff, 0.08, 0.23, 0.47)
  paint.map = enamel()
  const steel = finish(0xb9bec5, 0.91, 0.345, 0.59)
  steel.roughnessMap = steel.bumpMap = brushed
  steel.bumpScale = 0.000015
  const chrome = finish(0xebe4da, 0.96, 0.16, 0.71)
  const graphite = finish(0x5c6066, 0.81, 0.39)
  const black = finish(0x17181c, 0.055, 0.51, 0.42)
  const rubber = finish(0x353439, 0.08, 0.66, 0.42)
  const amber = finish(0xff9a0f, 0.12, 0.29, 0.45)
  const dark = finish(0x08080a, 0.08, 0.85, 0.1)

  patina(steel, 'steel')
  patina(paint, 'enamel')
  for (const material of [graphite, chrome, rubber, amber, black]) patina(material, 'trim')

  // Batch fixed parts per finish, leaving two animated subassemblies.
  const parts = new Map<T.Group, Map<T.Material, T.BufferGeometry[]>>()
  function part(geometry: T.BufferGeometry, material: T.Material, x = 0, y = 0, z = 0, parent = body) {
    if (!parts.has(parent)) parts.set(parent, new Map())
    const collection = parts.get(parent)!
    if (!collection.has(material)) collection.set(material, [])
    const g = geometry.index ? geometry.toNonIndexed() : geometry
    g.translate(x, y, z)
    collection.get(material)!.push(g)
  }
  const round = (w: number, h: number, d: number, r: number) => new RoundedBoxGeometry(w, h, d, 2, r)
  const disk = (r: number, h: number) => new T.CylinderGeometry(r, r, h, 40).rotateX(Math.PI / 2)
  const collar = (w: number, d: number, h: number, y: number, r: number, m: T.Material) =>
    part(shell(w, d, h, r), m, 9, y)
  collar(38, 19, 89.7, -68.5, 1.19, paint)
  collar(36.8, 18, 3.8, -114, 0.82, black)
  collar(37.3, 18.3, 0.63, -113.45, 0.16, graphite)
  collar(37, 18.35, 0.86, -23.8, 0.18, black)
  collar(38.1, 19.1, 1.26, -22.87, 0.22, chrome)
  collar(37.9, 18.9, 3.55, -20.69, 0.55, black)

  // Folded shield with a curved front and pierced ventilation slots.
  const radius = 9.19
  const section = [
    [radius - 0.63, -19.93],
    [radius - 0.63, -0.69],
    [radius - 0.55, -0.33],
    [radius - 0.39, -0.18],
    [radius - 0.14, -0.27],
    [radius, -0.47],
    [radius, -19.52],
    [radius - 0.12, -19.84],
    [radius - 0.41, -19.93],
  ]
    .map(([x, y]) => new T.Vector2(x, y))
    .reverse()
  part(new T.LatheGeometry(section, 44, -Math.PI, Math.PI), steel)
  const side = new T.Shape()
  side.moveTo(0.01, -19.86)
  side.lineTo(15.1, -19.86)
  side.quadraticCurveTo(16.22, -19.86, 16.22, -18.54)
  side.lineTo(16.22, -14.91)
  side.bezierCurveTo(16.22, -12.1, 14.4, -12.1, 14.4, -9.41)
  side.lineTo(14.4, -6.34)
  side.quadraticCurveTo(14.4, -3.54, 11.86, -3.54)
  side.lineTo(9.71, -3.54)
  side.bezierCurveTo(8.15, -3.54, 7.89, -0.39, 5.91, -0.39)
  side.lineTo(0.01, -0.39)
  side.closePath()
  for (let j = 0; j < 3; j++) {
    const slot = new T.Path()
    const x = 2.3 + j * 3.48
    slot.absarc(x, -11.63, 0.98, 0, Math.PI, false)
    slot.absarc(x, -15.31, 0.98, Math.PI, tau, false)
    slot.closePath()
    side.holes.push(slot)
  }
  const pane = new T.ExtrudeGeometry(side, {
    depth: 0.38,
    bevelThickness: 0.112,
    bevelSize: 0.108,
    bevelSegments: 2,
    curveSegments: 9,
  })
  const vertices = pane.getAttribute('position')
  const uv = pane.getAttribute('uv')
  for (let i = 0; i < vertices.count; i++) uv.setXY(i, vertices.getX(i) / 23, vertices.getY(i) / 23)
  part(pane.clone(), steel, 0, 0, 8.69)
  part(pane, steel, 0, 0, -9.07)
  part(round(16.8, 12.79, 15.8, 1.36), dark, 6.35, -14.05)
  part(new T.CylinderGeometry(8.41, 8.41, 16.32, 48), dark, 0, -10.07)
  part(new T.CylinderGeometry(7.96, 7.96, 0.21, 48), dark, 0, -1.84)
  const rim = (r: number, w: number, y: number, m: T.Material) =>
    part(new T.TorusGeometry(r, w, 8, 48).rotateX(Math.PI / 2), m, 0, y)
  rim(7.96, 0.46, -1.23, chrome)
  rim(4.23, 0.54, -1.12, steel)
  rim(2.2, 0.43, -0.66, graphite)

  const wheel = new T.Group()
  wheel.position.set(11.45, -6.04, 0)
  body.add(wheel)
  const gear = new T.Shape()
  for (let j = 0; j < 96; j++) {
    const a = (tau * j) / 96,
      r = j % 3 === 0 ? 5.03 : 5.63
    if (!j) gear.moveTo(r, 0)
    else gear.lineTo(cos(a) * r, sin(a) * r)
  }
  gear.closePath()
  part(disk(4.78, 10.43), graphite, 0, 0, 0, wheel)
  for (const sign of [-1, 1]) {
    const teeth = new T.ExtrudeGeometry(gear, {
      depth: 2.55,
      bevelSize: 0.071,
      bevelThickness: 0.093,
      bevelSegments: 1,
    })
    part(teeth, steel, 0, 0, sign === 1 ? 4.7 : -7.25, wheel)
    part(new T.TorusGeometry(4.46, 0.21, 6, 40), chrome, 0, 0, sign * 7.31, wheel)
    part(disk(3.21, 0.51), graphite, 0, 0, sign * 7.62, wheel)
    part(disk(1.86, 0.34), graphite, 11.45, -6.04, sign * 9.19)
    part(new T.TorusGeometry(1.53, 0.21, 8, 28), chrome, 11.45, -6.04, sign * 9.35)
    part(disk(1.25, 0.25), steel, 11.45, -6.04, sign * 9.37)
    part(disk(0.51, 0.16), graphite, 11.45, -6.04, sign * 9.48)
  }
  for (let i = 0; i < 38; i++) {
    const a = (i * tau) / 38
    part(new T.BoxGeometry(0.23, 0.48, 9.43).rotateZ(a), steel, -4.76 * sin(a), 4.76 * cos(a), 0, wheel)
  }
  const arch = new T.CylinderGeometry(5.73, 5.73, 3.11, 40, 1, true, -1.29, 3.72).rotateX(-Math.PI / 2)
  part(arch, chrome, 11.45, -6.04)

  const key = new T.Group()
  key.position.set(16.41, -10.86, 0)
  body.add(key)
  part(round(10.27, 5.63, 13.7, 1.17), black, 20.72, -17.07)
  part(round(10.7, 7.71, 12.42, 1.14), black, 5.11, -3.65, 0, key)
  part(round(12.16, 4.27, 15.1, 1.8), amber, 5.77, 0.86, 0, key)
  part(round(11.74, 2.01, 13.1, 0.95), black, 5.94, 2.35, 0, key)
  for (let j = 0; j < 5; j++) part(round(0.88, 0.7, 10.13, 0.34), rubber, 2.39 + 1.79 * j, 3.31, 0, key)

  for (const [parent, batches] of parts) {
    for (const [material, geometries] of batches) {
      const combined = mergeGeometries(geometries)
      parent.add(new T.Mesh(combined, material))
    }
  }
  pivot.userData.press = (value01: number) => {
    const amount = T.MathUtils.clamp(value01, 0, 1)
    key.rotation.z = -0.106 - amount * 0.217
    key.position.y = -10.86 - amount * 0.73
    wheel.rotation.z = -Math.min(1, amount * 1.72) * 2.31
  }
  const brightness = [paint, steel, chrome, graphite, black, rubber, amber, dark].map((material) => ({
    material,
    level: material.envMapIntensity,
  }))
  pivot.userData.setDay = (day: number) => {
    const factor = 0.36 + 0.64 * T.MathUtils.clamp(day, 0, 1)
    for (const { material, level } of brightness) material.envMapIntensity = level * factor
  }
  pivot.userData.press(0)
  return pivot
}

// Wear is evaluated in the metal pressings' own coordinates. It remains
// attached to the thumb wheel and key when these two parts move independently.
function patina(material: T.MeshStandardMaterial, kind: 'steel' | 'enamel' | 'trim') {
  material.customProgramCacheKey = () => 'lighter-wear-' + kind
  material.onBeforeCompile = (shader) => {
    const attr = 'varying vec3 pressLocal;\n'
    shader.vertexShader =
      attr +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\npressLocal = position;')
    shader.fragmentShader =
      attr +
      '#define ' +
      kind.toUpperCase() +
      '\n' +
      /* glsl */ `
      float mottle(vec2 uv) {
        vec3 p=fract(uv.xyx*vec3(.1031,.103,.0973));
        p+=dot(p,p.yzx+33.33);
        return fract((p.x+p.y)*p.z);
      }
      float grime(vec2 uv){
        vec2 i=floor(uv), f=fract(uv);
        f=f*f*(3.-2.*f);
        return mix(mix(mottle(i),mottle(i+vec2(1.,0.)),f.x),
                   mix(mottle(i+vec2(0.,1.)),mottle(i+vec2(1.)),f.x),f.y);
      }
      ` +
      shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        /* glsl */ `
        #include <emissivemap_fragment>
        vec3 pt=pressLocal;
        vec2 a=vec2(pt.x+.51*pt.z,pt.y+.052*pt.z);
        vec2 b=mat2(.882,-.471,.471,.882)*a;
        float grimeMask=grime(a*.6);
        float fleck=grime(a*13.);
        float rough=.64*grimeMask+.36*fleck;
        float fine=1.-smoothstep(.15,.55,length(fwidth(a)));
        float lines=grime(b*vec2(.34,17.));
        float nicks=smoothstep(.71,.95,lines)*(1.-smoothstep(.11,.32,length(fwidth(b))));
        float scrape=smoothstep(.71,.94,grime(a*vec2(14.,.24)));
        float wear=(.32*nicks + .29*scrape)*fine;
        float pores=smoothstep(.65,.94,rough)*fine;
        #if defined(STEEL)
          // Small dents, discoloured metal, and dark residue at stamped holes.
          float lip=1.-smoothstep(.05,6.1,-pt.y+1.91*(rough-.5));
          float edge=length(vec2(pt.x-clamp(round((pt.x-2.3)/3.48),0.,2.)*3.48-2.3, pt.y-clamp(pt.y,-15.31,-11.63)));
          float shade=1.-smoothstep(.96,1.56,edge+.28*(rough-.5));
          float dirt=lip*(.29+rough*.52)+shade*.68+.51*smoothstep(18.14,20.56,-pt.y);
          vec3 surface=diffuseColor.rgb*mix(vec3(1.),vec3(.72,.46,.39),lip);
          diffuseColor.rgb=surface*(1.02-.29*pores-.21*wear-.36*dirt);
          metalnessFactor=clamp(metalnessFactor-dirt*.55-.28*pores,.19,1.);
          roughnessFactor=clamp(roughnessFactor+.3*(grimeMask-.4)+.17*dirt+wear,.18,.79);
        #elif defined(ENAMEL)
          float abrasion=1.-smoothstep(.3,5.,min(-23.6-pt.y,113.38+pt.y));
          float trim=smoothstep(15.,19.,abs(pt.x-9.));
          float worn=clamp((.55*abrasion+trim*.45)*(.23+.83*rough)+pores*.31+wear,0.,1.);
          float etch=smoothstep(.48,.91,worn);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.38,.343,.302),.267*wear+.33*etch);
          roughnessFactor=clamp(.19+.2*rough+.26*worn,.16,.79);
        #else
          diffuseColor.rgb*=1.-.28*pores-.22*wear;
          roughnessFactor=clamp(roughnessFactor+.17*(grimeMask-.41)+wear,.15,.87);
        #endif
      `,
      )
  }
}

import * as THREE from 'three'

type Point = [number, number, number]
type Paint = number | THREE.Color
type Dice = () => number
const { sin, cos, PI, floor, exp } = Math
const TAU = 2 * PI
const { smoothstep, lerp } = THREE.MathUtils

// Continuous terrain coordinates let the houses and orchards sit on the same slopes as the mesh.
function noise(x: number, y: number) {
  function sample(i: number, j: number) {
    let n = Math.imul(i, 1597334677) ^ Math.imul(j, 3812015801)
    n = Math.imul(n ^ (n >>> 15), 2246822519)
    return ((n ^ (n >>> 13)) >>> 0) / 4294967296
  }
  const i = floor(x),
    j = floor(y)
  const u = smoothstep(x - i, 0, 1)
  return lerp(
    lerp(sample(i, j), sample(i + 1, j), u),
    lerp(sample(i, j + 1), sample(i + 1, j + 1), u),
    smoothstep(y - j, 0, 1),
  )
}

function elevation(x: number, z: number) {
  const d = Math.hypot(x, z)
  const meander = d + 20 * (noise(x / 43, z / 43) - 0.5)
  const ridge = (r: number, w: number) => exp(-(((meander - r) / w) ** 2))
  const roughness =
    noise(x / 56, z / 56) * 0.63 +
    0.25 * noise(x / 17, z / 17) +
    0.105 * noise(x / 6, z / 6) +
    0.038 * noise(x / 2, z / 2)
  const relief = 14 * ridge(149, 39) + 30 * ridge(216, 32) + 51 * ridge(290, 35)
  const falloff = smoothstep(d, 83, 133)
  const valley = z < -100 ? 1 - 0.64 * (1 - smoothstep(Math.abs(x), 0, 17)) * (1 - smoothstep(d, 157, 191)) : 1
  return -0.044 + relief * (0.25 + 1.07 * roughness) * falloff * valley
}

// Grayscale detail maps share a texture. R is aged plaster, G is curved clay tiles,
// B is dense leaves and A is mottled scrubland. Mipmaps filter the fine details at distance.
function finish() {
  const size = 256
  const pixels = new Uint8Array(size * size * 4)
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const i = 4 * (y * size + x)
      const grain = noise(x, y)
      const mottled = noise(x / 12, y / 12) * 0.58 + noise(x / 35, y / 35) * 0.42
      pixels[i] = 77 + grain * 74 + mottled * 102
      const tile = noise(floor(x / 16), floor(y / 16))
      const curve = Math.max(0, cos((TAU * (x + 2)) / 16))
      pixels[i + 1] = (y % 16 < 2 ? 0.57 : 1) * (41 + tile * 56 + curve * 111 + grain * 36)
      pixels[i + 2] = Math.min(255, noise(x / 5, y / 5) * 157 + grain * 125)
      pixels[i + 3] = 24 + noise(x / 7, y / 7) * 97 + grain * 61 + mottled * 72
    }
  const map = new THREE.DataTexture(pixels, size, size)
  map.wrapS = map.wrapT = THREE.RepeatWrapping
  map.generateMipmaps = true
  map.minFilter = THREE.LinearMipmapLinearFilter
  map.magFilter = THREE.LinearFilter
  map.needsUpdate = true
  return map
}

// The street's shadow camera stops before the outskirts. Project the static district onto
// the sun plane once, keeping the height closest to the sun in each texel (8 samples/metre).
const shadeWidth = 1536,
  shadeHeight = 3072
function bakeDistrict(scene: THREE.Scene, material: THREE.Material, target: THREE.DataTexture) {
  const pixels = target.image.data as Uint8Array
  for (const node of scene.children) {
    if (!(node instanceof THREE.Mesh) || node.material !== material) continue
    const a = node.geometry.attributes.position.array
    for (let i = 0; i < a.length; i += 9) {
      const px = shadeWidth / 2 + 8 * (a[i] - 0.81 * a[i + 1])
      const pz = shadeHeight / 2 + 8 * (a[i + 2] - 0.54 * a[i + 1])
      const ux = 8 * (a[i + 3] - a[i] - 0.81 * (a[i + 4] - a[i + 1]))
      const uz = 8 * (a[i + 5] - a[i + 2] - 0.54 * (a[i + 4] - a[i + 1]))
      const vx = 8 * (a[i + 6] - a[i] - 0.81 * (a[i + 7] - a[i + 1]))
      const vz = 8 * (a[i + 8] - a[i + 2] - 0.54 * (a[i + 7] - a[i + 1]))
      const det = ux * vz - uz * vx
      if (Math.abs(det) < 0.01) continue
      const x0 = Math.max(0, floor(px + Math.min(0, ux, vx))),
        x1 = Math.min(shadeWidth - 1, floor(px + Math.max(0, ux, vx)))
      const z0 = Math.max(0, floor(pz + Math.min(0, uz, vz))),
        z1 = Math.min(shadeHeight - 1, floor(pz + Math.max(0, uz, vz)))
      for (let z = z0; z <= z1; z++)
        for (let x = x0; x <= x1; x++) {
          const u = ((x + 0.5 - px) * vz - (z + 0.5 - pz) * vx) / det
          const v = ((z + 0.5 - pz) * ux - (x + 0.5 - px) * uz) / det
          if (u < 0 || v < 0 || u + v > 1) continue
          const h = a[i + 1] * (1 - u - v) + a[i + 4] * u + a[i + 7] * v
          const key = z * shadeWidth + x
          pixels[key] = Math.max(pixels[key], Math.min(255, h * 8))
        }
    }
  }
  target.needsUpdate = true
}

const districtShade = `
  uniform sampler2D occlusion;
  float shadowAt(vec3 p) {
    vec2 st=(p.xz-vec2(.81,.54)*p.y)/vec2(192.,384.)+.5;
    if(any(greaterThan(abs(st-.5),vec2(.499))))return 1.;
    vec2 d=.56/vec2(textureSize(occlusion,0));
    vec4 depths=vec4(texture2D(occlusion,st+d).r,texture2D(occlusion,st-d).r,
                     texture2D(occlusion,st+vec2(-d.x,d.y)).r,texture2D(occlusion,st+vec2(d.x,-d.y)).r);
    return 1.-.145*dot(smoothstep(vec4(.065),vec4(.38),depths*31.875-p.y),vec4(1.));
  }
`

function villageSurface(ramp: THREE.Texture, details: THREE.Texture, occlusion: THREE.DataTexture) {
  const material = new THREE.MeshLambertMaterial({ vertexColors: true, lightMap: ramp, side: THREE.DoubleSide })
  material.onBeforeCompile = (shader) => {
    shader.uniforms.details = { value: details }
    shader.uniforms.occlusion = { value: occlusion }
    shader.vertexShader =
      'attribute vec2 trim; varying vec2 ledge;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
      #include <begin_vertex>
      ledge=trim;
    `,
      )
    shader.fragmentShader =
      districtShade +
      'uniform sampler2D details; varying vec2 ledge;\n' +
      shader.fragmentShader.replace(
        '#include <normal_fragment_maps>',
        `
      #include <normal_fragment_maps>
      vec3 p=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
      vec3 n=abs((vec4(normal,0.)*viewMatrix).xyz);
      vec2 uv=vec2(p.x+.62*p.z,p.y-.57*p.z);
      float surface=vLightMapUv.y;
      float shade=1.;
      if(surface<.5) {
        vec2 st=n.y>.8?p.xz:vec2(n.z>n.x?p.x:p.z,p.y);
        shade=.43+texture2D(details,st*.28).r*.74;
        shade*=.47+.53*smoothstep(.04,.71,ledge.y);
        shade*=.42+.58*smoothstep(-.15,1.52,ledge.x);
        shade*=.75+.25*smoothstep(0.,2.8,p.y);
        // Uplight pools soften into each other across the church façade.
        if(p.z< -90.&&p.z> -110.&&abs(p.x)<9.) {
          vec2 lightPos=vec2(min(abs(abs(p.x)-2.34),abs(p.x-6.1)),p.y-2.85);
          vec2 tower=vec2(p.x-6.,p.y-10.8);
          float lamp=1.6*exp(-dot(lightPos*lightPos,vec2(.65,.079)))+1.3*exp(-dot(tower*tower,vec2(.3,.18)));
          shade*=mix(1.,.53+lamp,lightMapIntensity*.31);
        }
      } else if(surface<1.5) {
        vec2 st=n.z>n.x?p.xz:p.zx;
        shade=.25+texture2D(details,st/vec2(3.25,4.2)).g*1.57;
      } else {
        float leaves=texture2D(details,uv*.25).b*.67+texture2D(details,p.zy*.21).b*.33;
        if(leaves<.36)discard;
        shade=.09+2.57*pow(leaves,2.5);
      }
      vec3 worldN=(vec4(normal,0.)*viewMatrix).xyz;
      shade*=mix(shadowAt(p+.175*worldN),1.,lightMapIntensity*.31);
      diffuseColor.rgb*=shade;
    `,
      )
  }
  return material
}

function mountains(details: THREE.Texture, occlusion: THREE.DataTexture) {
  const positions: number[] = [],
    colors: number[] = [],
    index: number[] = []
  const slices = 864,
    rows = 96
  const olive = new THREE.Color(0x454c31),
    dry = new THREE.Color(0x948164),
    blue = new THREE.Color(0x324968)
  const color = new THREE.Color()
  for (let row = 0; row <= rows; row++) {
    for (let i = 0; i < slices; i++) {
      const t = (TAU * (i + 0.24 * sin(61 * i + row))) / slices
      const r = 76 + 2.85 * row + sin(71 * i + row)
      const x = r * cos(t),
        z = r * sin(t)
      const y = elevation(x, z)
      positions.push(x, y, z)
      const scrub = noise(x / 11, z / 11) * 0.63 + noise(x / 33, z / 33) * 0.37
      color
        .copy(olive)
        .lerp(dry, smoothstep(scrub, 0.26, 0.88))
        .lerp(blue, smoothstep(r, 133, 273))
      color.multiplyScalar(0.63 + noise(x / 5, z / 5) * 0.51)
      colors.push(color.r, color.g, color.b)
      if (row < rows) {
        const a = row * slices + i,
          b = row * slices + ((i + 1) % slices)
        index.push(a, b, a + slices, b, b + slices, a + slices)
      }
    }
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  geo.setIndex(index)
  geo.computeVertexNormals()
  const material = new THREE.MeshLambertMaterial({ vertexColors: true })
  material.onBeforeCompile = (shader) => {
    shader.uniforms.details = { value: details }
    shader.uniforms.occlusion = { value: occlusion }
    shader.fragmentShader =
      districtShade +
      'uniform sampler2D details;\n' +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        `
      #include <color_fragment>
      vec3 p=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
      vec2 st=p.xz*.043+vec2(.44,-.17)*p.y*.05;
      diffuseColor.rgb*=(.22+1.57*texture2D(details,st).a)*shadowAt(p);
    `,
      )
  }
  // The viewer is inside the single sphere bounding this mountain range.
  // Sort triangles by azimuth once, retaining the shared vertex buffers and
  // normals from the uncut ring. Two radial bands and two half-circles keep
  // each visible arc contiguous with at most four draw calls.
  const range = new THREE.Group()
  range.name = 'Sierra'
  const width = slices / 48,
    depth = rows / 2,
    perSector = width * depth * 6
  const point = new THREE.Vector3()
  const clip = new THREE.Matrix4()
  const frustum = new THREE.Frustum()
  for (let i = 0; i < slices; i += slices / 2) {
    for (let j = 0; j < rows; j += depth) {
      const tile = new THREE.BufferGeometry()
      tile.setAttribute('position', geo.attributes.position)
      tile.setAttribute('color', geo.attributes.color)
      tile.setAttribute('normal', geo.attributes.normal)
      const bounds = new THREE.Box3()
      const sectors: THREE.Box3[] = []
      const cells = new Uint32Array((slices / 2) * depth * 6)
      for (let slice = i; slice < i + slices / 2; slice += width) {
        const sector = new THREE.Box3()
        for (let row = j; row <= j + depth; row++) {
          if (row < j + depth) {
            const start = (row * slices + slice) * 6
            cells.set(
              geo.index!.array.subarray(start, start + width * 6),
              sectors.length * perSector + (row - j) * width * 6,
            )
          }
          for (let k = slice; k <= slice + width; k++) {
            point.fromBufferAttribute(geo.attributes.position, row * slices + (k % slices))
            sector.expandByPoint(point)
          }
        }
        sectors.push(sector)
        bounds.union(sector)
      }
      tile.setIndex(new THREE.BufferAttribute(cells, 1))
      tile.boundingBox = bounds
      tile.boundingSphere = bounds.getBoundingSphere(new THREE.Sphere())
      const mesh = new THREE.Mesh(tile, material)
      mesh.onBeforeRender = (_renderer, _scene, camera) => {
        // Clip the two ends of the arc conservatively for this camera. Even
        // if multiple patches are visible, their intervening mesh stays intact.
        clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(mesh.matrixWorld)
        frustum.setFromProjectionMatrix(clip)
        let first = 0,
          end = sectors.length
        while (first < end && !frustum.intersectsBox(sectors[first])) first++
        while (end > first && !frustum.intersectsBox(sectors[end - 1])) end--
        tile.setDrawRange(first * perSector, (end - first) * perSector)
      }
      range.add(mesh)
    }
  }
  return range
}

// Batch static surfaces by district. The local +Z axis points out of the street-facing wall.
// U encodes the fraction of light from the evening floodlights at each vertex.
class Masonry {
  private positions: number[] = []
  private colors: number[] = []
  private uv: number[] = []
  private trim: number[] = []
  private base = -100
  private top = 100
  surface = 0
  private color = new THREE.Color()
  private dx = 0
  private dz = 0
  private c = 1
  private s = 0
  frame(x = 0, z = 0, yaw = 0) {
    this.dx = x
    this.dz = z
    this.c = cos(yaw)
    this.s = sin(yaw)
  }
  private point([x, y, z]: Point, paint: Paint, light: number, brightness: number) {
    this.positions.push(this.dx + this.c * x + this.s * z, y, this.dz + this.c * z - this.s * x)
    const col = this.color.set(paint)
    this.colors.push(col.r * brightness, col.g * brightness, col.b * brightness)
    this.uv.push(0.25 + light * 0.5, this.surface)
    this.trim.push(y - this.base, this.top - y)
  }
  tri(a: Point, b: Point, c: Point, color: Paint, light = 0, shade = 1) {
    this.point(a, color, light, shade)
    this.point(b, color, light, shade)
    this.point(c, color, light, shade)
  }
  quad(a: Point, b: Point, c: Point, d: Point, color: Paint, light = 0, shade = 1) {
    this.tri(a, b, c, color, light, shade)
    this.tri(a, c, d, color, light, shade)
  }
  // Y is the sill, X and Z mark the center.
  box(x: number, y: number, z: number, w: number, h: number, d: number, color: Paint, light = 0) {
    const l = x - w * 0.5,
      r = x + w * 0.5,
      n = z + d * 0.5,
      f = z - d * 0.5,
      t = y + h
    if (h > 1.65) {
      this.base = y + (h > 5.5 && y < -0.9 ? 3 : 0)
      this.top = t
    }
    this.quad([l, y, n], [r, y, n], [r, t, n], [l, t, n], color, light)
    this.quad([r, y, f], [l, y, f], [l, t, f], [r, t, f], color, light * 0.24)
    this.quad([l, y, f], [l, y, n], [l, t, n], [l, t, f], color, light * 0.56)
    this.quad([r, y, n], [r, y, f], [r, t, f], [r, t, n], color, light * 0.35)
    this.base = -100
    this.top = 100
    this.quad([l, t, n], [r, t, n], [r, t, f], [l, t, f], color, light * 0.18)
    this.quad([l, y, f], [r, y, f], [r, y, n], [l, y, n], color, light * 0.48, 0.6)
  }
  pane(x: number, y: number, z: number, w: number, h: number, color: Paint, light = 0) {
    const l = x - w * 0.5,
      r = x + w * 0.5
    this.quad([l, y, z], [r, y, z], [r, y + h, z], [l, y + h, z], color, light)
  }
  // Closed surfaces of revolution, including flared bells and the glazed roof lantern.
  lathe(x: number, z: number, profile: [number, number][], color: Paint, light = 0, sides = 12, irregular = 0) {
    if (irregular) this.surface = 2
    const vertex = (i: number, j: number): Point => {
      const [y, r] = profile[j]
      const a = (TAU * (i % sides)) / sides
      const size = r * (1 + irregular * sin(a * 3 + 2.7 * j + x * 13))
      return [x + sin(a) * size, y, z + cos(a) * size]
    }
    for (let i = 0; i < sides; i++) {
      const intensity = light * (0.62 + 0.38 * cos((TAU * (i + 0.5)) / sides))
      for (let j = 1; j < profile.length; j++) {
        const a = vertex(i, j - 1),
          b = vertex(i + 1, j - 1),
          c = vertex(i + 1, j),
          d = vertex(i, j)
        if (profile[j - 1][1]) this.tri(a, b, c, color, intensity)
        if (profile[j][1]) this.tri(a, c, d, color, intensity)
      }
    }
    this.surface = 0
  }
  addTo(scene: THREE.Scene, name: string, material: THREE.Material) {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(this.positions, 3))
    geo.setAttribute('color', new THREE.Float32BufferAttribute(this.colors, 3))
    geo.setAttribute('trim', new THREE.Float32BufferAttribute(this.trim, 2))
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2))
    geo.computeVertexNormals()
    const mesh = new THREE.Mesh(geo, material)
    mesh.name = name
    scene.add(mesh)
  }
}

function hipRoof(m: Masonry, y: number, w: number, d: number, h: number, tile: Paint) {
  const a: Point = [-w, y, d],
    b: Point = [w, y, d],
    c: Point = [w, y, -d],
    e: Point = [-w, y, -d]
  const l: Point = [-w * 0.56, y + h, 0],
    r: Point = [w * 0.56, y + h, 0]
  m.surface = 1
  m.quad(a, b, r, l, tile, 0.05)
  m.tri(b, c, r, tile)
  m.quad(c, e, l, r, tile)
  m.tri(e, a, l, tile)
  m.surface = 0
}

const walls = [0xc9bb9e, 0xdacdbb, 0xdcd6cf, 0xe8dbc4, 0xb69172, 0xc0ad9d, 0xc1bbb1]
const tiles = [0x864532, 0x793f2c, 0x93553e, 0x804d3f, 0xa56845]
const glass = [0xffde9d, 0xffbb60, 0xfe993f, 0xffdaa1, 0xffe6c6]

function house(m: Masonry, windows: Masonry, rng: Dice, x: number, z: number, yaw: number, near = false) {
  m.frame(x, z, yaw)
  windows.frame(x, z, yaw)
  const pick = (colors: number[]) => colors[floor(rng() * colors.length)]
  const y = elevation(x, z)
  const w = 5.8 + rng() * 3.2,
    d = 6 + rng() * 2
  const floors = 1 + floor(rng() * (near || (z < -125 && Math.abs(x) < 17) ? 2 : 2.55))
  const h = floors * (2.84 + rng() * 0.45)
  const white = pick(walls),
    tile = pick(tiles)
  const light = near ? 0.1 + rng() * 0.12 : rng() * 0.07
  m.box(0, y - 3, 0, w, h + 3, d, white, light)
  m.box(0, y + h - 0.12, 0, w + 0.36, 0.19, d + 0.36, 0x5b3930, light)
  hipRoof(m, y + h + 0.07, w * 0.5 + 0.19, d * 0.5 + 0.19, w * 0.17, tile)
  if (rng() < 0.41) {
    const cx = (rng() - 0.5) * w * 0.7
    m.box(cx, y + h + 0.13, 0, 0.68, 1.9, 0.68, white, 0.04)
    m.box(cx, y + h + 2.03, 0, 0.85, 0.14, 0.85, 0x68423a)
  }
  for (let side = 0; side < 2; side++) {
    const span = side ? d : w
    const columns = span > 7 ? 3 : 2
    const rotation = yaw + (side ? (x > 0 ? -PI / 2 : PI / 2) : 0)
    const front = (side ? w : d) * 0.5
    m.frame(x, z, rotation)
    windows.frame(x, z, rotation)
    for (let level = 0; level < floors; level++) {
      for (let i = 0; i < columns; i++) {
        const col = ((i + 0.5) / columns - 0.5) * span,
          door = !side && !level && i === 1
        const base = y + (level * h) / floors + (door ? -0.15 : 0.91)
        if (door) {
          m.pane(col, base, front + 0.02, 1.37, 2.52, 0x49332b)
          if (near) {
            m.box(col, base + 2.48, front + 0.08, 1.78, 0.13, 0.28, limestone, light)
            for (const sign of [-1, 1]) {
              m.box(col + sign * 0.744, base, front + 0.06, 0.13, 2.48, 0.21, ochre, light)
              for (let k = 0; k < 3; k++)
                m.pane(col + sign * 0.32, base + 0.26 + k * 0.69, front + 0.06, 0.51, 0.56, 0x624b38)
            }
          }
          continue
        }
        m.pane(col, base - 0.12, front + 0.024, 1.27, 1.72, 0xae916f, light)
        m.pane(col, base, front + 0.067, 0.98, 1.39, 0x312c29)
        if (rng() < 0.31) {
          const lit = pick(glass)
          windows.pane(col, base + 0.1, front + 0.12, 0.78, 0.65 + rng() * 0.56, lit)
        }
        if (!side || near) {
          m.pane(col, base + 0.86, front + 0.17, 1.04, 0.073, 0x44332b)
          if (near && level > 0) {
            m.box(col, base - 0.17, front + 0.21, 1.64, 0.13, 0.61, limestone, light)
            m.pane(col, base + 0.31, front + 0.54, 1.6, 0.083, 0x332a23)
            for (let k = -4; k <= 4; k++) m.pane(col + k * 0.19, base - 0.04, front + 0.54, 0.037, 0.39, 0x332a23)
          }
          m.pane(col, base - 0.12, front + 0.17, 1.28, 0.13, 0xe1caaa, light)
          m.pane(col, base, front + 0.17, 0.064, 1.45, 0x3c3028)
        }
      }
    }
  }
}

function cypress(m: Masonry, x: number, z: number, h: number, y = elevation(x, z)) {
  const r = h * 0.125
  m.lathe(
    x,
    z,
    [
      [y - 0.8, 0.17],
      [y + h * 0.3, 0.13],
    ],
    0x493322,
    0,
    5,
  )
  m.lathe(
    x,
    z,
    [
      [y + h * 0.1, 0],
      [y + h * 0.16, r * 0.74],
      [y + h * 0.38, r],
      [y + h * 0.74, r * 0.66],
      [y + h * 0.91, r * 0.33],
      [y + h, 0],
    ],
    sin(x * 0.7 + z) > 0.15 ? 0x29351c : 0x343e23,
    0,
    8,
    0.13,
  )
}

function olive(m: Masonry, x: number, z: number, rng: Dice) {
  const y = elevation(x, z),
    h = 1.6 + rng() * 1.7
  m.lathe(
    x,
    z,
    [
      [y - 0.7, 0.27],
      [y + h, 0.2],
    ],
    0x473224,
    0,
    5,
  )
  for (let i = 0; i < 3; i++) {
    const a = (TAU * i) / 3
    const b = y + h * 0.87 + rng() * 0.83
    const r = 1 + rng() * 0.65
    m.lathe(
      x + cos(a) * 0.95,
      z + sin(a) * 0.95,
      [
        [b - r * 0.77, 0],
        [b - r * 0.31, r],
        [b + r * 0.45, r * 0.83],
        [b + r * 0.93, 0],
      ],
      i === 1 ? 0x556037 : 0x495436,
      0,
      6,
      0.22,
    )
  }
}

const cream = 0xf2e5ca,
  ochre = 0xc08d54,
  limestone = 0xd7b992,
  umber = 0x594034

function arch(
  m: Masonry,
  x: number,
  y: number,
  z: number,
  r: number,
  width: number,
  color: Paint,
  light: number,
  solid = false,
) {
  function pt(i: number, radius: number, depth = 0): Point {
    const t = (i * PI) / 18
    return [x + cos(t) * radius, y + sin(t) * radius, z - depth]
  }
  for (let i = 0; i < 18; i++) {
    const a = pt(i, r),
      b = pt(i + 1, r),
      c = pt(i + 1, r + width),
      d = pt(i, r + width)
    m.quad(a, d, c, b, color, light, i % 2 ? 0.94 : 1)
    if (solid) {
      // The belfry's arch is open through to the far side.
      m.quad(a, b, pt(i + 1, r, 0.42), pt(i, r, 0.42), limestone, light * 0.24)
      m.quad(d, [d[0], y + r + width, z], [c[0], y + r + width, z], c, cream, light * 0.78)
    } else {
      m.tri(a, b, [x, y, z], 0x3f2a21, 0.08)
    }
  }
}

function belfry(m: Masonry) {
  const x = 6,
    z = -95.4
  m.frame(x, z)
  m.box(0, 0.8, 0, 3.8, 8.52, 3.8, cream, 0.72)
  m.box(0, 0.79, 0, 4, 0.68, 4, limestone, 0.39)
  for (const height of [4.57, 8.43, 9.13, 13.07]) {
    m.box(0, height, 0, 4.07, 0.15, 4.07, ochre, 0.46)
    m.box(0, height + 0.15, 0, 4.23, 0.1, 4.23, cream, 0.78)
  }
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) {
      m.box(sx * 1.76, 1.42, sz * 1.76, 0.42, 7.61, 0.42, ochre, 0.64)
      m.box(sx * 1.39, 9.32, sz * 1.39, 0.9, 3.75, 0.9, cream, 0.9)
      m.box(sx * 1.44, 9.37, sz * 1.44, 0.96, 0.32, 0.96, limestone, 0.6)
      m.box(sx * 1.44, 11.06, sz * 1.44, 0.98, 0.18, 0.98, ochre, 0.52)
      m.box(sx * 1.7, 13.32, sz * 1.7, 0.45, 0.44, 0.45, ochre, 0.44)
      m.lathe(
        sx * 1.7,
        sz * 1.7,
        [
          [13.75, 0.14],
          [13.93, 0.23],
          [14.12, 0.14],
          [14.48, 0],
        ],
        cream,
        0.79,
        8,
      )
    }
  for (let i = 0; i < 4; i++) {
    const light = [0.94, 0.37, 0.31, 0.52][i]
    m.frame(x, z, i * PI * 0.5)
    arch(m, 0, 11.24, 1.845, 0.94, 0.18, ochre, light, true)
    m.box(0, 12.36, 1.59, 2, 0.72, 0.5, cream, light)
    for (const side of [-1, 1]) {
      m.box(side * 1.43, 9.69, 1.88, 0.18, 1.36, 0.16, ochre, light * 0.88)
      m.box(side * 1.43, 11.26, 1.88, 0.18, 1.71, 0.16, ochre, light * 0.88)
    }
    for (const y of [2.67, 6.42]) {
      m.pane(0, y, 1.932, 0.55, 1.15, 0x211c1a)
      arch(m, 0, y + 1.15, 1.936, 0.275, 0.16, ochre, light)
      for (const s of [-1, 1]) m.box(0.352 * s, y, 1.93, 0.16, 1.15, 0.12, ochre, light)
      m.box(0, y - 0.12, 1.93, 1, 0.12, 0.19, limestone, light)
    }
  }
  m.frame(x, z)
  m.box(0, 11.42, 0, 2.77, 0.25, 0.25, umber)
  m.lathe(
    0,
    0,
    [
      [10.03, 0.82],
      [10.18, 0.79],
      [10.54, 0.56],
      [11.03, 0.44],
      [11.25, 0.25],
      [11.42, 0.19],
    ],
    0x947238,
    0.48,
  )
  m.lathe(
    0,
    0,
    [
      [9.73, 0],
      [9.89, 0.12],
      [10.14, 0.09],
    ],
    umber,
  )
  m.lathe(
    0,
    0,
    [
      [13.31, 1.82],
      [13.56, 1.79],
      [13.56, 1.48],
      [14.22, 1.48],
      [14.34, 1.62],
    ],
    limestone,
    0.66,
    8,
  )
  const dome: [number, number][] = [
    [14.34, 1.56],
    [14.84, 1.41],
    [15.25, 1.15],
    [15.59, 0.78],
    [15.86, 0.31],
    [15.95, 0],
  ]
  m.lathe(0, 0, dome, 0x346782, 0.56, 24)
  for (let i = 0; i < 8; i++) {
    const angle = (i * PI) / 4
    for (let j = 1; j < dome.length; j++) {
      const rail = (k: number, t: number): Point => [
        sin(angle + t) * (dome[k][1] + 0.025),
        dome[k][0],
        cos(angle + t) * (dome[k][1] + 0.025),
      ]
      m.quad(rail(j - 1, -0.04), rail(j - 1, 0.04), rail(j, 0.04), rail(j, -0.04), cream, 0.83)
    }
  }
  m.lathe(
    0,
    0,
    [
      [15.78, 0.24],
      [16, 0.24],
      [16.18, 0.12],
      [16.28, 0.21],
      [16.45, 0],
    ],
    ochre,
    1,
  )
  m.box(0, 16.33, 0, 0.105, 1.13, 0.1, umber, 0.84)
  m.box(0, 17.04, 0, 0.73, 0.106, 0.1, umber, 0.84)
}

function church(m: Masonry, windows: Masonry) {
  // Churchyard, limestone stairs and nave.
  m.box(0, -0.12, -103, 26, 0.92, 25, limestone, 0.21)
  for (let i = 0; i < 5; i++)
    m.box(0, -0.1, -88.88 - 0.36 * i, 11 - i * 0.28, 0.26 + 0.16 * i, 0.365, limestone, 0.34)
  for (const side of [-1, 1]) {
    m.box(side * 8.98, 0.8, -90.88, 7.7, 0.53, 0.74, cream, 0.28)
    for (const cx of [5.36, 12.55]) {
      m.box(side * cx, 0.8, -90.88, 0.93, 0.95, 0.93, ochre, 0.47)
      m.box(side * cx, 1.75, -90.88, 1.07, 0.16, 1.07, cream, 0.56)
    }
  }
  m.frame(0, -102.1)
  m.box(0, 0.8, 0, 8.4, 6.43, 16.2, cream, 0.54)
  m.box(-5.65, 0.8, -0.81, 3.12, 3.86, 14.58, cream, 0.47)
  m.frame(-5.65, -102.91)
  hipRoof(m, 4.64, 1.73, 7.51, 0.94, 0x8c4f35)
  m.frame(0, -102.1)
  for (const side of [-1, 1]) {
    const z = 8.1 * side
    m.tri([-4.2, 7.23, z], [4.2, 7.23, z], [0, 9.52, z], cream, 0.57)
    m.quad(
      [0, 9.56, 8.32],
      [4.55 * side, 7.13, 8.32],
      [4.55 * side, 7.13, -8.32],
      [0, 9.56, -8.32],
      0x93492e,
      0.09,
    )
    for (let j = 0; j < 20; j++) {
      const x = j * 0.226 * side,
        y = 9.59 - j * 0.12
      m.lathe(
        x,
        8.31,
        [
          [y - 0.108, 0.112],
          [y, 0.105],
        ],
        0xa95831,
        0.22,
        6,
      )
      m.quad(
        [x, y, 8.31],
        [x + side * 0.07, y - 0.03, 8.31],
        [x + side * 0.07, y - 0.03, -8.31],
        [x, y, -8.31],
        0xb46643,
        0.14,
      )
    }
    m.quad([0, 9.57, 8.42], [4.5 * side, 7.15, 8.42], [4.5 * side, 6.84, 8.42], [0, 9.26, 8.42], ochre, 0.72)
    m.quad([0, 9.25, 8.39], [4.34 * side, 6.92, 8.39], [4.34 * side, 6.82, 8.39], [0, 9.15, 8.39], cream, 0.62)
    for (const cx of [1.73, 3.88]) {
      m.box(cx * side, 1.24, 8.19, 0.47, 5.51, 0.28, ochre, 0.79)
      m.box(cx * side, 0.8, 8.14, 0.65, 0.69, 0.5, limestone, 0.55)
      m.box(cx * side, 6.34, 8.14, 0.65, 0.31, 0.5, cream, 0.76)
    }
    m.box(side * 1.12, 0.8, 8.21, 0.22, 2.42, 0.26, limestone, 0.81)
    m.box(side * 1.11, 3.11, 8.22, 0.44, 0.16, 0.36, ochre, 0.72)
    m.pane(side * 2.83, 2.04, 8.16, 0.82, 1.51, umber, 0.09)
    arch(m, side * 2.83, 3.55, 8.18, 0.41, 0.13, ochre, 0.71)
    windows.frame(0, -102.1)
    windows.pane(side * 2.83, 2.15, 8.2, 0.62, 1.37, 0xffac55)
    m.pane(side * 2.83, 2.14, 8.21, 0.06, 1.4, umber, 0.35)
    m.pane(side * 2.83, 3.05, 8.21, 0.7, 0.07, umber, 0.35)
  }
  m.box(0, 6.65, 8.23, 8.86, 0.18, 0.46, ochre, 0.53)
  m.box(0, 6.83, 8.23, 8.93, 0.13, 0.5, cream, 0.82)
  m.pane(0, 0.8, 8.16, 2.04, 2.42, 0x3e2418, 0.16)
  arch(m, 0, 3.22, 8.32, 1, 0.25, ochre, 0.83)
  for (const side of [-1, 1])
    for (let i = 0; i < 3; i++) m.box(side * 0.49, 1.04 + i * 0.72, 8.2, 0.76, 0.57, 0.055, umber, 0.18)
  for (let i = 0; i < 24; i++) {
    const rose = (n: number, r: number): Point => [r * cos((n * TAU) / 24), 5.58 + r * sin((n * TAU) / 24), 8.2]
    m.tri(rose(i, 0.62), rose(i + 1, 0.62), rose(i, 0), 0x2d2924, 0.03)
    m.quad(rose(i, 0.62), rose(i, 0.82), rose(i + 1, 0.82), rose(i + 1, 0.62), ochre, 0.72)
    if (i % 3 === 0) {
      const ray = (j: number, r: number): Point => [r * cos((j * TAU) / 24), 5.58 + r * sin((j * TAU) / 24), 8.23]
      m.tri(ray(i, 0.63), ray(i + 0.67, 0.63), ray(i, 0), limestone, 0.47)
    }
  }
  m.box(0, 9.42, 8.24, 0.103, 1.01, 0.12, ochre, 0.62)
  m.box(0, 10.03, 8.24, 0.62, 0.094, 0.12, ochre, 0.65)
  belfry(m)
  m.frame()
  for (const [x, z, height] of [
    [-8.6, -95, 7.3],
    [-10.4, -98, 8.2],
    [9.3, -96, 5.6],
    [11.6, -99, 7.6],
    [-11.3, -93, 4.2],
  ]) {
    cypress(m, x, z, height, 0.8)
  }
}

function outskirts(m: Masonry, windows: Masonry, rng: Dice, direction: number) {
  // A low garden wall and old-fashioned lanterns frame each opening of the street.
  const start = direction < 0 ? 61 : 49,
    end = direction < 0 ? 87 : 80
  m.frame()
  windows.frame()
  for (const side of [-1, 1]) {
    const x = side * 9.14,
      z = direction * (end + start) * 0.5
    m.box(x, -0.1, z, 0.46, 1.08, end - start, limestone, 0.1)
    m.box(x, 0.98, z, 0.55, 0.09, end - start, 0x84472d, 0.09)
    m.box(side * 8, -0.1, z, 2, 0.19, end - start, 0x867b70, 0.05)
    for (let i = 0; i < 5; i++) {
      const cz = direction * lerp(start, end, i / 4)
      m.box(x, -0.1, cz, 0.7, 1.5, 0.7, cream, 0.27)
      m.box(x, 1.4, cz, 0.81, 0.12, 0.81, ochre, 0.24)
      if (i % 2 === 0) {
        m.box(x, 1.52, cz, 0.08, 0.28, 0.08, 0x302a21)
        windows.box(x, 1.8, cz, 0.28, 0.4, 0.28, 0xffd489)
        m.box(x, 2.2, cz, 0.45, 0.07, 0.45, 0x302a21)
        m.lathe(
          x,
          cz,
          [
            [2.27, 0.26],
            [2.5, 0],
          ],
          0x302a21,
          0,
          4,
        )
      }
    }
    for (let j = 0; j < 7; j++) {
      const cz = direction * (start + 2 + (j * (end - start - 4)) / 6)
      if (j % 3 === 0) cypress(m, side * (11 + rng()), cz, 4.2 + rng() * 3)
      else olive(m, side * (11 + rng()), cz, rng)
    }
    for (let j = 0; j < 3; j++) {
      const cz = direction * (start + 5 + j * 10)
      house(m, windows, rng, side * (18 + rng()), cz, (-side * PI) / 2, true)
    }
    m.frame()
    windows.frame()
  }
  if (direction < 0) {
    // Scattered cypresses on the two terraces behind the church.
    for (const side of [-1, 1]) {
      for (let tree = 0; tree < 11; tree++) {
        const x = side * (4.4 + tree * 0.91)
        cypress(m, x, -114 + 3.46 * sin(x * 2), 3.7 + 1.6 * cos(tree * 1.17))
      }
    }
  }
  if (direction > 0) {
    m.box(0, -0.17, 87.6, 32, 0.19, 7.8, 0x887c6b, 0.065)
    for (let i = -1; i <= 1; i++) house(m, windows, rng, 9.3 * i, 95 + rng(), PI, true)
  }

  for (let row = 0; row < 7; row++) {
    for (let col = -8; col <= 8; col++) {
      const x = col * 10.4 + rng() * 1.5 - 1
      const z = direction * (96 + row * 11 + rng() * 2)
      if (Math.abs(col) <= 1 && (direction < 0 ? row < 3 : row < 1)) continue
      if (row < 1 || rng() < 0.66) {
        house(m, windows, rng, x, z, (direction < 0 ? 0 : PI) + 0.14 * (rng() - 0.5), row < 2)
      } else {
        m.frame()
        for (let i = 0; i < 3; i++) {
          const cx = x + rng() * 7 - 3.5,
            cz = z + rng() * 7 - 3.5
          if (i === 1) cypress(m, cx, cz, 4 + rng() * 4)
          else olive(m, cx, cz, rng)
        }
      }
    }
  }
}

export function makeVista(scene: THREE.Scene): (day: number) => void {
  let seed = 41267
  function rng() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const details = finish()
  const occlusion = new THREE.DataTexture(
    new Uint8Array(shadeWidth * shadeHeight),
    shadeWidth,
    shadeHeight,
    THREE.RedFormat,
  )
  occlusion.magFilter = occlusion.minFilter = THREE.LinearFilter
  scene.add(mountains(details, occlusion))
  // An amber ramp gives the church a floodlit façade without adding a light to every shader in town.
  const ramp = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255, 255, 111, 38, 255]), 2, 1)
  ramp.magFilter = ramp.minFilter = THREE.LinearFilter
  ramp.needsUpdate = true
  const plaster = villageSurface(ramp, details, occlusion)
  const lit = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })
  const windows = new Masonry()
  const chapel = new Masonry()
  church(chapel, windows)
  chapel.addTo(scene, 'Iglesia y campanario', plaster)
  for (const side of [-1, 1]) {
    const village = new Masonry()
    outskirts(village, windows, rng, side)
    village.addTo(scene, side < 0 ? 'Barrio alto' : 'Barrio bajo', plaster)
    const blocks = new Masonry()
    for (let row = 0; row < 4; row++)
      for (let col = -8; col <= 8; col++) {
        const x = side * (27 + row * 11 + rng()),
          z = 10 * col + rng() * 1.3
        if (rng() < 0.72) house(blocks, windows, rng, x, z, -side * PI * 0.5 + (rng() - 0.5) * 0.11)
        else {
          blocks.frame()
          olive(blocks, x, z, rng)
          cypress(blocks, x + 2, z + 2, 4 + rng() * 4)
        }
      }
    blocks.addTo(scene, side < 0 ? 'Azoteas de poniente' : 'Azoteas de levante', plaster)
  }
  // Small, discontinuous groups of houses on the gentler slopes. Keep
  // the bell tower above the valley and use the same terrain samples for
  // the house foundations, nearby cypresses and the mountain surface.
  const hamlets = new Masonry()
  for (const dir of [-1, 1]) {
    for (let i = -6; i <= 6; i++) {
      const x = i * 12 + 3 * rng(),
        z = dir * (186 + 13 * rng())
      if (Math.abs(x) < 17 || rng() < 0.22) continue
      const floor = elevation(x, z)
      if (
        [
          [-5, -5],
          [-5, 5],
          [5, -5],
          [5, 5],
        ].some(([u, v]) => elevation(x + u, z + v) < floor - 2.85)
      )
        continue
      house(hamlets, windows, rng, x, z, (dir < 0 ? 0 : PI) + rng() * 0.7 - 0.35)
      hamlets.frame()
      for (let j = 0; j < 3; j++) cypress(hamlets, x + 5 + j * 0.68, z + 4 * rng(), 3.4 + 3.1 * rng())
    }
  }
  hamlets.addTo(scene, 'Cortijos de la sierra', plaster)
  bakeDistrict(scene, plaster, occlusion)
  windows.addTo(scene, 'Ventanas del pueblo', lit)
  const update = (day: number) => {
    const night = 1 - smoothstep(day, 0, 0.7)
    plaster.lightMapIntensity = PI * night
    lit.color.setScalar(0.046 + night * 1.6)
  }
  update(0)
  return update
}

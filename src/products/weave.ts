import * as T from 'three'

const { PI, sin, cos } = Math
const tau = PI * 2

// The centreline remains the sole TubeGeometry and the source of the moving
// contact point. Follow its parallel-transport frame around the bends, keeping
// UV.x equal to normalized arc length on every strand, even loose surface lint.
export function braid(path: T.CatmullRomCurve3, width: number, stock?: string) {
  const pitch = path.getLength() / (6.4 * width)
  const steps = Math.min(446, Math.ceil(pitch * 81))
  const core = new T.TubeGeometry(path, steps, width, 18)
  const centers = path.getSpacedPoints(steps)
  const { position: base, normal } = core.attributes
  const p = new T.Vector3(),
    n = new T.Vector3(),
    b = new T.Vector3()
  for (let i = 0; i < base.count; i++) {
    p.fromBufferAttribute(base, i).addScaledVector(n.fromBufferAttribute(normal, i), -0.24 * width)
    base.setXYZ(i, p.x, p.y, p.z)
  }

  let state = 13062
  const rand = () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296
  const lanes = stock ? 7 : 5,
    threads = stock ? 3 : 5,
    facets = 5
  const track = tau / lanes
  const hairs = Math.round(pitch * (stock ? 67 : 169))
  const segments = 8
  const rows = 2 * lanes * threads
  const size = rows * (steps + 1) * (facets + 1) + hairs * (segments + 1) * 2
  const count = 6 * (rows * steps * facets + hairs * segments)
  const position = new Float32Array(size * 3)
  const color = new Float32Array(size * 3)
  const uv = new Float32Array(size * 2)
  const index = size > 65535 ? new Uint32Array(count) : new Uint16Array(count)
  let vertex = 0,
    cursor = 0

  const dye = new T.Color()
  function emit(u: number, angle: number, r: number, shade: number) {
    const x = -width * r * cos(angle),
      y = width * r * sin(angle)
    position[vertex * 3] = p.x + n.x * x + b.x * y
    position[vertex * 3 + 1] = p.y + n.y * x + b.y * y
    position[vertex * 3 + 2] = p.z + n.z * x + b.z * y
    color[vertex * 3] = dye.r * shade
    color[vertex * 3 + 1] = dye.g * shade
    color[vertex * 3 + 2] = dye.b * shade
    uv[vertex * 2] = u
    uv[vertex * 2 + 1] = angle / tau
    vertex++
  }
  function link(stride: number) {
    const a = vertex - stride - 2,
      c = vertex - 2
    index[cursor++] = a
    index[cursor++] = c
    index[cursor++] = a + 1
    index[cursor++] = c
    index[cursor++] = c + 1
    index[cursor++] = a + 1
  }

  // Two families of helical bundles cross. At each intersection one rises
  // while the other flattens under it. A phase offset across the bundle makes
  // its outer threads duck under first instead of intersecting in a straight line.
  const greens = ['#378356', '#389658', '#478746', '#5b965a', '#328253', '#31895b', '#5b9c61']
  for (const hand of [-1, 1])
    for (let lane = 0; lane < lanes; lane++) {
      const seed = rand() * tau
      for (let row = 0; row < threads; row++) {
        if (stock) dye.set(stock).lerp(new T.Color(hand === 1 ? '#87ac6a' : '#59a087'), 0.013 + rand() * 0.16)
        else dye.set(greens[Math.floor(rand() * greens.length)])
        const tint = 0.78 + 0.36 * rand()
        const drift = rand() * tau
        for (let i = 0; i <= steps; i++) {
          const u = i / steps
          p.copy(centers[i])
          n.copy(core.normals[i])
          b.copy(core.binormals[i])
          const t = u * tau * pitch
          const phase = t + 0.061 * sin(t * 2.35) + 0.035 * sin(t * 4.4)
          const slack = 0.028 * cos(t * 2.43 + seed) + 0.012 * sin(t * 7.9 + drift)
          const light = tint * (1 + 0.08 * sin(t * 1.35 + seed) + 0.1 * sin(t * 6.3 + drift))
          const swivel = 0.054 * sin(t * 1.25) + 0.028 * cos(t * 5.6 + seed)
          for (let j = 0; j <= facets; j++) {
            const w = j / facets
            const local = (row + w) / threads - 0.5
            const delta = track * local
            const angle = lane * track + swivel + hand * phase + delta
            const lift = hand * cos(lanes * (phase + hand * delta * 0.5))
            const round = sin(PI * w)
            const edge = local * local * 4
            const oval = 0.031 * sin(angle * 2.0 + t * 0.92)
            const r = 0.906 + slack + oval + 0.116 * lift - 0.063 * edge + 0.053 * round
            const shade = (0.6 + 0.47 * round) * (0.77 + 0.26 * lift) * (1 - 0.32 * edge)
            const radius = stock ? 1 + (r - 0.98) * 0.53 : r
            emit(u, angle, radius, light * (stock ? 0.25 + 0.81 * shade : shade))
            if (j && i) link(facets + 1)
          }
        }
      }
    }

  // Tapered and curling guard hairs. Short ones lie across a few adjoining
  // yarns, the occasional longer loop breaks the silhouette at grazing angles.
  const lint = ['#89a46b', '#749350', '#607f40', '#a3ac6f', '#468a41', '#728456', '#408748']
  for (let i = 0; i < hairs; i++) {
    dye.set(lint[Math.floor(rand() * lint.length)])
    const root = rand(),
      a = tau * rand(),
      hand = rand() > 0.5 ? 1 : -1
    const length = (0.44 + rand() ** 1.61 * 2.4) / (pitch * 6.4)
    const loft = (0.15 + rand() ** 2 * 0.31) * (stock ? 0.64 : 1)
    const span = 0.009 + rand() * 0.019
    const tilt = (0.28 + rand() * 0.89) * hand
    const curl = (rand() - 0.5) * 0.51
    const cut = rand() < 0.66 ? 1.98 : PI
    for (let j = 0; j <= segments; j++) {
      const t = j / segments
      const u = root + t * length * (root + length > 1 ? -1 : 1)
      const k = Math.min(steps - 1, Math.floor(u * steps)),
        f = u * steps - k
      p.lerpVectors(centers[k], centers[k + 1], f)
      n.lerpVectors(core.normals[k], core.normals[k + 1], f)
      b.lerpVectors(core.binormals[k], core.binormals[k + 1], f)
      const angle = a + tilt * t + curl * sin(t * 4)
      const r = 0.873 + loft * sin(cut * t) + 0.028 * cos(7 * t + a)
      for (const side of [-1, 1]) {
        const w = side * span * (1 - 0.94 * t)
        emit(u, angle + w * cos(a + 5 * t), r + w * sin(a + 5 * t), 0.78 + 0.38 * t)
      }
      if (j) link(2)
    }
  }
  const cloth = new T.BufferGeometry()
  cloth.setAttribute('position', new T.BufferAttribute(position, 3))
  cloth.setAttribute('color', new T.BufferAttribute(color, 3))
  cloth.setAttribute('uv', new T.BufferAttribute(uv, 2))
  cloth.setIndex(new T.BufferAttribute(index, 1))
  cloth.computeVertexNormals()
  return { core, cloth }
}

export function cutEnd(width: number, stock?: string) {
  // A scalloped patch of darker granules inside the irregular fibre annulus.
  // The cut cap and its tuft are attached to a shared travelling pivot.
  const cap = new T.SphereGeometry(width, 64, 32)
  const v = cap.attributes.position
  const tint = new Float32Array(v.count * 3)
  const c = new T.Color()
  for (let i = 0; i < v.count; i++) {
    const x = v.getX(i) / width,
      z = v.getZ(i) / width
    const a = Math.atan2(z, x),
      r = Math.hypot(x, z)
    const wobble = 0.029 * sin(5 * a) + 0.043 * sin(11 * a + 1.3) + 0.027 * sin(17 * a)
    const grain = sin(x * 21 + z * 79) * sin(x * 53 - z * 22) + 0.73 * sin(23 * z)
    const radial = 0.911 + wobble + 0.014 * grain
    const ring = T.MathUtils.smoothstep(r + wobble, 0.47, 0.74)
    const y = v.getY(i) * 0.45 + width * (0.33 * ring + 0.192 * grain + 0.134 * sin(6 * a) * r)
    v.setXYZ(i, width * x * radial, y, width * z * radial)
    c.set(ring > 0.5 ? (r > 0.81 ? (stock ?? '#447045') : '#887a50') : '#30251c')
    c.multiplyScalar(0.94 + grain * 0.36).toArray(tint, i * 3)
  }
  cap.setAttribute('color', new T.BufferAttribute(tint, 3))
  cap.computeVertexNormals()
  return cap
}

import { software } from '../world/device'
import * as T from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import { grid, advect, correct, sourceCapacity, curl, confine, divergence, pressure, project } from './dynamics'
import { march, scatter, occupancy } from './optics'
import { Wake } from './wake'
import type { Kind } from '../catalog'

type CloudKind = Kind | 'wick' | 'grains'
const quadVertex = 'void main(){gl_Position=vec4(position.xy,0.,1.);}'
let sharedDetail: T.Data3DTexture | undefined
function turbulence() {
  if (sharedDetail) return sharedDetail
  // Periodic, smooth noise in world space. Coherent low-frequency lobes
  // displace the density field, rather than a random mask at each pixel.
  const n = 64
  let seed = 1199
  const hash = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed >>> 24
  }
  const out = new Uint8Array(4 * n * n * n)
  const smooth = (f: number) => f * f * (3 - 2 * f)
  for (let k = 0; k < 4; k++) {
    const layer = new Float32Array(n * n * n)
    for (const [size, weight] of [
      [8, 0.68],
      [16, 0.46],
      [32, 0.31],
      [64, 0.19],
    ]) {
      const samples = Uint8Array.from({ length: size ** 3 }, hash)
      const stride = n / size,
        mask = size - 1
      for (let z = 0; z < n; z++)
        for (let y = 0; y < n; y++) {
          const v = y / stride,
            w = z / stride,
            b = v | 0,
            c = w | 0,
            t = smooth(v - b),
            r = smooth(w - c)
          const j = (b + c * size) * size,
            l = (((b + 1) & mask) + c * size) * size
          const m = (b + ((c + 1) & mask) * size) * size,
            h = (((b + 1) & mask) + ((c + 1) & mask) * size) * size
          const interp = (i: number) =>
            ((1 - t) * samples[j + i] + t * samples[l + i]) * (1 - r) +
            ((1 - t) * samples[m + i] + t * samples[h + i]) * r
          for (let x = 0; x < n; x++) {
            const u = x / stride,
              i = u | 0,
              q = smooth(u - i)
            layer[x + n * (y + n * z)] += ((1 - q) * interp(i) + q * interp((i + 1) & mask) - 128) * weight
          }
        }
    }
    for (let i = 0; i < layer.length; i++) out[i * 4 + k] = T.MathUtils.clamp(128 + layer[i] * 1.18, 0, 255)
  }
  const tex = new T.Data3DTexture(out, n, n, n)
  tex.wrapS = tex.wrapT = tex.wrapR = T.RepeatWrapping
  tex.minFilter = tex.magFilter = T.LinearFilter
  tex.needsUpdate = true
  return (sharedDetail = tex)
}

const attachments = (w: number, h: number, count = 1, format: T.PixelFormat = T.RGBAFormat) =>
  new T.WebGLRenderTarget(w, h, {
    count,
    format,
    type: T.HalfFloatType,
    depthBuffer: false,
    stencilBuffer: false,
    minFilter: T.LinearFilter,
    magFilter: T.LinearFilter,
    generateMipmaps: false,
  })
const vectors = () => Array.from({ length: sourceCapacity }, () => new T.Vector4())
const uniform = <V>(v: V) => new T.Uniform(v)

/** A local, incompressible fluid solved on the GPU. The flow grid is
 * cell-centred, with a warm-started Jacobi projection and limited
 * MacCormack correction. No CPU readback is needed in the render loop. */
export class Plume {
  protected gridShape() {
    return new T.Vector3(128, 96, 128)
  }
  protected isHigh() {
    return false
  }
  protected isNear() {
    return false
  }
  private readonly near = this.isNear()
  private readonly cells = this.gridShape()
  private readonly tiles = new T.Vector2(this.cells.z / 8, 8)
  private readonly upper = this.isHigh()
  private readonly minCorner = new T.Vector3()
  private readonly source = vectors()
  private readonly emitter = new T.Vector3()
  private readonly tail = vectors()
  private readonly momentum = vectors()
  private readonly pigment = vectors()
  private readonly u = {
    cells: uniform(this.cells),
    tiles: uniform(this.tiles),
    minCorner: uniform(this.minCorner),
    seconds: uniform(0),
    fine: uniform(0),
    mouth: uniform(new T.Vector4()),
    patchOrigin: uniform(new T.Vector4()),
    patchCells: uniform(new T.Vector3()),
    patchWeight: uniform(0),
    patchDye: uniform<T.Texture | null>(null),
    patchFlow: uniform<T.Texture | null>(null),
    vessel: uniform(new T.Vector4()),
    inlet: uniform(new T.Vector4()),
    gridRatio: uniform(1),
    gridMove: uniform(new T.Vector3()),
    tail: uniform(this.tail),
    sunlight: uniform<T.Texture | null>(null),
    fromLight: uniform(new T.Matrix4()),
    displacement: uniform<T.Texture | null>(null),
    dx: uniform(0),
    dt: uniform(0),
    air: uniform(new T.Vector3()),
    drift: uniform(new T.Vector3()),
    flow: uniform<T.Texture | null>(null),
    dye: uniform<T.Texture | null>(null),
    guessV: uniform<T.Texture | null>(null),
    guessD: uniform<T.Texture | null>(null),
    curlMap: uniform<T.Texture | null>(null),
    pressureMap: uniform<T.Texture | null>(null),
    eventCount: uniform(0),
    emissionMin: uniform(new T.Vector3()),
    emissionMax: uniform(new T.Vector3()),
    source: uniform(this.source),
    momentum: uniform(this.momentum),
    pigment: uniform(this.pigment),
    lift: uniform(1),
    decay: uniform(1),
    day: uniform(0),
    lightAt: uniform(new T.Vector3()),
    flash: uniform(new T.Color()),
    lit: uniform<T.Texture | null>(null),
    occupied: uniform<T.Texture | null>(null),
    sceneZ: uniform<T.Texture | null>(null),
    screenSize: uniform(new T.Vector2()),
    unproject: uniform(new T.Matrix4()),
    cameraEye: uniform(new T.Vector3()),
    fade: uniform(1),
    extinction: uniform(2.9),
    detail: uniform(turbulence()),
  }
  private shader(body: string) {
    return new FullScreenQuad(
      new T.ShaderMaterial({
        glslVersion: T.GLSL3,
        vertexShader: quadVertex,
        fragmentShader: grid + body,
        uniforms: this.u,
        depthTest: false,
        depthWrite: false,
        blending: T.NoBlending,
      }),
    )
  }
  private readonly predict = this.shader(advect)
  private readonly revise = this.shader(correct)
  private readonly curl = this.shader(curl)
  private readonly confine = this.shader(confine)
  private readonly divergence = this.shader(divergence)
  private readonly shadowLighting = this.shader('#define STREET_SHADOW\n' + scatter)
  private readonly solve = this.shader(pressure)
  private readonly subtract = this.shader(project)
  private readonly lighting = this.shader(scatter)
  private readonly classify = this.shader(occupancy)
  private readonly view = this.shader(march)
  private readonly w = this.cells.x * this.tiles.x
  private readonly h = this.cells.y * this.tiles.y
  private a = attachments(this.w, this.h, 3)
  private b = attachments(this.w, this.h, 3)
  private predicted = attachments(this.w, this.h, 2)
  private projected = attachments(this.w, this.h)
  private spin = attachments(this.w, this.h)
  private p = attachments(this.w, this.h, 1, T.RedFormat)
  private q = attachments(this.w, this.h, 1, T.RedFormat)
  private lit = attachments(this.w, this.h)
  private readonly blocks = attachments((this.cells.x * this.cells.z) / 64, this.cells.y / 8, 1, T.RedFormat)
  private screen = attachments(1, 1)
  private readonly over = new FullScreenQuad(
    new T.ShaderMaterial({
      uniforms: { image: uniform(this.screen.texture) },
      vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: 'varying vec2 v;uniform sampler2D image;void main(){gl_FragColor=texture2D(image,v);}',
      transparent: true,
      premultipliedAlpha: true,
      depthWrite: false,
      depthTest: false,
    }),
  )
  private kind: CloudKind = 'cracker'
  private remaining = 0
  private idle = 0
  private count = 0
  private ready = false
  private accumulator = 0
  private fresh = true
  private lightDirty = true
  constructor(
    private renderer: T.WebGLRenderer,
    private sun?: T.DirectionalLight,
  ) {}
  // Compile the actual MRT and ray passes at load time. Limiting the
  // scissor to a single pixel keeps initialization separate from play.
  prepare() {
    const r = this.renderer,
      target = r.getRenderTarget()
    const stub = new T.WebGLRenderTarget(1, 1, { depthTexture: new T.DepthTexture(1, 1) })
    const blocks = [
      this.a,
      this.b,
      this.projected,
      this.spin,
      this.predicted,
      this.p,
      this.q,
      this.lit,
      this.blocks,
    ]
    for (const block of blocks) {
      block.scissorTest = true
      block.scissor.set(0, 0, 1, 1)
    }
    this.begin(new T.Vector3(), 'cracker')
    this.remaining = 1
    this.update(0.02, new T.Vector3())
    const dummy = new T.PerspectiveCamera()
    r.setRenderTarget(stub)
    r.clear()
    this.composite(stub, dummy, 0, new T.PointLight(0xffbb33, 0))
    r.setRenderTarget(target)
    this.u.sceneZ.value = null
    stub.dispose()
    for (const block of blocks) block.scissorTest = false
    this.clear()
  }
  get active() {
    return this.remaining > 0 || this.count > 0
  }
  private readonly last = new T.Vector3()
  private readonly shift = new T.Vector3()
  private readonly desired = new T.Vector3()
  private flashIntensity = 0
  private readonly flashColor = new T.Color()
  clear() {
    this.remaining = this.count = this.accumulator = this.idle = 0
    this.ready = false
    this.fresh = true
    this.u.patchWeight.value = 0
    this.u.patchDye.value = this.u.patchFlow.value = null
    this.u.gridRatio.value = 1
    this.u.gridMove.value.setScalar(0)
    this.last.setScalar(Infinity)
  }
  private corner(at: T.Vector3) {
    const dx = this.u.dx.value
    const base = this.near || this.kind === 'wick' ? Math.max(0, at.y - this.cells.y * dx * 0.24) : 0
    return this.desired.set(at.x - this.cells.x * dx * 0.5, base, at.z - this.cells.z * dx * 0.5)
  }
  // Reindex by whole cells. Regions in the overlap keep their exact world
  // position and accumulated velocity. Newly exposed cells draw clean air.
  private follow(at: T.Vector3) {
    const dx = this.u.dx.value
    const delta = this.shift.copy(this.corner(at)).sub(this.minCorner).divideScalar(dx)
    const horizontal = this.near ? 0.21 : 0.12
    if (
      Math.abs(delta.x) < this.cells.x * horizontal &&
      Math.abs(delta.z) < this.cells.z * horizontal &&
      Math.abs(delta.y) < this.cells.y * 0.13 &&
      (this.minCorner.y <= dx || at.y >= this.minCorner.y + dx * 4)
    )
      return
    delta.round()
    this.u.gridMove.value.addScaledVector(delta, this.u.gridRatio.value)
    this.minCorner.addScaledVector(delta, dx)
  }
  begin(origin: T.Vector3, kind: CloudKind, radius = 0) {
    this.u.vessel.value.set(origin.x, origin.y, origin.z, radius)
    if (this.ready && this.active && this.kind === kind) {
      this.follow(origin)
      return
    }
    // When the tip gives way to a sustained plume, remap the remaining
    // wisps into the more spacious close-up grid instead of erasing them.
    const carry = this.near && this.kind === 'wick' && this.active && !this.fresh
    const oldCell = this.u.dx.value
    const oldLife = this.remaining
    if (carry) this.shift.copy(this.minCorner).addScaledVector(this.u.gridMove.value, -oldCell)
    this.clear()
    this.kind = kind
    const u = this.u
    const base = this.upper
      ? 0.59
      : kind === 'wick'
        ? 0.0058
        : this.near
          ? kind === 'grains'
            ? 0.016
            : 0.0125
          : kind === 'smoke'
            ? radius > 0
              ? this.cells.x === 40
                ? 0.0375
                : 0.057
              : 0.085
            : kind === 'sparkler'
              ? 0.033
              : kind === 'cracker' || kind === 'chain'
                ? 0.054
                : 0.065
    u.dx.value = (base * (this.upper ? 104 : this.near || kind === 'wick' ? 96 : 128)) / this.cells.x
    this.minCorner.copy(this.corner(origin))
    if (carry) {
      this.remaining = oldLife
      this.fresh = false
      u.gridRatio.value = u.dx.value / oldCell
      u.gridMove.value.copy(this.minCorner).sub(this.shift).divideScalar(oldCell)
    }
    u.drift.value.setScalar(0)
    u.seconds.value = 0
    u.fine.value = kind === 'wick' ? 1 : this.near ? 0.68 : 0
    u.lift.value = kind === 'wick' ? 2.76 : kind === 'smoke' ? (this.near ? 4.38 : 3.64) : 1.65
    u.decay.value =
      kind === 'wick'
        ? 1.98
        : this.near
          ? kind === 'smoke'
            ? 0.76
            : 1.35
          : kind === 'smoke'
            ? 0.35
            : kind === 'cracker'
              ? 0.76
              : 0.59
    u.extinction.value =
      kind === 'wick' ? 42 : this.near ? (kind === 'smoke' ? 31.5 : 18.2) : kind === 'smoke' ? 5.8 : 3.9
    if (this.upper) {
      // Aloft, the glow fades much faster than the suspended pigment.
      // Let the field expand and thin long after the impulse has died.
      u.lift.value = 0.53
      u.decay.value = 0.138
      u.extinction.value = 1.34
    }
    this.ready = true
  }

  // Cross-fade injections before a flight exits the near-ground domain.
  departure(x: number, y: number, z: number) {
    const dx = this.u.dx.value
    const px = (x - this.minCorner.x) / (dx * this.cells.x)
    const py = (y - this.minCorner.y) / (dx * this.cells.y)
    const pz = (z - this.minCorner.z) / (dx * this.cells.z)
    return T.MathUtils.smoothstep(Math.max(py, Math.abs(2 * px - 1), Math.abs(2 * pz - 1)), 0.69, 0.9)
  }
  // A slow frame can collect several volleys at different positions.
  // On overflow combine the most similar existing pair to free a slot,
  // instead of forcing all later emitters onto the first few articles.
  // Preserve the integrated Gaussian pigment (density × width cubed).
  private sourceSlot() {
    if (this.count < this.source.length) return this.count++
    let a = 0,
      b = 1,
      best = Infinity
    for (let i = 0; i < this.count; i++) {
      const s = this.source[i],
        v = this.momentum[i]
      for (let j = 0; j < i; j++) {
        const t = this.source[j],
          u = this.momentum[j]
        const distance = (s.x - t.x) ** 2 + (s.y - t.y) ** 2 + (s.z - t.z) ** 2
        const score =
          distance * 3200 +
          Math.abs(this.tail[i].w - this.tail[j].w) * 16 +
          0.033 * ((v.x - u.x) ** 2 + (v.y - u.y) ** 2 + (v.z - u.z) ** 2)
        if (score < best) {
          best = score
          a = j
          b = i
        }
      }
    }
    const ink = this.pigment[a],
      other = this.pigment[b]
    const first = this.source[a],
      second = this.source[b]
    const mass = ink.w * first.w ** 3 + other.w * second.w ** 3
    const ratio = (other.w * second.w ** 3) / Math.max(1e-14, mass)
    const v = this.momentum[a],
      gain = Math.min(1.72, v.w + this.momentum[b].w * 0.54)
    v.lerp(this.momentum[b], ratio)
    v.w = gain
    first.lerp(second, ratio)
    ink.lerp(other, ratio)
    ink.w = mass / first.w ** 3
    return b
  }
  inject(
    x: number,
    y: number,
    z: number,
    vx: number,
    vy: number,
    vz: number,
    radius: number,
    growth: number,
    life: number,
    opacity: number,
    tint: readonly number[],
  ) {
    const wick = this.kind === 'wick'
    if (!this.ready || opacity < 0.00001) return false
    const dx = this.u.dx.value
    const pos = this.emitter.set(x, y, z)
    // A thrown group starts near the camera, potentially several metres
    // from its destination. Follow the leading wisps while they are moving.
    const tossed = this.kind === 'cracker' && radius < 0.04 && !this.count
    if (wick || (this.near && !this.count) || tossed) this.follow(pos)
    const local = this.shift.copy(pos).sub(this.minCorner).divideScalar(dx)
    if (
      local.y > this.cells.y * 0.96 ||
      local.y < -0.75 ||
      Math.min(local.x, local.z, this.cells.x - local.x, this.cells.z - local.z) < 2
    )
      return false
    const smoke = this.kind === 'smoke',
      grains = this.kind === 'grains'
    const burst =
      (radius >= 0.04 && (this.kind === 'cracker' || this.kind === 'chain')) ||
      (this.upper && radius > 0.13 && Math.hypot(vx, vy, vz) > 0.7)
    const connected = wick && this.idle < 0.11
    const length = connected ? this.last.distanceTo(pos) : Infinity
    this.remaining = Math.max(
      this.remaining,
      Math.min(this.upper ? 16 : this.near ? 2.45 : 7.5, life + (this.upper ? 2.45 : 0.9)),
    )
    this.idle = 0
    const width = this.upper
      ? Math.max(dx * 1.14, radius * 1.39)
      : wick
        ? Math.max(dx * 0.91, radius * 0.61)
        : this.near
          ? Math.max(dx * 1.08, radius * (smoke ? 0.71 : grains ? 0.61 : 0.52))
          : Math.max(dx * 1.24, radius * (burst ? 1.46 : 1.27) + 0.052 * growth)
    const gain = wick ? 0.57 : burst ? 0.89 : smoke ? 0.82 : 0.55
    const relative = radius / dx
    const weight =
      wick || this.near
        ? 1
        : this.upper
          ? Math.min(1, relative * 0.74)
          : Math.min(1, relative * (smoke ? 1.53 : 0.99))
    const coarseCompensation =
      this.cells.x === 40 &&
      radius < 0.12 &&
      !this.near &&
      !this.upper &&
      (smoke || grains || this.kind === 'fountain')
        ? 0.33
        : 1
    const mass =
      coarseCompensation *
      opacity *
      (wick ? 1.34 : this.near ? (smoke ? 3.29 : 1.04) : smoke ? 2.62 : burst ? 1.53 : 0.97) *
      weight
    const tone = (v: number) => Math.min(1.13, Math.pow(Math.max(0.04, v), 1.85))
    if ((smoke || this.kind === 'fountain') && this.count) {
      // A sustained outlet can be sampled several times by the body solver
      // before a render. Accumulate mass, average the jet instead of
      // accelerating the fluid once for every duplicate sample.
      for (let j = 0; j < this.count; j++) {
        const point = this.source[j]
        if (Math.abs(x - point.x) + Math.abs(y - point.y) + Math.abs(z - point.z) > 0.00001) continue
        const ink = this.pigment[j],
          v = this.momentum[j],
          k = mass / (mass + ink.w)
        ink.x += (tone(tint[0]) - ink.x) * k
        ink.y += (tone(tint[1]) - ink.y) * k
        ink.z += (tone(tint[2]) - ink.z) * k
        ink.w += mass
        v.x += (vx - v.x) * k
        v.y += (vy - v.y) * k
        v.z += (vz - v.z) * k
        return true
      }
    }
    const i = this.sourceSlot()
    this.source[i].set(x, y, z, width)
    const segment = this.tail[i].set(0, 0, 0, burst ? 1 : 0)
    if (length < dx * 21) segment.set(this.last.x - x, this.last.y - y, this.last.z - z, segment.w)
    if (!smoke || radius >= 0.04 || this.last.x === Infinity) this.last.copy(pos)
    this.pigment[i].set(tone(tint[0]), tone(tint[1]), tone(tint[2]), mass)
    this.momentum[i].set(vx, vy, vz, gain)
    return true
  }
  private pass(quad: FullScreenQuad, t: T.WebGLRenderTarget) {
    this.renderer.setRenderTarget(t)
    quad.render(this.renderer)
  }
  private simulate(dt: number, wind: T.Vector3) {
    const u = this.u
    const flow = u.air.value
      .copy(wind)
      .multiplyScalar(this.kind === 'wick' ? 0.138 : this.kind === 'smoke' ? 0.43 : 0.62)
    u.dt.value = dt
    u.seconds.value += dt
    this.idle += dt
    this.remaining -= dt
    // Once emission has ceased, translate the grid with the advected air.
    // While active, keep its source fixed and advect through open faces.
    const travel =
      this.near || this.kind === 'wick' || u.patchWeight.value > 0
        ? 0
        : T.MathUtils.smoothstep(this.idle, 0.15, 0.65)
    this.minCorner.addScaledVector(flow, dt * travel)
    u.drift.value.addScaledVector(flow, dt)
    flow.multiplyScalar(1 - travel)
    const moved = u.gridMove.value.lengthSq() > 0 || u.gridRatio.value !== 1
    if (this.fresh || moved) {
      // Alpha is optical density in the second attachment, not opacity of
      // the canvas. A renderer with alpha:false normally clears it to one.
      const clear = this.renderer.getClearAlpha()
      const color = this.renderer.getClearColor(new T.Color())
      this.renderer.setClearColor(0, 0)
      for (const field of this.fresh ? [this.a, this.projected, this.p] : [this.p]) {
        this.renderer.setRenderTarget(field)
        this.renderer.clear(true, false, false)
      }
      this.renderer.setClearColor(color, clear)
      this.fresh = false
    }
    u.eventCount.value = this.count
    const vent = u.vessel.value
    u.inlet.value.setScalar(0)
    // Bound the complete swept source region after any coalescing.
    // Include a small margin for conversion from JS doubles to GPU floats.
    const lo = u.emissionMin.value.setScalar(1e9)
    const hi = u.emissionMax.value.setScalar(-1e9)
    for (let j = 0; j < this.count; j++) {
      const s = this.source[j],
        v = this.momentum[j],
        d = this.tail[j],
        r = 3 * s.w + 0.0001
      lo.x = Math.min(lo.x, s.x + Math.min(0, d.x) - r)
      lo.y = Math.min(lo.y, s.y + Math.min(0, d.y) - r)
      lo.z = Math.min(lo.z, s.z + Math.min(0, d.z) - r)
      hi.x = Math.max(hi.x, s.x + Math.max(0, d.x) + r)
      hi.y = Math.max(hi.y, s.y + Math.max(0, d.y) + r)
      hi.z = Math.max(hi.z, s.z + Math.max(0, d.z) + r)
      if (vent.w > 0 && Math.hypot(s.x - vent.x, s.y - vent.y, s.z - vent.z) < 0.00001 && v.y > u.inlet.value.y)
        u.inlet.value.set(v.x, v.y, v.z, s.w)
    }
    // The outlet is used solely to suppress optical distortion at contact.
    // Inter-grid transport is defined over the physical overlap volume.
    const nested = this.kind === 'fountain' || this.kind === 'smoke' || this.kind === 'grains'
    u.mouth.value.set(
      this.last.x,
      this.last.y,
      this.last.z,
      nested && this.last.x !== Infinity ? 1 - T.MathUtils.smoothstep(this.idle, 0.18, 0.61) : 0,
    )
    if (!u.mouth.value.w) u.mouth.value.setScalar(0)
    u.flow.value = this.projected.texture
    u.dye.value = this.a.textures[1]
    u.displacement.value = this.a.textures[2]
    this.pass(this.predict, this.predicted)
    u.guessV.value = this.predicted.textures[0]
    u.guessD.value = this.predicted.textures[1]
    this.pass(this.revise, this.b)
    u.gridMove.value.setScalar(0)
    u.gridRatio.value = 1
    const a = this.a
    this.a = this.b
    this.b = a
    u.flow.value = this.a.textures[0]
    u.dye.value = this.a.textures[1]
    u.displacement.value = this.a.textures[2]
    this.pass(this.curl, this.spin)
    u.curlMap.value = this.spin.texture
    // Reuse the radiance target before relighting, avoiding an extra
    // allocation for the divergence-free velocity projection.
    this.pass(this.confine, this.lit)
    u.flow.value = this.lit.texture
    this.pass(this.divergence, this.spin)
    for (let i = 0; i < (this.upper ? 10 : 14); i++) {
      u.pressureMap.value = this.p.texture
      this.pass(this.solve, this.q)
      const t = this.q
      this.q = this.p
      this.p = t
    }
    u.pressureMap.value = this.p.texture
    this.pass(this.subtract, this.projected)
    u.flow.value = this.projected.texture
    this.count = 0
    this.lightDirty = true
  }
  // Only the fine grid receives nozzle events. Restrict the solved
  // density, momentum and heat to the coarser grid every substep. Keep
  // both clocks aligned, including when a long frame needs many steps.
  reserve(life: number) {
    this.remaining = Math.max(this.remaining, Math.min(7.5, life + 0.9))
    this.idle = 0
  }
  // The sign selects the direction of exchange. While solving, bind
  // the other grid. Both render passes then use the same fine footprint.
  private bindPatch(source: Plume, weight: number) {
    const u = this.u,
      p = source.minCorner
    u.patchOrigin.value.set(p.x, p.y, p.z, source.u.dx.value)
    u.patchCells.value.copy(source.cells)
    u.patchWeight.value = weight
    if (source !== this) {
      u.patchDye.value = source.a.textures[1]
      u.patchFlow.value = source.projected.texture
    }
  }
  private transfer(fine: Plume, dt: number, wind: T.Vector3) {
    const weight = T.MathUtils.smoothstep(fine.remaining, 0, 1.3)
    fine.bindPatch(fine, -weight)
    this.bindPatch(fine, weight)
    this.u.extinction.value = fine.u.extinction.value
    this.simulate(dt, wind)
  }
  update(dt: number, wind: T.Vector3, parent?: Plume) {
    if (!this.active) return
    this.accumulator += dt
    if (
      this.accumulator < (this.upper ? (this.idle > 1.3 && !this.count ? 1 / 22 : 1 / 38) : 1 / 62) &&
      !this.fresh &&
      this.count < 11 &&
      !this.u.gridMove.value.lengthSq() &&
      this.u.gridRatio.value === 1
    )
      return
    const target = this.renderer.getRenderTarget()
    const auto = this.renderer.autoClear
    this.renderer.autoClear = false
    this.u.patchWeight.value = 0
    const time = this.accumulator
    const continuous = this.kind === 'smoke' || this.kind === 'fountain' || this.kind === 'grains'
    const steps = Math.max(1, Math.ceil(time / (continuous && this.near ? 0.024 : 0.043)))
    const samples = this.count
    if (continuous) {
      for (let j = 0; j < samples; j++) {
        this.pigment[j].w /= steps
        // Jet momentum relaxes per second independently of frame rate.
        const gain = this.momentum[j].w
        this.momentum[j].w = 1 - Math.pow(Math.max(0.02, 1 - gain), (time * 60) / steps)
      }
    }
    for (let n = 0; n < steps; n++) {
      if (continuous) this.count = samples
      if (parent?.active && !parent.fresh) this.bindPatch(parent, -1)
      this.simulate(time / steps, wind)
      if (parent?.active) parent.transfer(this, time / steps, wind)
    }
    this.accumulator = 0
    this.renderer.autoClear = auto
    this.renderer.setRenderTarget(target)
  }
  composite(target: T.WebGLRenderTarget, camera: T.Camera, day: number, glow: T.PointLight) {
    if (!this.active || this.fresh || !target.depthTexture) return
    const r = this.renderer,
      u = this.u,
      auto = r.autoClear
    r.autoClear = false
    // Orbiting a paused flash changes eye rays but not in-scattering.
    const flashChanged =
      this.flashIntensity !== glow.intensity ||
      (glow.intensity > 0 && (!u.lightAt.value.equals(glow.position) || !this.flashColor.equals(glow.color)))
    if (this.lightDirty || day !== u.day.value || flashChanged) {
      u.lightAt.value.copy(glow.position)
      u.flash.value
        .copy(glow.color)
        .multiplyScalar(this.upper ? Math.min(33, glow.intensity * 0.012) : Math.min(4, glow.intensity * 0.29))
      u.day.value = day
      const shadow = this.sun?.shadow
      const cast = shadow?.map?.depthTexture
      this.flashIntensity = glow.intensity
      this.flashColor.copy(glow.color)
      if (cast && shadow && day > 0.001) {
        u.sunlight.value = cast
        u.fromLight.value.copy(shadow.matrix)
        this.pass(this.shadowLighting, this.lit)
      } else this.pass(this.lighting, this.lit)
      u.lit.value = this.lit.texture
      // Only an updated simulation can change where pigment is present.
      if (this.lightDirty) this.pass(this.classify, this.blocks)
      this.lightDirty = false
    }
    const scale = Math.min(
      this.upper ? 0.62 : this.near ? 1 : 0.87,
      Math.sqrt((this.upper ? 790000 : 1520000) / (target.width * target.height)),
    )
    this.screen.setSize(
      Math.max(1, Math.round(target.width * scale)),
      Math.max(1, Math.round(target.height * scale)),
    )
    u.fade.value = T.MathUtils.smoothstep(this.remaining, 0, this.upper ? 4.8 : 1.3)
    u.occupied.value = this.blocks.texture
    u.screenSize.value.set(this.screen.width, this.screen.height)
    u.sceneZ.value = target.depthTexture
    u.cameraEye.value.copy(camera.position)
    u.unproject.value.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse)
    this.pass(this.view, this.screen)
    this.pass(this.over, target)
    r.autoClear = auto
  }
}

// The smallest domain follows the tip or feeds the street domain. The
// distant domain remains available for aerial bursts.
class WickCloud extends Plume {
  protected isNear() {
    return true
  }
  protected gridShape() {
    return new T.Vector3(96, 72, 96)
  }
}
class AirColumn extends Plume {
  protected gridShape() {
    return new T.Vector3(104, 160, 104)
  }
  protected isHigh() {
    return true
  }
}
class SmallGround extends Plume {
  protected gridShape() {
    return new T.Vector3(40, 32, 40)
  }
}
class SmallWick extends WickCloud {
  protected gridShape() {
    return new T.Vector3(40, 32, 40)
  }
}
class SmallSky extends AirColumn {
  protected gridShape() {
    return new T.Vector3(40, 64, 40)
  }
}
export class Smoke {
  private readonly wake: Wake
  private ground: Plume
  private high: AirColumn
  private wick: WickCloud
  private origin = new T.Vector3()
  private kind: CloudKind = 'cracker'
  private airborne = false
  private activeGrid = false
  private flyby = false
  private tiny = false
  constructor(renderer: T.WebGLRenderer, sun?: T.DirectionalLight) {
    this.wake = new Wake(renderer, turbulence())
    this.tiny = software(renderer)
    this.ground = this.tiny ? new SmallGround(renderer, sun) : new Plume(renderer, sun)
    this.wick = this.tiny ? new SmallWick(renderer, sun) : new WickCloud(renderer, sun)
    this.high = this.tiny ? new SmallSky(renderer, sun) : new AirColumn(renderer, sun)
  }
  get active() {
    return this.ground.active || this.high.active || this.wick.active || this.wake.active
  }
  prepare() {
    // The three scales share the same shaders. Allocating both large grids
    // can wait until their first use.
    if (!this.tiny) this.wick.prepare()
  }
  clear() {
    this.wake.clear()
    this.high.clear()
    this.ground.clear()
    this.wick.clear()
    this.activeGrid = this.airborne = false
  }
  begin(o: T.Vector3, kind: CloudKind, radius = 0) {
    this.kind = kind
    this.wake.detach()
    this.origin.copy(o)
    this.activeGrid = true
    if (kind === 'wick') {
      this.wick.begin(o, kind)
      return
    }
    this.airborne = false
    if (this.nested) this.wick.begin(o, kind, radius)
    this.ground.begin(o, kind, radius)
    this.flyby = kind === 'rocket' || kind === 'cake' || kind === 'roman' || kind === 'spinner'
  }
  private get nested() {
    return this.kind === 'smoke' || this.kind === 'fountain' || this.kind === 'grains'
  }
  inject(...input: [...Parameters<Plume['inject']>, trail?: number]) {
    if (!this.activeGrid) return true
    if (input[11] !== undefined) {
      this.wake.inject(...input)
      return true
    }
    const args = input as Parameters<Plume['inject']>
    const [x, y, z, , , , radius] = args
    if (this.kind === 'wick') {
      this.wick.inject(...args)
      return true
    }
    if (this.nested && this.wick.inject(...args)) {
      this.ground.reserve(args[8])
      return true
    }
    const flight = this.flyby && (y > 1 || radius > 0.045)
    const high = flight ? this.ground.departure(x, y, z) : 0
    const weight = args[9]
    args[9] = weight * (1 - high)
    if (high < 1) this.ground.inject(...args)
    if (high > 0) {
      args[9] = weight * high
      if (!this.airborne || !this.high.active) {
        this.high.begin(this.origin, this.kind)
        this.airborne = true
      }
      this.high.inject(...args)
    }
    // Outside the simulated domains emissions leave through open boundaries.
    return true
  }
  update(dt: number, wind: T.Vector3) {
    if (this.nested && this.wick.active) this.wick.update(dt, wind, this.ground)
    else {
      this.wick.update(dt, wind)
      this.ground.update(dt, wind)
    }
    this.high.update(dt, wind)
    this.wake.update(dt, wind)
  }
  composite(target: T.WebGLRenderTarget, camera: T.Camera, day: number, glow: T.PointLight) {
    this.wake.composite(target, camera, day, glow)
    const fromAbove = camera.position.y > 6
    const front = fromAbove ? this.high : this.ground
    const back = fromAbove ? this.ground : this.high
    back.composite(target, camera, day, glow)
    front.composite(target, camera, day, glow)
    this.wick.composite(target, camera, day, glow)
  }
}

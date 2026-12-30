import * as T from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import { grid, advect, correct, curlAndDivergence, pressure, project } from './dynamics'
import { march, scatter } from './optics'
import type { Kind } from '../catalog'

const quadVertex = 'void main(){gl_Position=vec4(position.xy,0.,1.);}'
function turbulence() {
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
  return tex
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
const vectors = () => Array.from({ length: 16 }, () => new T.Vector4())
const uniform = <V>(v: V) => new T.Uniform(v)

/** A local, incompressible fluid solved on the GPU. The flow grid is
 * cell-centred, with a warm-started Jacobi projection and limited
 * MacCormack correction. No CPU readback is needed in the render loop. */
export class Plume {
  private readonly cells = new T.Vector3(96, 72, 96)
  private readonly tiles = new T.Vector2(12, 8)
  private readonly minCorner = new T.Vector3()
  private readonly source = vectors()
  private readonly momentum = vectors()
  private readonly pigment = vectors()
  private readonly u = {
    cells: uniform(this.cells),
    tiles: uniform(this.tiles),
    minCorner: uniform(this.minCorner),
    seconds: uniform(0),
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
    source: uniform(this.source),
    momentum: uniform(this.momentum),
    pigment: uniform(this.pigment),
    lift: uniform(1),
    decay: uniform(1),
    day: uniform(0),
    lightAt: uniform(new T.Vector3()),
    flash: uniform(new T.Color()),
    lit: uniform<T.Texture | null>(null),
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
  private readonly curl = this.shader(curlAndDivergence)
  private readonly solve = this.shader(pressure)
  private readonly subtract = this.shader(project)
  private readonly lighting = this.shader(scatter)
  private readonly view = this.shader(march)
  private readonly w = this.cells.x * this.tiles.x
  private readonly h = this.cells.y * this.tiles.y
  private a = attachments(this.w, this.h, 2)
  private b = attachments(this.w, this.h, 2)
  private predicted = attachments(this.w, this.h, 2)
  private projected = attachments(this.w, this.h)
  private spin = attachments(this.w, this.h)
  private p = attachments(this.w, this.h, 1, T.RedFormat)
  private q = attachments(this.w, this.h, 1, T.RedFormat)
  private lit = attachments(this.w, this.h)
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
  private kind: Kind | 'wick' = 'cracker'
  private remaining = 0
  private idle = 0
  private count = 0
  private ready = false
  private accumulator = 0
  private fresh = true
  private lightDirty = true
  private cameraOrigin = new T.Vector3()
  constructor(private renderer: T.WebGLRenderer) {}
  // Compile the actual MRT and ray passes at load time. Limiting the
  // scissor to a single pixel keeps initialization separate from play.
  prepare() {
    const r = this.renderer,
      target = r.getRenderTarget()
    const stub = new T.WebGLRenderTarget(1, 1, { depthTexture: new T.DepthTexture(1, 1) })
    const blocks = [this.a, this.b, this.projected, this.spin, this.predicted, this.p, this.q, this.lit]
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
  clear() {
    this.remaining = this.count = this.accumulator = this.idle = 0
    this.ready = false
    this.fresh = true
  }
  begin(origin: T.Vector3, kind: Kind | 'wick') {
    // Retain a previous cloud for repeated shots within the same local box.
    if (
      this.ready &&
      this.active &&
      this.kind === kind &&
      this.cameraOrigin.distanceTo(origin) < 1.9 &&
      this.idle < 0.15
    )
      return
    this.clear()
    this.kind = kind
    const u = this.u
    const cell =
      kind === 'wick'
        ? 0.0075
        : kind === 'smoke'
          ? 0.094
          : kind === 'sparkler'
            ? 0.042
            : kind === 'cracker' || kind === 'chain'
              ? 0.068
              : 0.082
    this.cameraOrigin.copy(origin)
    this.minCorner.set(
      origin.x - this.cells.x * cell * 0.5,
      kind === 'wick' ? Math.max(0, origin.y - 0.177) : 0,
      origin.z - this.cells.z * cell * 0.5,
    )
    u.dx.value = cell
    u.drift.value.set(0, 0, 0)
    u.seconds.value = 0
    u.lift.value = kind === 'wick' ? 0.55 : kind === 'smoke' ? 3.16 : 1.32
    u.decay.value = kind === 'wick' ? 1.83 : kind === 'smoke' ? 0.42 : kind === 'cracker' ? 0.84 : 0.68
    u.extinction.value = kind === 'wick' ? 23.8 : kind === 'smoke' ? 4.18 : 3.09
    this.ready = true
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
    if (!this.ready || (!wick && radius < 0.042) || opacity < 0.016) return false
    const dx = this.u.dx.value
    if (
      y - this.minCorner.y > this.cells.y * dx * 0.89 ||
      y < this.minCorner.y ||
      Math.abs(x - this.cameraOrigin.x) > this.cells.x * dx * 0.4 ||
      Math.abs(z - this.cameraOrigin.z) > this.cells.z * dx * 0.4
    )
      return false
    const i = this.count
    const burst = this.kind === 'cracker' || this.kind === 'chain'
    const smoke = this.kind === 'smoke'
    this.remaining = Math.max(this.remaining, Math.min(7.5, life + 0.9))
    this.idle = 0
    if (i === 16) return true
    // Separate a compact initial cloud into turbulent, overlapping lobes.
    const ahead = wick ? 0.022 : burst ? 0.104 : smoke ? 0.018 : 0.059
    const width = wick
      ? Math.max(dx * 1.6, radius * 0.79)
      : Math.max(dx * 1.52, radius * (burst ? 1.13 : 1.27) + 0.052 * growth)
    this.source[i].set(x + vx * ahead, Math.max(y + vy * ahead, width * 0.42), z + vz * ahead, width)
    const gain = wick ? 0.42 : burst ? 0.92 : smoke ? 0.66 : 0.51
    this.momentum[i].set(vx, vy, vz, gain)
    const mass = opacity * (smoke ? 1.82 : burst ? 1.38 : 0.97)
    const tone = (v: number) => Math.min(1.13, Math.pow(Math.max(0.04, v), 1.85))
    this.pigment[i].set(tone(tint[0]), tone(tint[1]), tone(tint[2]), mass)
    this.count++
    return true
  }
  private pass(quad: FullScreenQuad, t: T.WebGLRenderTarget) {
    this.renderer.setRenderTarget(t)
    quad.render(this.renderer)
  }
  private simulate(dt: number, wind: T.Vector3) {
    const u = this.u
    const flow = wind.clone().multiplyScalar(this.kind === 'wick' ? 0.138 : 0.62)
    u.dt.value = dt
    u.seconds.value += dt
    this.idle += dt
    this.remaining -= dt
    // Once emission has ceased, translate the grid with the advected air.
    // While active, keep its source fixed and advect through open faces.
    const travel = this.kind === 'wick' ? 0 : T.MathUtils.smoothstep(this.idle, 0.15, 0.65)
    this.minCorner.addScaledVector(flow, dt * travel)
    u.drift.value.addScaledVector(flow, dt * 0.81).y += dt * (this.kind === 'wick' ? 0.164 : 0.39)
    u.air.value.copy(flow).multiplyScalar(1 - travel)
    if (this.fresh) {
      // Alpha is optical density in the second attachment, not opacity of
      // the canvas. A renderer with alpha:false normally clears it to one.
      const clear = this.renderer.getClearAlpha()
      this.renderer.setClearAlpha(0)
      for (const field of [this.a, this.projected, this.p]) {
        this.renderer.setRenderTarget(field)
        this.renderer.clear(true, false, false)
      }
      this.renderer.setClearAlpha(clear)
      this.fresh = false
    }
    u.eventCount.value = this.count
    u.flow.value = this.projected.texture
    u.dye.value = this.a.textures[1]
    this.pass(this.predict, this.predicted)
    u.guessV.value = this.predicted.textures[0]
    u.guessD.value = this.predicted.textures[1]
    this.pass(this.revise, this.b)
    const a = this.a
    this.a = this.b
    this.b = a
    u.flow.value = this.a.textures[0]
    u.dye.value = this.a.textures[1]
    this.pass(this.curl, this.spin)
    u.curlMap.value = this.spin.texture
    for (let i = 0; i < 10; i++) {
      u.pressureMap.value = this.p.texture
      this.pass(this.solve, this.q)
      const t = this.q
      this.q = this.p
      this.p = t
    }
    u.pressureMap.value = this.p.texture
    this.pass(this.subtract, this.projected)
    this.count = 0
    this.lightDirty = true
  }
  update(dt: number, wind: T.Vector3) {
    if (!this.active) return
    this.accumulator += dt
    if (this.accumulator < 1 / 74 && !this.count) return
    const target = this.renderer.getRenderTarget()
    const auto = this.renderer.autoClear
    this.renderer.autoClear = false
    const time = this.accumulator
    const steps = Math.max(1, Math.ceil(time / 0.043))
    for (let n = 0; n < steps; n++) this.simulate(time / steps, wind)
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
    if (this.lightDirty || day !== u.day.value || glow.intensity > 0.01) {
      u.lightAt.value.copy(glow.position)
      u.flash.value.copy(glow.color).multiplyScalar(Math.min(4, glow.intensity * 0.29))
      u.day.value = day
      this.pass(this.lighting, this.lit)
      this.lightDirty = false
    }
    const scale = Math.min(0.76, Math.sqrt(1150000 / (target.width * target.height)))
    this.screen.setSize(Math.round(target.width * scale), Math.round(target.height * scale))
    u.fade.value = T.MathUtils.smoothstep(this.remaining, 0, 1.3)
    u.lit.value = this.lit.texture
    u.screenSize.value.set(this.screen.width, this.screen.height)
    u.sceneZ.value = target.depthTexture
    u.cameraEye.value.copy(camera.position)
    u.unproject.value.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse)
    this.pass(this.view, this.screen)
    this.pass(this.over, target)
    r.autoClear = auto
  }
}

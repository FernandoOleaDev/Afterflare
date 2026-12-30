import { drums, rimScale } from '../products/drums'
import * as T from 'three'
import { HEIGHT, WIDTH, ROWS, TOP, LINKS, LINING, Textile, Sheet, type Loss } from './thermal'
import type { ChainUnit } from '../fx/chain'
import type { Kind } from '../catalog'

const TAU = Math.PI * 2
// A common thermal grid covers shorter and longer wire silhouettes.
// Scale propagation through its cells, letting individual fronts vary.
const wireRate: Record<string, number> = { 'all-stars': 0.19, estrellas: 0.127, sunset: 0.104, 'max-gold': 0.067 }
const walls: Record<Kind, [number, number, number, number]> = {
  // Lowest exposed edge, highest edge and the approximate radii there,
  // in the coordinates of the unscaled prop.
  rocket: [0.39, 0.81, 0.111, 0.111],
  cracker: [0.048, 0.786, 0.213, 0.213],
  roman: [0.048, 0.863, 0.102, 0.102],
  smoke: [0.048, 0.748, 0.302, 0.302],
  fountain: [0.079, 0.895, 0.444, 0.055],
  sparkler: [0, 0.54, 0.143, 0.143],
  cake: [0, 0.96, 0.72, 0.72],
  spinner: [0, 0.99, 0.155, 0.155],
  chain: [0.615, 0.885, 0.234, 0.234],
}
export type Shed = (at: T.Vector3, energy: number, amount: number) => void

/** The CPU owns the material. The GPU reads a compact, filtered version to
 * shade hot fibres and displace the paper vertices in both camera passes. */
export class SurfaceFire {
  readonly pixels = new Uint8Array(WIDTH * HEIGHT * 4)
  readonly surface = new T.DataTexture(this.pixels, WIDTH, HEIGHT)
  readonly wick = new Textile()
  readonly rods: Textile[]
  readonly paper: Sheet
  readonly lid: Sheet
  readonly lining?: Sheet
  readonly supportBounds = new T.Vector4()
  readonly crease = new T.Vector3()
  private fold?: Int32Array
  private capMask?: Uint8Array
  private reserve = 0
  private settling = false
  private speed = 0
  private readonly backingPoint = new T.Vector3()
  readonly bounds: T.Vector4
  readonly size: T.Vector2
  readonly flameAt = new T.Vector3()
  readonly socket: T.Vector3
  readonly heartbeat = new T.Vector4()
  private scratch = new T.Vector3()
  private fuelled = false
  private prop: T.Object3D
  private clock = 0
  flameIntensity = 0
  private shed?: Shed
  private kind: Kind
  private shots: number
  private readonly origin = new T.Vector2()
  private readonly uv = new T.Vector2()
  private readonly wind = new T.Vector3()
  private readonly attitude = new T.Quaternion()
  private readonly id: string
  private readonly backing: number
  private readonly cap: boolean
  private get tapered() {
    return this.kind === 'fountain' && !drums[this.id]
  }
  get peak() {
    return Math.max(this.paper.peak, this.lid.peak, this.lining?.peak ?? 0)
  }
  constructor(
    model: T.Object3D,
    kind: Kind,
    shots: number,
    socket: T.Vector3,
    private moveCap: (position: number) => void,
  ) {
    this.prop = model.children[0]
    this.id = model.name
    this.cap = kind === 'smoke' || kind === 'fountain' || kind === 'roman' || this.id === 'amazon'
    this.kind = kind
    this.shots = shots
    this.socket = socket
    this.surface.minFilter = this.surface.magFilter = T.LinearFilter
    this.surface.wrapS = T.RepeatWrapping
    const dims = walls[kind]
    this.bounds = new T.Vector4(...dims)
    const drum = drums[this.id]
    if (drum) this.bounds.set(0.079, 0.895, drum.radius, drum.radius)
    if (this.id === 'amazon') this.bounds.set(0.04, 0.95, 0.1, 0.1)
    if (model.name === 'rafaga') this.bounds.set(...walls.cracker)
    const rows = Math.floor(Math.sqrt(shots)),
      cols = Math.ceil(shots / rows)
    this.size = new T.Vector2(0.54 + 0.18 * cols, 0.38 + 0.17 * rows)
    if (this.cap) this.size.setScalar(this.bounds.w * 2)
    this.rods = kind === 'sparkler' ? Array.from({ length: 5 }, () => new Textile()) : []
    // Rigid supports retain a carbonized layer. Loose paper tears away.
    this.backing = ['cake', 'smoke', 'sparkler', 'rocket'].includes(kind) ? 0.28 : 0
    this.paper = new Sheet(
      ROWS,
      kind !== 'spinner' && kind !== 'chain',
      this.backing,
      kind === 'rocket' ? 0.044 : 0,
      kind === 'fountain' ? 'sleeve' : 'free',
    )
    // The rigid collar conducts heat away from the paper on the can.
    this.lid = new Sheet(WIDTH, false, 0.27, kind === 'smoke' ? 0.049 : 0)
    if (kind === 'fountain') {
      this.lining = new Sheet(ROWS, true, 0.32, 0, 'core')
      this.supportBounds.set(0.069, 0.895, this.bounds.z * 0.961, this.bounds.w * 0.961)
      if (this.tapered) this.supportBounds.set(0.065, 0.918, 0.401, 0.046)
      else this.size.multiplyScalar(1.03)
      this.fold = new Int32Array(WIDTH)
      this.capMask = new Uint8Array(WIDTH * WIDTH)
      for (let j = 0; j < this.capMask.length; j++) {
        const sx = ((j % WIDTH) + 0.5) / WIDTH - 0.5,
          sz = (Math.floor(j / WIDTH) + 0.5) / WIDTH - 0.5
        this.capMask[j] = Number(Math.hypot(sx, sz) <= 0.5 * this.radial(Math.atan2(sx, sz)))
      }
      for (let i = 0; i < WIDTH; i++) {
        const a = TAU * ((i + 0.5) / WIDTH - 0.5),
          r = 0.474 * this.radial(a)
        this.fold[i] =
          Math.floor((0.5 + r * Math.cos(a)) * WIDTH) * WIDTH + Math.floor((0.5 + r * Math.sin(a)) * WIDTH)
      }
    }
    this.reset()
  }
  private radial(a: number) {
    return rimScale(drums[this.id]?.shape, a)
  }
  reset() {
    this.paper.reset()
    this.lid.reset()
    if (this.capMask) this.lid.trim(this.capMask)
    this.lining?.reset()
    this.reserve = this.speed = 0
    this.crease.set(0, 0, 0)
    this.settling = false
    this.wick.reset()
    for (const rod of this.rods) rod.reset()
    this.clock = 0
    this.fuelled = false
    this.flameIntensity = 0
    this.heartbeat.set(0, 0, 0, 0)
    this.pixels.fill(0)
    if (this.kind === 'chain') {
      for (let i = 0; i < this.shots; i++) {
        const cp = 4 * (LINKS * WIDTH + i)
        this.pixels[cp + 1] = this.pixels[cp + 3] = 255
      }
    }
    this.wick.write(this.pixels)
    this.paper.write(this.pixels, 0)
    this.lid.write(this.pixels, TOP)
    this.lining?.write(this.pixels, LINING)
    this.rods.forEach((v, i) => v.writeRod(this.pixels, i))
    this.moveCap(0)
    this.surface.needsUpdate = true
  }
  get active() {
    return (
      this.fuelled &&
      (this.paper.active ||
        this.lid.active ||
        this.lining?.active ||
        this.settling ||
        this.rods.some((r) => !r.end))
    )
  }
  touch(accuracy: number, dt: number) {
    const amount = this.wick.touch(accuracy, dt)
    this.wick.write(this.pixels)
    this.heartbeat.x = amount * 0.23
    this.surface.needsUpdate = true
    return amount
  }
  light(manual: boolean) {
    this.wick.light(manual)
  }
  consume(dt: number, air: number) {
    this.clock += dt
    this.wick.step(dt, air)
    this.heartbeat.x = this.wick.flux
    this.heartbeat.w = this.clock
    this.wick.write(this.pixels)
    this.moveCap(this.wick.position)
    this.surface.needsUpdate = true
    return this.wick.position
  }
  links(units: readonly ChainUnit[]) {
    for (let i = 0; i < units.length; i++) {
      const link = units[i]
      const cp = 4 * (LINKS * WIDTH + units.length - 1 - i)
      const energy = link.energy
      this.pixels[cp] = link.spent ? 0 : Math.min(255, 215 * energy)
      this.pixels[cp + 1] = 255 * (1 - energy * 0.86)
      this.pixels[cp + 2] = 185 * energy
      this.pixels[cp + 3] = link.spent ? 0 : 255
    }
    this.surface.needsUpdate = true
  }
  port(index: number) {
    if (this.id === 'amazon') {
      this.lid.heat(0.5, 0.5, 10, 1.41)
      this.heatSkin(Math.random(), 0.99, 6, 0.83)
    } else if (this.kind === 'cake') {
      const rows = Math.floor(Math.sqrt(this.shots)),
        cols = Math.ceil(this.shots / rows)
      const u = 0.5 + (((index % cols) + 0.5) / cols - 0.5) * (1 - 0.04 / this.size.x)
      const v = 0.5 + ((Math.floor(index / cols) + 0.5) / rows - 0.5) * (1 - 0.04 / this.size.y)
      this.lid.heat(u, v, Math.min(14, (WIDTH * 0.52) / cols), 1.41)
      this.heatSkin(Math.atan2((u - 0.5) * this.size.x, (v - 0.5) * this.size.y) / TAU + 0.5, 1, 6, 0.83)
    } else if (this.kind === 'chain') {
      const v = 1 - (index + 1) / this.shots

      this.heatSkin(0.5, (0.09 + 0.79 * v - this.bounds.x) / (this.bounds.y - this.bounds.x), 13, 1.33)
    } else if (this.kind === 'roman') this.lid.heat(0.5, 0.5, 10, 1.07)
  }
  private heatSkin(x: number, y: number, r: number, q: number) {
    this.paper.heat(x, y, r, q)
  }
  activate() {
    this.fuelled = true
    this.heartbeat.x = 0
    this.moveCap(1)
    if (this.kind === 'sparkler') {
      for (const rod of this.rods) rod.light(false)
    } else if (this.cap) {
      this.lid.heat(0.5, 0.5, this.kind === 'smoke' ? 4 : this.tapered ? 37 : 8, 1.39)
    } else if (this.kind !== 'cracker' && this.kind !== 'chain' && this.kind !== 'cake') {
      const angle = Math.atan2(this.socket.x, this.socket.z) / TAU + 0.5
      const low = this.kind === 'spinner' || this.kind === 'rocket'
      const x = this.kind === 'spinner' ? 0.5 : angle
      this.origin.set(x, low ? 0.06 : 0.97)
      if (this.kind === 'rocket') this.heatSkin(x, 0.012, 3, 0.46)
      else this.heatSkin(x, this.origin.y, 7, 1.58)
    }
  }
  // Recover 3D emission positions from the very same UV chart as the shader.
  private unroll(u: number, v: number, point: T.Vector3, lining = false) {
    const { x: lo, y: hi, z: base, w: rim } = lining ? this.supportBounds : this.bounds
    const a = TAU * (u - 0.5)
    let r = base + (rim - base) * v
    if (drums[this.id]?.shape) {
      r = base * this.radial(a)
    } else if (this.kind === 'cake' && this.id !== 'amazon') {
      r =
        0.5 *
        Math.min(
          this.size.x / Math.max(0.0001, Math.abs(Math.sin(a))),
          this.size.y / Math.max(0.0001, Math.abs(Math.cos(a))),
        )
    }
    point.set(r * Math.sin(a), lo + (hi - lo) * v, r * Math.cos(a))
    if (this.kind === 'spinner') point.set((u - 0.5) * 2, v, 0.04)
    if (this.kind === 'chain') point.set((u - 0.5) * 0.469, lo + (hi - lo) * v, 0.056)
    if (this.lining && !lining) {
      const cell = Math.floor(v * ROWS) * WIDTH + Math.floor(u * WIDTH)
      const shrinkage = 1 - this.paper.sample(cell).paper
      const blister = 0.5 + 0.5 * Math.sin(11 * a + point.y * 41)
      const stretch = 1 + (0.016 + 0.056 * blister) * shrinkage
      this.placedLocal(point)
      point.x *= stretch
      point.z *= stretch
      point.y -= shrinkage * (0.005 + 0.009 * blister)
      return point.applyMatrix4(this.prop.matrixWorld)
    }
    return this.placed(point)
  }
  // Same axial buckling map as the vertex shader. Both shed fragments
  // and active flame sources stay on the remaining three-dimensional shell.
  private placedLocal(point: T.Vector3) {
    const sag = this.heartbeat.y
    if (sag > 0) {
      const h = Math.max(0, point.y - 0.079)
      const u = Math.atan2(point.x, point.z) + this.crease.z
      const envelope = Math.min(1, Math.hypot(point.x, point.z) * 7)
      const bend = sag * (0.056 * Math.sin(h * 21 + u * 5) + 0.075 * Math.cos(h * 31 - u * 3)) * envelope
      point.x += h * (this.crease.x * sag + bend)
      point.z += h * (this.crease.y * sag - 0.6 * bend)
      point.y -= sag * h * (0.73 + 0.09 * Math.sin(u * 3) * envelope)
    }
    return point
  }
  private placed(point: T.Vector3) {
    return this.placedLocal(point).applyMatrix4(this.prop.matrixWorld)
  }
  private releaseBacking: Loss = (u, v, h, n) => this.shed?.(this.unroll(u, v, this.backingPoint, true), h, n)
  private release: Loss = (u, v, h, n) => this.shed?.(this.unroll(u, v, this.scratch), h, n)
  private atLid(u: number, v: number, point: T.Vector3) {
    point.set(
      (u - 0.5) * this.size.x,
      this.kind === 'fountain' && !this.tapered
        ? 0.899
        : this.cap
          ? Math.max(this.bounds.y, this.socket.y)
          : 0.963,
      (v - 0.5) * this.size.y,
    )
    if (this.cap) {
      const r = this.size.x * 0.496 * this.radial(Math.atan2(point.x, point.z))
      const len = Math.hypot(point.x, point.z)
      if (len > r) {
        point.x *= r / len
        point.z *= r / len
      }
    }
    return this.placed(point)
  }
  private releaseLid: Loss = (u, v, h, n) => this.shed?.(this.atLid(u, v, this.scratch), h, n)
  // Integrate the rolled rim, outer print and dense liner together. Heat
  // travels through the top fold even after the visible jet goes out.
  private fountain(dt: number, x: number, z: number, emitting: boolean) {
    const lining = this.lining!
    const h = 1 / 96
    this.reserve += dt
    const draft = 0.31 / Math.max(1, Math.hypot(x, z) * 0.14)
    x *= draft
    z *= draft
    while (this.reserve >= h) {
      this.reserve -= h
      if (emitting) this.lid.heat(0.5, 0.5, this.tapered ? 36 : 8, h * 12)
      this.paper.joint(this.lid, this.fold!, h)
      lining.joint(this.lid, this.fold!, h * 0.51)
      lining.contact(this.paper, h)
      this.lid.step(h * 1.41, x * 0.52, z * 0.52, this.releaseLid)
      this.paper.step(h * 0.795, x, z, this.release)
      lining.step(h * 0.428, x, z, this.releaseBacking)
      // When the jet no longer supports the collar, the remaining char
      // folds under load. A cold, intact sleeve cannot buckle.
      if (!emitting) {
        const loss = lining.loss / (ROWS * WIDTH)
        const target = T.MathUtils.smoothstep(loss, 0.19, 0.63)
        if (target > 0 && this.heartbeat.y === 0) {
          const angle = Math.atan2(lining.momentX + 6 * x, lining.momentZ + 6 * z)
          this.crease.set(0.094 * Math.sin(angle), 0.083 * Math.cos(angle), angle)
        }
        this.speed += (72 * (target - this.heartbeat.y) - 14 * this.speed) * h
        this.heartbeat.y = T.MathUtils.clamp(this.heartbeat.y + h * this.speed, 0, 1)
        this.settling = Math.abs(this.speed) > 0.0005 || Math.abs(target - this.heartbeat.y) > 0.0001
      }
    }
    this.lid.write(this.pixels, TOP)
    this.paper.write(this.pixels, 0)
    lining.write(this.pixels, LINING)
  }
  step(dt: number, wind: T.Vector3, output: boolean | number, shed: Shed) {
    const emitting = !!output
    if (!this.fuelled) return
    this.clock += dt
    this.shed = shed
    this.prop.updateWorldMatrix(true, false)
    this.prop.getWorldQuaternion(this.attitude)
    this.wind.copy(wind).applyQuaternion(this.attitude.invert())
    const { x, z } = this.wind
    // Sustained exhaust heats cells near the actual mouth. The rest of
    // the surface receives heat only via its neighbours, including after
    // emissions stop. No percentage of product duration is used here.
    if (this.lining) this.fountain(dt, x, z, emitting)
    else {
      if (emitting && ['smoke', 'spinner', 'rocket'].includes(this.kind)) {
        const u = this.kind === 'spinner' ? 0.5 + Math.random() * 0.09 : Math.random()
        if (this.cap) this.lid.heat(0.5, 0.5, this.kind === 'smoke' ? 4 : 7, dt * 19)
        else if (this.kind === 'rocket') {
          // Only the part folded round the mouth receives energy from
          // the jet. The sleeve cools independently during coast.
          this.heatSkin(u, 0.012, 3, dt * 11 * Number(output))
        } else this.heatSkin(u, this.origin.y, 5, dt * 34)
      }
      if (this.paper.active) {
        this.paper.step(dt, x, z, this.release)
        this.paper.write(this.pixels, 0)
      }
      if (this.lid.active) {
        this.lid.step(dt, x, z, this.releaseLid)
        this.lid.write(this.pixels, TOP)
      }
      this.rods.forEach((rod, i) => {
        rod.step(dt * (wireRate[this.id] ?? wireRate.estrellas), wind.length())
        rod.writeRod(this.pixels, i)
      })
    }
    let sheet = this.paper.peak >= this.lid.peak ? this.paper : this.lid
    let patch = -1
    if (this.lining) {
      // A hot but exhausted cap must not hide a reacting side wall.
      for (const field of [this.paper, this.lid, this.lining]) {
        if (field.peak > sheet.peak) sheet = field
        if (field.peak <= 0.42) continue
        patch = field.burningPatch()
        if (patch >= 0) {
          sheet = field
          break
        }
      }
    } else if (sheet.peak > 0.42) patch = sheet.burningPatch()
    const focus = patch >= 0 ? patch : sheet.hot
    this.flameIntensity = patch >= 0 ? T.MathUtils.smoothstep(sheet.sample(patch).temperature, 0.42, 1.31) : 0
    this.uv.set(((focus % WIDTH) + 0.5) / WIDTH, (Math.floor(focus / WIDTH) + 0.5) / sheet.rows)
    if (sheet === this.lid) this.atLid(this.uv.x, this.uv.y, this.flameAt)
    else this.unroll(this.uv.x, this.uv.y, this.flameAt, sheet === this.lining)
    this.heartbeat.z = this.peak
    this.heartbeat.w = this.clock
    this.surface.needsUpdate = true
  }
  dispose() {
    this.surface.dispose()
  }
}

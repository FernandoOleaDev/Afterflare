import * as T from 'three'
import { HEIGHT, WIDTH, ROWS, TOP, LINKS, Textile, Sheet, type Loss } from './thermal'
import type { ChainUnit } from '../fx/chain'
import type { Kind } from '../catalog'

const TAU = Math.PI * 2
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
  get peak() {
    return Math.max(this.paper.peak, this.lid.peak)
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
    if (this.id === 'kilauea') this.bounds.set(0.079, 0.895, 0.374, 0.374)
    if (this.id === 'yellowstone') this.bounds.set(0.079, 0.895, 0.235, 0.235)
    if (this.id === 'amazon') this.bounds.set(0.04, 0.95, 0.1, 0.1)
    if (model.name === 'rafaga') this.bounds.set(...walls.cracker)
    const rows = Math.floor(Math.sqrt(shots)),
      cols = Math.ceil(shots / rows)
    this.size = new T.Vector2(0.54 + 0.18 * cols, 0.38 + 0.17 * rows)
    if (this.cap) this.size.setScalar(this.bounds.w * 2)
    this.rods = kind === 'sparkler' ? Array.from({ length: 5 }, () => new Textile()) : []
    // Rigid supports retain a carbonized layer. Loose paper tears away.
    this.backing = ['cake', 'smoke', 'sparkler', 'rocket'].includes(kind) ? 0.28 : 0
    this.paper = new Sheet(ROWS, kind !== 'spinner' && kind !== 'chain', this.backing)
    // The rigid collar conducts heat away from the paper on the can.
    this.lid = new Sheet(WIDTH, false, 0.27, kind === 'smoke' ? 0.049 : 0)
    this.reset()
  }
  reset() {
    this.paper.reset()
    this.lid.reset()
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
    this.rods.forEach((v, i) => v.writeRod(this.pixels, i))
    this.moveCap(0)
    this.surface.needsUpdate = true
  }
  get active() {
    return this.fuelled && (this.paper.active || this.lid.active || this.rods.some((r) => !r.end))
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
      this.lid.heat(0.5, 0.5, this.kind === 'smoke' ? 4 : 8, 1.39)
    } else if (this.kind !== 'cracker' && this.kind !== 'chain' && this.kind !== 'cake') {
      const angle = Math.atan2(this.socket.x, this.socket.z) / TAU + 0.5
      const low = this.kind === 'spinner' || this.kind === 'rocket'
      const x = this.kind === 'spinner' ? 0.5 : angle
      this.origin.set(x, low ? 0.06 : 0.97)
      this.heatSkin(x, this.origin.y, 7, 1.58)
    }
  }
  // Recover 3D emission positions from the very same UV chart as the shader.
  private unroll(u: number, v: number, point: T.Vector3) {
    const { x: lo, y: hi, z: base, w: rim } = this.bounds
    const a = TAU * (u - 0.5)
    let r = base + (rim - base) * v
    if (this.id === 'kilauea') {
      const facet = TAU / 6
      r = (base * Math.cos(facet / 2)) / Math.cos(a - Math.round(a / facet) * facet)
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
    return point.applyMatrix4(this.prop.matrixWorld)
  }
  private release: Loss = (u, v, h, n) => this.shed?.(this.unroll(u, v, this.scratch), h, n)
  private atLid(u: number, v: number, point: T.Vector3) {
    point.set(
      (u - 0.5) * this.size.x,
      this.cap ? Math.max(this.bounds.y, this.socket.y) : 0.963,
      (v - 0.5) * this.size.y,
    )
    if (this.cap) {
      const r = this.size.x * 0.496
      const len = Math.hypot(point.x, point.z)
      if (len > r) {
        point.x *= r / len
        point.z *= r / len
      }
    }
    return point.applyMatrix4(this.prop.matrixWorld)
  }
  private releaseLid: Loss = (u, v, h, n) => this.shed?.(this.atLid(u, v, this.scratch), h, n)
  step(dt: number, wind: T.Vector3, emitting: boolean, shed: Shed) {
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
    if (emitting && ['fountain', 'smoke', 'spinner', 'rocket'].includes(this.kind)) {
      const u = this.kind === 'spinner' ? 0.5 + Math.random() * 0.09 : Math.random()
      if (this.cap) this.lid.heat(0.5, 0.5, this.kind === 'smoke' ? 4 : 7, dt * 19)
      else this.heatSkin(u, this.origin.y, 5, dt * 34)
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
      rod.step(dt * 0.127, wind.length())
      rod.writeRod(this.pixels, i)
    })
    const sheet = this.paper.peak >= this.lid.peak ? this.paper : this.lid
    const patch = sheet.peak > 0.42 ? sheet.burningPatch() : -1
    const focus = patch >= 0 ? patch : sheet.hot
    this.flameIntensity = patch >= 0 ? T.MathUtils.smoothstep(sheet.sample(patch).temperature, 0.42, 1.31) : 0
    this.uv.set(((focus % WIDTH) + 0.5) / WIDTH, (Math.floor(focus / WIDTH) + 0.5) / sheet.rows)
    if (sheet === this.lid) this.atLid(this.uv.x, this.uv.y, this.flameAt)
    else this.unroll(this.uv.x, this.uv.y, this.flameAt)
    this.heartbeat.z = this.peak
    this.heartbeat.w = this.clock
    this.surface.needsUpdate = true
  }
  dispose() {
    this.surface.dispose()
  }
}

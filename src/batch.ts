import { Box3, Group, Vector4, Vector3, MathUtils, type PerspectiveCamera, type Scene } from 'three'
import { createProduct, disposeProduct, poseChain, shotPorts } from './products'
import { Emitters } from './products/anchors'
import { chainSize } from './products/tracas'
import { crackerSize } from './products/crackers'
import { makeCombustion, fuseTip } from './world/combustion'
import { Flame } from './world/flame'
import { advanceGroup, Toss } from './fx/toss'
import type { ChainUnit } from './fx/chain'
import type { Fireworks } from './fx'
import type { Product } from './catalog'
import type { StreetAudio } from './audio'

export type Pattern = 'throw' | 'pile' | 'row'
const zero = new Vector3()
const { clamp } = MathUtils
const random = () => Math.random() - 0.5
class Unit {
  readonly mesh = new Group()
  readonly point = new Vector3()
  readonly prop: Group
  readonly sites: Emitters
  readonly material: ReturnType<typeof makeCombustion>
  readonly body: Toss
  chain?: readonly ChainUnit[]
  delay = 0
  soundDue = 0
  tag = 0
  started = false
  spent = false
  constructor(
    readonly product: Product,
    scale: number,
    full: boolean,
    readonly flame: Flame,
  ) {
    const prop = (this.prop = createProduct(product, full))
    this.sites = new Emitters(prop)
    this.material = makeCombustion(prop, product.kind, product.shots)
    this.mesh.add(prop)
    this.mesh.scale.setScalar(scale)
    this.mesh.traverse((o) => {
      o.layers.enable(3)
      o.castShadow = false
    })
    const sphere = product.id === 'bola-atomica'
    const r =
      (product.id === 'chen-chins'
        ? 0.083
        : sphere
          ? 0.385
          : product.id === 'mega-folloneros'
            ? 0.107
            : product.id === 'terminators'
              ? 0.139
              : product.id === 'nitro'
                ? 0.098
                : 0.112) * scale
    this.body = new Toss(r, sphere ? 0 : Math.max(0.01, scale * 0.69 - 2 * r))
  }
  pose() {
    this.mesh.quaternion.copy(this.body.rotation)
    this.mesh.position
      .copy(this.sites.pivot)
      .multiply(this.mesh.scale)
      .applyQuaternion(this.mesh.quaternion)
      .negate()
      .add(this.body.center)
  }
  dispose() {
    this.material.dispose()
    disposeProduct(this.prop)
  }
}
export class Batch {
  readonly root = new Group()
  private pieces: Unit[] = []
  private flames: Flame[] = []
  private afterglow = 0
  private bodies: Toss[] = []
  private origin = new Vector3()
  private elapsed = 0
  private started = false
  private staged = false
  private product?: Product
  private pattern: Pattern = 'pile'
  private lastSound = -1
  constructor(
    private scene: Scene,
    private fx: Fireworks,
    private audio: StreetAudio,
  ) {
    scene.add(this.root)
    this.root.visible = false
  }
  get visible() {
    return this.root.visible
  }
  get active() {
    return (
      this.started && (this.afterglow > 0 || this.pieces.some((u) => !u.spent || u.chain?.some((c) => !c.spent)))
    )
  }
  get reports() {
    let n = 0
    for (const u of this.pieces) {
      if (u.chain) {
        for (const link of u.chain) if (link.spent) n++
      } else if (u.spent) n++
    }
    return n
  }
  get count() {
    return this.pieces.length
  }
  private release() {
    this.root.clear()
    for (const u of this.pieces) u.dispose()
    this.pieces = []
    this.bodies = []
  }
  hide() {
    this.started = this.root.visible = false
    this.staged = false
    for (const f of this.flames) f.off()
  }
  prepare(p: Product, count: number, pattern: Pattern, at: Vector3) {
    this.hide()
    this.staged = true
    this.root.visible = true
    this.origin.copy(at)
    this.root.position.copy(at)
    this.root.updateMatrixWorld(true)
    this.pattern = pattern
    const chain = p.kind === 'chain',
      size = chain ? chainSize(p.id) : crackerSize(p.id)
    if (this.product !== p || this.count !== count) {
      this.release()
      this.product = p
      for (let i = 0; i < count; i++) {
        const sample = p.id === 'chen-chins' && i % 2 ? { ...p, wrap: '#158454' } : p
        const field = (this.flames[i] ??= new Flame(this.scene))
        const u = new Unit(sample, size, i === 0 || count <= 3 || chain, field)
        this.root.add(u.mesh)
        this.pieces.push(u)
        if (!chain) this.bodies.push(u.body)
      }
    }
    let edge = 0
    for (let i = 0; i < count; i++) {
      const unit = this.pieces[i]
      unit.mesh.visible = true
      unit.tag = i + 1
      unit.soundDue = 0
      unit.material.reset()
      unit.spent = unit.started = false
      unit.chain = undefined
      unit.delay = i * (chain ? 0.184 : 0.065) + Math.random() * (chain ? 0.118 : 0.074)
      const k = i - (count - 1) * 0.5
      if (chain) {
        unit.mesh.position.setScalar(0)
        unit.mesh.rotation.set(-Math.PI * 0.5, 0, Math.PI * 0.5, 'YXZ')
        poseChain(unit.prop, [], true)
        const bounds = new Box3().setFromObject(unit.mesh, true)
        unit.mesh.position.set(
          at.x - (bounds.max.x + bounds.min.x) * 0.5,
          at.y - bounds.min.y,
          at.z - bounds.min.z + edge,
        )
        edge += bounds.max.z - bounds.min.z + 0.045
      } else {
        const row = pattern === 'row',
          angle = random() * (row ? 0.1 : Math.PI * 2)
        const pos = new Vector3(
          row ? k * size * 0.61 : random() * size * 0.73,
          size * (row ? 0.3 : 0.24 + i * 0.41),
          row ? 0 : random() * size * 0.7,
        )
        const axis = new Vector3(Math.sin(angle), random() * 0.23, Math.cos(angle))
        unit.body.worldX = at.x
        unit.body.start(pos, axis, zero, zero)
      }
    }
    if (chain) {
      for (const u of this.pieces) u.mesh.position.z -= (edge - 0.045) / 2
    } else {
      advanceGroup(this.bodies, 0.73, zero)
      for (const u of this.pieces) u.pose()
    }
  }
  launch(camera: PerspectiveCamera, allowThrow = true) {
    if (!this.staged) throw new Error('Empty batch')
    this.started = true
    this.elapsed = this.afterglow = 0
    this.lastSound = -1
    if (allowThrow && this.pattern === 'throw' && this.bodies.length) {
      const point = camera.localToWorld(new Vector3(0.135, -0.136, -0.436)).sub(this.origin)
      point.y = clamp(point.y, 0.12, 2.1)
      const distance = Math.hypot(point.x, point.z)
      const time = clamp(0.258 + distance * 0.073, 0.29, 1.08)
      for (let i = 0; i < this.count; i++) {
        const u = this.pieces[i]
        const start = point.clone().add(new Vector3(random() * 0.113, i * 0.037, random() * 0.071))
        const speed = new Vector3(
          -start.x / (time + 0.092),
          -start.y / time + 4.905 * time,
          -start.z / (time + 0.092),
        )
        const spread = Math.min(0.91, 0.18 + this.count * 0.067)
        speed.x += random() * spread
        speed.y += random() * spread * 0.39
        speed.z += random() * spread
        const spin = new Vector3(-6 + random() * 11, random() * 7, random() * 18)
        const dir = new Vector3(1, random() * 0.31, random() * 0.58)
        u.body.start(start, dir, speed, spin)
        u.pose()
      }
    }
  }
  step(dt: number, wind: Vector3) {
    this.elapsed += dt
    this.afterglow -= dt
    const chain = this.product?.kind === 'chain'
    if (!chain) {
      advanceGroup(this.bodies, dt, wind)
      for (const u of this.pieces) {
        if (u.spent) continue
        u.pose()
        if (u.body.impact > 0.64 && this.elapsed - this.lastSound > 0.055) {
          this.lastSound = this.elapsed
          this.audio.play('tap', u.sites.world(u.point), Math.min(0.5, u.body.impact * 0.081))
        }
      }
    }
    for (const u of this.pieces) {
      if (u.spent || this.elapsed < u.delay) continue
      if (!u.started) {
        u.started = true
        u.material.light(false)
      }
      const fraction = u.material.consume(dt, wind.length())
      const point = fuseTip(u.prop, fraction, u.point)
      if (point) {
        const heat = 0.39 + u.material.wick.flux * 0.41
        const skull = u.product.id === 'silba-skull' && fraction > 0.59
        if (skull) this.fx.skull(point, dt, 0.6 + 0.4 * u.material.wick.flux)
        if (this.elapsed >= u.soundDue) {
          if (skull) this.audio.play('whistle', point, 0.81 / Math.sqrt(this.count), 0, u.product.id, u.tag)
          this.audio.play('fuse', point, heat / Math.sqrt(this.count), 0, u.product.id, u.tag)
          u.soundDue = this.elapsed + 0.063
        }
        this.fx.smoulder(point, dt, heat, true)
        u.flame.burn(point, 0.027 + 0.01 * heat, dt, wind, heat)
      }
      if (!u.material.wick.end) continue
      u.flame.off()
      this.audio.release('fuse', u.tag)
      if (u.product.id === 'silba-skull') this.audio.release('whistle', u.tag)
      if (!chain) this.afterglow = 1.3
      u.material.activate()
      u.spent = u.body.spent = true
      if (!chain) {
        u.mesh.visible = false
        for (const other of this.bodies) if (!other.spent) other.scatter(u.body.center)
      }
      this.fx.fire(u.product, u.sites.world(u.point), shotPorts(u.prop, u.product.kind))
      if (chain) u.chain = this.fx.chain
    }
  }
  // Project each resting body onto the pavement. An airborne end fades
  // independently, so a standing tube does not cast the mark of a flat one.
  contacts(capsules: Vector4[], ends: Vector4[]) {
    let j = 0
    if (this.visible)
      for (const body of this.bodies) {
        const a = body.a.position,
          b = body.b.position,
          r = body.radius
        if (body.spent || Math.min(a.y, b.y) > r * 5) continue
        capsules[j].set(a.x + this.origin.x, a.z + this.origin.z, b.x + this.origin.x, b.z + this.origin.z)
        ends[j].set(a.y / r - 1, b.y / r - 1, r, 0)
        j++
      }
    return j
  }
  sync() {
    for (const u of this.pieces)
      if (u.chain) {
        poseChain(u.prop, u.chain)
        u.material.links(u.chain)
      }
  }
}

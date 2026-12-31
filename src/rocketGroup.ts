import { Box3, Group, Vector3, type Scene, type Vector4 } from 'three'
import type { Product } from './catalog'
import { rocketLimit } from './rocketPlan'
import type { Fireworks, RocketState } from './fx'
import type { StreetAudio } from './audio'
import { createProduct, disposeProduct } from './products'
import { Emitters } from './products/anchors'
import { fuseTip, makeCombustion } from './world/combustion'
import { Flame } from './world/flame'
import type { Textile } from './world/thermal'

type Entry = { product: Product; position: Vector3 }
type Shed = (at: Vector3, heat: number, amount: number, product: Product) => void

// Predict each individual burn from the actual freshly heated fibres. The
// still-air estimate leaves time for the live, wind-driven front to arrive.
// Only the live solver can declare a cord spent and allow its rocket to rise.
function forecast(wick: Textile) {
  const probe: Textile = Object.assign(Object.create(Object.getPrototypeOf(wick)), structuredClone(wick))
  let steps = 0
  while (!probe.end && steps < 600) {
    probe.step(1 / 120, 0)
    steps++
  }
  return steps / 120
}

class Rocket {
  readonly mesh = new Group()
  readonly prop: Group
  readonly sites: Emitters
  readonly material: ReturnType<typeof makeCombustion>
  readonly origin = new Vector3()
  readonly rest = new Vector3()
  readonly foot = new Vector3()
  readonly shed: (at: Vector3, heat: number, amount: number) => void
  flight?: RocketState
  ignition = 0
  due = 0
  pulse = 0
  constructor(
    readonly product: Product,
    readonly tag: number,
    readonly flame: Flame,
    shed: Shed,
  ) {
    // Preserve the full close-up mesh on the lead article. Other slots use
    // the same silhouette, cord path, socket and thermal field at lower LOD.
    this.prop = createProduct(product, tag === 1)
    this.sites = new Emitters(this.prop)
    this.material = makeCombustion(this.prop, 'rocket', product.shots)
    this.shed = (at, heat, amount) => shed(at, heat, amount, product)
    this.mesh.add(this.prop)
    this.mesh.scale.setScalar(1.04)
    this.mesh.traverse((o) => {
      o.layers.enable(3)
      o.castShadow = false
    })
    const bounds = new Box3().setFromObject(this.mesh, true)
    bounds.getCenter(this.rest).negate()
    this.rest.y = -bounds.min.y
    const stick = this.prop.children[0].children.find((o) => o.userData.finish === 0.23)
    stick?.getWorldPosition(this.foot)
    this.foot.y = bounds.min.y
  }
  place(at: Vector3) {
    if (this.material.wick.live) this.material.reset()
    this.mesh.visible = true
    this.mesh.quaternion.identity()
    this.mesh.position.addVectors(at, this.rest)
    this.sites.world(this.origin)
    this.flight = undefined
    this.pulse = 0
  }
  dispose() {
    this.mesh.removeFromParent()
    this.material.dispose()
    disposeProduct(this.prop)
  }
}

export class RocketGroup {
  readonly root = new Group()
  private readonly rockets: Rocket[] = []
  private readonly flames: Flame[] = []
  private readonly tip = new Vector3()
  private readonly axis = new Vector3()
  private elapsed = 0
  private tail = 0
  private running = false
  private simultaneous = false
  private next = 0
  private opened = 0
  constructor(
    private readonly scene: Scene,
    private readonly fx: Fireworks,
    private readonly audio: StreetAudio,
    private readonly shed: Shed = (at, heat) => {
      if (heat > 0.31) fx.wisp(at, Math.min(1, heat * 0.76))
    },
  ) {
    this.root.visible = false
    scene.add(this.root)
  }
  get visible() {
    return this.root.visible
  }
  get active() {
    return this.running && (this.opened < this.count || this.tail > 0)
  }
  get count() {
    return this.rockets.length
  }
  get reports() {
    return this.opened
  }
  get launched() {
    return this.next
  }
  get leadPosition() {
    // Listen to an actual flying body. The camera can frame the centroid
    // of the group, which need not coincide with any single source.
    let lead: Vector3 | undefined
    for (const u of this.rockets) {
      const flight = u.flight
      if (flight?.flying && (!lead || lead.y < flight.position.y)) lead = flight.position
    }
    return lead
  }
  get firstOrigin() {
    return this.rockets[0]?.origin ?? this.root.position
  }
  hide() {
    this.root.visible = this.running = false
    this.next = this.opened = this.elapsed = this.tail = 0
    for (const u of this.rockets) {
      if (u.flame.mesh.visible) this.audio.release('fuse', u.tag)
      u.flame.off()
    }
  }
  prepare(entries: Entry[]) {
    if (entries.length > rocketLimit || entries.some(({ product }) => product.kind !== 'rocket'))
      throw new Error('Invalid rocket group')
    this.hide()
    this.root.clear()
    while (this.rockets.length > entries.length) this.rockets.pop()!.dispose()
    entries.forEach(({ product, position }, i) => {
      if (this.rockets[i]?.product !== product) {
        this.rockets[i]?.dispose()
        const flame = (this.flames[i] ??= new Flame(this.scene))
        this.rockets[i] = new Rocket(product, i + 1, flame, this.shed)
      }
      this.root.add(this.rockets[i].mesh)
      this.rockets[i].place(position)
    })
    this.root.visible = this.count > 0
  }
  launch(interval: number) {
    if (!this.visible || this.running) return
    const gap = Number.isFinite(interval) ? Math.max(0, interval) : 0
    this.simultaneous = gap === 0
    let first = 0
    for (const [i, u] of this.rockets.entries()) {
      u.material.light(false)
      const burn = forecast(u.material.wick)
      first = Math.max(first, burn - i * gap)
      u.ignition = i * gap - burn
      u.due = i * gap
    }
    for (const u of this.rockets) {
      u.ignition += first
      u.due += first
    }
    this.running = true
  }
  step(dt: number, wind: Vector3) {
    if (!this.active || dt <= 0) return
    this.elapsed += dt
    this.tail = Math.max(0, this.tail - dt)
    const air = wind.length()
    for (let i = this.next; i < this.count; i++) {
      const u = this.rockets[i]
      const burn = Math.min(dt, this.elapsed - u.ignition)
      if (burn <= 0 || u.material.wick.end) continue
      const progress = u.material.consume(burn, air)
      if (u.material.wick.end) {
        this.audio.release('fuse', u.tag)
        u.flame.off()
        continue
      }
      const at = fuseTip(u.prop, progress, this.tip, this.axis)
      if (!at) continue
      const hot = 0.21 + u.material.wick.flux * 0.54
      u.pulse -= burn
      if (u.pulse <= 0) {
        const gain = (0.38 + 0.55 * u.material.wick.flux) / Math.sqrt(this.count)
        this.audio.play('fuse', at, gain, 0, u.product.id, u.tag)
        u.pulse = 0.048
      }
      u.flame.burn(at, 0.008 + 0.012 * hot, burn, wind, hot * 1.12)
      this.fx.smoulder(at, burn, hot * 0.72, true, this.axis)
    }
    // A common barrier keeps simultaneous launches on the same step even
    // when an individual braid takes longer than its prediction.
    if (!this.next && this.simultaneous && this.rockets.some((u) => !u.material.wick.end)) return
    while (this.next < this.count) {
      const u = this.rockets[this.next]
      if (this.elapsed + 1e-8 < u.due) break
      if (!u.material.wick.end) break
      u.material.activate()
      u.flight = this.fx.fireRocket(u.product, u.origin, u.tag)
      this.next++
    }
    for (let i = 0; i < this.next; i++) {
      const u = this.rockets[i]
      if (u.flight?.flying) u.material.step(dt, wind, u.flight.power, u.shed)
    }
  }
  sync() {
    if (!this.running) return
    for (let i = 0; i < this.next; i++) {
      const u = this.rockets[i]
      const pose = u.flight!
      if (!u.mesh.visible) continue
      if (!pose.flying) {
        u.mesh.visible = false
        this.opened++
        this.tail = 3.5
        continue
      }
      u.mesh.quaternion.copy(pose.rotation)
      u.mesh.position
        .copy(u.sites.pivot)
        .multiply(u.mesh.scale)
        .negate()
        .applyQuaternion(pose.rotation)
        .add(pose.position)
    }
  }
  contacts(capsules: Vector4[], ends: Vector4[]) {
    if (!this.visible) return 0
    let j = 0
    for (const u of this.rockets) {
      if (!u.mesh.visible || j >= capsules.length || j >= ends.length) continue
      const foot = this.tip.copy(u.foot).applyQuaternion(u.mesh.quaternion).add(u.mesh.position)
      if (foot.y > 0.22) continue
      capsules[j].set(foot.x, foot.z, foot.x, foot.z)
      ends[j++].set(foot.y / 0.046, foot.y / 0.046, 0.046, 0)
    }
    return j
  }
}

import { chainStyle, type ChainStyle } from '../products/tracas'
import { Quaternion, Vector3 } from 'three'

// All dimensions below belong to the game. The unit models supply their
// actual attachment points, so the solver also works after scaling or tilting.
export interface ChainAnchor {
  knot: Vector3
  tip: Vector3
  radius: number
}
export type ChainPorts = Vector3[] & { anchors?: ChainAnchor[] }

export interface ChainUnit {
  position: Vector3
  rotation: Quaternion
  tip: Vector3
  knot: Vector3
  scraps: readonly Scrap[]
  detached: boolean
  spent: boolean
  energized: boolean
  energy: number
  pulse: number
  severed: boolean
  embers: number
}

const signed = () => Math.random() * 2 - 1
const clamp = (x: number) => Math.max(-1, Math.min(1, x))
const up = new Vector3(0, 1, 0)
const axis = new Vector3(),
  shift = new Vector3(),
  torque = new Vector3(),
  cross = new Vector3()
const spin = new Quaternion()

class Particle {
  velocity = new Vector3()
  asleep = false
  constructor(
    readonly position: Vector3,
    readonly radius: number,
  ) {}

  advance(dt: number, wind: Vector3, drag: number) {
    if (this.asleep) return
    // Resting paper has static friction. Applying the breeze before testing
    // contact would slide every undisturbed body a little on each substep.
    if (this.position.y <= this.radius && !this.velocity.lengthSq() && wind.lengthSq() < 100) return
    this.velocity.lerp(wind, 1 - Math.exp(-dt * drag))
    this.velocity.y -= 9.81 * dt
    this.position.addScaledVector(this.velocity, dt)
    if (Math.abs(this.position.x) > 6.78) {
      this.position.x = Math.sign(this.position.x) * 6.78
      this.velocity.x *= -0.29
    }
  }

  pavement(dt: number, support: number, friction: number) {
    const { position, velocity } = this
    if (position.y > support) return false
    position.y = support
    if (velocity.y < 0) velocity.y = velocity.y < -0.57 ? -0.28 * velocity.y : 0
    // Coulomb-like slip: stopping is possible even in a light breeze.
    const speed = Math.hypot(velocity.x, velocity.z)
    const f = Math.max(0, 1 - (dt * friction) / Math.max(1e-6, speed))
    velocity.x *= f
    velocity.z *= f
    return true
  }
}

// Independent scraps keep travelling after the original instance disappears.
// Paper flutters because its cross section to the relative air keeps changing.
class Scrap extends Particle {
  normal = new Vector3()
  rotation = new Quaternion()
  angular = new Vector3()
  heat = 1
  readonly size = 0.64 + Math.random() * 0.76
  readonly area = 0.7 + Math.random()

  constructor(source: Link) {
    super(source.position.clone(), source.radius * 0.21)
    this.velocity.copy(source.velocity).multiplyScalar(0.57)
    this.velocity.add(
      shift.set(signed(), 0.47 + Math.random(), signed()).multiplyScalar(1.48 + 2.64 * source.pulse),
    )
    this.angular.set(signed(), signed(), signed()).multiplyScalar(30)
    this.rotation.copy(source.rotation)
  }

  update(dt: number, wind: Vector3) {
    this.heat *= Math.exp(-dt * 3.78)
    if (this.asleep) return
    const n = this.normal.copy(up).applyQuaternion(this.rotation)
    const flow = shift.subVectors(wind, this.velocity)
    const pressure = n.dot(flow)
    this.velocity.addScaledVector(n, pressure * 0.76 * this.area * dt)
    this.angular.addScaledVector(cross.crossVectors(n, flow), dt * pressure * 2.1)
    this.advance(dt, wind, 0.57 + this.area * Math.min(0.95, Math.abs(pressure) * 0.37))
    if (this.pavement(dt, this.radius, 36)) {
      if (n.y < 0) n.negate()
      this.rotation.premultiply(spin.setFromUnitVectors(n, up))
      this.angular.multiplyScalar(0.32)
      this.asleep = this.velocity.lengthSq() < 0.00064
    } else {
      const rate = this.angular.length()
      if (rate > 0.0001)
        this.rotation
          .premultiply(spin.setFromAxisAngle(axis.copy(this.angular).divideScalar(rate), dt * rate))
          .normalize()
    }
  }
}

class Link extends Particle implements ChainUnit {
  rotation = new Quaternion()
  angular = new Vector3()
  axis = new Vector3()
  tip = new Vector3()
  knot: Vector3
  joint: Particle
  scraps: Scrap[] = []
  detached = false
  spent = false
  energized = false
  energy = 0
  severed = false
  embers = 0
  private fibre = 0.46 + Math.random() * 0.85
  response = 0
  readonly pulse: number
  readonly coupling: number
  readonly gain: number
  readonly tear: number
  readonly localArm: Vector3
  readonly halfLength: number
  readonly core: number
  readonly girth: number
  readonly lead: number
  span: number

  constructor(
    readonly rest: Vector3,
    anchor: ChainAnchor,
    prev: Link | undefined,
    accent: boolean,
    style: ChainStyle,
  ) {
    super(rest.clone(), anchor.radius)
    this.localArm = anchor.tip.clone().sub(rest)
    this.halfLength = this.localArm.length()
    this.tip.copy(anchor.tip)
    this.knot = anchor.knot.clone()
    const paired = style.layout === 'pairs'
    if (paired && !style.flash) this.fibre *= 0.62
    // Recess the contact capsule inside the broad flat ends of the paired strips.
    this.girth = this.radius * (paired ? 0.89 : style.layout === 'open' ? 0.95 : 1)
    this.core = paired
      ? Math.max(this.halfLength * 0.42, this.halfLength - this.radius * 0.87)
      : this.halfLength - (style.layout === 'open' ? 0.68 * this.radius : 0)
    this.coupling = (4.65 + Math.random() * 5.2) * style.coupling
    this.gain = (1.24 + Math.random() * 5.64) * (paired ? style.coupling * 1.12 : 1)
    this.tear = (0.068 + Math.random() * 0.158) * (paired ? 1.7 : 1)
    this.joint = new Particle(this.knot, this.radius * (paired ? 0.47 : 0.37))
    this.lead = this.knot.distanceTo(this.tip) * (paired ? 1.026 : 1.12)
    this.span = prev ? prev.knot.distanceTo(this.knot) * (paired ? 1.031 : 1.08) : 0
    // A compact string has similar reports all along its length. The
    // illustrated coils have sporadic brighter flashes. Only the two
    // Valencian variants have a distinctive, physically larger end unit.
    const bright = style.flash && Math.random() < 0.18
    this.pulse =
      accent && !paired
        ? 0.9 + 0.1 * Math.random()
        : bright
          ? 0.72 + 0.22 * Math.random()
          : 0.32 + 0.31 * Math.random()
    this.refresh()
  }

  // A charred paper seam can rip under the next impulse. A broken segment
  // is replaced by a curled scrap carrying the original knot's momentum.
  strain(load: number) {
    if (this.severed || !this.spent) return
    this.fibre -= load
    if (this.fibre > 0) return
    this.severed = true
    const remnant = new Scrap(this)
    remnant.position.copy(this.knot)
    remnant.velocity.copy(this.joint.velocity).addScaledVector(shift.set(signed(), 1, signed()), 0.23)
    remnant.heat = this.embers
    this.scraps.push(remnant)
  }

  refresh() {
    this.axis.copy(this.localArm).applyQuaternion(this.rotation)
    this.tip.addVectors(this.position, this.axis)
    this.axis.normalize()
  }

  turn(dt: number) {
    const rate = this.angular.length()
    if (rate > 0.0001) {
      this.rotation
        .premultiply(spin.setFromAxisAngle(axis.copy(this.angular).divideScalar(rate), dt * rate))
        .normalize()
      this.angular.multiplyScalar(Math.exp(-dt * 1.33))
    }
    this.refresh()
  }

  roll(dt: number) {
    const y = this.axis.y
    const support = this.radius + Math.abs(y) * this.halfLength
    if (this.position.y >= support) return
    // An eccentric road impulse rotates the free end back down. Only snap
    // to the tangent when the remaining tilt is smaller than the paper lip.
    const hit = Math.max(0, -this.velocity.y)
    if (Math.abs(y) > 0.018) {
      axis.crossVectors(this.axis, up).multiplyScalar(-Math.sign(y))
      this.angular.addScaledVector(axis, Math.min(6, hit * 0.97 + 0.33))
      const q = Math.min(0.5, dt * (10 + 31 * Math.min(1, hit)))
      this.rotation.premultiply(spin.setFromAxisAngle(axis.normalize(), q * Math.asin(Math.abs(clamp(y)))))
    } else if (Math.abs(y) > 0) {
      axis.copy(this.axis).setY(0).normalize()
      this.rotation.premultiply(spin.setFromUnitVectors(this.axis, axis))
      this.angular.y *= 0.92
    }
    this.refresh()
    this.pavement(dt, this.radius + Math.abs(this.axis.y) * this.halfLength, 9.7)
    this.angular.multiplyScalar(Math.exp(-dt * (hit > 1 ? 2.2 : 15)))
    this.refresh()
  }
}

// Closest points on the two finite cylinder axes. Check the end caps too,
// including the nearly-parallel case. Friction with the road is solved later.
function collide(a: Link, b: Link) {
  const d = shift.subVectors(a.position, b.position)
  const contact = a.girth + b.girth
  const extent = a.core + b.core + contact
  if (d.lengthSq() > extent * extent) return
  const x = d.dot(a.axis),
    y = d.dot(b.axis),
    z = a.axis.dot(b.axis)
  let s = clamp((y * z - x) / (Math.max(1e-7, 1 - z * z) * a.core)) * a.core
  const t = clamp((y + s * z) / b.core) * b.core
  s = clamp((t * z - x) / a.core) * a.core
  d.addScaledVector(a.axis, s).addScaledVector(b.axis, -t)
  const dist = d.length()
  if (dist >= contact) return
  if (dist < 1e-6) d.set(1, 0, 0)
  else d.divideScalar(dist)
  const correction = (contact - dist) * 0.49
  a.position.addScaledVector(d, correction)
  b.position.addScaledVector(d, -correction)
  const inward = torque.subVectors(b.velocity, a.velocity).dot(d)
  if (inward > 0) {
    const impulse = inward * 0.59
    a.velocity.addScaledVector(d, impulse)
    b.velocity.addScaledVector(d, -impulse)
    a.angular.addScaledVector(cross.crossVectors(a.axis, d), (impulse * s) / (a.core * a.core))
    b.angular.addScaledVector(cross.crossVectors(b.axis, d), (-impulse * t) / (b.core * b.core))
  }
}

function tether(a: Particle, b: Particle, anchor: Vector3, length: number, weight: number) {
  const n = shift.subVectors(anchor, b.position)
  const dist = n.length()
  if (dist <= length) return 0
  n.divideScalar(dist)
  const shorten = (dist - length) * 0.86
  a.position.addScaledVector(n, -shorten * weight)
  b.position.addScaledVector(n, shorten * (1 - weight))
  const pull = Math.max(0, torque.subVectors(a.velocity, b.velocity).dot(n))
  a.velocity.addScaledVector(n, -pull * weight)
  b.velocity.addScaledVector(n, pull * (1 - weight))
  return pull
}

/** A free string with branches. Neighbouring point masses share tension
 * through unilateral length constraints. No spring is tied to world space. */
export class Garland {
  readonly units: Link[] = []
  readonly reports: number[] = []
  progress = 0
  front?: Link
  settled = false
  private remaining: number
  private readonly style: ChainStyle

  constructor(origin: Vector3, ports: readonly Vector3[], count: number, id = 'traca') {
    this.style = chainStyle(id)
    const anchors = (ports as ChainPorts).anchors
    this.remaining = count
    for (let i = 0; i < count; i++) {
      const side = i % 2 ? -1 : 1
      const centre =
        ports[i]?.clone() ??
        new Vector3(origin.x + (i / Math.max(1, count - 1) - 0.5) * 2.1, origin.y, origin.z + side * 0.165)
      // Non-rendering clients and tests can launch with just a centre list.
      const anchor = anchors?.[i] ?? {
        knot: centre.clone().add(new Vector3(0, 0, -side * 0.156)),
        tip: centre.clone().add(new Vector3(0, 0, -side * 0.087)),
        radius: 0.027,
      }
      this.units.push(new Link(centre, anchor, this.units[i - 1], i === count - 1, this.style))
    }
  }

  private pop(index: number) {
    const source = this.units[index]
    source.spent = true
    source.embers = 1
    this.remaining--
    this.reports.push(index)
    const { flecks, ripple, recoil, layout } = this.style
    for (let i = 0; i < flecks; i++) {
      const scrap = new Scrap(source)
      scrap.velocity.multiplyScalar(Math.sqrt(recoil))
      source.scraps.push(scrap)
    }
    for (const link of this.units) {
      const toKnot = shift.subVectors(link.knot, source.position)
      const falloff = source.pulse / (0.55 + (11 * toKnot.lengthSq()) / (ripple * ripple))
      if (falloff > 0.075) {
        toKnot.normalize().setY(0.71 + Math.random())
        link.joint.velocity.addScaledVector(toKnot, falloff * 2.7 * recoil)
        link.strain(falloff * 0.58)
      }
      if (link.spent) continue
      const push = shift.subVectors(link.position, source.position)
      const distance = push.length()
      if (distance > 0.86 * ripple) continue
      const strength = 1 / (1 + (11 * distance * distance) / (ripple * ripple))
      if (link.energized) link.response += strength * 0.61
      if (!link.detached && Math.random() < strength * (layout === 'pairs' ? 0.14 : 0.65)) link.detached = true
      push.normalize().multiplyScalar(0.91)
      push.x += signed() * 0.83
      push.z += signed() * 1.04
      push.y = 0.44 + Math.random() * 1.22
      const kick = recoil * strength * (link.detached ? 4 + Math.random() * 3.32 : 1.55)
      link.velocity.addScaledVector(push, kick).clampLength(0, 7.8)
      link.angular.addScaledVector(torque.set(signed(), signed(), signed()), kick * 5.7)
    }
  }

  private step(dt: number, wind: Vector3) {
    let received = 0
    this.front = undefined
    for (let i = this.units.length - 1; i >= 0; i--) {
      const u = this.units[i],
        previous = this.units[i - 1]
      // Energy propagates causally along the string, even when a branch
      // breaks away. Each pending report has an independent response.
      if (!u.energized && (!previous || previous.energized)) {
        const stretch = previous ? u.knot.distanceTo(previous.knot) : 0
        u.energy = Math.min(1, u.energy + (dt * u.coupling) / (1 + 0.53 * stretch))
        if (u.energy === 1) u.energized = true
      }
      received += u.energy
      u.joint.advance(dt, wind, 1.58)
      if (u.spent) {
        u.embers *= Math.exp(-dt * (3.6 + wind.length() * 0.14))
        u.strain(dt * 1.1 * u.embers)
        for (const scrap of u.scraps) scrap.update(dt, wind)
        continue
      }
      if (u.energized) {
        u.response += dt * u.gain
        if (!this.front || this.front.response < u.response) this.front = u
      }
      u.advance(dt, wind, 0.72)
      u.turn(dt)
    }
    this.progress = received / Math.max(1, this.units.length)
    for (let pass = 0; pass < 5; pass++) {
      for (let j = 0; j < this.units.length; j++) {
        const i = pass % 2 ? this.units.length - 1 - j : j
        const u = this.units[i]
        if (i > 0) {
          const prev = this.units[i - 1]
          if (!prev.severed) {
            const pull = tether(u.joint, prev.joint, u.knot, u.span, 0.5)
            if (pull > 0.13) prev.strain(0.094 * pull)
          }
        }
        if (u.spent) continue
        if (pass % 2 === 0)
          for (let k = i + 1; k < this.units.length; k++) {
            const other = this.units[k]
            if (!other.spent) collide(u, other)
          }
        u.refresh()
        if (!u.detached) {
          const force = tether(u, u.joint, u.tip, u.lead, 0.27)
          if (force > 0) {
            u.angular.addScaledVector(cross.crossVectors(u.axis, shift), -1.6 * force)
            if (force * force * 0.016 > u.tear) u.detached = true
          }
        }
      }
    }
    let resting = true
    for (let i = 0; i < this.units.length; i++) {
      const u = this.units[i]
      const contact = u.joint.pavement(dt, u.joint.radius, 31)
      if (!contact || u.joint.velocity.lengthSq() > 0.004 || u.scraps.some((s) => !s.asleep || s.heat > 0.008))
        resting = false
      if (u.spent) continue
      u.roll(dt)
      u.refresh()
      if (u.response >= 1) this.pop(i)
    }
    this.settled = resting && !this.remaining && !this.reports.length
  }

  update(dt: number, wind: Vector3) {
    this.reports.length = 0
    const n = Math.max(1, Math.ceil(dt * 180))
    for (let i = 0; i < n && !this.settled; i++) this.step(dt / n, wind)
  }
}

import { Quaternion, Vector3 } from 'three'

/** Poses are in world space, in shotPorts order. Rotation is the change
 * around each original port, so decorations can use the same rigid transform. */
export interface ChainUnit {
  position: Vector3
  rotation: Quaternion
  detached: boolean
  spent: boolean
  energized: boolean
  energy: number
}

class Link implements ChainUnit {
  position: Vector3
  rotation = new Quaternion()
  velocity = new Vector3()
  angular = new Vector3()
  detached = false
  spent = false
  energized = false
  energy = 0
  response = 0
  readonly coupling = 4.48 + Math.random() * 4.36
  readonly gain = 1.27 + Math.random() * 5.84
  slack = 0.036 + Math.random() * 0.044
  floor: number
  readonly axis = new Vector3(1, 0, 0)
  halfLength = 0.15

  constructor(readonly rest: Vector3) {
    this.position = rest.clone()
    this.floor = Math.max(0.018, rest.y)
  }
}

const signed = () => Math.random() * 2 - 1

/** A paper garland in game coordinates. Intact pieces slip within a short
 * tether. A shock can tear a piece away without erasing its local state. */
export class Garland {
  readonly units: Link[]
  readonly reports: number[] = []
  progress = 0
  front?: Link
  private delta = new Vector3()
  private turn = new Quaternion()
  private projection = new Vector3()
  private axis = new Vector3()

  constructor(origin: Vector3, ports: readonly Vector3[], count: number) {
    this.units = Array.from({ length: count }, (_, i) => {
      const centre =
        ports[i]?.clone() ??
        new Vector3(
          origin.x + (i / Math.max(1, count - 1) - 0.5) * 1.24,
          origin.y,
          origin.z + (i % 2 ? -0.15 : 0.15),
        )
      return new Link(centre)
    })
    // Infer a body's resting axis from its opposite port and the centreline.
    // This also works for a garland placed at a different world bearing.
    this.units.forEach((unit, i) => {
      const opposite = this.units[i ^ 1]
      const along = this.units[i + 2] ?? this.units[i - 2]
      if (!opposite || !along) return
      const d = unit.axis.subVectors(opposite.rest, unit.rest)
      unit.halfLength = d.length() * 0.547
      d.normalize().multiplyScalar(0.85)
      const spine = this.delta.subVectors(along.rest, unit.rest).normalize()
      d.addScaledVector(spine, this.units[i + 2] ? -0.52 : 0.52).normalize()
    })
  }

  private pop(index: number) {
    const source = this.units[index]
    source.spent = true
    this.reports.push(index)
    for (let i = 0; i < this.units.length; i++) {
      const link = this.units[i]
      if (link.spent) continue
      const push = this.delta.subVectors(link.position, source.position)
      const distance = push.length()
      if (distance > 0.72) continue
      const strength = 1 / (1 + 16 * distance * distance)
      // The pulse can accelerate another active node, never skip directly
      // over a missing section of the signal. The visible paper may move
      // independently of the abstract path through the original links.
      if (link.energized) link.response += strength * 0.59
      // Loose paper can be caught by another shock before hitting the road.
      if (!link.detached && Math.random() < strength * 0.51) link.detached = true
      push.normalize().multiplyScalar(0.79)
      push.x += signed() * 0.94
      push.y = 0.4 + Math.random() * 0.87
      push.z += signed() * 1.09
      const impulse = strength * (link.detached ? 3.6 + Math.random() * 3.2 : 1.26)
      link.velocity.addScaledVector(push, impulse).clampLength(0, 7.8)
      link.angular.set(signed(), signed(), signed()).multiplyScalar(impulse * 5.2)
    }
  }

  update(dt: number, wind: Vector3) {
    this.reports.length = 0
    this.front = undefined
    let received = 0
    // Walk backward so incoming energy always uses the previous substep.
    // The logical garland transfers a signal from node to node. Each local
    // body reacts independently, even if a neighbour has already overtaken it.
    for (let i = this.units.length - 1; i >= 0; i--) {
      const link = this.units[i]
      const prev = this.units[i - 1]
      if (!link.energized && (!prev || prev.energized)) {
        const stretch = prev ? prev.position.distanceTo(link.position) : 0
        const contact = 1 / (1 + 0.38 * Math.min(0.94, stretch))
        link.energy = Math.min(1, link.energy + dt * link.coupling * contact)
        if (link.energy === 1) link.energized = true
      }
      received += link.energy
      if (link.spent) continue
      if (link.energized) {
        link.response += dt * link.gain
        if (!this.front || this.front.response < link.response) this.front = link
      }
      const { velocity, position, angular } = link
      const drag = 1 - Math.exp(-dt * 0.94)
      velocity.lerp(wind, drag)
      velocity.y -= 9.81 * dt
      position.addScaledVector(velocity, dt)
      if (!link.detached) {
        const d = this.delta.subVectors(position, link.rest)
        const distance = d.length()
        if (distance > link.slack) {
          d.divideScalar(distance)
          position.addScaledVector(d, link.slack - distance)
          velocity.addScaledVector(d, -Math.max(0, velocity.dot(d)) * 1.23)
        }
        velocity.addScaledVector(d.subVectors(link.rest, position), dt * 146)
        angular.multiplyScalar(Math.exp(-dt * 8))
      }
      const dir = this.axis.copy(link.axis).applyQuaternion(link.rotation)
      const base = link.detached ? Math.min(link.floor, 0.27 * link.halfLength) : link.floor
      const support = base + Math.abs(dir.y) * link.halfLength
      if (position.y <= support) {
        // Transfer angular momentum to the road. Loose links roll toward
        // their long side instead of balancing on one end or sinking.
        this.projection.copy(dir).setY(0).normalize()
        if (this.projection.lengthSq() > 0.5) {
          this.turn.setFromUnitVectors(dir, this.projection)
          link.rotation.premultiply(this.turn)
          position.y = base
        } else position.y = support
        velocity.y = velocity.y < -1.02 ? -velocity.y * 0.32 : 0
        const friction = Math.exp(-dt * 16)
        velocity.x *= friction
        velocity.z *= friction
        angular.multiplyScalar(friction)
      }
      if (Math.abs(position.x) > 6.78) {
        position.x = Math.sign(position.x) * 6.78
        velocity.x *= -0.32
      }
      const rate = angular.length()
      if (rate > 0.0001) {
        this.axis.copy(angular).divideScalar(rate)
        link.rotation.premultiply(this.turn.setFromAxisAngle(this.axis, dt * rate)).normalize()
      }
    }
    for (let i = 0; i < this.units.length; i++) {
      const link = this.units[i]
      if (!link.spent && link.response >= 1) this.pop(i)
    }
    this.progress = received / this.units.length
  }
}

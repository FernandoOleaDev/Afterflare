import { Vector3, Quaternion, MathUtils } from 'three'

const { clamp } = MathUtils
const up = new Vector3(0, 1, 0)
const ab = new Vector3(),
  cd = new Vector3(),
  r = new Vector3(),
  normal = new Vector3()
const tangent = new Vector3(),
  delta = new Vector3(),
  relative = new Vector3()

// Two endpoint masses constrain the axis of a capsule. Contact impulses
// use their barycentric weights so an off-centre landing changes spin.
class End {
  position = new Vector3()
  velocity = new Vector3()
  advance(h: number, wind: Vector3) {
    relative.copy(wind).sub(this.velocity)
    this.velocity.addScaledVector(relative, h * (0.18 + 0.013 * relative.length()))
    this.velocity.y -= 9.81 * h
    this.position.addScaledVector(this.velocity, h)
  }
  floor(r: number, h: number, round: boolean, worldX: number) {
    const v = this.velocity,
      p = this.position
    if (Math.abs(p.x + worldX) > 6.86 - r) {
      p.x = Math.sign(p.x + worldX) * (6.86 - r) - worldX
      v.x *= -0.23
    }
    if (p.y > r) return 0
    p.y = r
    const impact = Math.max(0, -v.y)
    v.y = impact > 0.45 ? impact * (round ? 0.47 : 0.207) : Math.max(0, v.y)
    // Static friction cancels the last fraction of a slide.
    const s = Math.hypot(v.x, v.z)
    const f = Math.max(0, 1 - ((round ? 0.42 : 2.73) * h + (round ? 0.41 : 0.66) * impact) / Math.max(0.00001, s))
    v.x *= f
    v.z *= f
    return impact
  }
}
export class Toss {
  readonly a = new End()
  readonly b = new End()
  readonly axis = new Vector3()
  readonly center = new Vector3()
  readonly rotation = new Quaternion()
  readonly roll = new Quaternion()
  readonly round: boolean
  worldX = 0
  spent = false
  impact = 0
  constructor(
    public radius: number,
    public length: number,
  ) {
    this.round = length < 0.001
  }
  start(at: Vector3, dir: Vector3, velocity: Vector3, spin: Vector3) {
    this.spent = false
    this.roll.identity()
    this.axis.copy(dir).normalize()
    for (const end of [this.a, this.b]) {
      const f = end === this.a ? -0.5 : 0.5
      delta.copy(this.axis).multiplyScalar(f * this.length)
      end.position.copy(at).add(delta)
      end.velocity.crossVectors(spin, delta).add(velocity)
    }
    this.pose()
  }
  private pose() {
    this.center.lerpVectors(this.a.position, this.b.position, 0.5)
    this.rotation.setFromUnitVectors(up, this.axis).multiply(this.roll)
  }
  advance(dt: number, wind: Vector3) {
    this.a.advance(dt, wind)
    this.b.advance(dt, wind)
  }
  constrain(h: number, first: boolean) {
    delta.subVectors(this.b.position, this.a.position)
    const size = delta.length()
    if (this.round) {
      this.a.position.lerp(this.b.position, 0.5)
      this.b.position.copy(this.a.position)
      this.a.velocity.lerp(this.b.velocity, 0.5)
      this.b.velocity.copy(this.a.velocity)
      if (first && this.a.position.y <= this.radius + 0.001) {
        const { x, z } = this.a.velocity
        normal.set(z, 0, -x)
        const speed = normal.length()
        if (speed > 0.0001)
          this.roll.premultiply(q.setFromAxisAngle(normal.normalize(), (speed * h) / this.radius)).normalize()
      }
    } else if (size > 0.000001) {
      this.axis.copy(delta).multiplyScalar(1 / size)
      const error = (size - this.length) * 0.5
      const vn = relative.subVectors(this.b.velocity, this.a.velocity).dot(this.axis) * 0.5
      this.a.position.addScaledVector(this.axis, error)
      this.b.position.addScaledVector(this.axis, -error)
      this.a.velocity.addScaledVector(this.axis, vn)
      this.b.velocity.addScaledVector(this.axis, -vn)
    }
    const hit = Math.max(
      this.a.floor(this.radius, first ? h : 0, this.round, this.worldX),
      this.b.floor(this.radius, first ? h : 0, this.round, this.worldX),
    )
    this.impact = Math.max(hit, this.impact)
    this.pose()
  }
  // An impulse at one end turns a remaining loose piece. The dimensions
  // are purely visual and independent of the product description.
  scatter(origin: Vector3) {
    for (const end of [this.a, this.b]) {
      const d = delta.subVectors(end.position, origin)
      const reach = Math.max(0, 1 - d.length() / 0.54)
      if (reach <= 0) continue
      d.y = Math.max(0.045, d.y + 0.065)
      end.velocity.addScaledVector(d.normalize(), reach * reach * (1.5 + Math.random() * 0.91))
    }
  }
  collide(other: Toss) {
    const a = this.a.position,
      b = this.b.position,
      c = other.a.position,
      d = other.b.position
    ab.subVectors(b, a)
    cd.subVectors(d, c)
    r.subVectors(a, c)
    const A = ab.lengthSq(),
      B = ab.dot(cd),
      C = cd.lengthSq(),
      D = ab.dot(r),
      E = cd.dot(r)
    const det = A * C - B * B
    let s = det > 1e-12 ? clamp((B * E - C * D) / det, 0, 1) : 0
    const t = C > 1e-9 ? clamp((B * s + E) / C, 0, 1) : 0.5
    s = A > 1e-9 ? clamp((B * t - D) / A, 0, 1) : 0.5
    normal.copy(r).addScaledVector(ab, s).addScaledVector(cd, -t)
    const contact = this.radius + other.radius
    if (normal.lengthSq() >= contact * contact) return
    const dist = normal.length()
    if (dist < 1e-7) normal.set(1, 0, 0)
    else normal.divideScalar(dist)
    const inverse = 1 / ((1 - s) ** 2 + s * s + (1 - t) ** 2 + t * t)
    const correct = (contact - dist) * inverse * 0.88
    relative
      .lerpVectors(this.a.velocity, this.b.velocity, s)
      .sub(tangent.lerpVectors(other.a.velocity, other.b.velocity, t))
    const speed = relative.dot(normal)
    const strength = -Math.min(0, speed) * (speed < -0.6 ? 1.32 : 1) * inverse
    tangent
      .copy(relative)
      .addScaledVector(normal, -speed)
      .multiplyScalar(-inverse * 0.31)
      .clampLength(0, strength * 0.46)
    delta.copy(normal).multiplyScalar(strength).add(tangent)
    this.a.position.addScaledVector(normal, correct * (1 - s))
    this.b.position.addScaledVector(normal, correct * s)
    other.a.position.addScaledVector(normal, -correct * (1 - t))
    other.b.position.addScaledVector(normal, -correct * t)
    this.a.velocity.addScaledVector(delta, 1 - s)
    this.b.velocity.addScaledVector(delta, s)
    other.a.velocity.addScaledVector(delta, t - 1)
    other.b.velocity.addScaledVector(delta, -t)
  }
}
const q = new Quaternion()
export function advanceGroup(bodies: readonly Toss[], dt: number, wind: Vector3) {
  const n = Math.max(1, Math.ceil(dt * 180)),
    h = dt / n
  for (const body of bodies) body.impact = 0
  for (let j = 0; j < n; j++) {
    for (const body of bodies) if (!body.spent) body.advance(h, wind)
    for (let k = 0; k < 5; k++) {
      for (let i = 0; i < bodies.length; i++) {
        const a = bodies[i]
        if (a.spent) continue
        for (let index = 0; index < i; index++) if (!bodies[index].spent) a.collide(bodies[index])
      }
      for (const body of bodies) if (!body.spent) body.constrain(h, k === 0)
    }
  }
}

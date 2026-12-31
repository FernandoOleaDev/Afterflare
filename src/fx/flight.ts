import { Euler, MathUtils, Quaternion, Vector3 } from 'three'
import type { Product } from '../catalog'
import { showProgram, showShot } from '../shows'

const { smoothstep, lerp } = MathUtils
const random = (a: number, b: number) => lerp(a, b, Math.random())
const turn = Math.PI * 2

// Fictional scene coordinates. The score selects the character of a launch,
// never a sequence of world positions. Each moving body then evolves in the air.
export function score(p: Product) {
  const program = showProgram(p)
  if (program) {
    // Stretch the whole score together when the requested duration changes,
    // preserving chords and pauses and keeping the last cue within the run.
    const stretch = p.duration / program.duration
    return program.shots.map((shot) => shot.at * stretch)
  }
  const starts = [0]
  if (p.shots === 1 || p.kind === 'chain') return starts
  if (p.id.startsWith('revelacion-')) {
    // A single volley. All ports are retained; a slight irregular onset
    // spreads the impulse across a few frames without stretching the fan.
    for (let i = 1; i < p.shots; i++) starts.push(starts[i - 1] + random(0.001, 0.006))
    return starts
  }
  let sum = 0
  for (let i = 1; i < p.shots; i++) {
    const finale = smoothstep(i / p.shots, 0.72, 1)
    let beat = 1
    if (p.kind === 'cake') {
      if (p.id === 'bogota') beat = i % 8 === 0 ? 1.68 : i % 4 === 3 ? 0.57 : 1
      if (p.id === 'plata') beat = i % 3 === 0 ? 1.5 : 0.71
      if (p.id === 'jamaica') beat = i % 5 === 0 ? 1.48 : 0.92
      if (p.id === 'misiles') beat = i % 9 === 0 ? 2.54 : i % 2 === 1 ? 0.71 : 1.07
      if (p.id === 'fantasy') beat = i % 6 === 0 ? 2.8 : 0.69
      if (p.id === 'joy') beat = i % 4 === 0 ? 1.52 : 1
      if (p.id === 'manila') beat = i % 9 === 0 ? 2.1 : i % 3 === 0 ? 1.36 : 0.77
      if (p.id === 'taj-mahal' || p.id === 'formentera') beat = i % 5 === 0 ? 1.71 : 0.8
      if (p.id === 'acropolis' || p.id === 'giza') beat = i % 2 === 0 ? 1.31 : 0.68
      beat *= random(0.86, 1.15) * (1 - finale * 0.38)
    } else beat = random(0.91, 1.09)
    sum += beat
    starts.push(sum)
  }
  const span = p.duration * (1 - 1 / p.shots)
  return starts.map((s) => (span * s) / sum)
}

type Motion = { x: number; y: number; z: number; vx: number; vy: number; vz: number }

export class Flight {
  duration: number
  readonly scale: number
  readonly phase = Math.random() * turn
  private readonly drive: number
  private readonly lift: number
  private readonly coast: number
  private readonly leanX: number
  private readonly leanZ: number
  private readonly flutter: number
  private readonly spin = random(8.7, 12.6)
  private readonly drag = random(0.0039, 0.0052)
  readonly velocity = new Vector3()

  constructor(p: Product, index: number, phase: number) {
    const solo = p.kind === 'rocket'
    const roman = p.kind === 'roman'
    const cue = showShot(p, index)
    const high = p.power + random(-0.109, 0.095)
    const lane = 1 - Math.abs((index % 8) - 4) * 0.5
    const curtain = p.id.startsWith('revelacion-')
    const fan = curtain
      ? ((index % 5) - 2) * 0.94
      : p.id === 'fantasy'
        ? ((index % 6) - 2.5) * 0.49
        : p.id === 'manila'
          ? (index % 3) - 1
          : p.id === 'formentera' || p.id === 'taj-mahal'
            ? 0.61 * ((index % 5) - 2)
            : p.id === 'misiles'
              ? ((index % 9) - 4) * 0.21
              : p.id === 'bogota'
                ? lane
                : p.id === 'plata'
                  ? (index % 3) - 1
                  : Math.sin(index * 2.25 + phase)
    const bias = p.id === 'petra' ? 0.46 : p.id === 'bogota' ? 1.33 : 1
    this.coast = cue
      ? random(8.22, 8.98)
      : solo
        ? random(6.7, 12.9)
        : roman
          ? random(4.1, 7.36)
          : random(6.27, 11.6)
    this.drive = solo ? random(0.81, 0.94) : 0
    // Give the larger virtual rockets a taller arc. The drag, coast and
    // opening still use the integrated state, including crosswind.
    const highArc = solo ? smoothstep(p.power, 0.8, 1.08) : 0
    this.lift = solo ? (55.8 * (0.47 + 0.53 * high) + random(7.5, 11)) * (1 + 0.42 * highArc) : 0
    this.leanX = random(-0.103, 0.103)
    this.leanZ = random(-0.128, 0.06)
    this.flutter = p.id === 'carcajada' ? 32 : p.id === 'roncador' ? 14 : random(1.28, 4.4)
    this.scale = (solo ? 2.14 : roman ? 1.49 : cue ? 1.86 * cue.size : 1.97) * random(0.94, 1.08)
    // A stick rocket rests on its support until the rising jet lifts it.
    // Only the projectiles in a volley start with a departure velocity.
    if (cue) {
      // The low voices need more lateral speed to cover a similar arc on
      // screen before they open. A small coherent sway preserves symmetry
      // within a chord; individual drag and flutter introduce variation.
      const { lane, tier, depth, at } = cue
      this.velocity.set(
        lane * (18.9 - 4.1 * tier) + 0.46 * Math.sin(phase + at) + random(-0.3, 0.3),
        23 + 12 * tier + random(-0.38, 0.38),
        -4 + 3.4 * tier + 2.25 * depth + random(-0.58, 0.58),
      )
    } else if (!solo) {
      this.velocity.set(
        fan * bias * (roman ? 3.4 : 5.35) + random(-1.36, 1.36),
        (roman ? 24.7 : p.id === 'misiles' ? 30.5 : 34.1) * (0.71 + high * 0.29) * random(0.91, 1.09) -
          Math.abs(fan) * 1.35,
        curtain ? (Math.floor(index / 5) - 2) * 1.76 + random(-0.52, 0.52) : random(-3.76, 2.1),
      )
    }
    // Only the still-air preview and the UI need an estimate. Forecast the
    // same state transition without consuming random numbers or driving play.
    this.duration = 0
    if (solo) {
      const initial = this.velocity.clone()
      const still = new Vector3()
      const probe = { x: 0, y: 0, z: 0, vx: initial.x, vy: initial.y, vz: initial.z }
      for (let i = 1; i <= 480; i++) {
        if (this.update(probe, i / 60, 1 / 60, still)) break
      }
      this.velocity.copy(initial)
    }
  }

  // Shared dimensionless source for acceleration, moving audio and the
  // thermal wake. Once the source fades the body continues to coast.
  output(time: number) {
    return this.drive ? smoothstep(time, 0, 0.126) * (1 - smoothstep(time, this.drive * 0.74, this.drive)) : 0
  }
  update(jet: Motion, time: number, dt: number, wind: Vector3) {
    const v = this.velocity
    const speed = v.distanceTo(wind)
    const a = this.phase + time * this.spin + 0.56 * Math.sin(time * 4.83 + this.phase)
    const drive = this.lift * this.output(time - dt * 0.5)
    if (this.drive && !v.y && drive <= 9.81 && time < this.drive * 0.5) return false
    const flutter = this.flutter * Math.min(1, speed / 24) * (this.drive ? 1 : 0.36)
    const drag = 1 - Math.exp(-(0.049 + this.drag * speed) * dt)
    v.lerp(wind, drag)
    const free = this.drive ? smoothstep(v.y, 0, 2.38) ** (dt * 60) : 1
    v.x += (this.leanX * drive + flutter * Math.cos(a)) * dt
    v.y += (drive - 9.81) * dt
    v.z += (this.leanZ * drive + flutter * Math.sin(a)) * dt
    v.x *= free
    v.z *= free
    jet.x += (jet.vx + v.x) * dt * 0.5
    jet.y += (jet.vy + v.y) * dt * 0.5
    jet.z += (jet.vz + v.z) * dt * 0.5
    jet.vx = v.x
    jet.vy = v.y
    jet.vz = v.z
    // The change from fast ascent into the slower coast opens the crown.
    // Drag, baseline velocity and the actual wind can shift that instant.
    const open = time >= this.drive && v.y <= this.coast
    if (open) this.duration = time
    return open
  }
}

const flat = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -Math.PI / 2)
const normal = new Vector3(0, 1, 0)

/** Wing and disc motion share the same contact plane. Only the wings can
 * lift. Their attitude follows damped torques until free fall and impact. */
export class Rotor {
  readonly position: Vector3
  readonly velocity = new Vector3()
  readonly rotation = new Quaternion()
  readonly ground: boolean
  private readonly yaw = new Quaternion()
  private readonly level = new Quaternion()
  private readonly attitude = new Euler()
  private readonly speed = random(53, 78)
  private readonly wobble = random(0.86, 1.23)
  private readonly heading = Math.random() * turn
  private reserve: number
  private readonly support: number
  private readonly up: number
  private readonly rollSpeed = random(4.8, 8.7)
  private readonly sense = Math.random() < 0.5 ? -1 : 1
  private tx = 0
  private tz = 0
  private dx = 0
  private dz = 0
  private roll = 0
  private skid = 0
  private lifted = false
  rpm = 0
  get signedRate() {
    return this.rpm * this.sense
  }
  angle = 0
  landed = false

  constructor(p: Product, origin: Vector3) {
    this.position = origin.clone()
    this.support = origin.y
    this.ground = p.id === 'ojos-locos'
    this.reserve = p.duration * random(0.595, 0.706)
    this.up = (p.id === 'ovni' ? 16.65 : p.id === 'abejas' ? 20.7 : 19.8) * random(0.91, 1.08)
  }

  update(t: number, dt: number, wind: Vector3) {
    const { velocity: v, position: r } = this
    const pulse = this.heading + this.wobble * t * 5.31
    const load = this.rpm / this.speed
    this.reserve -= dt * (0.63 + 0.37 * load * load)
    const thrust = this.ground ? 1 : smoothstep(this.reserve, 0, 0.29)
    const target = this.speed * thrust * (1 + 0.042 * Math.sin(pulse * 3.2))
    this.rpm += (target - this.rpm) * (1 - Math.exp(-dt * (thrust > 0.5 ? 5 : 1.76)))
    this.angle += this.signedRate * dt
    if (this.ground) {
      this.skid += dt * (2.37 + 3.6 * Math.cos(pulse))
      const speed = (this.rpm / this.speed) * (1.2 + 0.72 * Math.sin(pulse))
      const a = this.skid + this.heading + Math.sin(this.angle * 0.19) * 0.88
      v.x += (speed * Math.cos(a) + 0.043 * wind.x - v.x) * dt * 6.1
      v.z += (speed * Math.sin(a) + 0.043 * wind.z - v.z) * dt * 6.1
    } else {
      const lift = this.up * (this.rpm / this.speed) ** 2
      const x = 0.23 * Math.cos(pulse) + 0.14 * Math.sin(this.angle * 0.2) + 0.092 * Math.cos(this.heading)
      const z = 0.19 * Math.sin(pulse) + 0.16 * Math.cos(this.angle * 0.173) - 0.096
      this.dx += ((x - this.tx) * 111 - this.dx * 8.1) * dt
      this.dz += ((z - this.tz) * 111 - this.dz * 8.1) * dt
      this.tx += this.dx * dt
      this.tz += this.dz * dt
      const drag = 1 - Math.exp(-dt * (0.46 + 0.024 * v.distanceTo(wind)))
      v.x += (wind.x - v.x) * drag + lift * Math.sin(this.tx) * dt
      v.z += (wind.z - v.z) * drag + lift * Math.sin(this.tz) * dt
      v.y += (lift * Math.cos(this.tx) * Math.cos(this.tz) - 9.81 - 0.021 * v.y * Math.abs(v.y)) * dt
      if (v.y > 0.1) this.lifted = true
      this.roll += dt * this.rollSpeed * smoothstep(-v.y, 0.3, 5)
    }
    r.addScaledVector(v, dt)
    if (r.y <= this.support) {
      r.y = this.support
      if (this.lifted) this.landed = true
      v.y = 0
    }
    if (Math.abs(r.x) > 6.65) {
      r.x = Math.sign(r.x) * 6.65
      v.x *= -0.5
    }
    const contact = smoothstep(r.y - this.support, 0, 0.21)
    this.attitude.set(this.tz + this.roll, 0, -this.tx - this.roll * 0.64)
    this.level.copy(this.yaw.setFromAxisAngle(normal, this.angle)).multiply(flat)
    this.rotation
      .setFromEuler(this.attitude)
      .multiply(this.level)
      .slerp(this.level, 1 - contact)
  }
}

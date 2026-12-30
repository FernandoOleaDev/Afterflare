import { Color, Matrix4, Quaternion, Scene, Vector3 } from 'three'
import { Flight, Rotor, score } from './fx/flight'
import { Exhaust } from './fx/motor'
import { Garland, type ChainUnit } from './fx/chain'
import type { Product } from './catalog'
import { ParticleRenderer, type RGB } from './fx/render'

const TAU = Math.PI * 2
const up = new Vector3(0, 1, 0)
const gold: RGB = [1, 0.61, 0.225]
const champagne: RGB = [1, 0.795, 0.49]
const white: RGB = [1, 0.965, 0.855]
const neutral: RGB = [1, 1, 1]
const rose: RGB = [1, 0.28, 0.4]
const silver: RGB = [0.81, 0.91, 1]
const rand = (low: number, high: number) => low + Math.random() * (high - low)
const unit = () => rand(-1, 1)
const clamp = (n: number) => Math.min(1, Math.max(0, n))
const palette = (hex: string): RGB => {
  const c = new Color(hex).convertLinearToSRGB()
  return [c.r, c.g, c.b]
}

type Sound = (event: string, position: Vector3, gain: number, wrap?: string) => void
type Job = {
  p: Product
  origin: Vector3
  ports: Vector3[]
  colors: RGB[]
  time: number
  shot: number
  nextSound: number
  nextLight: number
  bank: number
  phase: number
  starts: number[]
  chain?: Garland
  rotor?: Rotor
  flight?: Flight
}
type Shell = {
  p: Product
  colors: RGB[]
  index: number
  age: number
  flight: Flight
  jet: Ember
  nextSmoke: number
  motor?: Exhaust
}
type Cloud = {
  x: number
  y: number
  z: number
  vx: number
  vy: number
  vz: number
  age: number
  life: number
  seed: number
  radius: number
  growth: number
  opacity: number
  tint: RGB
  spin: number
}
type Flash = {
  position: Vector3
  radius: number
  tint: RGB
  power: number
  age: number
  life: number
}
type Knot = { x: number; y: number; z: number; age: number; noise: number; windX: number; windZ: number }

class Ember {
  age = 0
  seed = Math.random() * 200
  trail = 0
  tail = gold
  fade?: RGB
  history: Knot[] = []
  nextKnot = 0
  // Grains shed heat and split earlier than the heavier coloured stars.
  grain = false
  blink = false
  split = false
  whiteFlick = false
  fork = false
  wake = false
  spin = 0
  aerial = false
  glow = 0
  bounce = false
  fixed = false
  intensity = 1
  constructor(
    public x: number,
    public y: number,
    public z: number,
    public vx: number,
    public vy: number,
    public vz: number,
    public color: RGB,
    public life: number,
    public width: number,
    public drag: number,
    public gravity: number,
  ) {}
}

/**
 * Decorative dynamics in scene units. Updates are substepped so launch timing,
 * secondary bursts and wind remain stable even when the display drops frames.
 * A single renderer owns the shared buffers for all concurrent launches.
 */
export class Fireworks {
  /** Optional world volume. Unclaimed clouds stay with the particle renderer. */
  volume?: {
    inject: (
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
      trail?: number,
    ) => boolean
  }
  onPort?: (i: number, site: Vector3) => void
  rodFront?: (pin: number) => number
  rodSite?: (pin: number, fraction: number, out: Vector3) => Vector3
  readonly rotorOutlets: Vector3[] = []
  readonly exhaust = new Vector3()
  private readonly spinningJet = new Vector3()
  chain: readonly ChainUnit[] = []
  private tracked?: Job
  private facing = new Vector3()
  readonly emitterRotation = new Quaternion()
  // Camera and material clocks refer to the current launch only. Older
  // sparks and clouds may continue to move independently.
  duration = 0
  elapsed = 0
  get motorOutput() {
    return this.inFlight && this.tracked?.flight ? this.tracked.flight.output(this.elapsed) : 0
  }
  get flightTime() {
    return this.tracked?.flight?.duration ?? 0
  }
  get previewTime() {
    return this.flightTime + 0.84
  }
  get flyingWing() {
    return this.tracked?.rotor?.ground === false
  }
  get altitude() {
    if (this.tracked?.rotor) return this.emitter.y
    return this.shells.reduce((height, shell) => Math.max(height, shell.jet.y), 0)
  }
  get sequenceHeight() {
    const p = this.tracked?.p
    return p?.id === 'amazon' || p?.id === 'rafaga' ? 25 : p?.kind === 'roman' ? 19 : 34
  }
  get progress() {
    const job = this.tracked
    if (!job) return 0
    if (job.chain) return job.chain.progress
    if (job.flight) return clamp(this.elapsed / job.flight.duration)
    if (job.starts.length === 1) return clamp(this.elapsed / job.p.duration)
    // Keep the material front aligned with irregularly spaced reports.
    const last = Math.max(0, job.shot - 1)
    const start = job.starts[last]
    const end = job.starts[last + 1] ?? job.p.duration
    return (last + clamp((this.elapsed - start) / (end - start))) / job.starts.length
  }
  // Moving product pose for the launch model. Effects and geometry share one path.
  emitter = new Vector3()
  readonly crownCenter = new Vector3()
  crownRadius = 0
  emitterAngle = 0
  inFlight = false
  get flashRadius() {
    return this.lightRange / 0.73
  }
  flash = 0
  flashColor = new Color()
  flashPosition = new Vector3()
  private jobs: Job[] = []
  private shells: Shell[] = []
  private embers: Ember[] = []
  // Long finales record tens of thousands of trail samples. Reuse them
  // between stars rather than asking the garbage collector to chase each knot.
  private knots: Knot[] = []
  private fog: Cloud[] = []
  private lights: Flash[] = []
  private particles: ParticleRenderer
  private sound: Sound
  private soundPoint = new Vector3()
  private phase = 0
  private nextFlick = 0
  private day = false
  private windPathX = 0
  private windPathZ = 0
  private lightTint: RGB = white
  private lightRange = 1

  constructor(scene: Scene, onSound: Sound) {
    this.particles = new ParticleRenderer(scene)
    this.sound = onSound
  }

  get active() {
    return !!(
      this.jobs.length ||
      this.shells.length ||
      this.embers.length ||
      this.fog.length ||
      this.lights.length
    )
  }

  fire(p: Product, origin: Vector3, ports: Vector3[] = []) {
    const flight = p.kind === 'rocket' ? new Flight(p, 0, 0) : undefined
    const rotor = p.kind === 'spinner' ? new Rotor(p, origin) : undefined
    const chain = p.kind === 'chain' ? new Garland(origin, ports, p.shots, p.id) : undefined
    this.chain = chain?.units ?? []
    this.elapsed = 0
    this.emitter.copy(origin)
    this.exhaust.copy(origin)
    this.crownCenter.copy(origin)
    this.crownRadius = 0
    this.emitterRotation.identity()
    this.inFlight = !!flight || !!rotor
    this.tracked = {
      p,
      origin: origin.clone(),
      ports,
      colors: p.colors.length ? p.colors.map(palette) : [gold],
      time: 0,
      shot: 0,
      nextSound: 0,
      nextLight: 0,
      bank: 0,
      phase: Math.random() * TAU,
      starts: score(p),
      chain,
      rotor,
      flight,
    }
    const extension =
      p.kind === 'cake'
        ? p.id === 'amazon'
          ? 1.94
          : 4.12
        : p.kind === 'roman'
          ? 2.26
          : rotor && !rotor.ground
            ? 4.38
            : 0.78
    this.duration = flight
      ? flight.duration + (p.pattern === 'willow' ? 4.51 : 3.32)
      : p.kind === 'cracker'
        ? 1.3
        : p.duration + extension
    this.jobs.push(this.tracked)
  }

  private release(e: Ember) {
    if (!e.history.length) return
    for (const k of e.history) this.knots.push(k)
    e.history.length = 0
  }

  clear() {
    for (const e of this.embers) this.release(e)
    this.jobs.length = this.shells.length = this.embers.length = this.fog.length = this.lights.length = 0
    this.tracked = undefined
    this.chain = []
    this.elapsed = this.duration = 0
    this.inFlight = false
    this.crownRadius = 0
    this.windPathX = this.windPathZ = 0
    this.flash = this.phase = this.nextFlick = 0
    this.flashColor.setRGB(1, 1, 1)
    this.flashPosition.set(0, 0, 0)
    this.particles.clear()
  }

  dispose() {
    this.clear()
    this.knots.length = 0
    this.particles.dispose()
  }

  update(dt: number, wind: Vector3, day: boolean) {
    if (!Number.isFinite(dt)) return
    this.day = day
    const steps = Math.max(1, Math.ceil(Math.min(30, Math.max(dt, 0)) * 60))
    const h = Math.min(30, Math.max(dt, 0)) / steps
    for (let i = 0; i < steps; i++) {
      if (!this.active) {
        if (this.tracked) this.elapsed += h * (steps - i)
        break
      }
      this.step(h, wind)
    }
    this.draw()
  }

  private audio(name: string, x: number, y: number, z: number, gain: number) {
    this.sound(name, this.soundPoint.set(x, y, z).clone(), gain)
  }

  private light(x: number, y: number, z: number, radius: number, tint: RGB, power: number, life: number) {
    this.lights.push({ position: new Vector3(x, y, z), radius, tint, power, age: 0, life })
  }

  private view = new Vector3(0, 0, -1)
  setView(direction: Vector3) {
    this.view.copy(direction)
  }

  // Sub-centimetre chaff, tiny hot ejecta and smoke emitted exactly at the
  // changing surface of the fuse. These enter the same integrator as the sparks.
  smoulder(at: Vector3, dt: number, energy: number, lit: boolean, direction?: Vector3) {
    const { x, y, z } = at
    const count = Math.floor(dt * energy * (direction ? 555 : 725) + Math.random())
    // The fibres shed along the local cord. Gravity takes over immediately
    // and buoyancy lifts the smoke once it leaves the burning end.
    const first = this.embers.length
    if (lit && count > 0) this.specks(x, y, z, count, rand(0.48, 1.69), gold, 0.00039, 0.185, true)
    if (direction)
      for (let j = first; j < this.embers.length; j++) {
        const s = this.embers[j]
        const e = rand(0.24, 1.04)
        s.vx = s.vx * 0.57 + e * direction.x
        s.vy = (s.vy - 0.4) * 0.68 + e * direction.y
        s.vz = s.vz * 0.57 + e * direction.z
        s.life *= 0.84
      }
    if (lit) this.light(x, y, z, 0.092 * energy, champagne, rand(0.4, 0.63) * energy, 0.049)
    if (dt > 0 && energy > 0)
      this.cloud(
        x,
        y,
        z,
        unit() * 0.042 + (direction?.x ?? 0) * 0.24,
        direction ? 0.08 + direction.y * 0.19 : 0.28 + 0.14 * energy,
        unit() * 0.042 + (direction?.z ?? 0) * 0.24,
        direction ? 0.008 : lit ? 0.012 : 0.017,
        0.083,
        1.42,
        (direction ? 19 : lit ? 9.8 : 3.3) * dt * energy,
        [0.84, 0.85, 0.89],
      )
  }
  granules(at: Vector3, dt: number, energy: number, tone: RGB, cloud: RGB, showers: number, density: number) {
    const { x, y, z } = at
    this.cloud(
      x,
      y,
      z,
      unit() * 0.06,
      0.24 + 0.53 * energy,
      unit() * 0.06,
      0.028 + 0.014 * energy,
      0.16,
      2.1,
      density * dt * energy,
      cloud,
    )
    const n = Math.floor(energy * dt * showers + Math.random())
    if (n) this.specks(x, y, z, n, 0.47 + Math.random() * 0.92, tone, 0.0011, 0.36, true)
    this.light(x, y, z, 0.112, tone, 0.35 * energy, 0.042)
  }
  wisp(at: Vector3, energy: number) {
    this.cloud(
      at.x,
      at.y,
      at.z,
      unit() * 0.042,
      0.14 + 0.32 * energy,
      unit() * 0.042,
      0.013,
      0.082,
      rand(0.36, 1.32),
      0.127 * energy,
      [0.76, 0.73, 0.69],
    )
  }
  private cloud(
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
    tint: RGB = neutral,
    trail?: number,
  ) {
    if (this.volume?.inject(x, y, z, vx, vy, vz, radius, growth, life, opacity, tint, trail)) return
    if (this.fog.length >= 630) this.fog.shift()
    this.fog.push({
      x,
      y,
      z,
      vx,
      vy,
      vz,
      radius,
      growth,
      life,
      opacity,
      tint,
      age: 0,
      seed: rand(0, 300),
      spin: unit() * 1.15,
    })
  }

  private specks(
    x: number,
    y: number,
    z: number,
    count: number,
    speed: number,
    color: RGB,
    size: number,
    life: number,
    ground: boolean,
  ) {
    const fine = size < 0.002
    for (let i = 0; i < count; i++) {
      const az = rand(0, TAU)
      const u = ground ? rand(0.045, 0.92) : unit()
      const v = speed * rand(0.25, 1.1)
      const side = v * Math.sqrt(1 - u * u)
      const spark = new Ember(
        x,
        y,
        z,
        side * Math.cos(az),
        v * u,
        side * Math.sin(az),
        i % 4 ? color : white,
        life * rand(0.26, 1.24),
        size * rand(0.39, 1.3),
        fine ? rand(1.47, 3.54) : rand(1.46, 2.38),
        ground ? 6.7 : 2,
      )
      spark.bounce = ground
      spark.grain = true
      spark.intensity = rand(0.79, 1.98) * (fine ? 1.32 : 1)
      spark.glow = size * (fine ? 7 : 4.7)
      if (fine && Math.random() < 0.14) spark.split = true
      this.embers.push(spark)
    }
  }

  // Split a moving grain into short-lived children that keep part of its
  // momentum. Subtle out-of-plane motion keeps a burst legible as we orbit it.
  private fracture(parent: Ember, impact: boolean) {
    const fine = parent.width < 0.0008
    const span = impact ? rand(0.48, 1.24) : fine ? rand(0.32, 0.68) : rand(0.72, 2.72)
    const n = impact ? 3 : Math.floor(rand(4, 11))
    const offset = rand(0, TAU)
    for (let i = 0; i < n; i++) {
      const a = offset + i * 2.39996323 + unit() * 0.39
      const u = impact ? Math.random() : (2 * (i + 0.5)) / n - 1
      const v = span * rand(0.39, 1.27),
        w = v * Math.sqrt(1 - u * u)
      const s = new Ember(
        parent.x,
        parent.y,
        parent.z,
        parent.vx * 0.19 + w * Math.cos(a),
        parent.vy * 0.14 + u * v,
        parent.vz * 0.19 + w * Math.sin(a),
        i % 4 === 0 ? white : i % 2 ? parent.color : champagne,
        rand(0.052, 0.208) * (fine ? 0.58 : 1),
        (fine ? 0.000142 : 0.00073) * rand(0.55, 1.53),
        rand(1.6, 3.1),
        5.24,
      )
      s.intensity = parent.intensity * rand(0.67, 1.52)
      s.grain = true
      s.glow = s.width * 9
      s.trail = rand(0.018, 0.056)
      s.tail = i % 2 ? gold : champagne
      this.embers.push(s)
    }
  }

  private step(dt: number, wind: Vector3) {
    this.phase += dt
    this.elapsed += dt
    this.windPathX += wind.x * dt
    this.windPathZ += wind.z * dt
    for (let i = this.lights.length - 1; i >= 0; i--) {
      const f = this.lights[i]
      f.age += dt
      if (f.age > f.life) this.lights.splice(i, 1)
    }
    for (let i = this.jobs.length - 1; i >= 0; i--) {
      if (this.emit(this.jobs[i], dt, wind)) this.jobs.splice(i, 1)
    }
    for (let i = this.shells.length - 1; i >= 0; i--) {
      if (this.ascend(this.shells[i], dt, wind)) this.shells.splice(i, 1)
    }
    this.integrate(dt, wind)
  }

  // The rod endpoints coincide with the burning front on each mesh.
  private pin(origin: Vector3, pin: number, u: number) {
    const front = this.rodFront?.(pin) ?? u
    if (this.rodSite) {
      this.rodSite(pin, front, this.emitter)
      return
    }
    const tip = 0.25 - 0.45 * front,
      scale = 0.88 / 0.997,
      angle = 0.22 * pin
    this.emitter.set(
      origin.x + scale * (0.11 * pin + Math.sin(angle) * tip),
      scale * (0.747 - 0.026 * Math.abs(pin) + Math.cos(angle) * tip),
      origin.z + scale * 0.018 * (pin % 2),
    )
  }

  private emit(job: Job, dt: number, wind: Vector3) {
    const { p, origin, time, colors } = job
    const { kind, shots, duration, power } = p
    if (kind === 'rocket' || kind === 'cake' || kind === 'roman' || kind === 'cracker' || kind === 'chain') {
      const garland = job.chain
      garland?.update(dt, wind)
      let current = 0
      while (garland ? current < garland.reports.length : job.shot < shots && time >= job.starts[job.shot]) {
        const index = garland ? garland.reports[current++] : job.shot
        job.shot++
        const port = garland?.units[index].position ?? job.ports[index]
        if (port) origin.copy(port)
        if (kind === 'chain' || kind === 'cake' || kind === 'roman') this.onPort?.(index, origin)
        if (kind === 'cracker' || kind === 'chain') {
          const { x, y, z } = origin
          const chain = kind === 'chain'
          const strength = power * (garland?.units[index].pulse ?? rand(0.89, 1.07))
          const bright = p.id.startsWith('luz-') && (garland?.units[index].pulse ?? 0) > 0.7
          this.light(x, y, z, 3.1 * strength, bright ? white : champagne, strength * 1.52, chain ? 0.104 : 0.155)
          this.sound('bang', origin.clone(), strength, p.wrap)
          this.specks(
            x,
            y,
            z,
            (chain ? 67 : 135) * strength,
            7.3 * strength,
            bright ? white : gold,
            0.0026,
            rand(0.15, 0.38),
            true,
          )
          // A fast, spreading cloud near the paving followed by a slower billow.
          for (let k = 0; k < (chain ? 5 : 10); k++) {
            const theta = rand(0, TAU)
            const speed = rand(0.3, 5.2) * strength
            this.cloud(
              x,
              y,
              z,
              Math.cos(theta) * speed,
              rand(0.2, 2.65) * strength,
              Math.sin(theta) * speed,
              Math.max(0.042, rand(0.067, 0.136) * strength),
              rand(0.38, 0.82) * strength,
              rand(2.6, 6.7),
              rand(0.56, 1.07) * (chain ? 0.61 : p.id === 'chen-chins' ? 0.47 : 1),
            )
          }
        } else if (p.id === 'rafaga' || p.id === 'amazon') {
          this.pearl(job, index)
        } else {
          this.launch(job, index)
        }
      }
      if (garland) {
        this.duration = job.shot === shots ? this.elapsed : Math.max(this.duration, this.elapsed + dt)
        if (garland.front && !garland.front.spent) {
          this.emitter.copy(garland.front.tip)
          this.smoulder(this.emitter, dt, 0.47, true)
        }
      }
      job.time += dt
      return garland ? garland.settled : job.shot >= shots
    }

    const u = clamp(time / duration)
    const phaseColor = colors[Math.min(colors.length - 1, Math.floor(u * colors.length))]
    const spinner = kind === 'spinner'
    const groundSpinner = p.id === 'ojos-locos'
    const sparkler = kind === 'sparkler'
    const smoke = kind === 'smoke'
    const fountain = kind === 'fountain'
    const silver = p.id === 'imperial'
    const crackling = p.pattern === 'crackle' || (p.id === 'yellowstone' && u > 0.77)
    const pulse = fountain ? 0.82 + 0.17 * Math.cos(time * 4.7 + job.phase) + 0.09 * Math.sin(time * 13.1) : 1
    const rotor = job.rotor
    if (rotor) {
      rotor.update(time, dt, wind)
      this.emitter.copy(rotor.position)
      this.emitterRotation.copy(rotor.rotation)
      this.emitterAngle = rotor.angle
      this.inFlight = !rotor.landed && (!groundSpinner || time + dt < duration)
      // The wings keep their inertia and tumble back to the paving after
      // the luminous phase has ended, with no sparks generated on descent.
      if (time >= duration) {
        job.time += dt
        return !this.inFlight || job.time >= this.duration
      }
    }
    let { x, y, z } = rotor?.position ?? origin
    if (rotor && this.rotorOutlets.length) {
      this.exhaust.copy(this.rotorOutlets[0]).applyQuaternion(rotor.rotation).add(rotor.position)
      ;({ x, y, z } = this.exhaust)
    }
    if (sparkler) {
      this.pin(origin, (Math.floor(114 * time) % 5) - 2, u)
      x = this.emitter.x
      y = this.emitter.y
      z = this.emitter.z
    }
    const fade = clamp((1 - u) * 7)
    if (time >= job.nextSound) {
      this.audio(
        spinner && !groundSpinner ? 'whistle' : 'hiss',
        x,
        y,
        z,
        (sparkler || smoke ? 0.34 : 0.87) * power * fade * pulse,
      )
      if (fountain && crackling) this.audio('crackle', x, y, z, 0.37 * pulse)
      job.nextSound += 0.4
    }
    if (smoke) {
      // A flux at the rim, integrated over time even on sub-frame steps.
      // The fluid solver owns advection. No wind or ballistic offset here.
      const flux = fade * clamp(time * 8 + 0.21) * (0.97 + 0.05 * Math.sin(time * 5.7 + job.phase))
      this.cloud(
        x,
        y,
        z,
        unit() * 0.056,
        2.13 * flux + rand(0.025, 0.19),
        unit() * 0.058,
        0.048,
        0.58,
        5.6,
        22 * dt * flux,
        [phaseColor[0] * 1.18 + 0.064, phaseColor[1] * 1.22 + 0.094, phaseColor[2] * 1.18 + 0.064],
      )
      job.time += dt
      return job.time >= duration
    }
    const rate = sparkler ? 623 : spinner ? 676 : 1335 * pulse
    if (fountain)
      this.cloud(x, y, z, unit() * 0.14, 1.83 * pulse, unit() * 0.15, 0.042, 0.38, 3.8, dt * fade * 9, neutral)
    if (rotor) {
      for (const local of this.rotorOutlets) {
        const q = this.spinningJet.copy(local).applyQuaternion(rotor.rotation).add(rotor.position)
        this.cloud(q.x, q.y, q.z, unit() * 0.25, 0.13, unit() * 0.25, 0.025, 0.253, 2, 0.81 * dt * fade, neutral)
      }
    }
    job.bank += dt * rate * fade
    for (; job.bank >= 1; job.bank--) {
      if (sparkler) {
        // A step can span several particles across all five rods.
        this.pin(origin, (Math.floor(job.bank + time * rate) % 5) - 2, u)
        x = this.emitter.x
        y = this.emitter.y
        z = this.emitter.z
      }
      const edge =
        rotor && this.rotorOutlets.length
          ? this.rotorOutlets[Math.floor(job.bank) % this.rotorOutlets.length]
          : null
      if (edge && rotor) {
        const q = this.spinningJet.copy(edge).applyQuaternion(rotor.rotation).add(rotor.position)
        x = q.x
        y = q.y
        z = q.z
      }
      const theta = rotor
        ? Math.atan2(z - rotor.position.z, x - rotor.position.x) +
          rand(-0.16, 0.16) +
          Math.sign(rotor.signedRate) * 0.52
        : rand(0, TAU)
      const bead = fountain && Math.random() < 0.13
      const speed =
        (sparkler ? 2.85 : spinner ? 4.98 : 7.84) *
        rand(0.39, 1.07) *
        Math.sqrt(power) *
        (0.8 + 0.2 * fade) *
        (0.62 + 0.38 * pulse)
      const side = speed * (sparkler ? rand(0.5, 1) : spinner ? 0.9 : bead ? rand(0.17, 0.43) : rand(0.012, 0.245))
      const vy =
        speed * (sparkler ? rand(-1.08, 1.24) : spinner ? rand(0, groundSpinner ? 0.18 : 0.35) : rand(0.84, 1))
      const bright = Math.random() < 0.18
      const color = fountain
        ? bead || silver
          ? phaseColor
          : bright
            ? white
            : Math.random() < 0.68
              ? gold
              : champagne
        : bright
          ? white
          : phaseColor
      const s = new Ember(
        x,
        y,
        z,
        Math.cos(theta) * side,
        vy,
        Math.sin(theta) * side,
        color,
        rand(0.5, 1.37) * (sparkler ? 0.25 : spinner ? 0.39 : bead || silver ? 1.26 : 0.81),
        rand(0.51, 1.33) * (sparkler ? 0.00116 : spinner ? 0.0025 : bead ? 0.0054 : 0.00234),
        (sparkler ? 1.98 : bead ? 0.66 : 0.87) * rand(0.81, 1.23),
        sparkler ? 5.7 : 6.42,
      )
      // Resolve the release time inside a simulation step. A fast source
      // would otherwise show a ladder of equally spaced bands.
      const offset = dt * Math.random()
      if (rotor) {
        // Release particles from both moving edges, carrying the body's
        // motion at emission. Account for the fraction of a substep since.
        const v = rotor.velocity
        s.x -= v.x * offset
        s.y -= v.y * offset
        s.z -= v.z * offset
        s.vx += v.x * 0.67
        s.vy += v.y * 0.35 - (groundSpinner ? 0 : 1.15)
        s.vz += v.z * 0.67
      }
      s.x -= s.vx * offset
      s.y -= s.vy * offset
      s.z -= s.vz * offset
      s.grain = !bead
      s.trail = sparkler ? rand(0.02, 0.068) : spinner ? rand(0.038, 0.106) : rand(0.044, 0.183)
      s.tail = color
      s.glow = bead ? 0.089 : bright ? 0.033 : 0.015
      s.bounce = true
      s.intensity = rand(0.61, 1.72) * (bead ? 1.22 : sparkler ? 1.19 : spinner ? 1.46 : 1)
      s.split = Math.random() < (sparkler ? 0.29 : crackling ? 0.079 : 0.013)
      s.blink = silver && Math.random() < 0.36
      this.embers.push(s)
      if (sparkler && Math.random() < 6.42 / rate)
        this.cloud(
          x,
          y,
          z,
          unit() * 0.58,
          rand(0.55, fountain ? 2.98 : 1.5),
          unit() * 0.55,
          0.075,
          sparkler ? 0.23 : 0.53,
          rand(1.6, 4),
          sparkler ? 0.18 : 0.39,
        )
    }
    if (time >= job.nextLight) {
      this.light(
        x,
        y,
        z,
        sparkler ? 0.43 : spinner ? 0.224 : 1.23,
        phaseColor,
        fade * rand(0.34, 0.55) * (sparkler ? 0.49 : spinner ? 0.17 : 1) * pulse,
        0.085,
      )
      if (fountain && Math.random() < 0.13)
        this.light(x, y + rand(0.26, 0.97), z, 0.7, phaseColor, 0.41 * pulse, 0.24)
      job.nextLight += 1 / 60
    }
    job.time += dt
    if (job.time >= duration && spinner) {
      this.specks(x, y, z, groundSpinner ? 74 : 39, 3.1, phaseColor, 0.011, 0.66, groundSpinner)
      this.light(x, y, z, 1.4, champagne, 0.54, 0.38)
      this.audio('crackle', x, y, z, 0.62)
    }
    return job.time >= duration && (!rotor || !this.inFlight)
  }

  /** Fast candles have no aerial shell. Each tip follows a single ballistic
   * arc. Ráfaga shares its sound and heavier secondary effects across shots. */
  private pearl({ p, origin, colors, phase }: Job, index: number) {
    const { x, y, z } = origin
    const fan = p.id === 'amazon'
    const color = colors[index % colors.length]
    // Sweep six lanes left to right and back. The smaller pearls alternate
    // between a moving central stream and a wider, irregular spray.
    const lane = 1 - Math.abs((index % 10) - 5) * 0.4
    const side = fan ? lane + unit() * 0.035 : 0.48 * Math.sin(index * 0.88 + phase) + unit() * 0.58
    const vy = fan ? rand(25.3, 29.7) - 2.32 * Math.abs(side) : rand(25.4, 33.6)
    const pearl = new Ember(
      x,
      y,
      z,
      side * (fan ? 9.4 : 11.6),
      vy,
      unit() * 3.9,
      color,
      fan ? rand(1.61, 1.98) : rand(1.18, 1.54),
      fan ? 0.044 : 0.027,
      0.35,
      fan ? 9.7 : 11.4,
    )
    pearl.tail = color
    pearl.trail = fan ? 0.83 : 0.32
    pearl.glow = fan ? 1.16 : 0.73
    pearl.intensity = fan ? 1.34 : 0.94
    pearl.wake = fan
    this.embers.push(pearl)
    this.light(x, y, z, fan ? 1.6 : 0.97, color, fan ? 0.42 : 0.22, 0.21)
    if (fan || index % 4 === 0) {
      this.audio('launch', x, y, z, fan ? 0.43 : 0.23)
      this.cloud(x, y, z, unit() * 0.75, 0.91, unit() * 0.76, 0.23, 0.6, rand(1.3, 3.5), 0.33)
      this.specks(x, y, z, fan ? 12 : 5, 2.93, color, 0.016, 0.45, true)
    }
  }

  private launch(job: Job, index: number) {
    const { p, origin, colors } = job
    const { x, y, z } = origin
    const solo = p.kind === 'rocket'
    const roman = p.kind === 'roman'
    const flight = job.flight ?? new Flight(p, index, job.phase)
    const jetColor = p.id === 'petra' ? colors[0] : roman ? colors[index % colors.length] : white
    const jet = new Ember(x, y, z, 0, 0, 0, jetColor, 10, solo ? 0.004 : 0.031, 0, 0)
    jet.glow = roman || p.id === 'petra' ? 0.91 : 0.57
    jet.fixed = true
    jet.trail = solo ? 0 : 1.29
    jet.intensity = 1.7
    jet.tail = p.trailColor
      ? palette(p.trailColor)
      : p.id === 'carcajada'
        ? silver
        : roman || p.id === 'petra'
          ? jet.color
          : gold
    this.embers.push(jet)
    const v = flight.velocity
    jet.vx = v.x
    jet.vy = v.y
    jet.vz = v.z
    const motor = solo ? new Exhaust(origin.clone()) : undefined
    this.shells.push({ p, colors, index, age: 0, nextSmoke: 0, flight, jet, motor })
    if (motor) {
      // Start the wake exactly at the seated nozzle. No radial light, air
      // burst, paper or mortar report belongs to an individual rocket.
      this.audio('motor', x, y, z, 0.055)
      return
    }
    this.audio('launch', x, y, z, 0.65)
    this.light(x, y, z, 2.57, champagne, 0.64, 0.29)
    this.specks(x, y, z, 54, 4.47, gold, 0.006, 0.76, true)
    for (let i = 0; i < 3; i++)
      this.cloud(x, y, z, unit() * 1.3, rand(0.2, 1.07), unit() * 1.2, 0.071, 0.31, rand(1.25, 2.91), 0.28)
  }

  private propulsion(shell: Shell, motor: Exhaust, dt: number, wind: Vector3) {
    const { jet, p, flight, age } = shell
    const power = flight.output(age)
    const { x, y, z } = jet
    const v = flight.velocity
    const tinted = p.id === 'roncador' || p.id === 'volador' || p.id === 'carcajada' || !!p.trailColor
    const glow = Math.sqrt(power)
    const ember = (1 - glow) * Math.sqrt(motor.residual)
    jet.width = 0.004 + 0.005 * glow + 0.011 * ember
    jet.glow = 0.019 + 0.08 * glow + 0.19 * ember
    jet.intensity = 0.22 + glow * 1.03 + ember * (tinted ? 1.39 : 1.04)
    jet.color = power > 0.18 ? white : jet.tail
    if (age + 1e-8 >= motor.nextSound) {
      const gain = flight.output(motor.nextSound)
      if (gain > 0) {
        const t = dt > 0 ? clamp(1 - (age - motor.nextSound) / dt) : 1
        const at = this.soundPoint.lerpVectors(motor.previous, this.emitter, t)
        this.audio('motor', at.x, at.y, at.z, gain * (0.96 + 0.04 * Math.sin(flight.phase + motor.nextSound * 29)))
      }
      motor.nextSound += 0.075
    }
    motor.advance(dt, this.emitter, v, wind, power)
    if (power > 0 && age + 1e-8 >= shell.nextSmoke) {
      // Keep the density source on the moving model. The first, lower
      // portion of the trail is narrow even as it crosses the world grids.
      const speed = v.length()
      const a = speed > 0.01 ? -0.48 / speed : 0
      this.cloud(
        x,
        y,
        z,
        v.x * a + unit() * 0.066,
        -0.14 + v.y * a,
        v.z * a + unit() * 0.066,
        rand(0.013, 0.021),
        rand(0.028, 0.044),
        rand(1.21, 2.32),
        (0.063 + 0.138 * power) * rand(0.89, 1.09),
        neutral,
        shell.index,
      )
      this.light(x, y, z, 0.126, champagne, 0.054 * power, 0.044)
      shell.nextSmoke += 1 / 60
    }
    // A few incandescent grains leave in the direction opposite to the
    // model's axis. Their cooling time, wind and drag determine the trail.
    const shedding = ember * (tinted ? 1 : 0.33)
    motor.flecks += dt * (power * (tinted ? 224 : 128) + 139 * shedding)
    while (motor.flecks >= 1) {
      motor.flecks--
      const a = rand(1.44, 4.24)
      const spread = rand(0.036, 0.265)
      const axis = this.facing
      const fleck = new Ember(
        x,
        y,
        z,
        0.12 * v.x - a * axis.x + unit() * spread,
        0.12 * v.y - a * Math.max(0.95, axis.y),
        0.12 * v.z - a * axis.z + unit() * spread,
        jet.tail,
        rand(0.217, tinted ? 1.26 : 0.73),
        rand(0.0012, 0.0042) + 0.005 * shedding,
        2.3,
        3.8,
      )
      fleck.grain = true
      fleck.blink = true
      fleck.bounce = true
      fleck.intensity = rand(0.61, 1.28)
      fleck.glow = rand(0.009, 0.037)
      this.embers.push(fleck)
    }
  }

  private ascend(shell: Shell, dt: number, wind: Vector3) {
    const { flight, jet, motor } = shell
    shell.age += dt
    const opening = flight.update(jet, shell.age, dt, wind)
    if (motor) {
      this.inFlight = !opening
      this.emitter.set(jet.x, jet.y, jet.z)
      this.exhaust.copy(this.emitter)
      this.crownCenter.copy(this.emitter)
      this.emitterAngle = -Math.atan2(jet.vx, Math.max(3, jet.vy))
      this.facing.copy(flight.velocity).normalize()
      if (!this.facing.lengthSq()) this.facing.copy(up)
      this.emitterRotation.setFromUnitVectors(up, this.facing)
      this.propulsion(shell, motor, dt, wind)
    } else {
      if (shell.age >= shell.nextSmoke) {
        this.cloud(
          jet.x,
          jet.y,
          jet.z,
          unit() * 0.29,
          rand(-0.32, 0.03),
          unit() * 0.28,
          rand(0.026, 0.046),
          rand(0.044, 0.075),
          rand(2.2, 3.8),
          rand(0.18, 0.32),
          neutral,
          shell.index,
        )
        shell.nextSmoke += 0.034
      }
      if (Math.random() < dt * 48) this.specks(jet.x, jet.y, jet.z, 3, 1.22, gold, 0.019, 0.56, false)
    }
    if (!opening) return false
    jet.life = jet.age
    this.burst(shell)
    return true
  }

  private burst(shell: Shell) {
    const {
      p,
      index,
      colors,
      jet: { x, y, z },
    } = shell
    const scale = shell.flight.scale
    const rocket = p.kind === 'rocket'
    const roman = p.kind === 'roman'
    // Jamaica runs a phrase of three peonies, a spiral and a gold crown.
    const stage = p.id === 'jamaica' ? index % 5 : -1
    const crown = stage === 4
    const scarlet = p.id === 'trueno-rojo'
    const rotating = ['peony', 'willow', 'ring', 'chrysanthemum', 'palm', 'strobe', 'crackle'] as const
    const pattern = crown ? 'chrysanthemum' : p.pattern === 'multi' ? rotating[index % rotating.length] : p.pattern
    const power = rocket ? Math.min(1, p.power) : p.power * (roman ? 0.28 : 0.7)
    const customTrail = p.trailColor && palette(p.trailColor)
    const fade = p.fadeColor ? palette(p.fadeColor) : undefined
    const color = crown ? gold : colors[(stage >= 0 ? stage : index) % colors.length]
    const warm = p.id === 'color-show'
    const multicolor = p.id === 'volador'
    const opening = multicolor ? power * 0.52 : power
    const flickChance = warm ? 0.39 : multicolor ? 0.24 : 0
    if (scarlet) {
      // Short red illumination with a hot core, no long-lived outer stars.
      this.light(x, y, z, 13.8 * scale, [1, 0.035, 0.064], p.power, 0.79)
      this.specks(x, y, z, 69, 6.62, color, 0.034, 0.34, false)
    } else {
      this.light(
        x,
        y,
        z,
        10.1 * opening * scale,
        roman ? color : warm ? rose : champagne,
        opening,
        roman ? 0.38 : multicolor ? 0.71 : 1.65,
      )
      this.specks(x, y, z, 93 * opening, 4.77 * opening * scale, champagne, 0.028 * scale, 0.82, false)
    }
    this.audio(roman ? 'crackle' : 'boom', x, y, z, scarlet ? p.power : power)
    for (let i = 0; i < (multicolor ? 13 : rocket ? 43 : roman ? 3 : 9); i++) {
      this.cloud(
        x,
        y,
        z,
        unit() * 5.38 * scale,
        unit() * 4.22 * scale,
        unit() * 4.13 * scale,
        rand(0.21, 0.53) * scale,
        rand(0.75, 1.67) * scale,
        rand(3.2, 6.93),
        rand(0.17, 0.43),
      )
    }
    if (roman || scarlet) return
    if (p.id === 'corazon' || stage === 3) {
      this.figure(shell, stage === 3)
      return
    }

    const palm = pattern === 'palm'
    const ring = pattern === 'ring'
    const willow = pattern === 'willow'
    const crackle = pattern === 'crackle'
    const chrys = pattern === 'chrysanthemum'
    const tilt = rand(-0.56, 0.56)
    const plane = ring ? this.orient(x, y, z) : null
    const phase = rand(0, TAU)
    // Distribute rays around a 3D shell using a jittered Fibonacci sphere.
    // The second layer consists of faster-fading, shorter filaments.
    const n = Math.round((palm ? 23 : ring ? 118 : crackle ? 143 : chrys ? 259 : 201) * (rocket ? 1 : 0.62))
    const inner = ring ? 0 : Math.round(n * 0.28)
    const splitStart = this.embers.length
    for (let i = 0; i < n + inner; i++) {
      const heart = i >= n
      const u = heart ? unit() : ((i + 0.5) * 2) / n - 1
      const angle = phase + (ring ? (TAU * i) / n : 2.39996323 * i + unit() * 0.134)
      const horizontal = Math.sqrt(1 - u * u)
      const dx = Math.cos(angle) * (ring ? 1 : horizontal)
      const dy = ring ? Math.sin(angle) * Math.cos(tilt) : palm ? u * 0.66 + 0.3 : u
      const dz = ring ? Math.sin(angle) * Math.sin(tilt) : horizontal * Math.sin(angle)
      const speed =
        11.84 * scale * power * (heart ? rand(0.31, 0.67) : ring ? rand(0.98, 1.02) : rand(0.82, 1.119))
      const size = rand(0.014, 0.029) * scale * (heart ? 0.65 : palm ? 1.54 : 1)
      const life = (heart ? 0.92 : willow ? 3.2 : crackle ? 1.13 : 1.91) * rand(0.69, 1.23)
      const tip = heart
        ? champagne
        : p.id === 'petra'
          ? gold
          : p.kind === 'cake'
            ? color
            : colors[i % colors.length]
      const v = this.facing.set(dx, dy, dz).multiplyScalar(speed)
      if (plane) v.applyQuaternion(plane)
      const e = new Ember(
        x,
        y,
        z,
        v.x + shell.jet.vx * 0.18,
        v.y + shell.jet.vy * 0.16,
        v.z + shell.jet.vz * 0.18,
        tip,
        life,
        size,
        rand(1.02, 1.29),
        (palm || willow ? 4.9 : 2.58) * scale,
      )
      e.trail = (heart ? 0.91 : pattern === 'peony' ? 0.31 : ring ? 0.34 : willow ? 2.12 : 1.54) * rand(0.69, 1.17)
      e.tail =
        customTrail ||
        (palm || p.id === 'plata' ? tip : pattern === 'peony' || ring ? tip : i % 4 === 1 ? champagne : gold)
      e.fade = fade
      e.intensity = rand(0.83, 1.76)
      e.glow = scale * (heart ? 0.165 : ring ? 0.76 : 0.61) * rand(0.69, 1.41)
      e.blink = pattern === 'strobe' || willow
      e.split = !heart && (crackle || (willow && i % 9 === 0))
      e.fork = palm && !heart
      e.wake = !heart && (palm || willow || (chrys && i % 3 !== 0))
      if (p.id === 'carcajada') {
        e.trail = 0.09
        e.blink = true
        e.glow *= 1.23
      }
      // The golden chrysanthemum crackles sooner and more densely than
      // Multicolor. Each tip has its own onset time as it cools.
      if (flickChance && !heart && Math.random() < flickChance) {
        e.whiteFlick = e.split = true
        e.life *= warm ? 0.74 : 0.83
      }
      e.aerial = true
      this.embers.push(e)
    }
    // Project the relative velocities onto a zero-momentum subspace, then
    // restore the parent velocity. Each star carries its own visual weight.
    const stars = this.embers
    const centre = new Vector3()
    let mass = 0
    for (let i = splitStart; i < stars.length; i++) {
      const e = stars[i],
        w = e.width * e.width * e.width
      mass += w
      centre.x += e.vx * w
      centre.y += e.vy * w
      centre.z += e.vz * w
    }
    if (mass > 0) {
      centre.multiplyScalar(1 / mass)
      for (let i = splitStart; i < stars.length; i++) {
        const e = stars[i]
        e.vx += shell.jet.vx - centre.x
        e.vy += shell.jet.vy - centre.y
        e.vz += shell.jet.vz - centre.z
      }
    }
  }

  // Fix the plane at ignition of a figure. Its points then travel in world
  // space, so moving around an open ring really reveals the edge.
  private orient(x: number, y: number, z: number) {
    const toward = this.view.clone().negate()
    if (toward.y === 0 && toward.x === 0) toward.set(-x, 1.65 - y, -z).normalize()
    return new Quaternion().setFromRotationMatrix(new Matrix4().lookAt(toward, new Vector3(), up))
  }

  /** Outlines in velocity space. A little depth keeps them from looking flat
   * while a common drag preserves the outline as it expands and drifts. */
  private figure({ colors, jet: { x, y, z }, flight: { phase, scale } }: Shell, spiral: boolean) {
    const plane = this.orient(x, y, z)
    const n = spiral ? 96 : 108
    for (let i = 0; i < n; i++) {
      let vx: number, vy: number, tint: RGB
      if (spiral) {
        const arm = i % 3
        const radius = 0.14 + (0.86 * Math.floor(i / 3)) / (n / 3 - 1)
        const angle = phase + (arm * TAU) / 3 + radius * 4.56
        vx = 8.53 * radius * Math.cos(angle)
        vy = 8.53 * radius * Math.sin(angle)
        tint = colors[arm % colors.length]
      } else {
        const t = (TAU * i) / n
        const a = t + 0.17 * Math.sin(2 * t)
        vx = 10.4 * Math.sin(a) ** 3
        vy = 0.65 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a) + 2.6)
        tint = colors[i % colors.length]
      }
      const v = this.facing
        .set(vx, vy, unit() * 0.28)
        .multiplyScalar(scale)
        .applyQuaternion(plane)
      const e = new Ember(
        x,
        y,
        z,
        v.x,
        v.y + 1.57,
        v.z,
        tint,
        rand(1.78, 2.18),
        rand(0.023, 0.034) * scale,
        1.18,
        2.14 * scale,
      )
      e.aerial = true
      e.tail = tint
      e.trail = spiral ? 0.43 : 0.21
      e.glow = scale * (spiral ? 0.55 : 0.74)
      e.intensity = rand(0.87, 1.42)
      e.spin = spiral ? 2.18 : 0
      this.embers.push(e)
    }
  }

  private flick(s: Ember) {
    // The small white sparks inherit their parent's translation. A dim
    // flash follows the tip at the rim, well away from the crown centre.
    const start = this.embers.length
    this.specks(s.x, s.y, s.z, rand(9, 17), rand(1.7, 2.45), white, 0.014, rand(0.24, 0.4), false)
    for (let k = start; k < this.embers.length; k++) {
      const spark = this.embers[k]
      spark.vx += s.vx
      spark.vy += s.vy
      spark.vz += s.vz
      spark.gravity = s.gravity
    }
    this.light(s.x, s.y, s.z, 0.61, white, rand(0.14, 0.22), 0.091)
    // Each sound is itself a short cluster. Trigger it at a real split and
    // give it time to decay before another, independently of display rate.
    if (this.phase >= this.nextFlick) {
      this.audio('crackle', s.x, s.y, s.z, rand(0.23, 0.35))
      this.nextFlick = this.phase + rand(0.073, 0.14)
    }
  }

  private integrate(dt: number, wind: Vector3) {
    let clatter = 0,
      sx = 0,
      sy = 0,
      sz = 0
    for (let i = this.embers.length - 1; i >= 0; i--) {
      const s = this.embers[i]
      if (s.age >= s.life + s.trail) {
        this.release(s)
        this.embers[i] = this.embers[this.embers.length - 1]
        this.embers.pop()
        continue
      }
      if (s.age < s.life) {
        if (s.trail > 0 && s.age >= s.nextKnot) {
          const k = this.knots.pop() ?? { x: 0, y: 0, z: 0, age: 0, noise: 0, windX: 0, windZ: 0 }
          k.x = s.x
          k.y = s.y
          k.z = s.z
          k.age = s.age
          k.noise = Math.random()
          k.windX = this.windPathX
          k.windZ = this.windPathZ
          s.history.push(k)
          s.nextKnot += s.trail > 0.3 ? 1 / 37 : 1 / 60
        }
        if (!s.fixed) {
          // Uneven drag produces a small, coherent lateral wobble. Adjacent
          // filaments have their own phase, as do the forks on a palm branch.
          if (s.trail > 0.3) {
            const wobble = s.age * 21 + s.seed
            s.vx += Math.cos(wobble) * 3.1 * dt
            s.vy += Math.sin(wobble * 1.124) * 2.3 * dt
            s.vz += Math.sin(wobble) * 3.1 * dt
          }
          const resistance = s.grain
            ? 0.9 + 0.04 * Math.sqrt((s.vx - wind.x) ** 2 + s.vy ** 2 + (s.vz - wind.z) ** 2)
            : s.aerial
              ? 1 + 0.42 * clamp((s.age - 0.61) * 5)
              : 1
          const drag = Math.exp(-s.drag * dt * resistance)
          if (s.spin) {
            const turn = s.spin * dt * Math.exp(-s.age)
            const sine = Math.sin(turn),
              cosine = Math.cos(turn)
            const vx = s.vx
            s.vx = vx * cosine - s.vy * sine
            s.vy = vx * sine + s.vy * cosine
          }
          s.vx = s.vx * drag + wind.x * (1 - drag)
          s.vz = s.vz * drag + wind.z * (1 - drag)
          s.vy = s.vy * drag - s.gravity * dt
          s.x += s.vx * dt
          s.y += s.vy * dt
          s.z += s.vz * dt
          if (s.fork && s.age > 0.28 + (s.seed % 0.37)) {
            s.fork = false
            for (let k = 0; k < 4; k++) {
              const side = rand(0.69, 1.14)
              const twig = new Ember(
                s.x,
                s.y,
                s.z,
                side * s.vx + unit() * 1.14,
                side * s.vy + unit() * 1.27,
                side * s.vz + unit() * 1.14,
                s.color,
                rand(0.49, 1.26),
                s.width * rand(0.29, 0.64),
                s.drag,
                s.gravity,
              )
              twig.trail = rand(0.51, 0.93)
              twig.tail = s.tail
              twig.glow = rand(0.22, 0.42)
              twig.aerial = true
              this.embers.push(twig)
            }
          }
          if (s.wake && Math.random() < dt * (s.trail > 1.8 ? 27 : 18)) {
            const mote = new Ember(
              s.x,
              s.y,
              s.z,
              unit() * 0.39 + s.vx * 0.113,
              rand(-0.36, 0.18) + s.vy * 0.113,
              unit() * 0.39 + s.vz * 0.113,
              s.tail,
              rand(0.39, 1.24),
              rand(0.003, 0.017),
              rand(1.31, 2.44),
              rand(0.86, 1.91),
            )
            mote.blink = true
            mote.grain = true
            mote.intensity = rand(0.6, 1.24)
            mote.glow = rand(0.038, 0.118)
            this.embers.push(mote)
          }
          const floor = Math.abs(s.x) > 7 ? 0.155 : 0.015
          if (s.y < 8 && Math.abs(s.x) > 9.7 && s.z > -60 && s.z < 48) {
            s.x = Math.sign(s.x) * 9.7
            s.vx *= -0.29
            s.intensity *= 0.63
          }
          if (s.y < floor && s.vy < 0) {
            s.y = floor
            if (s.bounce && s.vy < -0.53) {
              if (s.vy < -1.6 && s.grain && Math.random() < 0.22) this.fracture(s, true)
              s.vy *= -rand(0.21, 0.41)
              s.vx *= rand(0.48, 0.71)
              s.vz *= rand(0.48, 0.71)
              s.intensity *= 0.57
            } else s.life = s.age
          }
          if (s.split && s.age + dt >= s.life && s.y > 0.05) {
            if (s.whiteFlick) this.flick(s)
            else if (s.aerial) {
              this.specks(s.x, s.y, s.z, 23, 2.48, s.color, 0.014, 0.61, false)
              if (s.width > 0.0008) this.light(s.x, s.y, s.z, 0.94, s.color, 0.31, 0.125)
              clatter++
              sx += s.x
              sy += s.y
              sz += s.z
            } else {
              this.fracture(s, false)
              if (s.width > 0.0008) this.light(s.x, s.y, s.z, 0.067, s.color, 0.31, 0.125)
            }
          }
        }
      }
      s.age += dt
    }
    if (clatter > 0 && Math.random() < dt * 13)
      this.audio('crackle', sx / clatter, sy / clatter, sz / clatter, Math.min(0.82, 0.35 + clatter * 0.11))
    for (let i = this.fog.length - 1; i >= 0; i--) {
      const v = this.fog[i]
      v.age += dt
      if (v.age >= v.life) {
        this.fog.splice(i, 1)
        continue
      }
      // Initial impulse gives way to buoyancy, wind advection and small eddies.
      const swirl = v.seed + this.phase * 1.72 + v.y * 1.15
      const rise = (v.y > 4 ? 0.31 : 0.19) + Math.cos(swirl) * 0.119
      const m = 1 - Math.exp(-dt * 2.28)
      v.vx += (wind.x * 0.64 + Math.sin(swirl) * 0.22 - v.vx) * m
      v.vz += (wind.z * 0.64 + Math.cos(swirl * 0.82) * 0.22 - v.vz) * m
      v.vy += (rise - v.vy) * m * 0.62
      v.x += v.vx * dt
      v.y = Math.max(0.02, v.y + v.vy * dt)
      v.z += v.vz * dt
      if (v.y < 8 && Math.abs(v.x) > 9.56 && v.z > -60 && v.z < 48) {
        v.x = Math.sign(v.x) * 9.56
        v.vy += Math.abs(v.vx) * 0.21
        v.vx = 0
      }
    }
  }

  private draw() {
    this.flash = 0
    let best = 0
    this.lightTint = white
    for (const f of this.lights) {
      const { x, y, z } = f.position
      const t = f.age / f.life
      const power = f.power * ((1 - t) ** 2 * 0.31 + 0.69 * Math.exp(-t * 21))
      if (power > best) {
        best = power
        this.flashPosition.copy(f.position)
        this.lightTint = f.tint
        this.lightRange = f.radius * 0.73
      }
      const sky = f.radius > 3.6 && y > 3
      if (sky && f.tint === rose) this.particles.glow(x, y, z, f.radius * 1.63, rose, (1 - t) * 0.32)
      this.particles.glow(x, y, z, f.radius * (0.85 + 0.66 * t), f.tint, power * (sky ? 1.64 : 0.74))
      this.particles.glow(x, y, z, f.radius * 0.35, white, power * 2.8, true)
      if (y < 1.2) {
        this.particles.pool(x, z, f.radius * 1.48, f.tint, power * (this.day ? 0.29 : 0.92))
      }
    }
    this.flash = Math.min(1, best)
    const tint = this.lightTint
    this.flashColor.setRGB(tint[0], tint[1], tint[2]).convertSRGBToLinear()

    const d = this.view
    this.fog.sort((a, b) => (b.x - a.x) * d.x + (b.y - a.y) * d.y + (b.z - a.z) * d.z)
    for (const p of this.fog) {
      const t = p.age / p.life
      const radius = p.radius + (p.growth * p.age) / (1 + p.age * 0.2)
      const opacity = p.opacity * (1 - t) ** 1.39
      this.particles.puff(
        p.x,
        p.y,
        p.z,
        radius,
        p.tint,
        opacity,
        p.seed + p.spin * Math.log1p(p.age),
        p.seed + p.age * 0.41,
      )
    }
    // Estimate the crown from its live points. This follows lateral drift
    // and sag without framing every individual spark of a multi-shot show.
    const single = !this.inFlight && this.flightTime > 0
    let sumX = 0,
      sumY = 0,
      sumZ = 0,
      variance = 0,
      weight = 0
    // Draw live tips before the longest trails if a dense finale reaches the cap.
    for (const s of this.embers) {
      if (s.age >= s.life) continue
      const t = s.age / s.life
      const flicker = s.blink
        ? 0.18 + 0.82 * Math.sin(s.seed + s.age * (16 + (s.seed % 9))) ** 2
        : 0.916 + 0.084 * Math.sin(s.seed + s.age * (37 + (s.seed % 41)))
      const fade =
        (s.grain ? Math.sqrt(clamp((1 - t) * 1.23)) : clamp((1 - t) * 2.89)) *
        (s.aerial ? clamp((s.y - 0.24) * 0.63) : 1)
      if (single && s.aerial) {
        sumX += s.x * fade
        sumY += s.y * fade
        sumZ += s.z * fade
        variance += (s.x * s.x + s.y * s.y + s.z * s.z) * fade
        weight += fade
      }
      const gain = s.intensity * fade * flicker
      const hue = s.fade ? clamp((t - 0.28 - 0.125 * (s.seed % 1)) * 3.3) : 0
      const color: RGB = s.fade
        ? [
            s.color[0] + (s.fade[0] - s.color[0]) * hue,
            s.color[1] + (s.fade[1] - s.color[1]) * hue,
            s.color[2] + (s.fade[2] - s.color[2]) * hue,
          ]
        : s.color
      const cooling = s.grain ? clamp((t - 0.13) * 1.25) : clamp((t - 0.71) * 2.13)
      const shutter = (this.day ? 0.014 : 0.023) * (0.79 + 0.51 * (s.seed % 1))
      const exposure = Math.min(s.age, s.grain ? shutter : shutter * 1.17)
      const { x, y, z } = s
      this.particles.streak(
        x - s.vx * exposure,
        y - s.vy * exposure,
        z - s.vz * exposure,
        x,
        y,
        z,
        s.width * (s.grain ? 1.12 : 1.41),
        color,
        gain * (s.grain ? 1.64 : 1.77),
        s.grain ? -2 : -1,
        cooling,
      )
      if (s.glow > 0) {
        this.particles.glow(x, y, z, s.glow, color, gain * (s.grain ? 0.38 : 0.5), true, cooling)
        if (s.glow > 0.27) {
          this.particles.glow(x, y, z, s.glow * 2.46, color, gain * 0.132, false, cooling)
          this.particles.glow(x, y, z, s.width * 3.35, white, gain * 0.74, true, cooling)
        }
      }
    }
    if (weight > 12) {
      this.crownCenter.set(sumX / weight, sumY / weight, sumZ / weight)
      const spread = variance / weight - this.crownCenter.lengthSq()
      this.crownRadius = Math.max(this.crownRadius, Math.sqrt(Math.max(0, spread)) * 1.16)
    }
    for (const s of this.embers) {
      let x = s.x,
        y = s.y,
        z = s.z
      if (!s.history.length) continue
      const loose = s.trail > 0.3
      const warmth = (0.27 * s.age) / Math.max(0.001, s.life)
      const metallic = s.tail[2] > 0.75 && s.tail[1] > 0.8
      const thin = s.grain ? 0.69 : 0.96
      for (let i = s.history.length - 1; i >= 0; i--) {
        const knot = s.history[i]
        const age = s.age - knot.age
        const t = age / s.trail
        if (t >= 1) break
        const heightFade = s.aerial ? clamp((knot.y - 0.24) * 0.63) : 1
        const remaining = 1 - t
        const gain =
          remaining * Math.sqrt(Math.sqrt(remaining)) * s.intensity * (1.16 - 0.58 * knot.noise) * heightFade
        const width = s.width * (1 - 0.57 * t)
        // The luminous wake has much less inertia than the head. Integrate
        // the wind since this exact interval, then add a little settling.
        const relax = loose ? age / (age + 0.37) : 0
        const nx = knot.x + (this.windPathX - knot.windX) * 0.53 * relax
        const ny = knot.y - 0.39 * relax * age
        const nz = knot.z + (this.windPathZ - knot.windZ) * 0.53 * relax
        const cooling = clamp(t * 0.81 + warmth) * (metallic ? 0.44 : 1)
        if (s.age >= s.life && i === s.history.length - 1) {
          // The last segment must be free to drift when the star goes dark.
          x += nx - knot.x
          y += ny - knot.y
          z += nz - knot.z
        }
        this.particles.streak(nx, ny, nz, x, y, z, width, s.tail, gain * thin, 0, cooling)
        if (s.trail > 0.45 && knot.noise > 0.42) {
          const shimmer = Math.cos(s.seed + i * 57.3 + s.age * 31)
          const jitter = (knot.noise - 0.72) * Math.min(0.67, t)
          this.particles.glow(
            nx + jitter,
            ny - Math.abs(jitter) * 1.4 - t * t * 0.26,
            nz + jitter * 0.34,
            width * 2.76,
            knot.noise > 0.72 ? champagne : s.tail,
            gain * (0.74 + 0.61 * shimmer),
            true,
            cooling,
          )
        }
        x = nx
        y = ny
        z = nz
      }
    }
    for (const shell of this.shells) shell.motor?.draw(this.particles)
    this.particles.draw(
      this.day,
      this.flashPosition,
      tint,
      tint === rose ? Math.sqrt(best) * 1.82 : best * 0.92,
      this.lightRange,
    )
  }
}

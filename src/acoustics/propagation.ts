// Scene units are metres for sound travel. The sound speed is relative to
// the moving air, not the camera. The lens and its zoom play no part.
export interface Site {
  x: number
  y: number
  z: number
}
export const sonicSpeed = (celsius: number) => 331.3 * Math.sqrt(1 + celsius / 273.15)
const still = { x: 0, y: 0, z: 0 }

export class AirPath {
  private degrees = 20
  private c = sonicSpeed(20)
  get speed() {
    return this.c
  }
  set temperature(value: number) {
    this.degrees = value
    this.c = sonicSpeed(value)
  }
  get temperature() {
    return this.degrees
  }
  wind: Site = still
  seconds(a: Site, b: Site) {
    return this.intercept(b.x - a.x, b.y - a.y, b.z - a.z, 0, still)
  }
  // Remaining time until a pulse of current radius r reaches a moving
  // listener. |delta - (wind - listenerVelocity) * t| = r + c * t.
  intercept(x: number, y: number, z: number, r: number, motion: Site) {
    const todo = x * x + y * y + z * z - r * r
    if (todo <= 0) return 0
    const u = this.wind.x - motion.x,
      v = this.wind.y - motion.y,
      w = this.wind.z - motion.z
    const k = this.c * this.c - u * u - v * v - w * w
    const dot = x * u + y * v + z * w + r * this.c
    return (Math.sqrt(dot * dot + k * todo) - dot) / k
  }
}

export type Signal = {
  event: string
  position: Site
  intensity: number
  id: string
  tag: number
  stamp: number
  after: number
  updated: number
  radius: number
  dx: number
  dy: number
  dz: number
  presentation?: { delay: number }
  end?: boolean
}

export class Wavefronts {
  private waves: Signal[] = []
  private now = 0
  private last = -1
  private rate = 1
  private frame = -1
  private previous = { ...still }
  private velocity = { ...still }
  // Scratch result consumed synchronously by the mixer, never a second
  // listener. The final short step accounts for movement in the device queue.
  private atEar = { ...still }
  get active() {
    return this.waves.length > 0
  }
  clear() {
    this.waves.length = 0
    this.last = this.frame = -1
    this.now = 0
  }
  clock(at: number, rate: number) {
    if (this.last >= 0) this.now += Math.max(0, at - this.last) * this.rate
    if (this.rate !== rate) this.frame = -1
    this.last = at
    this.rate = rate
  }
  emit(event: string, p: Site, intensity: number, after: number, id: string, tag: number) {
    this.waves.push({
      event,
      position: { x: p.x, y: p.y, z: p.z },
      intensity,
      id,
      tag,
      stamp: NaN,
      after,
      updated: 0,
      radius: 0,
      dx: 0,
      dy: 0,
      dz: 0,
    })
  }
  end(event: string, tag: number) {
    for (let i = this.waves.length - 1; i >= 0; i--) {
      const s = this.waves[i]
      if (s.event === event && s.tag === tag) {
        s.end = true
        return true
      }
    }
    return false
  }
  advance(
    at: number,
    speed: number,
    air: AirPath,
    eye: Site,
    receive: (s: Signal, remaining: number, travel: number, ear: Site) => void,
    lookahead = 0.024,
    predict?: (s: Signal, remaining: number, travel: number, ear: Site) => void,
  ) {
    this.clock(at, speed)
    if (speed <= 0) return
    const dt = this.frame < 0 ? 0 : this.now - this.frame
    const old = this.previous,
      v = this.velocity
    if (dt > 0.0001 && dt < 0.12) {
      v.x = (eye.x - old.x) / dt
      v.y = (eye.y - old.y) / dt
      v.z = (eye.z - old.z) / dt
      // A camera cut is a new listener position, never a very fast flight.
      if (v.x * v.x + v.y * v.y + v.z * v.z > 95 * 95) v.x = v.y = v.z = 0
    } else v.x = v.y = v.z = 0
    old.x = eye.x
    old.y = eye.y
    old.z = eye.z
    this.frame = this.now

    let n = 0
    for (const s of this.waves) {
      // Freeze the source at the flash. Advect and expand the wave on
      // each step, using the current wind only for the new part of the path.
      if (!Number.isFinite(s.stamp)) {
        s.stamp = this.now + s.after
        s.updated = s.stamp
      }
      if (s.stamp > this.now) {
        this.waves[n++] = s
        continue
      }
      const step = this.now - s.updated
      s.updated = this.now
      s.radius += step * air.speed
      s.dx += step * air.wind.x
      s.dy += step * air.wind.y
      s.dz += step * air.wind.z
      const p = s.position
      const remaining = air.intercept(eye.x - p.x - s.dx, eye.y - p.y - s.dy, eye.z - p.z - s.dz, s.radius, v)
      const lead = remaining / speed
      if (lead > lookahead) {
        this.waves[n++] = s
        if (!predict || (s.event !== 'boom' && s.event !== 'bang' && s.event !== 'launch')) continue
        this.atEar.x = eye.x + v.x * remaining
        this.atEar.y = eye.y + v.y * remaining
        this.atEar.z = eye.z + v.z * remaining
        predict(s, lead, this.now - s.stamp + remaining, this.atEar)
        continue
      }
      const ear = this.atEar
      ear.x = eye.x + v.x * remaining
      ear.y = eye.y + v.y * remaining
      ear.z = eye.z + v.z * remaining
      const age = this.now - s.stamp
      // If the wave crossed between two frames retain the interpolated
      // arrival time, never a full extra frame of apparent distance.
      const overshoot =
        remaining === 0
          ? Math.max(0, s.radius - Math.hypot(eye.x - p.x - s.dx, eye.y - p.y - s.dy, eye.z - p.z - s.dz)) /
            air.speed
          : 0
      receive(s, lead, Math.max(0, age + remaining - overshoot), ear)
    }
    this.waves.length = n
  }
}

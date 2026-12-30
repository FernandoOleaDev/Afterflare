// One world unit is a metre in the acoustic model. Uniform moving air,
// straight paths, dry gas. This is separate from the presentation clock.
export interface Site {
  x: number
  y: number
  z: number
}
export const sonicSpeed = (celsius: number) => 331.3 * Math.sqrt(1 + celsius / 273.15)
const still = { x: 0, y: 0, z: 0 }

export class AirPath {
  temperature = 20
  offset = 0
  wind: Site = still
  private anchor: Site = still
  attach(anchor: Site, wind: Site) {
    this.anchor = anchor
    this.wind = wind
  }
  receiver(camera?: Site): Site {
    if (!this.offset) return camera ?? { x: 0, y: 1.65, z: 0 }
    return { x: this.anchor.x, y: 1.65, z: this.anchor.z + this.offset }
  }
  // With uniform wind w, a pulse expands from origin + w*t. Solve
  // |listener - origin - w*t| = c*t for the positive time of flight.
  seconds(a: Site, b: Site) {
    const dx = b.x - a.x,
      dy = b.y - a.y,
      dz = b.z - a.z
    const w = this.wind
    const c = sonicSpeed(this.temperature)
    const k = c * c - w.x * w.x - w.y * w.y - w.z * w.z
    const dot = dx * w.x + dy * w.y + dz * w.z
    return (Math.sqrt(dot * dot + k * (dx * dx + dy * dy + dz * dz)) - dot) / k
  }
}

export type Signal = {
  event: string
  position: Site
  intensity: number
  id: string
  tag: number
  stamp: number
  due: number
  end?: boolean
}

// The scene publishes transient sources after presenting the frame. A
// moving listener is sampled again while the wave is travelling. Hand off
// only the last few milliseconds to the sample-accurate Web Audio clock.
export class Wavefronts {
  private waves: Signal[] = []
  private now = 0
  private last = -1
  private rate = 1
  get active() {
    return this.waves.length > 0
  }
  clear() {
    this.waves.length = 0
    this.last = -1
    this.now = 0
  }
  clock(at: number, rate: number) {
    if (this.last >= 0) this.now += Math.max(0, at - this.last) * this.rate
    this.last = at
    this.rate = rate
  }
  emit(event: string, p: Site, intensity: number, after: number, id: string, tag: number) {
    this.waves.push({ event, position: { x: p.x, y: p.y, z: p.z }, intensity, id, tag, stamp: NaN, due: after })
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
    receive: (s: Signal, remaining: number, travel: number) => void,
    observe?: (s: Signal, metres: number, seconds: number) => void,
    lookahead = 0.062,
  ) {
    this.clock(at, speed)
    let n = 0
    for (const s of this.waves) {
      const p = s.position
      const travel = air.seconds(p, eye)
      if (!Number.isFinite(s.stamp)) {
        s.stamp = this.now + s.due
        observe?.(s, Math.hypot(p.x - eye.x, p.y - eye.y, p.z - eye.z), travel)
      }
      const lead = (travel - (this.now - s.stamp)) / speed
      if (lead <= lookahead) receive(s, Math.max(0, lead), travel)
      else this.waves[n++] = s
    }
    this.waves.length = n
  }
}

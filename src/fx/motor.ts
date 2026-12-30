import { Vector3 } from 'three'
import type { ParticleRenderer, RGB } from './render'

const core: RGB = [1, 0.88, 0.54]
const warm: RGB = [1, 0.43, 0.115]
const jitter = () => Math.random() - 0.5

// Hot gas and the faint cold wake have different lifetimes. Transport the
// luminous core in a short queue of parcels in world space. A detached parcel
// can drift after the body turns and also when thrust has already dropped out.
class Parcel {
  position = new Vector3()
  velocity = new Vector3()
  heat = 0
}

export class Exhaust {
  private stream: Parcel[] = []
  private free: Parcel[] = []
  private axis = new Vector3()
  private samplingClock = 0
  // Reposition a single continuous jet voice along the interpolated path.
  readonly soundStep = 1 / 30
  nextSound = this.soundStep
  flecks = 0
  residual = 0
  constructor(readonly previous: Vector3) {}
  advance(dt: number, at: Vector3, velocity: Vector3, wind: Vector3, output: number) {
    // The outlet can glow after the gas column and its sound have stopped.
    const loss = output > this.residual ? 6.9 : 0.72
    this.residual += (output - this.residual) * (1 - Math.exp(-dt * loss))
    const steps = Math.max(1, Math.ceil(dt * 240)),
      h = dt / steps
    const drag = 1 - Math.exp(-h * 12),
      cooling = Math.exp(-h * 28)
    const axis = this.axis.copy(velocity)
    if (axis.lengthSq() < 0.001) axis.set(0, 1, 0)
    else axis.normalize()
    for (let i = 1; i <= steps; i++) {
      for (const node of this.stream) {
        node.velocity.lerp(wind, drag)
        node.position.addScaledVector(node.velocity, h)
        node.heat *= cooling
        if (node.position.y < 0.009) node.heat = 0
      }
      while (this.stream.length && this.stream[0].heat < 0.043) this.free.push(this.stream.shift()!)
      // Uniform spacing in simulation time even on high refresh displays.
      this.samplingClock += h
      if (this.samplingClock < 1 / 240 - 1e-8) continue
      this.samplingClock -= 1 / 240
      if (output < 0.044) continue
      const node = this.free.pop() ?? new Parcel()
      node.position.lerpVectors(this.previous, at, i / steps)
      node.velocity.copy(velocity).addScaledVector(axis, -(1.63 + output * (3.28 + jitter() * 0.42)))
      node.velocity.x += jitter() * 0.18
      node.velocity.z += jitter() * 0.18
      node.heat = output * (1 + 0.19 * jitter())
      this.stream.push(node)
    }
    this.previous.copy(at)
  }
  draw(renderer: ParticleRenderer) {
    // Each segment spans adjacent advected samples. The pixel filter on
    // streaks integrates the endpoints without piling up bright disks.
    let a = this.previous
    for (let i = this.stream.length - 1; i >= 0; i--) {
      const node = this.stream[i],
        b = node.position
      const hot = Math.min(1, node.heat)
      if (hot > 0.043) {
        renderer.streak(
          b.x,
          b.y,
          b.z,
          a.x,
          a.y,
          a.z,
          0.0025 + 0.007 * hot,
          core,
          1.56 * Math.sqrt(hot),
          0,
          1 - hot,
        )
        renderer.streak(b.x, b.y, b.z, a.x, a.y, a.z, 0.005 + 0.02 * hot, warm, 0.53 * Math.sqrt(hot), 0, 1 - hot)
      }
      a = b
    }
  }
}

import * as T from 'three'
import { fragmentGeometry, fragmentMaterial, Remnant } from './flakes'

const { sin, cos, exp, PI } = Math
const { clamp, lerp, smoothstep } = T.MathUtils
const random = (lo: number, hi: number) => lerp(lo, hi, Math.random())
const turn = () => random(0, 2 * PI)
const ground = (x: number) => (Math.abs(x) > 7 ? 0.14 : 0)

// A radial scorch with a broken ash rim, charred centre, and fine sprays of carbon.
// Mipmaps keep the individual grains from flashing as the camera recedes.
function residue() {
  const size = 256
  const pixels = new Uint8Array(size * size * 4)
  const field = Float32Array.from({ length: 256 * 256 }, () => Math.random())
  const sample = (x: number, y: number) => field[(x & 255) + 256 * (y & 255)]
  const noise = (x: number, y: number) => {
    const i = Math.floor(x),
      j = Math.floor(y),
      u = x - i,
      v = y - j
    return lerp(lerp(sample(i, j), sample(i + 1, j), u), lerp(sample(i, j + 1), sample(i + 1, j + 1), u), v)
  }
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const index = 4 * (y * size + x)
      const u = (x + 0.5) / 128 - 1,
        v = (y + 0.5) / 128 - 1
      const radius = Math.hypot(u, v)
      const angle = Math.atan2(u, v)
      const clumps = noise(5 * u, 5 * v) * 0.47 + noise(17 * u, 17 * v) * 0.33 + noise(49 * u, 49 * v) * 0.2
      const streaks = noise(17 * cos(angle), 17 * sin(angle))
      const grain = sample(x, y)
      const r = radius + (clumps - 0.5) * 0.49 + (streaks - 0.5) * 0.3 + (grain - 0.5) * 0.14
      const soot = 1 - smoothstep(r, 0.09, 0.75)
      const powder = smoothstep(clumps * grain, 0.32, 0.7) * (1 - smoothstep(r, 0.37, 0.87))
      const fleck = grain > 0.986 && r < 0.86
      const c = fleck ? random(4, 143) : 5 + grain * 6 + powder * 103
      pixels[index] = c
      pixels[index + 1] = c * 0.94
      pixels[index + 2] = c * 0.91
      pixels[index + 3] =
        255 * Math.max(0.88 * soot, 0.77 * powder, fleck ? 0.92 : 0) * (1 - smoothstep(radius, 0.87, 1))
    }
  const map = new T.DataTexture(pixels, size, size)
  map.colorSpace = T.SRGBColorSpace
  map.generateMipmaps = true
  map.minFilter = T.LinearMipmapLinearFilter
  map.magFilter = T.LinearFilter
  map.anisotropy = 4
  map.needsUpdate = true
  return map
}

type Flake = {
  mesh: T.InstancedMesh
  slot: number
  position: T.Vector3
  velocity: T.Vector3
  scale: T.Vector3
  matter: Remnant
  orientation: T.Quaternion
  torqueArm: T.Vector3
  spin: T.Vector3
  drag: number
  lift: number
  landed: boolean
  face: number
}

const piecesPerMesh = 1024
const marksPerMesh = 128

/** Fragments stop integrating after impact and cooling. Their instance slots stay until clear(). */
export class Ash {
  private day = new T.Uniform(0)
  private material = fragmentMaterial(this.day)
  private trail = new T.MeshLambertMaterial({
    map: residue(),
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  })
  private plane = new T.PlaneGeometry(2, 2).rotateX(-PI * 0.5)
  private clouds: T.InstancedMesh[] = []
  private marks: T.InstancedMesh[] = []
  private moving: Flake[] = []
  private transform = new T.Object3D()
  private color = new T.Color()

  private normal = new T.Vector3()
  private flow = new T.Vector3()
  private lever = new T.Vector3()
  private delta = new T.Quaternion()
  private settling = 0
  constructor(
    private scene: T.Scene,
    private impact?: (point: T.Vector3, strength: number) => void,
    private smoke?: (point: T.Vector3, energy: number) => void,
  ) {}

  get active() {
    return this.moving.length > 0
  }

  clear() {
    this.settling = 0
    this.moving.length = 0
    for (const mesh of [...this.clouds, ...this.marks]) {
      mesh.count = 0
      mesh.visible = false
    }
  }

  private batch(marks = false) {
    const list = marks ? this.marks : this.clouds
    const capacity = marks ? marksPerMesh : piecesPerMesh
    let mesh = list.find((m) => m.count < capacity)
    // Recycle the oldest settled batch on long sessions with repeated shots.
    if (!mesh && list.length >= 8) {
      const inactive = list.findIndex((batch) => !this.moving.some((f) => f.mesh === batch))
      if (inactive >= 0) {
        mesh = list.splice(inactive, 1)[0]
        mesh.count = 0
        list.push(mesh)
      }
    }
    if (!mesh) {
      mesh = new T.InstancedMesh(
        marks ? this.plane : fragmentGeometry(capacity),
        marks ? this.trail : this.material,
        capacity,
      )
      mesh.count = 0
      mesh.name = marks ? 'Hollín en el asfalto' : 'Cenizas y papel chamuscado'
      mesh.frustumCulled = false
      if (!marks) mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
      list.push(mesh)
      this.scene.add(mesh)
    }
    mesh.visible = true
    return mesh
  }

  mark(at: T.Vector3, radius: number) {
    if (radius <= 0) return
    const mesh = this.batch(true)
    const t = this.transform
    t.position.set(at.x, ground(at.x) + 0.001, at.z)
    t.rotation.set(0, turn(), 0)
    t.scale.set(radius * random(1.16, 1.56), 1, radius * random(0.91, 1.36))
    t.updateMatrix()
    mesh.setMatrixAt(mesh.count++, t.matrix)
    mesh.instanceMatrix.needsUpdate = true
  }

  emit(at: T.Vector3, amount: number, color: string, power: number, energy?: number, fragmentScale = 1) {
    const p = clamp(power, 0, 1)
    const high = at.y > 4
    for (let i = 0; i < amount; i++) {
      const mesh = this.batch()
      const slot = mesh.count++
      const paper =
        Math.random() < (energy === undefined ? p * 0.29 : 0.53 - 0.36 * smoothstep(energy, 0.31, 1.08))
      const dust = !paper && Math.random() < 0.54
      const size =
        (dust ? random(0.004, 0.016) : paper ? random(0.018, 0.051) : random(0.01, 0.033)) *
        (p < 0.04 ? 0.153 : 0.62 + p * 0.52) *
        fragmentScale
      const phase = turn()
      const speed = (0.24 + 7.5 * p * p) * random(0.16, 1.35) * (high ? 1.8 : 1)
      const vy = high ? speed * random(-0.76, 0.66) : random(0.24, 1.32) * (1 + p * 3.1)
      const hot = Math.random() < (paper ? 0.56 : 0.35)
      const heat = energy ?? (hot ? random(0.43, 1.28) : 0)
      const bit: Flake = {
        mesh,
        slot,
        position: at.clone(),
        velocity: new T.Vector3(cos(phase) * speed, vy, sin(phase) * speed),
        scale: new T.Vector3(
          size * random(0.53, 1.12),
          size * random(0.33, 1.25),
          size * (paper ? random(1, 2.1) : random(0.61, 1.28)),
        ),
        matter: new Remnant(paper, dust, heat, energy !== undefined),
        orientation: new T.Quaternion().random(),
        torqueArm: new T.Vector3(random(-0.65, 0.65), 0.23, random(-1, 1)),
        spin: new T.Vector3(random(-16, 16), random(-9, 9), random(-16, 16)),
        drag: high ? random(0.62, 1.76) : dust ? random(4, 7.2) : random(1.48, 3.8),
        lift: high ? 0 : dust || p === 0 ? random(7, 18) : random(0, 4),
        landed: false,
        face: 1,
      }
      bit.position.y = Math.max(ground(at.x) + 0.013, bit.position.y)
      if (paper) this.color.set(color).multiplyScalar(random(0.34, 0.95))
      else if (dust) this.color.set(Math.random() < 0.51 ? 0xccbfb0 : 0x736d63).multiplyScalar(random(0.51, 1.12))
      else this.color.set(Math.random() < 0.77 ? 0x221f1c : 0x624837).multiplyScalar(random(0.42, 1.06))
      mesh.setColorAt(slot, this.color)
      mesh.instanceColor!.needsUpdate = true
      this.moving.push(bit)
      this.write(bit)
    }
  }

  private write(f: Flake) {
    const t = this.transform
    t.position.copy(f.position)
    t.scale.copy(f.scale)
    t.quaternion.copy(f.orientation)
    t.updateMatrix()
    f.mesh.setMatrixAt(f.slot, t.matrix)
    f.mesh.instanceMatrix.needsUpdate = true
    f.matter.write(f.mesh.geometry, f.slot, f.face)
  }

  private advance(f: Flake, dt: number, wind: T.Vector3) {
    const v = f.velocity
    const gust = 0.61 * smoothstep(f.position.y, 0.018, 1.8) + 0.09
    const flow = this.flow.copy(wind).multiplyScalar(gust).sub(v)
    const speed = flow.length()
    const released = f.matter.step(dt, speed, f.landed)
    if (released > 0 && f.scale.z > 0.014 && Math.random() < released * 0.87)
      this.smoke?.(f.position, Math.min(1, f.matter.peak))
    if (f.landed) return

    // A broadside scrap presents more area than an edge-on one. Pressure
    // acts off-centre, so it turns the scrap and changes the next air load.
    const n = this.normal.set(0, 1, 0).applyQuaternion(f.orientation)
    const projected = n.dot(flow)
    const area = Math.abs(projected) / Math.max(0.001, speed)
    const load = (f.drag * (0.61 + 0.56 * area)) / (0.46 + 0.54 * f.matter.weight)
    const drag = 1 - exp(-dt * load)
    v.addScaledVector(flow, drag * 0.78).addScaledVector(n, projected * drag * 0.46)
    v.y += (f.lift - 9.81) * dt
    f.lift *= exp(-dt * 2.35)
    f.position.addScaledVector(v, dt)
    const torque = this.lever.copy(f.torqueArm).applyQuaternion(f.orientation).cross(n)
    f.spin.addScaledVector(torque, dt * projected * 13 * area).multiplyScalar(exp(-dt * 0.83))
    f.spin.clampLength(0, 32)
    const rate = f.spin.length()
    if (rate > 0.001) {
      this.delta.setFromAxisAngle(this.lever.copy(f.spin).divideScalar(rate), dt * rate)
      f.orientation.premultiply(this.delta).normalize()
    }
  }

  update(dt: number, wind: T.Vector3, day: boolean) {
    this.day.value = Number(day)
    // Select a single strong contact per short interval, even when many
    // flakes land in the same frame. The impact is spatialized at the curb.
    this.settling -= dt
    let loudest = 0
    let contact: T.Vector3 | undefined
    for (let i = this.moving.length - 1; i >= 0; i--) {
      const f = this.moving[i]
      const v = f.velocity,
        p = f.position
      for (let left = dt; left > 0;) {
        const h = Math.min(left, 1 / 60)
        left -= h
        this.advance(f, h, wind)
        if (f.landed) continue
        if (p.y < 8 && Math.abs(p.x) > 9.73 && p.z > -60 && p.z < 48) {
          p.x = Math.sign(p.x) * 9.73
          v.x *= -0.26
          v.y *= 0.82
        }
        const floor = ground(p.x) + 0.002
        if (p.y <= floor) {
          p.y = floor
          if (this.settling <= 0 && f.scale.z > 0.027 && v.y < -0.67) {
            const strength = Math.min(1, -v.y * f.scale.z * 4)
            if (strength > loudest) {
              loudest = strength
              contact = p
            }
          }
          if (v.y < -1.7 && f.drag < 3) {
            v.y *= -0.19
            v.x *= 0.43
            v.z *= 0.43
            f.spin.multiplyScalar(0.48)
          } else {
            // Project the sheet's long axis onto the road and preserve its
            // heading. Motion stops, but heat continues to drain into the road.
            const axis = this.normal.set(0, 0, 1).applyQuaternion(f.orientation)
            const yaw = Math.atan2(axis.x, axis.z)
            f.face = this.normal.set(0, 1, 0).applyQuaternion(f.orientation).y < 0 ? -1 : 1
            f.orientation.setFromAxisAngle(this.normal.set(0, 1, 0), yaw)
            if (f.face < 0) f.orientation.multiply(this.delta.setFromAxisAngle(this.normal.set(0, 0, 1), PI))
            f.velocity.setScalar(0)
            f.landed = true
          }
        }
      }
      this.write(f)
      if (f.landed && !f.matter.peak) {
        this.moving[i] = this.moving[this.moving.length - 1]
        this.moving.pop()
      }
    }
    if (contact) {
      this.impact?.(contact, loudest)
      this.settling = random(0.022, 0.054)
    }
  }
}

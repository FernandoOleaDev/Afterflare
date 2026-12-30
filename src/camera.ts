import * as T from 'three'
import type { Kind } from './catalog'
import type { Fireworks } from './fx'
import { treeBeds } from './world/garden'
const obstacles = treeBeds.flatMap((lane) =>
  [...lane.palms, ...lane.oranges, -51, -36, -21, -6, 9, 24, 39].map((z) => ({ x: lane.x, z })),
)

export type View = 'home' | 'walk' | 'follow' | 'orbit' | 'ignite'
const { clamp, smoothstep, lerp } = T.MathUtils
const up = new T.Vector3(0, 1, 0)
const level = new T.Plane(up, 0)

// The shot belongs to the world. The lens can move or switch rigs without
// touching the position or the clock of the current effect.
export class CameraRig {
  readonly eye = new T.PerspectiveCamera(56, 1, 0.045, 600)
  readonly keys = new Set<string>()
  private target = new T.Vector3()
  private closeEye = new T.Vector3()
  private closeLook = new T.Vector3()
  inspect(tip: T.Vector3, kind: Kind) {
    this.view = 'ignite'
    this.keys.clear()
    this.zoom = 1
    this.closeLook.copy(tip)
    const length =
      (kind === 'chain' ? 0.51 : kind === 'cracker' ? 0.32 : kind === 'spinner' ? 0.44 : 0.42) *
      Math.max(1, Math.min(1.45, 0.79 / this.eye.aspect))
    this.closeEye.set(kind === 'cracker' ? 0.115 : -0.075, length * 0.48, length).add(tip)
    this.eye.position.copy(this.closeEye)
    this.eye.lookAt(tip)
    this.eye.zoom = 1
    this.eye.updateProjectionMatrix()
    this.eye.updateMatrixWorld()
    this.changed('ignite')
    this.motion = true
  }
  private goal = new T.Vector3()
  private mouse = new T.Vector2()
  private ray = new T.Raycaster()
  private yaw = 0
  private pitch = 0.114
  private motion = true
  private zoom = 1
  private phase = 0
  private reversed = false
  private angle = 0
  view: View = 'home'
  constructor(private changed: (v: View) => void) {
    this.eye.position.set(0, 1.65, 0)
    this.eye.rotation.order = 'YXZ'
  }
  get moving() {
    return this.motion || this.keys.size > 0 || this.view === 'orbit'
  }
  set(view: View, anchor: T.Vector3) {
    if (view === 'walk' && this.view !== 'walk') {
      this.pitch = this.eye.rotation.x
      this.yaw = this.eye.rotation.y
    }
    if (view === 'follow' || view === 'orbit') {
      this.reversed = this.eye.position.z < anchor.z
      this.angle = Math.atan2(this.eye.position.x - anchor.x, this.eye.position.z - anchor.z)
      this.phase = 0
    }
    if (view === 'home' || this.view === 'ignite') this.zoom = 1
    this.keys.clear()
    this.view = view
    this.motion = true
    this.changed(view)
  }
  look(dx: number, dy: number, height: number) {
    if (this.view !== 'walk') this.set('walk', this.target)
    this.yaw -= (dx * 2.15) / height / this.eye.zoom
    this.pitch = clamp(this.pitch - (dy * 1.65) / height / this.eye.zoom, -1.52, 1.54)
    this.motion = true
  }
  wheel(delta: number) {
    this.zoom = clamp(this.zoom * Math.exp(-delta * 0.001), 0.69, 3.8)
    this.motion = true
  }
  // Shoot a ray onto the road, or use its horizontal bearing for sky clicks.
  placement(aerial: boolean, u = 0.5, v = 0.5) {
    const from = this.eye.position
    this.mouse.set(u * 2 - 1, 1 - v * 2)
    this.ray.setFromCamera(this.mouse, this.eye)
    const p = new T.Vector3()
    const hit = this.ray.ray.intersectPlane(level, p)
    if (!hit || (aerial && v < 0.595) || (u === 0.5 && v === 0.5)) {
      p.copy(this.ray.ray.direction)
        .setY(0)
        .normalize()
        .multiplyScalar(aerial ? 24 : 5.3)
        .add(from)
    }
    if (aerial && this.view === 'home' && p.z > -17) p.z = -22
    return p.set(clamp(p.x, -6.43, 6.43), 0, clamp(p.z, -54, 42))
  }
  update(dt: number, anchor: T.Vector3, kind: Kind, aerial: boolean, fx: Fireworks, time: number, shake: number) {
    const c = this.eye,
      k = 1 - Math.exp(-dt * 9)
    const subject = this.target.copy(anchor)
    const goal = this.goal
    let yaw = this.yaw,
      pitch = this.pitch
    let factor = aerial ? Math.min(1, c.aspect / 0.77) : 1
    if (this.view === 'ignite') {
      goal.copy(this.closeEye)
      subject.copy(this.closeLook)
      factor = 1
    } else if (this.view === 'walk') {
      const key = (name: string) => Number(this.keys.has(name))
      const advance = key('KeyW') - key('KeyS'),
        side = key('KeyD') - key('KeyA')
      const pace =
        (dt * (key('ShiftLeft') || key('ShiftRight') ? 8.2 : 3.85)) / Math.max(1, Math.hypot(advance, side))
      goal.copy(c.position)
      const curb = (x: number) => 0.14 * smoothstep(Math.abs(x), 6.87, 7.23)
      goal.x = clamp(goal.x + pace * (side * Math.cos(yaw) - advance * Math.sin(yaw)), -9.04, 9.04)
      goal.z = clamp(goal.z - pace * (advance * Math.cos(yaw) + side * Math.sin(yaw)), -47, 34)
      if (goal.y < 9) {
        for (const o of obstacles) {
          const dx = goal.x - o.x,
            dz = goal.z - o.z
          const d = Math.hypot(dx, dz)
          if (d < 0.58 && d > 0.0001) {
            goal.x = o.x + (0.58 * dx) / d
            goal.z = o.z + (0.58 * dz) / d
          }
        }
        if (goal.y > 2.42) goal.x = clamp(goal.x, -8.65, 8.65)
      }
      goal.y = clamp(
        goal.y + pace * (key('KeyE') - key('KeyQ')) + curb(goal.x) - curb(c.position.x),
        0.28 + curb(goal.x),
        16,
      )
      c.position.copy(goal)
      c.rotation.set(pitch, yaw, 0)
    } else if (this.view === 'home') {
      goal.set(0, 1.65, 0)
      yaw = 0
      pitch = aerial ? 0.114 : -0.193
    } else {
      const orbit = this.view === 'orbit'
      const sign = this.reversed ? -1 : 1
      this.phase += dt
      const ease = smoothstep(time, 0.02, 1.34)
      const open = smoothstep(time, 0.49, 2.1)
      const returnToStart = smoothstep(time, 3.7, 5.75)
      const rocket = kind === 'rocket'
      const spinner = kind === 'spinner'
      const launch = rocket ? open * (1 - returnToStart) : 1
      if (aerial) {
        if (!orbit && rocket && time >= 0) {
          subject.lerp(fx.emitter, 1 - returnToStart)
          subject.y = Math.max(0.48, subject.y)
        } else subject.y = orbit || !rocket ? 5.8 : 0.48
      } else if (spinner && fx.inFlight) subject.copy(fx.emitter)
      else subject.y = kind === 'fountain' ? 1.41 : kind === 'smoke' ? 1.07 : kind === 'sparkler' ? 0.85 : 0.22
      if (orbit) {
        if (aerial) {
          goal.set(
            anchor.x + 6 * Math.sin(this.phase * 0.44 + this.angle),
            3.7 + Math.sin(this.phase * 0.32) * 1.6,
            anchor.z + sign * 21,
          )
        } else {
          const az = this.angle + this.phase * 0.42
          const radius = kind === 'fountain' || kind === 'smoke' ? 5.4 : 3.4
          goal.set(
            subject.x + radius * Math.sin(az),
            1.52 + 0.32 * Math.sin(this.phase * 0.66),
            subject.z + radius * Math.cos(az),
          )
        }
      } else if (aerial) {
        const lift = rocket ? ease * (1 - returnToStart) : 0.35
        goal.set(
          anchor.x + sign * (0.86 + lift * 3.1),
          1.19 + lift * 5.22,
          anchor.z + sign * lerp(3.35, 21.8, launch),
        )
      } else
        goal.set(
          subject.x + 0.94,
          spinner ? 1.54 : 1.04,
          subject.z + sign * (kind === 'fountain' || kind === 'smoke' ? 5.2 : 2.55),
        )
      goal.x = clamp(goal.x, -6.51, 6.51)
      goal.z = clamp(goal.z, -72, 65)
    }
    if (this.view === 'walk') factor = 1
    c.zoom = lerp(c.zoom, this.zoom * factor, k)
    if (this.view !== 'walk') {
      c.position.lerp(goal, k)
      if (this.view !== 'home') {
        const dx = c.position.x - subject.x,
          dz = c.position.z - subject.z
        yaw = Math.atan2(dx, dz)
        pitch =
          Math.atan2(subject.y - c.position.y, Math.hypot(dx, dz)) -
          (this.view === 'ignite'
            ? Math.atan((0.128 * Math.tan((c.fov * Math.PI) / 360)) / c.zoom)
            : aerial
              ? 0.122
              : 0.073)
      }
      const turn = yaw - c.rotation.y
      c.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * k
      // Keep the tip on the reticle at 43.6% screen height, even under zoom.
      c.rotation.x = this.view === 'ignite' ? pitch : lerp(c.rotation.x, pitch, k)
    }
    this.motion =
      c.position.distanceToSquared(goal) > 0.000002 ||
      Math.abs(c.rotation.x - pitch) > 0.0001 ||
      Math.abs(Math.sin(0.5 * (c.rotation.y - yaw))) > 0.0001 ||
      Math.abs(c.zoom - this.zoom * factor) > 0.0001
    c.updateProjectionMatrix()
    if (shake > 0.00001) {
      c.projectionMatrix.elements[8] += shake * (Math.random() * 2 - 1)
      c.projectionMatrix.elements[9] += shake * (Math.random() * 2 - 1)
      c.projectionMatrixInverse.copy(c.projectionMatrix).invert()
    }
    c.updateMatrixWorld()
  }
}

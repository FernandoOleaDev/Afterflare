import { streetObstacles } from './world/furniture'
import * as T from 'three'
import type { Kind } from './catalog'
import type { Fireworks } from './fx'
import { treeBeds } from './world/garden'
const obstacles = treeBeds.flatMap((lane) =>
  [...lane.palms, ...lane.oranges, -51, -36, -21, -6, 9, 24, 39].map((z) => ({ x: lane.x, z })),
)

obstacles.push(...streetObstacles)
export type View = 'home' | 'walk' | 'follow' | 'orbit' | 'overlook' | 'ignite'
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
      (kind === 'chain'
        ? 0.51
        : kind === 'rocket'
          ? 0.313
          : kind === 'cracker'
            ? 0.32
            : kind === 'spinner'
              ? 0.44
              : 0.42) * Math.max(1, Math.min(1.45, 0.79 / this.eye.aspect))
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
  private gaze = new T.Quaternion()
  private correction = new T.Quaternion()
  private aim = new T.Vector3()
  private forward = new T.Vector3(0, 0, -1)
  private right = new T.Vector3(1, 0, 0)
  private mouse = new T.Vector2()
  private ray = new T.Raycaster()
  private yaw = 0
  private pitch = 0.114
  private motion = true
  private zoom = 1
  footprint = 1
  salvo = 0
  private phase = 0
  private cut = false
  private setback = 185
  private readonly tripod = new T.Vector3()
  setOverlook(metres: number) {
    this.setback = clamp(metres, 65, 260)
    this.motion = true
  }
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
    const leaving = this.view === 'overlook' && view !== 'overlook'
    this.cut = leaving || (view === 'overlook' && this.view !== 'overlook')
    if (this.cut) this.zoom = 1
    if (view === 'overlook') this.tripod.copy(anchor)
    if (view === 'walk' && leaving) {
      // Return to the avenue when leaving the hill on foot.
      this.eye.position.set(0, 1.65, 0)
      this.eye.rotation.set(0.114, 0, 0)
    }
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
  // Manual placements must match an actual point under the cursor.
  onRoad(u: number, v: number) {
    this.mouse.set(u * 2 - 1, 1 - v * 2)
    this.ray.setFromCamera(this.mouse, this.eye)
    const p = this.ray.ray.intersectPlane(level, new T.Vector3())
    if (!p || Math.abs(p.x) > 6.4 || p.z < -54 || p.z > 42) return null
    return p
  }
  // Shoot a ray onto the road, or use its horizontal bearing for sky clicks.
  placement(aerial: boolean, u = 0.5, v = 0.5, rocket = false) {
    const from = this.eye.position
    this.mouse.set(u * 2 - 1, 1 - v * 2)
    this.ray.setFromCamera(this.mouse, this.eye)
    const p = new T.Vector3()
    const hit = this.ray.ray.intersectPlane(level, p)
    if (this.view === 'overlook') {
      // A sky click from the hillside fires the current piece in the road.
      if (!hit || Math.abs(p.x) > 6.43 || p.z < -54 || p.z > 42) return this.tripod.clone()
      return p
    }
    if (!hit || (aerial && v < 0.595) || (u === 0.5 && v === 0.5)) {
      p.copy(this.ray.ray.direction)
        .setY(0)
        .normalize()
        .multiplyScalar(aerial && !rocket ? 24 : 5.3)
        .add(from)
    }
    if (aerial && !rocket && this.view === 'home' && p.z > -17) p.z = -22
    return p.set(clamp(p.x, -6.43, 6.43), 0, clamp(p.z, -54, 42))
  }
  update(dt: number, anchor: T.Vector3, kind: Kind, aerial: boolean, fx: Fireworks, time: number, shake: number) {
    const c = this.eye,
      k = this.cut ? 1 : 1 - Math.exp(-dt * 9)
    const subject = this.target.copy(anchor)
    const goal = this.goal
    const fromStreet = kind === 'rocket' && (this.view === 'home' || this.view === 'follow')
    let turning = false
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
    } else {
      const home = this.view === 'home'
      const orbit = this.view === 'orbit'
      const sign = !home && this.reversed ? -1 : 1
      const rocket = kind === 'rocket'
      const spinner = kind === 'spinner'
      const now = fx.elapsed
      // The preview has no transport clock. It is an actual launch advanced
      // to the opening, so frame its live position just like any other shot.
      const following = fx.duration > 0 && (time >= 0 || (rocket && now > 0))
      const rising = following && (rocket || spinner)
      // Keep following the drifting plume after the UI is ready to
      // launch again. A new ignition immediately returns to the product.
      const linger = aerial && time >= 0 && !home ? (rocket ? 4.2 : 2.55) : 0
      const release = following
        ? smoothstep(now, fx.duration + linger - (linger ? 1.84 : 1.21), fx.duration + linger)
        : 1
      const shot = 1 - release
      const az = this.angle + this.phase * 0.42
      this.phase += dt
      if (aerial) {
        const height = fx.sequenceHeight
        const rise = rocket ? smoothstep(fx.emitter.y, 0.28, 41) * shot : 0
        if (rocket) {
          subject.y = 0.51
          if (rising) subject.lerp(fx.crownCenter, shot)
        } else {
          // A whole volley occupies a stable composition. Avoid whipping
          // from the ground to the sky on every shot of a battery.
          subject.y = 0.58 + height * 0.69 * smoothstep(now, 0, 1.24) * shot
        }
        if (home) {
          goal.set(0, 1.65, rocket ? 0 : Math.max(0, anchor.z + 33) * shot)
        } else if (orbit) {
          goal.set(
            anchor.x + 5.3 * Math.sin(az),
            3.24 + 1.25 * Math.sin(this.phase * 0.32) + rise * 7.6,
            anchor.z + sign * (rocket ? 23 : 34),
          )
        } else if (rocket) {
          // A person looks up from beside the launch point. The lens
          // can track a drifting shell, but the observer stays on the road.
          goal.set(anchor.x + sign * 0.89, 1.65, anchor.z + sign * 3.85)
        } else {
          goal.set(anchor.x + sign * 2.45, 1.51, anchor.z + sign * lerp(10, 34, smoothstep(now, 0, 0.93) * shot))
        }
        const portrait = Math.min(1, c.aspect / (rocket ? 0.85 : 1.19))
        // Preserve the angle subtended by the approaching shell in close
        // tracking views, without taking away manual wheel magnification.
        const distance = goal.distanceTo(subject)
        const cone = Math.sqrt(Math.max(1, distance * distance - fx.crownRadius * fx.crownRadius))
        const fit = (0.415 * cone) / Math.max(1, fx.crownRadius)
        const frame = rocket ? clamp(Math.min(distance / 53, fit), 0.49, 2.65) : height < 30 ? 1.02 : 0.79
        const opening = rocket ? rise : smoothstep(now, 0, 1.06) * shot
        const wide = rocket && this.salvo > 1
        factor =
          portrait * lerp(wide ? Math.min(1, (c.aspect * 6) / this.salvo) : 1, wide ? frame * 0.8 : frame, opening)
      } else {
        const tall = kind === 'fountain' || kind === 'smoke'
        subject.y = kind === 'fountain' ? 1.41 : kind === 'smoke' ? 1.07 : kind === 'sparkler' ? 0.85 : 0.22
        if (spinner && rising) subject.copy(fx.emitter)
        const lift = spinner ? smoothstep(subject.y, 0.2, 9) : 0
        if (home) {
          goal.set(0, 1.65, Math.max(0, subject.z + (tall ? 5.1 : 3.1)))
        } else if (orbit) {
          const radius = (tall ? 5.4 : 3.4) + lift * 2.27
          goal.set(
            subject.x + radius * Math.sin(az),
            1.52 + 0.32 * Math.sin(this.phase * 0.66) + lift * subject.y * 0.78,
            subject.z + radius * Math.cos(az),
          )
        } else {
          const closeSmoke = kind === 'smoke',
            chain = kind === 'chain',
            cracker = kind === 'cracker'
          if (closeSmoke) subject.y = 0.32
          if (chain) subject.y = 0.05 * this.footprint
          if (cracker) subject.y = 0.1 * this.footprint
          goal.set(
            subject.x + (closeSmoke ? 0.35 : chain ? 0.76 : cracker ? 0.26 : 0.94),
            spinner ? 1.21 + subject.y * 0.74 : closeSmoke ? 0.73 : chain ? 1.59 : cracker ? 0.47 : 1.04,
            subject.z +
              sign * (closeSmoke ? 1.58 : tall ? 4.7 : chain ? 1.87 : cracker ? 0.88 : 2.55 + lift * 2.54),
          )
        }
        if (kind === 'cracker') factor = Math.min(1, c.aspect / 0.8)
        if (spinner || kind === 'chain') factor = Math.min(1, c.aspect / (kind === 'chain' ? 1.09 : 0.66))
      }
      if (!home && !orbit && kind === 'fountain') {
        const spray = following ? smoothstep(fx.progress, 0, 0.115) * (1 - smoothstep(fx.progress, 0.84, 1)) : 0
        subject.y = 0.24 + 0.91 * spray
        goal.set(subject.x + 0.29 + 0.41 * spray, 0.54 + 0.5 * spray, subject.z + sign * (1.21 + 3.49 * spray))
      }
      if (!home && !orbit && (kind === 'chain' || kind === 'cracker')) goal.lerp(subject, 1 - this.footprint)
      if (this.view === 'overlook') {
        // A real, stationary camera above the roofs. Pan and change lens
        // while tracking, never move the listener with the ascending shell.
        const d = this.setback
        goal.set(this.tripod.x, 11 + d * 0.17, this.tripod.z + d)
        const portrait = Math.min(1, c.aspect / (rocket ? 0.85 : 1.19))
        const size = rocket ? 69 : aerial ? 78 : spinner ? 22 : 14
        factor = (portrait * goal.distanceTo(subject)) / size
      } else {
        goal.x = clamp(goal.x, -6.51, 6.51)
        goal.z = clamp(goal.z, -72, 65)
      }
    }
    if (this.view === 'walk') factor = 1
    c.zoom = lerp(c.zoom, this.zoom * factor, k)
    if (this.view !== 'walk') {
      c.position.lerp(goal, k)
      const idleSky = !fromStreet && this.view === 'home' && aerial && (!fx.duration || fx.elapsed >= fx.duration)
      const dx = c.position.x - subject.x,
        dz = c.position.z - subject.z
      yaw = idleSky ? 0 : Math.atan2(dx, dz)
      const offset = this.view === 'ignite' ? 0.128 : aerial ? 0.125 : 0.087
      pitch = idleSky
        ? 0.114
        : Math.atan2(subject.y - c.position.y, Math.hypot(dx, dz)) -
          Math.atan((offset * Math.tan((c.fov * Math.PI) / 360)) / c.zoom)
      if (!fromStreet && this.view === 'home' && aerial && !idleSky) {
        // The home position is levelled after a shot, including on the
        // last frames of the simulated cloud dissipating.
        const relaxed = smoothstep(fx.elapsed, fx.duration - 0.86, fx.duration)
        const engaged = smoothstep(fx.elapsed, 0, 0.51)
        pitch = lerp(0.114, pitch, engaged * (1 - relaxed))
        yaw *= 1 - relaxed
      }
      if (fromStreet) {
        // At the zenith, yaw computed from the shell's horizontal position
        // can flip by 180 degrees in one frame. Start from the bearing of
        // the launcher and take the shortest 3D turn to the current light.
        const bearing = Math.atan2(goal.x - anchor.x, goal.z - anchor.z)
        this.aim.subVectors(subject, c.position).normalize().applyAxisAngle(up, -bearing)
        this.gaze
          .setFromAxisAngle(up, bearing)
          .multiply(this.correction.setFromUnitVectors(this.forward, this.aim))
          .multiply(
            this.correction.setFromAxisAngle(
              this.right,
              -Math.atan((offset * Math.tan((c.fov * Math.PI) / 360)) / c.zoom),
            ),
          )
        const tracking = !this.cut && fx.inFlight ? 1 - Math.exp(-dt * 29) : k
        c.quaternion.slerp(this.gaze, tracking)
        turning = c.quaternion.angleTo(this.gaze) > 0.0001
      } else {
        // Clear any roll left by zenith tracking when returning to a level view.
        c.rotation.z = 0
        const turn = yaw - c.rotation.y
        const tracking = !this.cut && (aerial || kind === 'spinner') && fx.inFlight ? 1 - Math.exp(-dt * 17) : k
        c.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * tracking
        // Keep the tip on the reticle at 43.6% screen height, even under zoom.
        c.rotation.x = this.view === 'ignite' ? pitch : lerp(c.rotation.x, pitch, tracking)
        turning =
          Math.abs(c.rotation.x - pitch) > 0.0001 || Math.abs(Math.sin(0.5 * (c.rotation.y - yaw))) > 0.0001
      }
    }
    this.cut = false
    this.motion =
      c.position.distanceToSquared(goal) > 0.000002 || turning || Math.abs(c.zoom - this.zoom * factor) > 0.0001
    c.updateProjectionMatrix()
    if (shake > 0.00001) {
      c.projectionMatrix.elements[8] += shake * (Math.random() * 2 - 1)
      c.projectionMatrix.elements[9] += shake * (Math.random() * 2 - 1)
      c.projectionMatrixInverse.copy(c.projectionMatrix).invert()
    }
    c.updateMatrixWorld()
  }
}

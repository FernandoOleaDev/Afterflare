import * as T from 'three'
import { Flame } from './world/flame'
import { makeLighter } from './world/lighter'
import type { StreetAudio } from './audio'

// A separate depth layer keeps the hand-held prop close to the eye. Both
// the wick and the hot part of the flame are projected with the same lens.
export class Ignition {
  readonly layer = new T.Scene()
  readonly pointer = new T.Vector2(0.29, -0.18)
  private lighter = makeLighter()
  private fire = new Flame(this.layer, 'lighter')
  private flameLight = new T.PointLight(0xffbb60, 0, 0.24)
  private hit = new T.Vector3()
  private flameAt = new T.Vector3()
  private clock = 0
  private next = 0
  private heat = 0
  private pressed = false
  private breeze = new T.Vector3()
  constructor(
    private audio: StreetAudio,
    private eye: T.PerspectiveCamera,
    private meter: (p: number) => void,
    private contact: (h: number, dt: number) => number,
  ) {
    const fill = new T.HemisphereLight('#ebf0ff', '#bc8c69', 1.22)
    const key = new T.DirectionalLight('#fff1cd', 2.2)
    key.position.set(1, 2, 2)
    this.layer.add(this.lighter, this.flameLight, fill, key)
  }
  day(value: number) {
    this.lighter.userData.setDay?.(value)
  }
  aim(x: number, y: number) {
    this.pointer.set(x * 2 - 1, 1 - y * 2)
  }
  private placeLighter() {
    const eye = this.eye,
      h = 0.035
    const scale = (0.2 * Math.tan((eye.fov * Math.PI) / 360)) / eye.zoom

    this.lighter.position.set(this.pointer.x * scale * eye.aspect, this.pointer.y * scale - h * 0.354, -0.2)
    eye.localToWorld(this.lighter.position)
  }
  press(pressed: boolean) {
    if (pressed && !this.pressed) {
      this.audio.start()
      this.placeLighter()
      this.audio.play('click', this.lighter.position, 0.64)
    }
    if (!pressed && this.pressed) this.audio.release('flame')
    this.pressed = pressed
  }
  reset() {
    if (this.pressed) this.audio.release('flame')
    this.pressed = false
    this.heat = 0
    this.next = 0
    this.fire.off()
    this.meter(0)
  }
  tick(dt: number, tip: T.Vector3, wind: T.Vector3, glow: T.PointLight) {
    const eye = this.eye
    this.clock += dt
    const h = 0.035
    this.placeLighter()
    this.lighter.quaternion.copy(eye.quaternion)
    this.lighter.userData.press?.(this.pressed ? 1 : 0)
    this.hit.copy(tip).project(eye)
    let accuracy = 0
    if (this.pressed) {
      this.breeze.copy(wind).multiplyScalar(0.26)
      this.flameAt.copy(this.lighter.position)
      this.fire.burn(this.flameAt, h, dt, this.breeze, 1.52)
      this.fire.centre(this.flameLight.position)
      this.flameLight.intensity = 0.0048 * this.fire.brightness
      const dx = (this.hit.x - this.pointer.x) * eye.aspect,
        dy = this.hit.y - this.pointer.y
      const distance = Math.hypot(dx, dy * 0.78)
      accuracy = (1 - T.MathUtils.smoothstep(distance, 0.092, 0.183)) * this.fire.contact(eye, tip)
      glow.color.setHex(0xffae38)
      glow.position.copy(tip)
      glow.position.z += 0.029
      glow.intensity = 0.003 + 0.012 * accuracy
      if (this.clock >= this.next) {
        this.audio.play('flame', this.flameAt, 0.34 * this.fire.brightness)
        this.next = this.clock + 0.048
      }
    } else {
      this.flameLight.intensity = 0
      glow.intensity = 0
      this.fire.off()
    }
    this.heat = this.contact(accuracy, dt)
    this.meter(this.heat)
    return this.heat >= 1
  }
}

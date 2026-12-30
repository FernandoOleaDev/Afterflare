import * as T from 'three'
import { centre, site, GranularSurface } from './surface'
import { stock, N, NX } from './bed'
import type { Ignition } from '../ignition'
import { Residue } from './residue'
import type { Flame } from '../world/flame'
import type { StreetAudio } from '../audio'
import type { Fireworks } from '../fx'

export class GrainLab {
  active = false
  mode = 0
  private surface: GranularSurface
  private residue: Residue
  private pressed = false
  private tap = false
  private orbit = false
  private previous = new T.Vector2(-1, -1)
  private radius = 10
  private yaw = 0
  private pitch = 0.77
  private range = 1.04
  private gap = 0
  private focus = new T.Vector3()
  private place = new T.Vector3()
  private maxima = new Int32Array(9 * 7)
  private status = document.querySelector<HTMLElement>('#grain-state')!
  private previewTip = document.querySelector<HTMLElement>('#grain-help')!
  private dirty = true
  get changed() {
    return this.dirty || this.moving || this.mode === 3
  }
  constructor(
    scene: T.Scene,
    private eye: T.PerspectiveCamera,
    canvas: HTMLCanvasElement,
    private audio: StreetAudio,
    private fx: Fireworks,
    private glow: T.PointLight,
    private ignition: Ignition,
    private flames: Flame[],
    private resetEffects: () => void,
  ) {
    this.surface = new GranularSurface(scene)
    this.residue = new Residue(this.surface.bed)
    this.surface.root.add(this.residue.mesh)
    const handle = (e: PointerEvent) => {
      if (!this.active) return
      e.stopImmediatePropagation()
      const box = canvas.getBoundingClientRect()
      if (e.type === 'pointerdown') {
        if (document.querySelector('#acoustics:not([hidden])')) {
          document.querySelector<HTMLButtonElement>('#listen')?.click()
          return
        }
        if (!document.querySelector<HTMLElement>('#breeze')?.hidden) {
          document.querySelector<HTMLButtonElement>('#wind')?.click()
          return
        }
        canvas.setPointerCapture(e.pointerId)
        this.orbit = e.button === 2 || e.shiftKey
        this.pressed = !this.orbit
        this.tap = this.pressed && this.mode !== 3
        if (this.pressed && this.mode === 3) this.ignition.press(true)
      } else if (e.type === 'pointermove') {
        if (this.orbit) {
          this.yaw -= e.movementX * 0.006
          this.pitch = T.MathUtils.clamp(this.pitch + e.movementY * 0.006, 0.14, 1.52)
        }
      } else this.release()
      this.ignition.aim((e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height)
      this.dirty = true
    }
    for (const ev of ['pointermove', 'pointerdown', 'pointerup', 'pointercancel'] as const)
      canvas.addEventListener(ev, handle, true)
    window.addEventListener('blur', () => this.release())
    canvas.addEventListener(
      'wheel',
      (e) => {
        if (!this.active) return
        e.stopImmediatePropagation()
        e.preventDefault()
        this.range = T.MathUtils.clamp(this.range * Math.exp(e.deltaY * 0.0011), 0.43, 2)
        this.dirty = true
      },
      { capture: true, passive: false },
    )
    for (const el of document.querySelectorAll<HTMLButtonElement>('[data-grain]'))
      el.onclick = () => this.select(Number(el.dataset.grain))
    document.querySelector<HTMLButtonElement>('#grain-clear')!.onclick = () => this.clear(false)
    document.querySelector<HTMLButtonElement>('#grain-sample')!.onclick = () => this.clear(true)
    document.querySelector<HTMLButtonElement>('#grain-auto')!.onclick = () => this.test()
    const size = document.querySelector<HTMLInputElement>('#grain-radius')!
    size.oninput = () => {
      this.radius = Number(size.value)
      this.dirty = true
    }
    window.addEventListener('resize', () => {
      this.dirty = true
    })
  }
  get root() {
    return this.surface.root
  }
  get moving() {
    return this.surface.bed.moving || this.residue.active || this.pressed
  }
  private release() {
    this.pressed = this.orbit = false
    this.previous.set(-1, -1)
    this.ignition.press(false)
  }
  private clear(sample: boolean) {
    this.release()
    this.tap = false
    this.residue.clear()
    this.resetEffects()
    if (sample) this.surface.bed.sample()
    else this.surface.bed.clear()
    this.surface.sync()
    this.gap = 0
    this.dirty = true
    this.readout()
  }
  show(on: boolean) {
    this.active = this.root.visible = on
    document.body.classList.toggle('grains-on', on)
    this.release()
    if (!on) return
    this.ignition.aim(0.42, 0.61)
    this.clear(true)
    this.select(0)
  }
  select(mode: number) {
    this.release()
    this.tap = false
    this.ignition.reset()
    this.mode = mode
    for (const el of document.querySelectorAll<HTMLElement>('[data-grain]'))
      el.setAttribute('aria-pressed', String(Number(el.dataset.grain) === mode))
    this.previewTip.textContent =
      mode === 3
        ? 'Mantén la llama sobre los granos'
        : mode === -1
          ? 'Arrastra para retirar material'
          : 'Arrastra para verter ' + stock[mode].name
    this.dirty = true
  }
  contact(h: number, dt: number) {
    const { brush: p, bed, valid } = this.surface
    if (valid && this.pressed && h > 0.01) bed.brush(p.x, p.y, 4, dt * h * 19, 3)
    return 0
  }
  test() {
    // Contact a real occupied cell, even if the player cleared the centre.
    const { bed } = this.surface
    let best = -1,
      score = 0
    for (let i = 0; i < N; i++) {
      const s = (bed.height[i] - bed.ash[i]) / (1 + Math.hypot((i % NX) - 73, Math.floor(i / NX) - 48))
      if (s > score + 0.00005) {
        best = i
        score = s
      }
    }
    if (best < 0) {
      this.status.textContent = 'Vierte más material'
      return
    }
    this.audio.start()
    bed.brush(best % NX, Math.floor(best / NX), 4, 2, 3)
    this.dirty = true
  }
  private readout() {
    const b = this.surface.bed
    const total = b.added - b.removed
    const percent = total > 0.001 ? Math.min(100, Math.round((100 * b.spent) / total)) : 0
    this.status.textContent =
      total < 0.001 ? 'Superficie vacía' : percent === 0 ? 'Listos para encender' : percent + ' % de masa perdida'
  }
  private emit(dt: number, wind: T.Vector3) {
    const { height, flux, layers } = this.surface.bed
    // Select actual burning cells in disjoint surface patches. Centres of
    // mass can fall on bare asphalt, especially with a ring or two mounds.
    const peaks = this.maxima
    peaks.fill(0)
    for (let i = 0; i < N; i++) {
      if (flux[i] < 0.002 || height[i] < 0.003) continue
      const tile = ((i % NX) >> 4) + 9 * (Math.floor(i / NX) >> 4)
      if (flux[i] > flux[peaks[tile]]) peaks[tile] = i
    }
    peaks.sort((a, b) => flux[b] - flux[a])
    this.gap -= dt
    let visible = 0
    for (let j = 0; j < 6 && peaks[j]; j++) {
      const i = peaks[j]
      let k = 0
      for (let m = 1; m < 3; m++) if (layers[m][i] > layers[k][i]) k = m
      const type = stock[k],
        at = site(i, height[i], this.place)
      const energy = Math.min(1, flux[i] * 8)
      if (j === 0) {
        this.glow.position.copy(at).y += 0.061
        this.glow.color.fromArray(type.glow)
        this.glow.intensity = 0.054 * energy
        if (this.gap <= 0) {
          this.audio.play(k === 1 ? 'crackle' : 'hiss', at, 0.29 * energy)
          this.gap = k === 1 ? 0.123 : 0.33
        }
      }
      if (visible < this.flames.length && energy > 0.081)
        this.flames[visible++].burn(at, 0.052 + energy * 0.107, dt, wind, energy * 1.24)
      this.fx.granules(at, dt, energy, type.glow, type.smoke, type.spray, type.haze)
      this.residue.lift(i, energy, dt)
    }
    while (visible < this.flames.length) this.flames[visible++].off()
  }
  update(dt: number, wind: T.Vector3, day: number) {
    const camera = this.eye,
      s = this.surface,
      b = s.bed
    const r = this.range * Math.max(1, 0.93 / camera.aspect)
    camera.position.setFromSphericalCoords(r, Math.PI * 0.5 - this.pitch, this.yaw).add(centre)
    camera.lookAt(this.focus.copy(centre).setY(-0.014))
    camera.zoom = 1
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    if (this.dirty || b.moving || this.pressed) s.aim(this.ignition.pointer, camera, this.radius, this.mode)
    this.dirty = false
    if (dt <= 0) return
    this.glow.intensity = 0
    if (this.mode === 3) {
      this.ignition.day(day)
      this.ignition.tick(dt, s.point, wind, this.glow)
    } else if ((this.pressed || this.tap) && s.valid) {
      const p = s.brush,
        prev = this.previous
      if (prev.x < 0) prev.copy(p)
      const n = Math.max(1, Math.ceil(prev.distanceTo(p) / (0.48 * this.radius)))
      for (let i = 1; i <= n; i++)
        b.brush(
          T.MathUtils.lerp(prev.x, p.x, i / n),
          T.MathUtils.lerp(prev.y, p.y, i / n),
          this.radius,
          (dt * 30) / n,
          this.mode,
        )
      prev.copy(p)
    } else this.previous.set(-1, -1)
    this.tap = false
    const changing = b.moving || this.residue.active
    if (b.moving) b.step(dt, wind.x, wind.z)
    this.emit(dt, wind)
    if (changing) {
      this.residue.step(dt, wind)
      s.sync()
      this.readout()
      this.dirty = true
    }
  }
}

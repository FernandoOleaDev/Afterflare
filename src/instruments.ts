import type { AirPath, Site } from './acoustics/propagation'
import { WIDTH } from './world/thermal'
import type { Product } from './catalog'
import type { Fireworks } from './fx'
import type { SurfaceFire } from './world/material'

const names: Record<string, string> = {
  bang: 'Estallido',
  boom: 'Apertura',
  launch: 'Salida',
  motor: 'Motor',
  wake: 'Roce del aire',
  whistle: 'Silbido',
  hiss: 'Emisión',
  fuse: 'Mecha',
  flame: 'Llama',
  click: 'Mechero',
  flight: 'Vuelo',
  piece: 'Pieza',
}
const milliseconds = (t: number) => (t > 0 && t < 0.0005 ? '<1 ms' : Math.round(t * 1000) + ' ms')
const one = (n: number) => n.toFixed(1).replace('.', ',')
const percent = (n: number) => Math.round(n * 100) + ' %'

// Observe the same state that drives the 3D models. The strip stays available
// after a launch and never feeds back into the simulation or audio.
export class Instruments {
  private panel = document.querySelector<HTMLElement>('#instruments')!
  private name = this.panel.querySelector('h3')!
  private value = this.panel.querySelector('strong')!
  private phase = this.panel.querySelector('small')!
  private dt = this.panel.querySelector('time')!
  private detail = this.panel.querySelector('span')!
  private line = this.panel.querySelector('path')!
  private history: number[] = []
  private age = 0
  private next = 0
  private max = 0
  private scale = 1
  private title = ''
  private format = ''
  private last = ''
  private label = ''
  constructor() {
    const button = document.querySelector<HTMLButtonElement>('#instrument-switch')!
    button.onclick = () => {
      this.panel.hidden = !this.panel.hidden
      button.setAttribute('aria-pressed', String(!this.panel.hidden))
      document.querySelector<HTMLElement>('#camera')!.setAttribute('aria-expanded', 'false')
      document.querySelector<HTMLElement>('#cameras')!.hidden = true
      this.show()
    }
  }
  private hearing = this.panel.querySelector('output')!
  private acoustics = document.querySelector<HTMLElement>('#acoustics')!
  private metres = document.querySelector<HTMLElement>('#ear-distance')!
  private delay = document.querySelector<HTMLElement>('#ear-delay')!
  private sourceName = document.querySelector<HTMLElement>('#ear-source')!
  private spot = { x: 0, y: 0, z: 0 }
  private event = ''
  private nextReading = 0
  get watching() {
    return !this.acoustics.hidden || !this.panel.hidden
  }
  source(point: Site, event: string) {
    this.spot.x = point.x
    this.spot.y = point.y
    this.spot.z = point.z
    if (this.event !== event) this.nextReading = 0
    this.event = event
  }
  listen(eye: Site, air: AirPath, live: Site | undefined, base: Site, force: boolean) {
    const time = performance.now()
    if (!force && time < this.nextReading) return
    this.nextReading = time + 50
    const p = live ?? (this.event ? this.spot : base)
    const metres = Math.hypot(p.x - eye.x, p.y - eye.y, p.z - eye.z)
    const seconds = air.seconds(p, eye)
    if (!this.acoustics.hidden) {
      this.sourceName.textContent = live ? 'En vuelo' : names[this.event || 'piece']
      this.metres.textContent = one(metres) + ' m'
      this.delay.textContent = milliseconds(seconds)
    }
    // Leave the actual measured arrival in J after the burst. The sound
    // panel keeps measuring from the camera even if it moves away later.
    if (live) this.sound(metres, seconds, 'flight')
  }
  inTransit(event: string, remaining: number) {
    if (this.panel.hidden || (event !== 'boom' && event !== 'bang')) return
    this.hearing.textContent = 'Onda en camino · ' + milliseconds(remaining)
  }
  sound(metres: number, seconds: number, event: string) {
    const text = names[event] + ' · ' + one(metres) + ' m · ' + milliseconds(seconds)
    if (this.hearing.textContent !== text) this.hearing.textContent = text
  }
  reset() {
    this.event = ''
    this.nextReading = 0
    this.hearing.textContent = ''
    this.history.length = 0
    this.age = this.next = this.max = 0
    this.title = 'Simulación'
    this.label = 'En espera'
    this.format = '—'
    this.last = 'Lanza una pieza para medir'
    this.show()
  }
  sampleGroup(dt: number, count: number, total: number, ended: boolean, launched?: number) {
    this.age += dt
    if (this.age < this.next && !ended) return
    this.next = this.age + 0.08
    this.history.push(count)
    this.scale = total
    this.label = ended ? 'Fin del efecto' : count ? 'En curso' : launched ? 'En vuelo' : 'Encendido'
    this.title = launched === undefined ? 'Estallidos' : 'Aperturas'
    this.format = count + ' / ' + total
    this.last = launched === undefined ? 'Grupo en escena' : 'Despegues · ' + launched + ' / ' + total
    this.show()
  }
  sample(dt: number, p: Product, fuse: boolean, fx: Fireworks, surface: SurfaceFire, ended: boolean) {
    this.age += dt
    const tracked = ['rocket', 'spinner', 'cake', 'roman'].includes(p.kind)
    const chain = p.kind === 'chain',
      rods = p.kind === 'sparkler'
    const opened = !fuse && p.kind === 'rocket' && !fx.inFlight && fx.elapsed > 0
    const ratio = fuse
      ? 0
      : tracked
        ? opened
          ? fx.emitter.y
          : fx.altitude
        : chain
          ? fx.chain.reduce((n, link) => n + Number(link.spent), 0)
          : rods
            ? surface.rods.reduce((n, r) => n + r.position, 0) / surface.rods.length
            : p.kind === 'cracker'
              ? 1
              : surface.paper.loss / (surface.paper.rows * WIDTH)
    this.max = Math.max(this.max, ratio)
    if (this.age < this.next && !ended) return
    this.next = this.age + 0.08
    this.history.push(ratio)
    this.scale = tracked ? Math.max(this.max, 1) : chain ? p.shots : 1
    this.label = fuse ? 'Mecha ' + percent(surface.wick.position) : ended ? 'Fin del efecto' : 'En curso'
    this.title = tracked
      ? opened
        ? 'Altura de apertura'
        : 'Altura de vuelo'
      : chain
        ? 'Traca'
        : rods
          ? 'Varillas'
          : p.kind === 'cracker'
            ? 'Encendido'
            : 'Masa desprendida'
    this.format = tracked ? one(ratio) + ' m' : chain ? ratio + ' / ' + p.shots : percent(ratio)
    this.last = tracked
      ? 'Máx. ' + one(this.max) + ' m · Escala virtual'
      : chain
        ? 'Estallidos'
        : rods
          ? 'Recorrido medio'
          : p.kind === 'cracker'
            ? 'Activación'
            : 'Envoltura exterior'
    this.show()
  }
  private show() {
    if (this.panel.hidden) return
    this.name.textContent = this.title
    this.value.textContent = this.format
    this.dt.textContent = one(this.age) + ' s'
    this.phase.textContent = this.label
    this.detail.textContent = this.last
    const step = 194 / Math.max(32, this.history.length - 1)
    this.line.setAttribute(
      'd',
      this.history
        .map((v, i) => (i ? 'L' : 'M') + (i * step + 1).toFixed(1) + ' ' + (41 - (39 * v) / this.scale).toFixed(1))
        .join(' ') || 'M1 41H195',
    )
  }
}

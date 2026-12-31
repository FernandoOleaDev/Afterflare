import { MathUtils, Vector3, type PerspectiveCamera } from 'three'
import type { Product } from './catalog'

export const rocketLimit = 8
type Entry = { product: Product; position: Vector3 }

// The launch order lives in world coordinates. Moving the eye, stopping a
// show or replaying it must never move any of the selected sites.
export class RocketPlan {
  readonly entries: Entry[] = []
  private free = false
  private layer = document.querySelector<HTMLElement>('#launch-sites')!
  private projected = new Vector3()
  interval = 0
  readonly center = new Vector3()
  shadowExtent = 0

  get count() {
    return this.entries.length
  }
  clear() {
    this.entries.length = 0
    this.layer.replaceChildren()
    this.free = false
  }
  private markers() {
    this.center.setScalar(0)
    for (const e of this.entries) this.center.add(e.position)
    this.center.multiplyScalar(1 / Math.max(1, this.count))
    this.shadowExtent = Math.max(1.32, ...this.entries.map((e) => this.center.distanceTo(e.position) + 1.15))
    this.layer.replaceChildren(
      ...this.entries.map(({ product }, i) => {
        const pin = document.createElement('span')
        pin.textContent = String(i + 1)
        pin.setAttribute('aria-label', i + 1 + ' · ' + product.name)
        return pin
      }),
    )
  }
  project(camera: PerspectiveCamera, show: boolean) {
    if (!show && this.layer.hidden) return
    this.layer.hidden = !show || !this.count
    if (this.layer.hidden) return
    this.entries.forEach(({ position }, i) => {
      const p = this.projected.copy(position)
      p.y += 1.2
      p.project(camera)
      const marker = this.layer.children[i] as HTMLElement
      marker.hidden = Math.abs(p.x) > 1 || Math.abs(p.y) > 1 || Math.abs(p.z) > 1
      if (!marker.hidden)
        marker.style.transform =
          'translate(-50%, -100%) translate(' + (1 + p.x) * 50 + 'vw,' + (1 - p.y) * 50 + 'vh)'
    })
  }
  private fits(position: Vector3) {
    return (
      Math.abs(position.x) <= 6.4 && this.entries.every((e) => e.position.distanceToSquared(position) > 0.32 ** 2)
    )
  }
  add(product: Product, position: Vector3) {
    if (this.count >= rocketLimit || !this.fits(position)) return false
    this.entries.push({ product, position: position.clone() })
    this.free = true
    this.markers()
    return true
  }
  resize(count: number, product: Product, anchor: Vector3) {
    if (count < 2 && !this.free) return this.clear()
    if (this.count > count) this.entries.length = count
    while (this.count < count && this.count < rocketLimit) {
      if (this.free) {
        const last = this.entries[this.count - 1].position
        let hit = false
        for (let i = 1; i <= rocketLimit && !hit; i++) {
          for (const sign of [1, -1]) {
            const p = last.clone()
            p.x += sign * i * 0.68
            if (this.add(product, p)) {
              hit = true
              break
            }
          }
        }
        if (!hit) break
      } else this.entries.push({ product, position: anchor.clone() })
    }
    if (!this.free) {
      const spacing = 0.68
      const half = spacing * (count - 1) * 0.5
      const center = MathUtils.clamp(anchor.x, -6.4 + half, 6.4 - half)
      this.entries.forEach(({ position }, i) => position.set(center - half + spacing * i, 0, anchor.z))
    }
    this.markers()
  }
}

import { Color, IcosahedronGeometry, InstancedMesh, MeshStandardMaterial, Object3D, Vector3 } from 'three'
import { cell, NX, NZ, type Bed } from './bed'
import { centre, site } from './surface'

// Tiny mineral grains, completely separate from the printed paper debris.
// Every lifted grain owns a fraction of ash from a reacting cell until
// it settles on the displaced bed or crosses its open boundary.
const size = 420
type Speck = { at: Vector3; v: Vector3; weight: number; heat: number }
export class Residue {
  readonly mesh = new InstancedMesh(
    new IcosahedronGeometry(1, 0),
    new MeshStandardMaterial({ roughness: 0.89 }),
    size,
  )
  private flying: Speck[] = []
  private tmp = new Object3D()
  private color = new Color()
  private air = new Vector3()
  get active() {
    return !!this.flying.length
  }
  get mass() {
    return this.flying.reduce((a, p) => a + p.weight, 0)
  }
  constructor(private bed: Bed) {
    this.mesh.count = 0
    this.mesh.frustumCulled = false
  }
  clear() {
    this.flying.length = this.mesh.count = 0
  }
  lift(i: number, strength: number, dt: number) {
    const bed = this.bed
    for (let n = Math.floor(strength * dt * 51 + Math.random()); n > 0 && this.flying.length < size; n--) {
      const weight = Math.min(bed.ash[i] * 0.05, 0.006)
      if (weight < 0.00031) return
      const at = site(i, bed.height[i], new Vector3()).sub(centre)
      bed.ash[i] -= weight
      bed.height[i] -= weight
      const v = new Vector3(Math.random() - 0.5, 0.48 + Math.random() * 0.93, Math.random() - 0.5).multiplyScalar(
        0.48 + 0.65 * strength,
      )
      this.flying.push({ at, v, heat: strength, weight })
    }
  }
  step(dt: number, wind: Vector3) {
    const { mesh, bed, tmp } = this
    const n = Math.max(1, Math.ceil(dt * 120)),
      h = dt / n
    let visible = 0
    for (let j = this.flying.length - 1; j >= 0; j--) {
      const p = this.flying[j]
      let landed = false
      for (let k = 0; k < n; k++) {
        this.air.copy(wind).sub(p.v)
        p.v.addScaledVector(this.air, h * (1.82 + this.air.length() * 0.75))
        p.v.y -= h * 9.81
        p.at.addScaledVector(p.v, h)
        p.heat *= Math.exp(-h * 12)
        const x = Math.round(p.at.x / cell + (NX - 1) * 0.5),
          z = Math.round(p.at.z / cell + (NZ - 1) * 0.5)
        const i = x + NX * z
        const inside = x >= 1 && x < NX - 1 && z >= 1 && z < NZ - 1
        if (p.v.y <= 0 && p.at.y <= (inside ? bed.height[i] * cell * 0.97 : 0) + 0.001) {
          if (inside) {
            bed.height[i] += p.weight
            bed.ash[i] += p.weight
          } else bed.removed += p.weight
          this.flying.splice(j, 1)
          landed = true
          break
        }
      }
      if (landed) continue
      const r = 0.00148 * Math.cbrt(p.weight / 0.006)
      tmp.position.copy(p.at)
      tmp.scale.set(r, r * 0.87, r * 0.72)
      tmp.rotation.set(p.at.y * 81, j * 3.71, p.at.z * 12)
      tmp.updateMatrix()
      mesh.setMatrixAt(visible, tmp.matrix)
      const glow = p.heat ** 2
      mesh.setColorAt(visible++, this.color.setRGB(0.043 + glow * 1.7, 0.036 + glow * 0.23, 0.032 + 0.02 * glow))
    }
    mesh.count = visible
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }
}

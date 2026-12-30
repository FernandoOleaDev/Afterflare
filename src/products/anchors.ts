import { Object3D, Vector3 } from 'three'

// All anchors live on the mesh they describe. MatrixWorld includes the
// uncentred decoration, the normalization of the stock and the flight pose.
export function mark(node: Object3D, name: string, x = 0, y = 0, z = 0) {
  const pin = new Object3D()
  pin.name = 'af:' + name
  pin.position.set(x, y, z)
  node.add(pin)
  return pin
}
export class Emitters {
  readonly primary?: Object3D
  readonly rods: Object3D[] = []
  readonly jets: Vector3[] = []
  readonly pivot = new Vector3()
  constructor(private root: Object3D) {
    this.primary = root.getObjectByName('af:origin')
    for (let i = 0; i < 5; i++) {
      const rod = root.getObjectByName('af:wire' + i)
      if (rod) this.rods.push(rod)
    }
    if (this.primary) root.worldToLocal(this.primary.getWorldPosition(this.pivot))
    for (let i = 0; i < 2; i++) {
      const jet = root.getObjectByName('af:edge' + i)
      if (jet) this.jets.push(root.worldToLocal(jet.getWorldPosition(new Vector3())).sub(this.pivot))
    }
  }
  wallRadius(origin: Vector3) {
    const edge = this.root.getObjectByName('af:wall')
    if (!edge) return 0
    const end = edge.getWorldPosition(new Vector3())
    return Math.hypot(end.x - origin.x, end.z - origin.z)
  }
  world(out: Vector3) {
    if (this.primary) return this.primary.getWorldPosition(out)
    return this.root.localToWorld(out.copy(this.pivot))
  }
  rod(pin: number, front: number, out: Vector3) {
    const node = this.rods[pin + 2]
    const y = 0.25 - 0.45 * front
    const t = Math.min(1, Math.max(0, (-y - 0.13) / 0.091))
    return node.localToWorld(out.set(Math.abs(pin) === 2 ? -pin * t * t * (3 - 2 * t) * 0.018 : 0, y, 0))
  }
}

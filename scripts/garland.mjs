import { strict as assert } from 'node:assert'
import { Box3, Group, Matrix4, Vector3 } from 'three'
import { runnerImport } from 'vite'

const load = async (id) => (await runnerImport('./src/' + id + '.ts', { configFile: false })).module
const { Garland } = await load('fx/chain')
const { garland, bindChain, poseChain } = await load('products/garland')
const { shotPorts } = await load('products')
const { catalog } = await load('catalog')
const p = catalog.find((p) => p.kind === 'chain')
const prop = new Group(),
  group = new Group(),
  model = new Group()
group.name = 'Chain test'
garland(group, 0, 0, p.shots, p.wrap, true)
const bounds = new Box3().setFromObject(group, true)
const height = bounds.max.y - bounds.min.y
group.scale.setScalar(1 / height)
group.position.y = -bounds.min.y / height
prop.add(group)
model.add(prop)
model.rotation.order = 'YXZ'
const center = new Vector3()
function rest(fresh) {
  model.scale.setScalar(2.8)
  model.rotation.set(-Math.PI * 0.5, 0, Math.PI * 0.5)
  model.position.set(0, 0, 0)
  poseChain(prop, [], fresh)
  bounds.setFromObject(model, true)
  bounds.getCenter(center)
  model.position.set(1 - center.x, -bounds.min.y, -5.3 - center.z)
  const ports = shotPorts(prop, 'chain')
  // runnerImport isolates each root, so link the anchors in the same context.
  bindChain(prop, ports)
  assert.equal(ports.length, p.shots)
  const line = group.children.find((mesh) => mesh.userData.loose && !mesh.isInstancedMesh)
  const xyz = line.geometry.attributes.position
  for (let k = 0; k < xyz.count; k++) assert.ok(xyz.getY(k) > 0.03, 'Unreferenced vertices padded the bounds')
  assert.ok(Math.abs(bounds.min.y) < 0.00001, 'The resting line must sit on asphalt: ' + bounds.min.y)
  const parts = group.children.find((mesh) => mesh.userData.ports)
  const verts = parts.geometry.attributes.position
  const pose = new Matrix4()
  const point = new Vector3()
  for (let i = 0; i < p.shots; i++) {
    parts.getMatrixAt(p.shots - 1 - i, pose)
    pose.premultiply(parts.matrixWorld)
    let y = Infinity
    for (let k = 0; k < verts.count; k++) y = Math.min(y, point.fromBufferAttribute(verts, k).applyMatrix4(pose).y)
    assert.ok(Math.abs(y) < 0.00001, 'Floating or buried link ' + i + ': ' + y)
    assert.ok(Math.abs(ports[i].y - ports.anchors[i].radius) < 0.00001)
  }
  return ports
}
const random = Math.random
let seed = 1739
Math.random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
let airborne = 0,
  broken = 0,
  near = 0,
  far = 0
try {
  let ports = rest(false)
  for (const [x, dt] of [
    [0, 1 / 60],
    [2.5, 1 / 144],
    [-6, 1 / 30],
    [9, 0.075],
    [0, 0.12],
  ]) {
    const fresh = rest(true)
    assert.ok(fresh.some((p, i) => p.distanceTo(ports[i]) > 0.031))
    ports = fresh
    const sim = new Garland(center, ports, p.shots)
    const wind = new Vector3(x, 0, x * 0.18)
    const emitted = []
    let progress = 0
    for (let t = 0; t < 14 && !sim.settled; t += dt) {
      sim.update(dt, wind)
      assert.ok(sim.progress >= progress)
      progress = sim.progress
      for (const i of sim.reports) {
        emitted.push(i)
        const u = sim.units[i]
        assert.ok(u.energized && u.spent)
        if (u.position.y > 0.22) airborne++
        if (u.detached) broken++
        const separation = u.position.distanceTo(ports[i])
        if (separation > 0.4) far++
        if (separation < 0.08) near++
      }
      sim.units.forEach((unit, i) => {
        const { tip, position, radius, knot, rotation } = unit
        assert.ok(position.y >= radius + Math.abs(tip.y - position.y) - 1e-5, 'Ground penetration')
        assert.ok(knot.y > 0)
        assert.ok(Math.abs(rotation.length() - 1) < 1e-5)
        if (unit.energized && i) assert.ok(sim.units[i - 1].energized)
      })
      poseChain(prop, sim.units)
    }
    assert.equal(emitted.length, p.shots)
    assert.equal(new Set(emitted).size, p.shots)
    assert.equal(sim.progress, 1)
    assert.ok(sim.settled)
    assert.ok(
      sim.units.some((u) => u.severed),
      'No torn links',
    )
    assert.ok(sim.units.every((u) => u.scraps.length && u.scraps.every((s) => s.asleep && s.position.y > 0)))
    const reset = rest(false)
    assert.ok(
      reset.every((v, i) => v.distanceTo(ports[i]) < 1e-6),
      'Reset changed the previous layout',
    )
  }
} finally {
  Math.random = random
}
assert.ok(near > 0 && far > 0 && broken > 0 && airborne > 0)
console.log('Traca. Five layouts reset exactly, all contacts and remains verified.', {
  airborne,
  broken,
  near,
  far,
})

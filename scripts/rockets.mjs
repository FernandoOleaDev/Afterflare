import { strict as assert } from 'node:assert'
import { Scene, Vector3, Vector4, Box3 } from 'three'
import { runnerImport } from 'vite'
const load = async (id) => (await runnerImport('./src/' + id + '.ts', { configFile: false })).module
const { Fireworks } = await load('fx')
const { RocketGroup } = await load('rocketGroup')
const { catalog } = await load('catalog')
const originalDocument = globalThis.document
const random = Math.random
let seed = 392
Math.random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
const scene = new Scene()
const wind = new Vector3()
const points = [
  'color-show',
  'bomba-triple',
  'roncador',
  'thunder',
  'volador',
  'unicorn',
  'space-x',
  'trueno-rojo',
].map((id, i) => ({
  product: catalog.find((p) => p.id === id),
  position: new Vector3(i * 0.53 - 1.6, 0, -6 + (i % 3)),
}))
const markers = Array.from({ length: 8 }, () => new Vector4()),
  heights = markers.map(() => new Vector4())
const events = [],
  fuses = new Map(),
  releases = new Set()
let time = 0
const fx = new Fireworks(scene, (event, at, level, wrap, tag, id) => {
  if (event === 'boom' || event === 'motor') events.push({ event, at, tag, time, id })
})
const flights = []
const fire = fx.fireRocket.bind(fx)
fx.fireRocket = (...args) => {
  const state = fire(...args)
  flights.push(state)
  return state
}
const audio = {
  play(event, at, gain, after, id, tag) {
    assert.equal(event, 'fuse')
    assert.ok(gain > 0 && id === points[tag - 1].product.id)
    if (!fuses.has(tag)) fuses.set(tag, at.clone())
  },
  release(event, tag) {
    assert.equal(event, 'fuse')
    releases.add(tag)
  },
}
const group = new RocketGroup(scene, fx, audio)
const noOp = () => {}
// Sleeve printing needs a canvas but has no bearing on the physical test.
// Keep the real mesh, individual cord solvers, flame, flight and smoke.
try {
  globalThis.document = {
    createElement: () => {
      const canvas = { getContext: () => pen }
      const gradient = { addColorStop: noOp }
      const pen = new Proxy(
        {
          canvas,
          measureText: () => ({ width: 200 }),
          createLinearGradient: () => gradient,
          createRadialGradient: () => gradient,
        },
        { get: (target, key) => target[key] ?? noOp },
      )
      return canvas
    },
  }
  for (const [size, interval, dt] of [
    [8, 0, 1 / 60],
    [4, 0.3, 1 / 30],
    [3, 1.45, 0.07],
  ]) {
    group.prepare(points.slice(0, size))
    assert.equal(group.count, size)
    assert.equal(group.contacts(markers, heights), size)
    const origins = group.root.children.map((mesh, i) => {
      assert.ok(Math.abs(new Box3().setFromObject(mesh, true).min.y) < 1e-5)
      const at = mesh.getObjectByName('af:origin').getWorldPosition(new Vector3())
      assert.ok(at.distanceTo(points[i].position) < 1)
      return at
    })
    group.launch(interval)

    for (time = 0; time < 20 && group.active; time += dt) {
      wind.set(2 * Math.sin(time), 0, 1.4)
      group.step(dt, wind)
      fx.update(dt, wind, false)
      group.sync()
      for (const [i, pose] of flights.entries()) {
        const mesh = group.root.children[i]
        assert.equal(mesh.visible, pose.flying)
        if (pose.flying)
          assert.ok(
            mesh.getObjectByName('af:origin').getWorldPosition(new Vector3()).distanceTo(pose.position) < 1e-6,
            'detached motor',
          )
      }
    }
    const launches = Array.from({ length: size }, (_, i) =>
      events.find((e) => e.event === 'motor' && e.tag === i + 1),
    )
    const reports = events.filter((e) => e.event === 'boom')
    assert.ok(launches.every(Boolean))
    assert.ok(!group.active && group.reports === size)
    assert.equal(group.contacts(markers, heights), 0)
    assert.equal(fuses.size, size)
    assert.equal(releases.size, size)
    assert.equal(reports.length, size)
    assert.ok(time - reports.at(-1).time >= 3.5)
    for (const [i, e] of launches.entries()) {
      assert.ok(e.at.distanceTo(origins[i]) < 1e-6, 'detached launch')
      if (!interval) assert.equal(e.time, launches[0].time)
      else assert.ok(Math.abs(e.time - launches[0].time - i * interval) < dt + 1e-7)
      assert.ok(fuses.get(i + 1).distanceTo(origins[i]) < 0.13)
    }
    fx.clear()
    group.hide()
    releases.clear()
    fuses.clear()
    events.length = flights.length = 0
  }
  // Editing a slot and cancelling before liftoff must leave no active fuse.
  const reordered = [points[1], points[0], points[2]]
  group.prepare(reordered)
  assert.deepEqual(
    group.root.children.map((mesh) => mesh.children[0].name),
    reordered.map((entry) => entry.product.id),
  )
  group.prepare(points.slice(0, 3))
  group.launch(0)
  group.step(0.1, wind)
  assert.ok(fuses.size > 0)
  group.hide()
  group.step(5, wind)
  assert.ok(!group.active && !group.visible && group.launched === 0)
  assert.equal(releases.size, fuses.size)
  group.prepare([])
  assert.equal(group.count, 0)
  assert.equal(group.root.children.length, 0)
  console.log('Mixed rockets: synchronisation, staggered flights, moving sockets, openings and cancellation OK.')
} finally {
  if (originalDocument === undefined) delete globalThis.document
  else globalThis.document = originalDocument
  Math.random = random
  fx.dispose()
}

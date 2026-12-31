import './propagation.mjs'
import { strict as assert } from 'node:assert'
import { readFile } from 'node:fs/promises'
import { Scene, Vector3 } from 'three'
import { runnerImport } from 'vite'

const { catalog, isAerial, families } = (await runnerImport('./src/catalog.ts')).module
const { identity } = (await runnerImport('./src/products/identity.ts')).module
const { hasPackage } = (await runnerImport('./src/products/package.ts')).module
assert.deepEqual(Object.keys(identity).sort(), catalog.map((p) => p.id).sort())
assert.equal(catalog.filter(hasPackage).length, 113)
assert.equal(Object.values(identity).filter((p) => p.photo).length, 74)
const { Fireworks } = (await runnerImport('./src/fx.ts')).module
const scene = new Scene()
const sounds = []
const fx = new Fireworks(scene, (name, at, level) => {
  assert.ok([...at, level].every(Number.isFinite), name)
  assert.ok(['boom', 'bang', 'launch', 'motor', 'wake', 'whistle', 'crackle', 'hiss'].includes(name), name)
  sounds.push(name)
})
assert.equal(new Set(catalog.map((p) => p.id)).size, catalog.length)
assert.equal(new Set(catalog.map((p) => p.kind)).size, Object.keys(families).length)
for (const [index, p] of catalog.entries()) {
  const icon = await readFile(new URL('../public/icons/' + p.id + '.webp', import.meta.url))
  assert.equal(icon.toString('ascii', 8, 16), 'WEBPVP8X', p.id)
  assert.equal(icon.readUIntLE(24, 3) + 1, 384, p.id)
  assert.equal(icon.readUIntLE(27, 3) + 1, 288, p.id)
  if (p.id.startsWith('af-')) {
    const sky = await readFile(new URL('../public/icons/' + p.id + '-sky.webp', import.meta.url))
    assert.equal(sky.toString('ascii', 8, 12), 'WEBP', p.id)
  }
  const entry = identity[p.id]
  if (entry.photo) {
    assert.equal(entry.status, 'documented')
    assert.ok(entry.source.startsWith('https://') && entry.photo.startsWith('https://'), p.id)
  }
  if (hasPackage(p)) {
    const cover = await readFile(new URL('../public/icons/' + p.id + '-pack.webp', import.meta.url))
    assert.equal(cover.toString('ascii', 8, 12), 'WEBP', p.id)
  }
  assert.ok(p.shots >= 1 && p.duration > 0 && p.colors.length, p.id)
  sounds.length = 0
  const wind = new Vector3(index % 2 === 0 ? -1.2 : 1, 0, 0.2)
  fx.fire(p, new Vector3(0, 0.15, isAerial(p) ? -24 : -5.3))
  assert.ok(fx.active, p.id)
  for (let i = 0; i < Math.ceil(p.duration) + 24 && fx.active; i++) {
    fx.update(1, wind, index % 3 === 0)
    assert.ok([...fx.flashPosition, fx.flash].every(Number.isFinite), p.id)
  }
  assert.ok(!fx.active, p.id + ' still active')
  assert.ok(sounds.length, p.id)
  if (p.kind === 'rocket') {
    assert.equal(sounds.filter((x) => x === 'boom').length, 1, p.id)
    assert.ok(sounds.filter((x) => x === 'motor').length >= 8, p.id)
    assert.ok(
      sounds.slice(0, sounds.indexOf('boom')).every((x) => x === 'motor' || x === 'wake'),
      p.id + ' premature report',
    )
    assert.ok(!sounds.includes('launch'), p.id + ' tube sound on a rocket')
  }
  if (p.kind === 'chain' || p.kind === 'cracker')
    assert.equal(sounds.filter((x) => x === 'bang').length, p.shots, p.id)
  if (p.kind === 'cake') assert.equal(sounds.filter((x) => x === 'launch').length, p.shots, p.id)
}
fx.fire(catalog[0], new Vector3(0, 0.3, -24))
fx.update(1.95, new Vector3(), false)
assert.ok(scene.children.some((node) => node.visible))
fx.clear()
assert.ok(!fx.active && scene.children.every((node) => !node.visible))
fx.dispose()
assert.equal(scene.children.length, 0)
console.log(catalog.length + ' products tested, all particle batches released.')

const { CameraRig } = (await runnerImport('./src/camera.ts')).module
const { Flame } = (await runnerImport('./src/world/flame.ts')).module
const { Ash } = (await runnerImport('./src/world/ash.ts')).module
const rig = new CameraRig(() => {})
const eye = rig.eye
const way = new Vector3(0, 0, -12)
rig.set('walk', way)
rig.keys.add('KeyW')
rig.update(1, way, 'rocket', true, fx, -1, 0)
assert.ok(eye.position.z < -3)
assert.equal(way.z, -12)
rig.look(600, 0, 500)
rig.update(0.1, way, 'rocket', true, fx, -1, 0)
assert.ok(rig.placement(true).z > 0)
rig.set('home', way)
rig.update(2, way, 'rocket', true, fx, -1, 0)
assert.ok(eye.position.distanceTo(new Vector3(0, 1.65, 0)) < 0.001)
const centre = new Vector3(0, 0.2, -4)
rig.inspect(centre, 'cracker')
for (const wheel of [-600, -1200, 1100, 3500]) {
  rig.wheel(wheel)
  rig.update(0.15, centre, 'cracker', false, fx, -1, 0)
  const v = centre.clone().project(eye)
  assert.ok(Math.abs((1 - v.y) * 0.5 - 0.436) < 0.001, 'ignition marker at zoom ' + eye.zoom)
}
rig.set('home', way)
rig.update(2, way, 'rocket', true, fx, -1, 0)
const flame = new Flame(scene),
  source = new Vector3(0, 1.64, -0.2)
const wind = new Vector3()
for (let i = 0; i < 60; i++) flame.burn(source, 0.035, 1 / 60, wind)
assert.ok(flame.contact(eye, new Vector3(0, 1.65, -0.4)) > 0.6)
assert.equal(flame.contact(eye, new Vector3(1, 1.65, -0.4)), 0)
flame.off()
assert.equal(flame.contact(eye, new Vector3(0, 1.65, -0.4)), 0)
const ash = new Ash(scene)
ash.mark(way, 0.48)
ash.emit(way, 100, '#cb3f29', 0.74)
assert.ok(ash.active)
for (let i = 0; i < 600 && ash.active; i++) ash.update(1 / 30, wind, true)
assert.ok(!ash.active)
assert.ok(scene.children.some((mesh) => mesh.visible && mesh.count === 100))
ash.clear()
assert.ok(scene.children.every((mesh) => !mesh.visible))
console.log('Camera, thermal contact, cooling, persistence and cleanup OK.')

await import('./flight.mjs')
await import('./thermal.mjs')

await import('./garland.mjs')
await import('./grains.mjs')
await import('./hand.mjs')
await import('./toss.mjs')

await import('./salvo.mjs')
await import('./rockets.mjs')

await import('./figures.mjs')
await import('./shows.mjs')

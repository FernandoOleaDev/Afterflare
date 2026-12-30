import { strict as assert } from 'node:assert'
import { readFile } from 'node:fs/promises'
import { Scene, Vector3 } from 'three'
import { runnerImport } from 'vite'

const { catalog, isAerial, families } = (await runnerImport('./src/catalog.ts')).module
const { Fireworks } = (await runnerImport('./src/fx.ts')).module
const scene = new Scene()
const sounds = []
const fx = new Fireworks(scene, (name, at, level) => {
  assert.ok([...at, level].every(Number.isFinite), name)
  assert.ok(['boom', 'bang', 'launch', 'scream', 'whistle', 'crackle', 'hiss', 'laugh'].includes(name), name)
  sounds.push(name)
})
assert.equal(new Set(catalog.map((p) => p.id)).size, catalog.length)
assert.equal(new Set(catalog.map((p) => p.kind)).size, Object.keys(families).length)
for (const [index, p] of catalog.entries()) {
  const icon = await readFile(new URL('../public/icons/' + p.id + '.png', import.meta.url))
  assert.equal(icon.readUInt32BE(0), 0x89504e47, p.id)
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
  if (p.kind === 'rocket') assert.equal(sounds.filter((x) => x === 'boom').length, 1, p.id)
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

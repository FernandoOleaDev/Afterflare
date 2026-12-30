import { strict as assert } from 'node:assert'
import { runnerImport } from 'vite'
const { Bed, NX } = (await runnerImport('./src/grains/bed.ts')).module
const b = new Bed()
const sum = (values) => values.reduce((a, x) => a + x, 0)
function balance() {
  const held = sum(b.ash) + b.layers.map(sum).reduce((a, v) => a + v)
  assert.ok(Math.abs(held + b.spent + b.removed - b.added) < 0.01)
  assert.ok(Math.abs(sum(b.height) - held) < 0.01)
  assert.ok(b.height.every((h) => h >= -0.00001 && Number.isFinite(h)))
}
b.brush(30, 40, 9, 13, 0)
const centre = 30 + 40 * NX,
  high = b.height[centre]
for (let i = 0; i < 80; i++) b.step(1 / 90, 0, 0)
assert.ok(b.height[centre] < high)
balance()
b.brush(100, 42, 10, 8, 2)
const isolated = sum(b.layers[2])
b.brush(30, 40, 5, 1.9, 3)
for (let i = 0; i < 500; i++) b.step(1 / 90, 2, 0)
balance()
console.log('Granular bed • local contact, residue, settling, conservation', sum(b.layers[0]), sum(b.ash), b.spent)
assert.ok(sum(b.layers[0]) < high * 3 && sum(b.ash) > 0 && b.spent > 100)
assert.ok(Math.abs(sum(b.layers[2]) - isolated) < 0.01)
b.brush(100, 42, 13, 0, -1)
balance()
assert.ok(b.removed > 100)
b.clear()
assert.equal(sum(b.height), 0)

b.sample()
balance()
const sides = [sum(b.layers[0]), sum(b.layers[2])]
const previous = sum(b.layers[1])
b.brush(74, 44, 4, 2, 3)
for (let i = 0; i < 300; i++) b.step(1 / 90, 1, 0)
balance()
assert.ok(Math.abs(sum(b.layers[0]) - sides[0]) < 0.01)
assert.ok(Math.abs(sum(b.layers[2]) - sides[1]) < 0.01)
assert.ok(sum(b.layers[1]) < previous * 0.3)

const { Residue } = (await runnerImport('./src/grains/residue.ts')).module
const { Vector3 } = await import('three')
const dust = new Residue(b)
const peak = b.ash.indexOf(Math.max(...b.ash))
dust.lift(peak, 1, 0.1)
assert.ok(dust.active && dust.mass > 0)
const breeze = new Vector3(1, 0, -0.8)
for (let i = 0; i < 120; i++) dust.step(1 / 60, breeze)
assert.equal(dust.mass, 0)
assert.equal(dust.mesh.count, 0)
balance()

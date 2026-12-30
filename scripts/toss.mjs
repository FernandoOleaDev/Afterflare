import { strict as assert } from 'node:assert'
import { Vector3 } from 'three'
import { runnerImport } from 'vite'
const { Toss, advanceGroup } = (await runnerImport('./src/fx/toss.ts')).module
const vec = (...a) => new Vector3(...a),
  zero = vec()
function throwOne(hz, wind = zero) {
  const tube = new Toss(0.039, 0.147)
  tube.start(vec(1, 1.3, 4), vec(1, 0.3, 0), vec(-1, 1.65, -4), vec(2, 1, -9))
  let impact = 0
  for (let frame = 0; frame < 3 * hz; frame++) {
    advanceGroup([tube], 1 / hz, wind)
    for (const p of [tube.a, tube.b]) assert.ok(p.position.y >= tube.radius)
    assert.ok(Math.abs(tube.a.position.distanceTo(tube.b.position) - tube.length) < 0.00015)
    impact = Math.max(impact, tube.impact)
  }
  assert.ok(impact > 3)
  assert.ok(tube.center.y < 0.041 && Math.abs(tube.axis.y) < 0.01)
  return tube.center
}
const at = throwOne(60)
for (const hz of [15, 30, 90, 120]) assert.ok(at.distanceTo(throwOne(hz)) < 0.055)
assert.ok(throwOne(60, vec(4, 0, 0)).x > at.x + 0.1)
const a = new Toss(0.04, 0),
  b = new Toss(0.04, 0)
a.start(vec(-0.1, 0.04, 0), vec(1, 0, 0), vec(1, 0, 0), zero)
b.start(vec(0.1, 0.04, 0), vec(1, 0, 0), vec(-1, 0, 0), zero)
advanceGroup([a, b], 0.1, zero)
assert.ok(a.a.velocity.x < 0 && b.a.velocity.x > 0 && a.center.distanceTo(b.center) >= 0.08)
assert.ok(Math.abs(a.roll.w) < 0.97)
a.spent = true
const before = a.center.clone()
advanceGroup([a, b], 0.8, vec(1, 0, 0))
assert.deepEqual(a.center, before)
console.log('Toss: tilt, contacts, rolling, wind, settling and deactivation OK.')

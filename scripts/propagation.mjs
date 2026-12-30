import { strict as assert } from 'node:assert'
import { runnerImport } from 'vite'
const { AirPath, Wavefronts, sonicSpeed } = (await runnerImport('./src/acoustics/propagation.ts')).module
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-7, a + ' vs ' + b)
const at = (z) => ({ x: 0, y: 1.65, z })
const air = new AirPath(),
  c = sonicSpeed(20)
assert.ok(c > 343 && c < 344)
near(air.seconds(at(1), at(1)), 0)
near(air.seconds(at(-600), at(0)), 600 / c)
near(air.seconds({ x: 30, y: 41.65, z: 0 }, at(0)), 50 / c)
air.temperature = -10
assert.ok(air.seconds(at(-300), at(0)) > 0.921)
air.temperature = 20
air.attach(at(-25), { x: 0, y: 0, z: 8 })
air.offset = 300
assert.deepEqual(air.receiver(at(78)), at(275))
near(air.seconds(at(-25), at(275)), 300 / (c + 8))
near(air.seconds(at(275), at(-25)), 300 / (c - 8))
air.wind = { x: 8, y: 0, z: 0 }
near(air.seconds(at(0), at(300)), 300 / Math.sqrt(c * c - 64))
air.wind = { x: 0, y: 0, z: 0 }
const waves = new Wavefronts()
const arrivals = [],
  seen = []
function frame(t, z = 0, speed = 1) {
  waves.advance(
    t,
    speed,
    air,
    at(z),
    (s, left, travel) => arrivals.push({ s, time: t + left, travel }),
    (s, d) => seen.push(d),
  )
}
const origin = at(-c)
waves.emit('boom', origin, 1, 0, 'falcon', 1)
origin.z = 0
waves.emit('bang', at(-c / 2), 1, 0.1, 'nitro', 2)
frame(3)
frame(3.55)
assert.equal(arrivals.length, 1)
near(arrivals[0].time, 3.6)
frame(3.99, 0.2 * c)
assert.equal(arrivals.length, 1)
frame(4.16, 0.2 * c)
near(arrivals[1].time, 4.2)
near(arrivals[1].travel, 1.2)
assert.deepEqual(seen, [c, c / 2])
assert.ok(!waves.active)
waves.emit('motor', at(-c), 0.2, 0, 'unicorn', 0)
frame(5)
assert.ok(waves.end('motor', 0))
waves.clock(5.5, 0)
frame(10, 0, 0.25)
frame(11.9, 0, 0.25)
assert.equal(arrivals.length, 2)
frame(11.95, 0, 0.25)
near(arrivals[2].time, 12)
assert.ok(arrivals[2].s.end)
waves.emit('bang', at(-600), 1, 0, '', 0)
frame(13)
waves.clear()
frame(38)
assert.equal(arrivals.length, 3)
console.log(
  'Propagation OK: distance, height, temperature, wind, moving ear, frozen source, independent reports, pause, slow motion and cancellation.',
)

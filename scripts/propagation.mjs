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
air.wind = { x: 0, y: 0, z: 8 }
near(air.seconds(at(-25), at(275)), 300 / (c + 8))
near(air.seconds(at(275), at(-25)), 300 / (c - 8))
air.wind = { x: 8, y: 0, z: 0 }
near(air.seconds(at(0), at(300)), 300 / Math.sqrt(c * c - 64))
air.wind = { x: 0, y: 0, z: 0 }
const waves = new Wavefronts()
const arrivals = []
function frame(t, z = 0, speed = 1) {
  waves.advance(t, speed, air, at(z), (s, left, travel) => arrivals.push({ s, time: t + left, travel }), 0.062)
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
assert.equal(arrivals[1].s.position.z, -c)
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

// A stationary flash and a uniformly moving camera. Predict only over
// the last scheduling interval. Movement must change both travel time
// and 3D distance; a cut into the same pose must not change the result.
for (const velocity of [-18, 0, 18]) {
  const q = new Wavefronts()
  const z = 57
  const hits = []
  q.emit('boom', at(-z), 1, 0, 'color-show', 1)
  for (let i = 0; i < 60; i++) {
    const t = i / 120
    q.advance(t, 1, air, at(velocity * t), (s, lead, travel, ear) => hits.push([t + lead, travel, ear.z]))
  }
  assert.equal(hits.length, 1)
  const expected = z / (c - velocity)
  near(hits[0][0], expected)
  near(hits[0][1], expected)
  near(hits[0][2], velocity * expected)
}
// A wave cannot follow the rocket after the flash. A fresh, nearby
// event can arrive before an earlier sound from high above the camera.
const shots = new Wavefronts(),
  events = []
const high = { x: 0, y: 61.65, z: -25 }
const sample = (atTime, eye = at(0)) => shots.advance(atTime, 1, air, eye, (s, l, t) => events.push([s.event, t]))
shots.emit('boom', high, 1, 0, '', 0)
sample(0)
high.y = 1
shots.emit('click', at(-0.2), 1, 0, '', 0)
sample(0.05)
assert.equal(events[0][0], 'click')
near(events[0][1], 0.2 / c)
sample(0.18)
near(events[1][1], 65 / c)
// Changing the wind partway cannot displace the portion already flown.
shots.emit('bang', at(-c), 1, 0, '', 0)
sample(1)
sample(1.5)
air.wind = { x: 0, y: 0, z: 8 }
sample(1.98)
near(events[2][1], 0.5 + (0.5 * c) / (c + 8))
console.log('Moving receiver intersections, overtaking and accumulated wind OK.')

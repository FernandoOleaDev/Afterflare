import { strict as assert } from 'node:assert'
import { Quaternion, Scene, Vector3 } from 'three'
import { runnerImport } from 'vite'

const load = async (id) => (await runnerImport('./src/' + id + '.ts', { configFile: false })).module
const { Fireworks } = await load('fx')
const { pulse, daughters } = await load('fx/figures')
const { skyRockets, effectNames } = await load('skyCollection')
const { shows } = await load('shows')
const random = Math.random
let seed = 397165
const events = [],
  mist = []
const fx = new Fireworks(new Scene(), (name, at) => events.push({ name, at, time: fx.elapsed }))
fx.volume = {
  inject(x, y, z, vx, vy, vz, radius, growth, life, opacity, tint, key) {
    if (key === undefined && y > 5) mist.push(new Vector3(x, y, z))
    return true
  },
}
const wind = new Vector3(1.7, 0, -0.824)
const source = new Vector3(0, 0.42, -5.3)
const orientation = new Quaternion()
  .setFromAxisAngle(new Vector3(1, 0, 0), Math.PI / 2)
  .multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), 2.182))
const forward = new Vector3(0, 0, -1).applyQuaternion(orientation)
const inverse = orientation.clone().invert()
const live = () => fx.embers.filter((s) => s.aerial && s.age < s.life)
const finite = (s) => [s.x, s.y, s.z, s.vx, s.vy, s.vz, s.width, s.life].every(Number.isFinite)
const matches = (at, s) => at.x === s.x && at.y === s.y && at.z === s.z
const snapshots = new Set()
function checkShape(effect, stars) {
  const centre = new Vector3()
  for (const s of stars) centre.add(s)
  centre.divideScalar(stars.length)
  const points = stars.map((s) => new Vector3().copy(s).sub(centre).applyQuaternion(inverse))
  const radius = (v) => Math.hypot(v.x, v.y)
  const max = Math.max(...points.map(radius))
  if (effect === 'double-ring') {
    const inside = points.filter((v) => radius(v) < max * 0.78)
    assert.ok(inside.length > 40 && inside.length < 120 && inside.every((v) => radius(v) > max * 0.5), 'rings')
  }
  if (effect === 'smile') {
    // Roll the test camera well beyond 90° at zenith: the eyes must
    // remain above the mouth and the inner points inside the rim.
    const inside = points.filter((v) => radius(v) < max * 0.78)
    assert.ok(inside.length > 48)
    const eyes = inside.filter((v) => v.y > 0)
    assert.equal(eyes.length, 18)
    assert.ok(eyes.every((v) => Math.abs(v.x) / max < 0.44 && Math.abs(v.x) / max > 0.27))
  }
}

try {
  Math.random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  assert.deepEqual(new Set(skyRockets.map((p) => p.effect)), new Set(Object.keys(effectNames)))
  assert.ok(skyRockets.length >= 32)
  for (const p of skyRockets) {
    fx.clear()
    events.length = mist.length = 0
    fx.setView(forward, orientation)
    fx.fire(p, source)
    while (fx.inFlight && fx.elapsed < 8) fx.update(0.083, wind, false)
    const stars = live()
    assert.ok(stars.length >= 2 && stars.every(finite), p.id)
    assert.ok(
      stars.some((s) => s.vapour),
      p.id + ' missing wakes',
    )
    assert.equal(events.filter((e) => e.name === 'boom').length, 1)
    assert.ok(fx.duration > fx.flightTime + 4)
    // A changed viewing direction cannot move any branch in the world.
    fx.setView(new Vector3(0, 0, -1), new Quaternion())
    const before = stars.map((s) => [s.x, s.y, s.z])
    fx.update(0, wind, false)
    assert.deepEqual(
      stars.map((s) => [s.x, s.y, s.z]),
      before,
    )
    // Compare recipes independently of their colours and random jitter.
    // The projected distributions and the motion/splitting modes must vary.
    const signature = stars.map((s) =>
      [s.motion, s.pulse, s.breakup?.kind, s.spin !== 0, s.fork, s.split].join('/'),
    )
    snapshots.add([stars.length, ...new Set(signature)].join('|'))
    const parents = stars.filter((s) => s.breakup)
    const bursts = []
    for (let i = 1; i <= 27; i++) {
      fx.update(0.05, wind, false)
      const active = live()
      assert.ok(active.every(finite), p.id)
      if (i === 11 && p.effect === 'ghost')
        assert.ok(
          active.every((s) => pulse(s) === 0),
          'missing blackout',
        )
      if (i === 20 && p.effect === 'ghost')
        assert.ok(
          active.every((s) => pulse(s) === 1 && s.color !== s.fade),
          'ghost did not return',
        )
      if (i === 18) checkShape(p.effect, active)
      if (i === 18 && p.effect === 'jellyfish')
        assert.ok(active.filter((s) => s.motion === 'tentacle' && s.history.length > 3).length >= 10)
      if (i === 23 && p.effect === 'waterfall') {
        const start = events.find((e) => e.name === 'boom').at
        assert.ok(
          active.every((s) => s.history.length > 30 && s.history[0].age === 0 && matches(start, s.history[0])),
        )
      }
      for (const f of fx.lights) if (f.radius < 3 && !bursts.includes(f)) bursts.push(f)
    }
    if (['crossette', 'bouquet', 'twin'].includes(p.effect)) {
      assert.equal(parents.length, { crossette: 11, bouquet: 5, twin: 2 }[p.effect])
      assert.equal(bursts.length, parents.length)
      assert.equal(live().length, parents.length * { crossette: 4, bouquet: 32, twin: 92 }[p.effect])
      for (const s of parents) {
        assert.ok(
          bursts.some((f) => matches(f.position, s)),
          p.id + ' detached flash',
        )
        assert.ok(
          mist.some((v) => matches(v, s)),
          p.id + ' detached smoke',
        )
      }
      if (p.effect === 'crossette') {
        // Four equal arms in a cross, with no residual velocity relative
        // to the carrier. Count alone would also accept a random spray.
        const arms = []
        daughters(parents[0].breakup, (x, y, z) => {
          arms.push(new Vector3(x, y, z))
          return { width: 1, glow: 1 }
        })
        assert.equal(arms.length, 4)
        assert.ok(arms[0].clone().add(arms[1]).length() < 1e-6)
        assert.ok(arms[2].clone().add(arms[3]).length() < 1e-6)
        assert.ok(Math.abs(arms[0].dot(arms[2])) < 1e-6)
        assert.ok(Math.abs(arms[0].length() - arms[2].length()) < 1e-6)
      }
      const crackles = events.filter((e) => e.name === 'crackle')
      assert.ok(
        crackles.length >= 2 && crackles.every((e) => parents.some((s) => matches(e.at, s))),
        p.id + ' detached sound',
      )
    }
    assert.equal(events.filter((e) => e.name === 'boom').length, 1, p.id)
  }
  assert.ok(snapshots.size >= 30, 'duplicate scatter recipes: ' + snapshots.size)
  const meter = fx.particles.streaks.mesh.geometry
  fx.clear()
  const dense = skyRockets.find((p) => p.effect === 'chrysanthemum')
  for (let i = 0; i < 8; i++) fx.fireRocket(dense, source.clone().setX(i - 4), i + 1)
  let peak = 0
  for (let t = 0; t < 10; t += 0.1) {
    fx.update(0.1, wind, false)
    peak = Math.max(peak, meter.instanceCount)
  }
  assert.ok(peak > 10000 && peak < 92000, 'dense launch saturated the shared GPU buffer ' + peak)
  for (const p of shows) {
    fx.clear()
    fx.fire(p, source)
    assert.equal(fx.progress, 0, p.id)
    assert.ok(fx.duration > p.duration + 6, p.id)
  }
  console.log('Procedural sky figures, secondary reports, physical wakes and 8 overlapping crowns OK.', {
    effects: skyRockets.length,
    peak,
  })
} finally {
  Math.random = random
  fx.dispose()
}

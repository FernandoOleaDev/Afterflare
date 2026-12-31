import { strict as assert } from 'node:assert'
import { Scene, Vector3, Group, Matrix4 } from 'three'
import { runnerImport } from 'vite'

const load = async (id) => (await runnerImport('./src/' + id + '.ts', { configFile: false })).module
const { Fireworks } = await load('fx')
const { CameraRig } = await load('camera')
const { catalog, isAerial } = await load('catalog')
const { garland, poseChain } = await load('products/garland')
const item = (id) => catalog.find((p) => p.id === id)
const dt = 1 / 60
const random = Math.random
function seed(value) {
  Math.random = () => (value = (Math.imul(value, 1664525) + 1013904223) >>> 0) / 4294967296
}

const quiet = new Vector3()
const anchor = new Vector3(0, 0, -24)
const events = []
const fx = new Fireworks(new Scene(), (name, at, gain, wrap, tag) =>
  events.push({ name, at, gain, tag, time: fx.elapsed }),
)
const screens = ['home', 'follow', 'orbit', 'overlook'].flatMap((mode) =>
  [16 / 9, 390 / 844].map((aspect) => {
    const rig = new CameraRig(() => {})
    rig.eye.aspect = aspect
    rig.set(mode, anchor)
    return rig
  }),
)

function begin(p, at, ports = []) {
  fx.clear()
  events.length = 0
  fx.onPort = undefined
  for (const rig of screens) rig.update(2, anchor, p.kind, isAerial(p), fx, -1, 0)
  fx.fire(p, at, ports)
}

function track(p, aerial) {
  for (const rig of screens) {
    rig.update(dt, anchor, p.kind, aerial, fx, fx.elapsed, 0)
    const v = fx.emitter.clone().project(rig.eye)
    assert.ok(
      Math.abs(v.x) < 0.97 && Math.abs(v.y) < 0.97 && v.z < 1,
      [p.id, rig.view, rig.eye.aspect, fx.elapsed, ...v].join(' '),
    )
  }
}

function fly(key, wind) {
  seed(key)
  const p = item('color-show')
  anchor.z = -5.3
  begin(p, new Vector3(0, 0.28, anchor.z))
  const ground = screens.slice(0, 4).map((r) => r.eye.position.clone())
  const hill = screens.at(-1),
    tripod = hill.eye.position.clone()
  let peak = 0,
    speed = 0
  for (let i = 0; i < 420 && fx.inFlight; i++) {
    const prev = fx.emitter.y
    fx.update(dt, wind, false)
    speed = (fx.emitter.y - prev) / dt
    peak = Math.max(peak, speed)
    track(p, true)
    for (const [j, start] of ground.entries()) {
      assert.ok(Math.abs(start.y - 1.65) < 1e-5 && start.distanceTo(anchor) < 6)
      assert.ok(start.distanceTo(screens[j].eye.position) < 1e-4, 'camera rode the rocket')
    }
    assert.ok(tripod.distanceTo(hill.eye.position) < 1e-5, 'overlook followed the rocket')
  }
  assert.ok(!fx.inFlight && fx.emitter.y > 65 && speed < peak * 0.67)
  assert.equal(events.filter((e) => e.name === 'boom').length, 1)
  assert.ok(Math.abs(fx.elapsed - fx.flightTime) < 0.001)
  const at = fx.emitter.clone()
  for (const ear of ground) assert.ok(ear.distanceTo(at) / 343 > 0.18)
  assert.ok(fx.flash > 0.5)
  for (let i = 0; i < 7; i++) fx.update(dt, wind, false)
  assert.ok(fx.flash < 0.06 && fx.crownRadius > 2, 'glare is masking the opening')
  anchor.z = -24
  return at
}

try {
  // Test actual motor, plume and audio dispatch even when several time
  // steps elapse before a frame. A ground flash and a remote sky report
  // are intentionally separate assertions.
  const rockets = catalog.filter((p) => p.kind === 'rocket')
  let flights = 0
  for (const p of rockets) {
    for (const frame of [1 / 120, 1 / 60, 0.086]) {
      seed(311 + flights++)
      const wind = new Vector3(2.1, 0, -1.7)
      const origin = anchor.clone().setY(0.36)
      const cloud = []
      fx.volume = {
        inject(x, y, z, vx, vy, vz, radius, growth, life, opacity, tint, trail) {
          if (fx.inFlight) cloud.push({ at: new Vector3(x, y, z), radius, trail, vy })
          return true
        },
      }
      begin(p, origin)
      for (let elapsed = 0; elapsed < 8 && fx.inFlight; elapsed += frame) {
        fx.update(frame, wind, false)
        if (!fx.inFlight) break
        assert.ok(fx.emitter.distanceTo(fx.exhaust) < 1e-6, p.id + ' nozzle')
        if (fx.elapsed <= 0.025) assert.ok(fx.emitter.distanceTo(origin) < 1e-7, p.id + ' starts at rest')
        assert.ok(fx.flash < 0.09 && (!fx.flash || fx.flashRadius < 0.21), p.id + ' ground flash')
        if (fx.elapsed < 0.074)
          assert.ok(
            fx.embers.every((s) => s.fixed || (s.vy < 0 && Math.hypot(s.vx, s.vz) < 0.5)),
            p.id + ' ground spray',
          )
        if (fx.elapsed > 0.15 && fx.elapsed < 0.5) assert.equal(fx.motorOutput, 1)
        if (fx.elapsed > 1) assert.equal(fx.motorOutput, 0)
        assert.equal(fx.crownRadius, 0)
      }
      const motor = events.filter((s) => s.name === 'motor')
      assert.ok(motor.length >= 25 && motor.length <= 29, p.id + ' motor cadence')
      assert.ok(motor[0].at.distanceTo(origin) < 1e-6 && motor[0].gain < 0.1, p.id + ' first sound')
      assert.ok(
        motor.every((s, i) => s.gain > 0 && s.gain <= 1 && (!i || s.at.y >= motor[i - 1].at.y)),
        p.id + ' moving sound',
      )
      assert.ok(
        motor.every((s, i) => Math.abs(i / 30 - s.time) < 1 / 60 + 0.00001),
        p.id + ' timing',
      )
      assert.ok(
        Math.max(...motor.map((s) => s.gain)) > 0.9 && motor.at(-1).gain < 0.43 && motor.at(-1).at.y > 5,
        p.id + ' gain',
      )
      const wake = events.filter((s) => s.name === 'wake' && s.time > motor.at(-1).time)
      assert.ok(wake.length > 3 && wake[0].at.y > motor.at(-1).at.y, p.id + ' missing coast')
      assert.ok(wake.at(-1).gain < wake[0].gain && wake.at(-1).at.y > wake[0].at.y, p.id + ' receding sound')
      assert.ok(cloud[0].at.distanceTo(origin) < 1e-6 && cloud.length > 20, p.id + ' first smoke')
      assert.ok(
        cloud.every((s) => s.radius < 0.025 && s.trail === 0 && s.vy < 0),
        p.id + ' detached smoke',
      )
      assert.equal(events.filter((s) => ['launch', 'bang', 'scream', 'laugh'].includes(s.name)).length, 0, p.id)
      if (p.id === 'volador' || p.id === 'color-show') {
        const tails = fx.embers.filter((s) => s.whiteFlick)
        assert.ok(
          tails.length > (p.id === 'color-show' ? 45 : 8) && tails.every((s) => s.split && s.aerial),
          p.id + ' missing white tips',
        )
        const flashes = new Set()
        for (let t = 0; t < 2.4; t += 0.05) {
          fx.update(0.05, wind, false)
          for (const f of fx.lights) if (f.tint[1] > 0.9 && f.tint[2] > 0.8) flashes.add(f)
        }
        assert.equal(flashes.size, tails.length, 'each white tip should flash once')
        const matches = (at, s) => at.x === s.x && at.y === s.y && at.z === s.z
        for (const s of tails)
          assert.ok(
            [...flashes].some((f) => matches(f.position, s)),
            p.id + ' white tip detached',
          )
        const crackles = events.filter((s) => s.name === 'crackle')
        assert.ok(crackles.length > 2 && crackles.length < 16, p.id + ' crackle clusters')
        for (const e of crackles)
          assert.ok(e.gain < 0.4 && tails.some((s) => matches(e.at, s)), p.id + ' crackle position or level')
      }
      const reports = events.filter((s) => s.name === 'boom')
      assert.ok(
        !fx.inFlight && reports.length === 1 && reports[0].at.y > 15 && reports[0].time > motor.at(-1).time,
        p.id + ' sky opening',
      )
    }
  }
  fx.volume = undefined
  console.log('Rocket liftoff: low light, directed gas, moving sound, single aerial event OK.', flights)
  // Check world-space sources before GPU integration. A trail to the
  // opening must survive burnout. Each daughter filament starts at the
  // actual opening, then deposits through its own moving path. Each split
  // must leave smoke exactly at its flash, even at a slow render rate.
  const source = new Vector3(0, 0.35, -24)
  const wind = new Vector3(1.34, 0, -0.8)
  const emissions = []
  const volume = {
    inject(x, y, z, vx, vy, vz, radius, growth, life, opacity, tint, trail) {
      emissions.push({ at: new Vector3(x, y, z), trail, life, opacity, tint, time: fx.elapsed })
      return true
    },
  }
  fx.volume = volume
  for (const id of ['color-show', 'roncador']) {
    seed(5423)
    emissions.length = 0
    begin(item(id), source)
    while (fx.inFlight && fx.elapsed < 8) fx.update(0.063, wind, false)
    const centre = events.find((e) => e.name === 'boom').at
    const ascent = emissions.filter((e) => e.trail === 0)
    assert.ok(ascent.at(-1).at.distanceTo(centre) < 1.32, id + ' wake stopped before the opening')
    assert.ok(ascent[0].life > fx.elapsed + 4)
    const fragments = fx.embers.filter((s) => s.split && s.aerial)
    assert.ok(fragments.length > 30)
    for (let i = 0; i < 36; i++) fx.update(0.081, wind, false)
    const branches = new Map()
    const core = emissions.filter((e) => e.trail === undefined)
    assert.ok(core.some((s) => s.at.distanceTo(centre) < 1e-6 && s.life > 7))
    for (const e of emissions.filter((e) => e.trail < 0)) {
      const prev = branches.get(e.trail)
      if (!prev) assert.ok(e.at.distanceTo(centre) < 1e-6, id + ' floating branch root')
      else assert.ok(prev.at.distanceTo(e.at) < 6, id + ' discontinuous branch')
      branches.set(e.trail, e)
    }
    assert.ok(branches.size >= 18 && [...branches.values()].some((e) => e.at.distanceTo(centre) > 7))
    for (const s of fragments)
      assert.ok(
        core.some((e) => e.at.distanceTo(s) < 1e-6 && e.life > 6),
        id + ' fragment did not smoke',
      )
    for (const e of events.filter((e) => e.name === 'crackle'))
      assert.ok(
        core.some((m) => m.at.distanceTo(e.at) < 1e-6),
        id + ' ghost crackle',
      )
    console.log(id, 'lift samples', ascent.length, 'star wakes', branches.size, 'smoking tips', fragments.length)
  }
  for (const id of [
    'revelacion-rosa',
    'revelacion-azul',
    'misiles',
    'mini-color',
    'mini-trueno',
    'candela-trueno',
  ]) {
    const p = item(id)
    seed(78)
    emissions.length = 0
    begin(p, source)
    for (let i = 0; i < Math.ceil((p.duration + 4) * 5); i++) fx.update(0.2, quiet, true)
    const lift = events.filter((e) => e.name === 'launch')
    const reports = events.filter((e) => e.name === 'boom')
    const active = events.filter((e) => e.name === 'whistle')
    assert.equal(lift.length, p.shots)
    if (id.startsWith('revelacion-')) {
      assert.ok(lift.at(-1).time - lift[0].time < 0.18)
      const high = emissions.filter((m) => m.trail === undefined && m.at.y > 10 && m.opacity >= 1)
      assert.equal(high.length, p.shots)
      assert.ok(high.every((m) => (id === 'revelacion-rosa' ? m.tint[0] > m.tint[2] : m.tint[0] < m.tint[2])))
      assert.ok(Math.max(...high.map((m) => m.at.x)) - Math.min(...high.map((m) => m.at.x)) > 15)
      assert.equal(reports.length, 0)
    } else if (id === 'misiles') {
      assert.equal(reports.length, 40)
      const voices = new Set(active.map((e) => e.tag))
      assert.equal(voices.size, 41)
      for (const voice of voices) {
        const path = active.filter((e) => e.tag === voice)
        assert.ok(path.length > 12 && path.at(-1).at.y > path[0].at.y + 4)
      }
    } else assert.equal(reports.length, id === 'mini-color' ? 0 : p.shots, id)
  }
  fx.volume = undefined
  // Fallback smoke must remain independently of any live stars.
  seed(8324)
  begin(item('color-show'), source)
  fx.update(fx.flightTime + 4.8, wind, false)
  assert.ok(fx.fog.some((m) => m.y > 15) && !fx.lights.length)
  console.log('Coloured curtains, whistling flights, quiet pearls and residual smoke OK.')
  const east = fly(234, new Vector3(3, 0, 0))
  const west = fly(234, new Vector3(-3, 0, 0))
  assert.ok(east.x - west.x > 1)
  assert.ok(Math.abs(fly(763, quiet).y - east.y) > 1)
  // Exercise the same still-air advance used for the opening screen.
  begin(item('color-show'), new Vector3(0, 0.28, -24))
  fx.update(fx.previewTime, quiet, false)
  assert.ok(!fx.inFlight && fx.crownRadius > 5)
  for (const rig of screens) {
    rig.update(1, anchor, 'rocket', true, fx, -1, 0)
    const v = fx.crownCenter.clone().project(rig.eye)
    assert.ok(Math.abs(v.x) < 0.02 && Math.abs(v.y) < 0.2 && v.z < 1)
  }

  for (const id of ['petra', 'aurora', 'amazon', 'rafaga']) {
    const p = item(id)
    begin(p, anchor.clone().setY(0.28))
    const order = []
    fx.onPort = (i) => order.push(i)
    for (let i = 0; i < Math.ceil(fx.duration); i++) fx.update(1, quiet, false)
    assert.deepEqual(
      order,
      Array.from({ length: p.shots }, (_, i) => i),
      id,
    )
    assert.equal(fx.progress, 1)
    if (id === 'petra') {
      const launches = events.filter((e) => e.name === 'launch')
      const delays = launches.slice(1).map((shot, i) => shot.time - launches[i].time)
      assert.ok(Math.max(...delays) - Math.min(...delays) > 0.1)
      const heights = events.filter((e) => e.name === 'boom').map((e) => e.at.y)
      assert.equal(heights.length, p.shots)
      assert.ok(Math.min(...heights) > 15 && Math.max(...heights) - Math.min(...heights) > 3)
    }
  }
  seed(763)
  for (const p of catalog.filter((p) => p.kind === 'spinner')) {
    anchor.set(0, 0, -5.3)
    const start = anchor.clone().setY(0.052)
    begin(p, start)
    let top = 0,
      tumble = false
    for (let i = 0; i < 600 && fx.inFlight; i++) {
      fx.update(dt, new Vector3(0.66, 0, -0.8), false)
      top = Math.max(top, fx.emitter.y)
      const ny = new Vector3(0, 0, 1).applyQuaternion(fx.emitterRotation).y
      if (ny < 0) tumble = true
      track(p, false)
    }
    assert.ok(!fx.inFlight && Math.abs(fx.emitter.y - start.y) < 0.001, p.id)
    const calls = events.filter((s) => s.name === 'hiss' || s.name === 'whistle')
    assert.ok(
      calls.length > 10 && calls.every((s, i) => !i || s.time - calls[i - 1].time < 0.065),
      p.id + ' fast moving source',
    )
    if (p.id === 'ojos-locos') assert.ok(!tumble && top < 0.06)
    else assert.ok(tumble && top > 5, p.id)
  }
  const p = item('traca')
  const prop = new Group(),
    layout = new Group()
  prop.add(layout)
  prop.scale.setScalar(1.34)
  prop.rotation.set(-Math.PI / 2, 0, Math.PI / 2)
  prop.position.set(1, 0.052, -5)
  garland(layout, 0.03, 0.072, p.shots, p.wrap)
  const pieces = layout.children[0]
  function centres() {
    pieces.updateWorldMatrix(true, false)
    const m = new Matrix4()
    return Array.from({ length: p.shots }, (_, i) => {
      pieces.getMatrixAt(p.shots - 1 - i, m)
      return new Vector3().applyMatrix4(m).applyMatrix4(pieces.matrixWorld)
    })
  }
  const initial = centres()
  let reversals = 0,
    far = 0,
    near = 0
  const ends = new Set()
  for (let run = 0; run < 4; run++) {
    seed(15 + run)
    begin(p, prop.position, initial)
    const shots = []
    fx.onPort = (i) => {
      assert.ok(fx.chain[i].spent && fx.chain[i].energized)
      shots.push(i)
    }
    assert.ok(fx.chain.every((u) => u.energy === 0))
    for (let i = 0; i < 600 && shots.length < p.shots; i++) {
      fx.update(dt, quiet, false)
      poseChain(prop, fx.chain)
      if (i % 11 === 1) {
        const observed = centres()
        fx.chain.forEach((unit, j) => {
          if (!unit.spent) assert.ok(unit.position.distanceTo(observed[j]) < 0.00001)
          if (unit.energized && j > 0) assert.ok(fx.chain[j - 1].energized)
        })
      }
    }
    assert.equal(new Set(shots).size, p.shots)
    assert.equal(fx.progress, 1)
    const bangs = events.filter((e) => e.name === 'bang')
    assert.equal(bangs.length, p.shots)
    ends.add(bangs.at(-1).time)
    shots.forEach((index, k) => {
      if (k > 0 && shots[k - 1] > index) reversals++
      assert.ok(fx.chain[index].position.distanceTo(bangs[k].at) < 0.00001)
      const distance = bangs[k].at.distanceTo(initial[index])
      if (distance > 0.41) far++
      if (distance < 0.08) near++
    })
    poseChain(prop, [])
    assert.ok(centres().every((v, i) => v.distanceTo(initial[i]) < 0.00001))
  }
  assert.ok(ends.size > 1 && reversals > 0 && far > 0 && near > 0)
  console.log('Flights, crosswind, 8 camera configurations, wing recovery and chain poses OK.', {
    reversals,
    far,
    near,
  })
} finally {
  Math.random = random
  fx.dispose()
}

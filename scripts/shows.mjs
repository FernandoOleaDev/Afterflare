import { strict as assert } from 'node:assert'
import { Scene, Vector3 } from 'three'
import { runnerImport } from 'vite'

const { shows, showShot, showProgram } = (await runnerImport('./src/shows.ts')).module
const { effectNames } = (await runnerImport('./src/skyCollection.ts')).module
const { score, Flight } = (await runnerImport('./src/fx/flight.ts')).module
const { display } = (await runnerImport('./src/fx/display.ts')).module
const effects = new Set(),
  choreographies = new Set(),
  names = new Set()
const { CameraRig } = (await runnerImport('./src/camera.ts')).module
const { Fireworks } = (await runnerImport('./src/fx.ts')).module
let launches = 0
const fx = new Fireworks(new Scene(), (kind) => {
  if (kind === 'launch') launches++
})
const rig = new CameraRig(() => {})
const camera = rig.eye
camera.aspect = 16 / 9
// Use the simulator's settled home composition for the volley.
const origin = new Vector3(0, 0, -24)
rig.update(2, origin, 'cake', true, { elapsed: 2, duration: 12, sequenceHeight: 39, crownRadius: 0 }, 2, 0)
const wind = new Vector3()
let total = 0,
  maxChord = 0
for (const p of shows) {
  assert.equal(p.kind, 'cake')
  const program = showProgram(p)
  assert.ok(program.formation, p.id)
  assert.ok(program.effects.length >= 3, p.id)
  assert.ok(p.shots >= 9, p.id)
  names.add(p.name)
  const starts = score(p)
  const colors = p.colors.map((_, i) => [i, 0, 0])
  const shorter = score({ ...p, duration: p.duration / 2 })
  assert.deepEqual(
    shorter,
    starts.map((t) => t / 2),
    p.id,
  )
  assert.equal(starts[0], 0, p.id)
  assert.equal(starts.length, p.shots, p.id)
  assert.equal(showShot(p, p.shots), undefined)
  assert.ok(starts.at(-1) < p.duration, p.id)
  // The initial chord shares one timestamp. Material progress must also
  // be finite at t=0 before the solver consumes the first batch of shots.
  fx.fire(p, origin)
  assert.equal(fx.progress, 0, p.id)
  launches = 0
  fx.update(1 / 60, wind, false)
  assert.equal(launches, starts.filter((t) => t === 0).length, p.id)
  assert.ok(Number.isFinite(fx.progress), p.id)
  fx.clear()
  const row = program.shots
  choreographies.add(JSON.stringify(row.map(({ at, lane, tier }) => [at, lane, tier])))
  assert.deepEqual(program.effects, [...new Set(row.map((c) => c.effect))])
  let chord = 1
  for (const [i, t] of starts.entries()) {
    if (i > 0) assert.ok(t >= starts[i - 1])
    chord = t === starts[i - 1] ? chord + 1 : 1
    maxChord = Math.max(maxChord, chord)
    const shot = showShot(p, i)
    assert.equal(shot.at, t)
    assert.ok(shot.color >= 0 && shot.color < p.colors.length, p.id)
    assert.ok(Math.abs(shot.lane) <= 1 && shot.tier >= 0 && shot.tier <= 1, p.id)
    effects.add(shot.effect)
    const cue = display(p, i, 0, colors)
    assert.equal(cue.effect, shot.effect)
    assert.deepEqual(cue.tip, colors[shot.color])
    const flight = new Flight(p, i, 0)
    const { x: vx, y: vy, z: vz } = flight.velocity
    const jet = { x: origin.x, y: 0.73, z: origin.z, vx, vy, vz }
    for (let n = 1; n < 200; n++) if (flight.update(jet, n / 60, 1 / 60, wind)) break
    assert.ok(flight.duration > 1 && flight.duration < 2.5, p.id)
    assert.ok(jet.y > 15 && jet.y < 47, p.id)
    const screen = new Vector3(jet.x, jet.y, jet.z).project(camera)
    assert.ok(Math.abs(screen.x) < 0.65 && Math.abs(screen.y) < 0.85, p.id)
    total++
  }
}
fx.dispose()
assert.equal(shows.length, 24)
assert.equal(names.size, shows.length)
assert.equal(choreographies.size, shows.length)
assert.deepEqual([...effects].sort(), Object.keys(effectNames).sort())
assert.equal(maxChord, 7)
assert.equal(showProgram({ id: 'petra' }), undefined)
console.log(
  `${shows.length} battery scores, ${total} shots across ${effects.size} effects, timings, colour cues and opening positions OK.`,
)

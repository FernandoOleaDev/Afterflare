import { strict as assert } from 'node:assert'
import { Scene, Vector3 } from 'three'
import { runnerImport } from 'vite'

const load = async (id) => (await runnerImport('./src/' + id + '.ts', { configFile: false })).module
const { Fireworks } = await load('fx')
const { CameraRig } = await load('camera')
const { catalog } = await load('catalog')
const item = (id) => catalog.find((p) => p.id === id)
const scene = new Scene()
const events = []
const fx = new Fireworks(scene, (name, at, gain, wrap, tag, id) => {
  events.push({ name, at, gain, tag, id, time: fx.elapsed })
})
const trails = new Map()
fx.volume = {
  inject(x, y, z, vx, vy, vz, radius, growth, life, opacity, tint, id) {
    if (id > 0) {
      if (!trails.has(id)) trails.set(id, [])
      trails.get(id).push(new Vector3(x, y, z))
    }
    return true
  },
}
const wind = new Vector3(1.6, 0, -0.5)
const anchor = new Vector3(0, 0, -5.3)
const rig = new CameraRig(() => {})
rig.eye.aspect = 16 / 9
rig.set('follow', anchor)
const original = Math.random
let seed = 97658
Math.random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296

function salvo(ids, interval, dt) {
  fx.clear()
  events.length = 0
  trails.clear()
  rig.salvo = ids.length
  rig.update(2, anchor, 'rocket', true, fx, -1, 0)
  const eye = rig.eye.position.clone()
  const pieces = []
  let peak = 0
  for (let i = 0; i * dt <= ids.length * interval + 9; i++) {
    while (pieces.length < ids.length && pieces.length * interval <= i * dt + 1e-8) {
      const index = pieces.length
      const origin = anchor
        .clone()
        .setX(0.55 * (index - (ids.length - 1) / 2))
        .setY(0.35)
      const before = fx.elapsed
      const id = ids[index],
        tag = index + 1
      const state = fx.fireRocket(item(id), origin.clone(), tag)
      assert.equal(fx.elapsed, before)
      assert.ok(state.flying && state.position.equals(origin))
      pieces.push({ state, origin, id, tag, start: before })
    }
    const before = rig.eye.quaternion.clone()
    fx.update(dt, wind, false)
    const active = pieces.some((p) => p.state.flying)
    assert.equal(fx.inFlight, active)
    assert.ok([...fx.crownCenter, ...fx.emitter, fx.crownRadius].every(Number.isFinite))
    rig.update(dt, anchor, 'rocket', true, fx, fx.elapsed, 0)
    assert.ok(rig.eye.position.distanceTo(eye) < 1e-5, 'camera moved with the salvo')
    if (fx.emitter.y > 20) assert.ok(before.angleTo(rig.eye.quaternion) < dt * 4, 'camera jumped between launches')
    for (const piece of pieces) {
      const { state, origin } = piece
      assert.ok(Math.abs(state.rotation.length() - 1) < 1e-5)
      assert.ok(state.power >= 0 && state.power <= 1)
      if (!state.flying && !piece.opened) {
        piece.opened = state.position.clone()
        const image = piece.opened.clone().project(rig.eye)
        assert.ok(
          Math.abs(image.x) < 1 && Math.abs(image.y) < 1 && image.z < 1,
          'missed opening ' + [piece.id, interval, ...image],
        )
        assert.ok(fx.duration > fx.elapsed + 3)
      }
      if (piece.opened) assert.ok(state.position.equals(piece.opened) && !state.flying && state.power === 0)
      else if (fx.elapsed - piece.start > 0.35 && fx.elapsed - piece.start < 0.44) {
        assert.ok(state.position.y > origin.y && state.power > 0.99)
      }
    }
    peak = Math.max(peak, fx.particles.streaks.mesh.geometry.instanceCount)
    if (!active && pieces.length === ids.length && fx.elapsed >= fx.duration) break
  }
  assert.equal(trails.size, ids.length)
  assert.equal(events.filter((e) => e.name === 'boom').length, ids.length)
  assert.equal(
    events.some((e) => ['bang', 'launch'].includes(e.name)),
    false,
  )
  for (const { origin, state, id, tag, start } of pieces) {
    const sounds = events.filter((e) => e.tag === tag)
    assert.ok(sounds.every((e) => e.id === id))
    assert.ok(sounds[0].at.equals(origin) && sounds[0].name === 'motor')
    assert.ok(Math.abs(sounds[0].time - (start + Math.min(dt, 1 / 60))) < 1 / 60)
    assert.ok(sounds.filter((e) => e.name === 'motor').length >= 25)
    assert.ok(sounds.some((e) => e.name === 'wake' && e.at.y > origin.y + 5))
    const bangs = sounds.filter((e) => e.name === 'boom')
    assert.equal(bangs.length, 1)
    assert.ok(bangs[0].at.equals(state.position) && !state.flying)
    const path = trails.get(tag)
    assert.ok(path[0].equals(origin) && path.at(-1).distanceTo(state.position) < 1)
  }
  assert.ok(new Set(pieces.map((p) => p.state.position.y)).size === ids.length)
  assert.ok(peak > 0 && peak < 92000, 'GPU trail budget exhausted')
  fx.update(18, wind, false)
  assert.ok(!fx.active && !fx.inFlight)
  console.log('Rocket salvo', ids.length, 'interval', interval, 'peak instances', peak)
}

try {
  salvo(Array(8).fill('color-show'), 0, 1 / 30)
  salvo(Array(8).fill('sauce'), 0, 1 / 30)
  salvo(['trueno-rojo', 'sauce', 'corazon', 'thunder'], 0.1, 1 / 60)
  salvo(['carcajada', 'space-x', 'halo'], 0.85, 0.071)
  salvo(['roncador', 'volador', 'falcon'], 3, 1 / 30)
  fx.clear()
  const stopped = fx.fireRocket(item('unicorn'), anchor, 1)
  assert.throws(() => fx.fireRocket(item('halo'), anchor, 1), /unique positive launch tag/)
  fx.update(0.45, wind, false)
  assert.ok(stopped.power > 0.99)
  fx.clear()
  assert.ok(!stopped.flying && !stopped.power && !fx.active)
  events.length = 0
  fx.fire(item('color-show'), anchor)
  fx.update(6, wind, false)
  const next = events.filter((e) => e.name === 'boom')
  assert.ok(next.length === 1 && next[0].tag === undefined)
} finally {
  fx.dispose()
  Math.random = original
}

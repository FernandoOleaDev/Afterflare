import { strict as assert } from 'node:assert'
import { runnerImport } from 'vite'
const { Textile, Sheet, WIDTH, ROWS, WICK, HEIGHT, LINING, TOP } = (await runnerImport('./src/world/thermal.ts'))
  .module

const textile = new Textile()
const pixels = new Uint8Array(4 * WIDTH * HEIGHT)
const tip = 4 * (WICK * WIDTH + WIDTH - 1)
textile.step(10, 4)
textile.write(pixels)
assert.equal(pixels[tip], 0)
assert.equal(pixels[tip + 1], 255)
const warm = textile.touch(0.9, 0.22)
assert.ok(warm > 0.1 && warm < 1)
assert.ok(textile.touch(0, 0.35) < warm)
assert.equal(textile.position, 0)

for (const manual of [true, false]) {
  for (const wind of [0, 2, 6]) {
    textile.reset()
    if (manual) {
      let heat = 0
      for (let i = 0; i < 60; i++) heat = textile.touch(1, 1 / 60)
      assert.equal(heat, 1)
    }
    textile.light(manual)
    let time = 0
    while (!textile.end && time < 4) {
      const prev = textile.position
      textile.step(1 / 120, wind)
      time += 1 / 120
      assert.ok(textile.position >= prev && textile.position <= 1)
      if (prev < 0.5 && textile.position >= 0.5) {
        textile.write(pixels)
        assert.ok(pixels[tip + 1] < 10)
        assert.equal(pixels[4 * WICK * WIDTH + 1], 255)
      }
    }
    assert.equal(textile.position, 1)
    assert.ok(time > 0.75 && time < 3)
  }
}
// A camera change cannot change how the same rocket cord burns.
// Run identical fibres twice and compare every integration step.
function travel(length, manual) {
  let seed = 501
  const rng = Math.random
  try {
    Math.random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
    const wick = new Textile()
    wick.setArc(length)
    wick.reset()
    wick.light(manual)
    const trace = []
    while (!wick.end && trace.length < 300) {
      wick.step(1 / 60, 1)
      trace.push(wick.flux)
    }
    assert.ok(wick.end && trace.length > 48)
    const middle = trace.slice(10, -10)
    assert.ok(middle.every(Number.isFinite))
    assert.ok(middle.filter((f) => f > 0.98).length < middle.length / 5, 'heat flux clipped')
    assert.ok(Math.max(...middle) - Math.min(...middle) > 0.095, 'constant wick flux')
    return trace
  } finally {
    Math.random = rng
  }
}
const brief = travel(0.033, false)
assert.deepEqual(brief, travel(0.033, true))
assert.ok(travel(0.075, false).length > brief.length * 1.25)
let pieces = 0
function shed(u, v, energy, count) {
  assert.ok(u >= 0 && u <= 1 && v >= 0 && v <= 1 && Number.isFinite(energy) && energy >= 0)
  pieces += count
}
const sheet = new Sheet(ROWS, true, 0)
sheet.step(30, 0, 0, shed)
assert.equal(sheet.loss, 0)
const center = Math.floor(ROWS / 2) * WIDTH
sheet.heat(0.999, 0.5, 6, 1.52)
assert.ok(sheet.sample(center).temperature > 0.6, 'The seam must conduct')
assert.equal(sheet.sample(center + 55).temperature, 0)
sheet.step(0.5, 0, 0, shed)
assert.ok(sheet.sample(center).char > 0.05)
assert.ok(sheet.sample(center).paper < 0.2)
assert.ok(sheet.burningPatch() >= 0)
sheet.reset()
for (let i = 0; i < WIDTH; i += 3) sheet.heat((i + 0.5) / WIDTH, 0.5, 5, 1.56)
sheet.step(3, 0, 0, shed)
assert.ok(sheet.released > 0, 'An unsupported island must tear away')
assert.ok(pieces > 0)
assert.equal(sheet.sample(WIDTH * (ROWS - 1)).solid, 0)
let remaining = 0
for (let i = 0; i < WIDTH * ROWS; i++) {
  const m = sheet.sample(i)
  assert.ok(m.solid >= 0 && m.solid <= 1 && m.temperature >= 0 && m.char >= 0 && m.paper >= 0)
  remaining += m.solid
}
assert.ok(Math.abs(sheet.loss + remaining - ROWS * WIDTH) < 0.1, 'The released mass must be accounted for')
const lid = new Sheet(WIDTH, false, 0.27)
lid.heat(0.999, 0.5, 5, 1.6)
assert.equal(lid.sample((WIDTH / 2) * WIDTH).temperature, 0, 'Flat sheets must have separate edges')
lid.step(4, 1, 0, shed)
assert.ok(lid.sample((WIDTH * WIDTH) / 2 + WIDTH - 1).solid >= 0.26)
console.log('Heat, cooling, braided strands, seams, detachments, mass balance and backing OK.')

// Exercise the coupled charts under a real Three.js scene transform. The
// solver gets the exhaust state only. It never receives a product duration.
const { Group, Vector3 } = await import('three')
const { SurfaceFire } = (await runnerImport('./src/world/material.ts')).module
const { catalog } = (await runnerImport('./src/catalog.ts')).module
const random = Math.random
try {
  let seed = 19116
  Math.random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  for (const product of catalog.filter((p) => p.kind === 'fountain')) {
    const root = new Group()
    const stock = new Group()
    root.name = product.id
    root.rotation.set(0.16, -0.6, 0.37)
    root.position.set(-2.2, 0.7, -6.8)
    stock.scale.set(0.34, 0.51, 0.34)
    root.add(stock)
    root.updateMatrixWorld(true)
    const field = new SurfaceFire(root, 'fountain', 1, new Vector3(0, 0.923, 0), () => {})
    const toLocal = stock.matrixWorld.clone().invert()
    const wind = new Vector3(product.id === 'imperial' ? 0 : 4.7, 0, product.id === 'kilauea' ? -2.8 : 0)
    const label = product.id + ': '
    const width = WIDTH * ROWS
    let detached = 0,
      late = 0,
      fromWall = 0,
      fromFoot = 0,
      glow = false
    let active = true
    const peel = (at, h, n) => {
      const q = at.clone().applyMatrix4(toLocal)
      assert.ok(q.length() < 1.1 && q.y >= -0.01 && h >= 0 && h <= 1.601, label + 'invalid release')
      detached += n
      if (!active) late += n
      if (q.y < 0.14) fromFoot += n
      if (field.heartbeat.y === 0 && q.y > 0.23 && q.y < 0.77) {
        const { x: lo, y: hi, z: base, w: rim } = field.bounds
        const radius = base + (rim - base) * ((q.y - lo) / (hi - lo))
        const dist = Math.hypot(q.x, q.z)
        assert.ok(dist < 1.12 * radius && dist > 0.76 * radius, label + 'fragment outside the physical wall')
        fromWall += n
      }
    }
    field.step(5, wind, false, peel)
    assert.equal(field.paper.loss + field.lining.loss, 0)
    field.activate()
    assert.equal(field.paper.active, false, label + 'bypassed the fold')
    assert.equal(field.lining.active, false, label + 'instantaneously ignited the lining')
    assert.equal(field.lid.active, true, label + 'mouth stayed cold')
    const dt = product.id === 'yellowstone' ? 1 / 19 : 1 / 60
    for (let i = 0; i * dt < 28; i++) {
      active = i * dt < product.duration
      field.step(dt, wind, active, peel)
      if (active) {
        if (i * dt < 3) assert.equal(field.paper.sample(0).paper, 1, label + 'base burned ahead of front')
        assert.equal(field.heartbeat.y, 0, label + 'outlet moved while the jet was alive')
        const q = field.flameAt.clone().applyMatrix4(toLocal)
        if (field.flameIntensity > 0.1 && q.y < 0.73 && q.y > 0.25 && Math.hypot(q.x, q.z) > 0.08) glow = true
      }
      if (!active && !field.active) break
    }
    assert.ok(glow, label + 'flame never left the lid')
    assert.ok(
      detached > 100 && late > 0 && fromWall > 0 && fromFoot > 0,
      label + 'missing detached paper or hot remnants',
    )
    assert.ok(field.paper.loss > width * 0.98, label + 'label survived')
    assert.ok(
      field.lining.loss > width * 0.54 && field.lining.loss < width * 0.82,
      label + 'lining did not leave carbon',
    )
    assert.ok(field.heartbeat.y > 0.8 && !field.active, label + 'shell did not settle and cool')
    for (let i = 0; i < WIDTH; i++) {
      assert.ok(field.pixels[4 * i + 1] < 30, label + 'unburned band at base')
      assert.ok(field.pixels[4 * (LINING * WIDTH + i) + 3] > 0, label + 'missing basal ash')
    }
    field.reset()
    assert.equal(field.pixels[4 * TOP * WIDTH + 3], 0, label + 'outside of lid is not empty')
    assert.equal(field.pixels[4 * LINING * WIDTH + 1], 255)
    assert.equal(field.pixels[3], 255)
    assert.equal(field.heartbeat.y, 0)
    field.dispose()
  }
} finally {
  Math.random = random
}
console.log('Fountains: lid-to-wall conduction, material coordinates, independent liners, ash and settling OK.')

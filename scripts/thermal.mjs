import { strict as assert } from 'node:assert'
import { runnerImport } from 'vite'
const { Textile, Sheet, WIDTH, ROWS, WICK, HEIGHT } = (await runnerImport('./src/world/thermal.ts')).module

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

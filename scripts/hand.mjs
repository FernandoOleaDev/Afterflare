import { strict as assert } from 'node:assert'
import { Scene, Vector3 } from 'three'
import { runnerImport } from 'vite'
const { Flame } = (await runnerImport('./src/world/flame.ts')).module
const lighter = new Flame(new Scene(), 'lighter'),
  at = new Vector3(),
  zero = new Vector3(),
  pos = new Vector3()
function frame(dt, velocity = 0) {
  at.x += velocity * dt
  lighter.burn(at, 0.035, dt, zero)
  return lighter.centre(pos).sub(at).x * 1000
}
const original = Math.random
try {
  let state = 7
  Math.random = () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296
  for (const fps of [30, 60, 120]) {
    lighter.off()
    const dt = 1 / fps
    for (let j = 0; j < fps; j++) frame(dt)
    const sweep = (v) => {
      let x = 0
      for (let j = 0; j < fps * 0.36; j++) x = frame(dt, v)
      return x
    }
    const right = sweep(0.078),
      left = sweep(-0.078),
      rest = sweep(0)
    console.log('Hand movement, centre relative to nozzle', { fps, right, left, rest })
    assert.ok(right < -0.8 && left > 0.8 && Math.abs(rest) < 1.9)
    assert.ok(Math.abs(lighter.centre(pos, 0, 0.1).sub(at).x) < 0.001)
    // A rapid sweep must not throw the entire luminous tip outside its grid.
    for (const speed of [0.245, -0.245]) {
      sweep(speed)
      const upper = lighter.centre(pos, 0.28).sub(at)
      console.log('Rapid sweep', speed, upper.toArray())
      assert.ok(upper.x * speed < -0.00047 && upper.y > 0.008)
    }
  }
} finally {
  Math.random = original
}

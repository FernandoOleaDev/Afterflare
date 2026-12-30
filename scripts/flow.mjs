// Runs inside Chrome via Vite. Read back the live density attachment only
// in the test. The game itself never needs to wait for a GPU -> CPU copy.
import {
  Vector3,
  WebGLRenderer,
  HalfFloatType,
  WebGLRenderTarget,
  DepthTexture,
  PerspectiveCamera,
  PointLight,
} from 'three'
import { software } from '../src/world/device.ts'
import { Plume, Smoke } from '../src/fluid/volume.ts'

export function checkFlow() {
  const renderer = new WebGLRenderer()
  const gl = renderer.getContext()
  if (!renderer.extensions.has('EXT_color_buffer_float'))
    throw Error('A floating-point framebuffer is required for this test.')
  class TestVolume extends Plume {
    gridShape() {
      return new Vector3(40, 32, 40)
    }
  }
  const fog = software(renderer) ? new TestVolume(renderer) : new Plume(renderer)
  fog.prepare()
  const { width: w, height: h } = fog.a
  const pixels = new Float32Array(w * h * 4)
  const moment = () => {
    renderer.setRenderTarget(fog.a)
    gl.readBuffer(gl.COLOR_ATTACHMENT1)
    gl.readPixels(0, 0, w, h, gl.RGBA, gl.FLOAT, pixels)
    gl.readBuffer(gl.COLOR_ATTACHMENT0)
    renderer.setRenderTarget(null)
    if (gl.getError() !== gl.NO_ERROR) throw Error('WebGL volume read failed')
    let mass = 0,
      x = 0,
      y = 0,
      z = 0
    const { cells, tiles, dx, minCorner } = fog.u
    const { x: nx, y: ny } = cells.value
    for (let i = 0; i < w * h; i++) {
      const d = pixels[i * 4 + 3]
      if (d < 0 || !Number.isFinite(d)) throw Error('Invalid density in cell ' + i)
      if (!d) continue
      const u = i % w,
        v = Math.floor(i / w)
      mass += d
      x += d * ((u % nx) + 0.5)
      y += d * ((v % ny) + 0.5)
      z += d * (Math.floor(u / nx) + tiles.value.x * Math.floor(v / ny) + 0.5)
    }
    const position = new Vector3(x, y, z).multiplyScalar(dx.value / mass).add(minCorner.value)
    return { mass, ...position }
  }
  const run = (gust, kind) => {
    const origin = new Vector3(0, 1.8, -7),
      wind = new Vector3(gust, 0, 0)
    const fine = kind === 'wick'
    fog.clear()
    fog.begin(origin, kind)
    fog.inject(0, origin.y, -7, 0, 0.33, 0, fine ? 0.016 : 0.24, 0.1, 2, 0.75, [0.8, 0.7, 0.5])
    fog.update(1 / 60, wind)
    const first = moment()
    for (let i = 0; i < 34; i++) fog.update(1 / 60, wind)
    const last = moment()
    return { first, last }
  }
  // A grid shift across a Z tile and an X tile must not reset a wisp,
  // clone a boundary slice or move it along with the emitter. Also check
  // that injection at a subcell position has no look-ahead velocity offset.
  const recenter = () => {
    const source = new Vector3(0.0127, 0.42, -7.0231)
    const wind = new Vector3()
    fog.clear()
    fog.begin(source, 'wick')
    fog.inject(source.x, source.y, source.z, 0.52, 0.11, -0.39, 0.026, 0.07, 2, 0.81, [0.85, 0.85, 0.85])
    fog.update(1 / 60, wind)
    const initial = moment()
    const position = ({ x, y, z }) => new Vector3(x, y, z)
    if (position(initial).distanceTo(source) > 0.0015) throw Error('Detached smoke emitter')
    fog.begin(source.clone().add(new Vector3(-0.129, 0.032, 0.136)), 'wick')
    fog.update(1 / 60, wind)
    const shifted = moment()
    if (
      shifted.mass < 0.55 * initial.mass ||
      shifted.mass > 1.18 * initial.mass ||
      position(initial).distanceTo(position(shifted)) > 0.019
    )
      throw Error('Discontinuous smoke grid shift')
  }
  // Read the voxel field after a slow frame as well as a fast frame.
  // The sleeve must remain empty while the opening keeps feeding the jet.
  const checkNozzle = () => {
    class Nozzle extends TestVolume {
      isNear() {
        return true
      }
    }
    const test = new Nozzle(renderer)
    const source = new Vector3(0.317, 0.375, -5.27)
    const r = 0.14
    test.begin(source, 'smoke', r)
    for (const duration of [1 / 60, 0.16, 0.08]) {
      for (let j = 0; j < 4; j++)
        test.inject(source.x, source.y, source.z, 0, 1.52, 0, 0.048, 0.58, 5.6, duration * 4.5, [0.12, 0.28, 1])
      test.update(duration, new Vector3(1, 0, 0))
      const { width, height } = test.a
      const values = new Float32Array(width * height * 4)
      renderer.setRenderTarget(test.a)
      gl.readBuffer(gl.COLOR_ATTACHMENT1)
      gl.readPixels(0, 0, width, height, gl.RGBA, gl.FLOAT, values)
      gl.readBuffer(gl.COLOR_ATTACHMENT0)
      renderer.setRenderTarget(null)
      const { dx, minCorner, cells, tiles } = test.u
      const d = dx.value,
        c = minCorner.value
      let inside = 0,
        density = 0
      for (let i = 0; i < values.length / 4; i++) {
        const a = values[i * 4 + 3]
        if (!a) continue
        const u = i % width,
          v = Math.floor(i / width)
        const x = ((u % cells.value.x) + 0.5) * d + c.x - source.x
        const y = ((v % cells.value.y) + 0.5) * d + c.y - source.y
        const z =
          (Math.floor(u / cells.value.x) + tiles.value.x * Math.floor(v / cells.value.y) + 0.5) * d +
          c.z -
          source.z
        if (y < -0.26 * d && Math.hypot(x, z) < r) inside += a
        if (y >= 0 && y < 0.064 && Math.hypot(x, z) < 0.048) density += a
      }
      if (inside > 0 || density < 0.01 || !Number.isFinite(density))
        throw Error('Invalid nozzle contact ' + JSON.stringify({ inside, density, duration }))
    }
  }
  // Multiple strings can submit more jets than the shader accepts in
  // one pass. Every separate article must still have its own centre.
  const checkVolley = () => {
    const origin = new Vector3(0, 0, -5.3)
    const tint = [0.86, 0.85, 0.82]
    fog.clear()
    fog.begin(origin, 'chain')
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 10; j++) {
        fog.inject((i - 3.5) * 0.51, 0.03, -5.3, Math.cos(j), 0.7, Math.sin(j), 0.086, 0.31, 3, 0.4, tint)
      }
    const centres = fog.source.slice(0, fog.count)
    for (let i = 0; i < 8; i++) {
      if (!centres.some((v) => Math.abs(v.x - (i - 3.5) * 0.51) < 0.01)) throw Error('Missing volley origin ' + i)
    }
    if (fog.tail.slice(0, fog.count).some((v) => v.x || v.y || v.z)) throw Error('Connected separate fuses')
    fog.update(1 / 60, new Vector3())
    if (!(moment().mass > 0)) throw Error('Empty volley')
    fog.clear()
    fog.begin(origin, 'cracker')
    if (!fog.inject(0, 1.27, -0.67, 0, 0.32, 0, 0.012, 0.08, 1.4, 0.11, tint))
      throw Error('Throw starts outside the grid')
  }
  try {
    checkVolley()
    checkNozzle()
    recenter()
    return [run(0, 'smoke'), run(2, 'smoke'), run(-2, 'smoke'), run(0.85, 'wick')]
  } finally {
    renderer.dispose()
    renderer.forceContextLoss()
  }
}

// Extra integration check. Read the actual composite in a transparent scene
// with no prop or street (therefore no opaque pixels or receiver shadows).
// Flood from the outlet in screen space, allowing the plume to lean in wind.
export async function checkContinuity({ winds = [0, 1.11], frames = [1 / 120, 0.116], duration = 1.28 } = {}) {
  const renderer = new WebGLRenderer({ alpha: true })
  const gl = renderer.getContext()
  const w = 384,
    h = 320
  const target = new WebGLRenderTarget(w, h, { type: HalfFloatType, depthTexture: new DepthTexture(w, h) })
  const camera = new PerspectiveCamera(26, w / h, 0.01, 25)
  const source = new Vector3(0.317, 0.375, -5.27)
  const center = source.clone().add(new Vector3(0, 0.57, 0))
  camera.position.copy(center).add(new Vector3(0, 0, 4))
  camera.lookAt(center)
  camera.updateMatrixWorld()
  const uv = source.clone().project(camera)
  const outletX = Math.round((uv.x + 1) * w * 0.5),
    outletY = Math.round((uv.y + 1) * h * 0.5)
  const mask = new Float32Array(w * h * 4)
  const smoke = new Smoke(renderer)
  const glow = new PointLight(0xffcc88, 0)
  const results = []
  renderer.setClearColor(0, 0)
  function drawMask() {
    renderer.setRenderTarget(target)
    renderer.clear()
    smoke.composite(target, camera, 1, glow)
    gl.readPixels(0, 0, w, h, gl.RGBA, gl.FLOAT, mask)
    if (gl.getError() !== gl.NO_ERROR || gl.isContextLost()) throw Error('Failed to read projected plume')
  }
  function measure(final) {
    drawMask()
    if (final) {
      // Mark every block occupied. The exact same camera and voxel data
      // must render the same image when no samples can be skipped.
      const accelerated = mask.slice()
      for (const field of [smoke.wick, smoke.ground]) {
        renderer.setRenderTarget(field.blocks)
        gl.clearBufferfv(gl.COLOR, 0, new Float32Array([1, 0, 0, 1]))
      }
      drawMask()
      for (let i = 0; i < mask.length; i++)
        if (Math.abs(accelerated[i] - mask[i]) > 1e-5)
          throw Error('Empty space skipping changed a pixel at ' + Math.floor(i / 4))
    }
    let sum = 0,
      connected = 0,
      peak = 0,
      highest = 0
    const queue = []
    const visible = new Uint8Array(w * h)
    for (let i = 0; i < visible.length; i++) {
      const a = mask[i * 4 + 3]
      if (!Number.isFinite(a)) throw Error('Non-finite transmittance')
      if (a <= 0.018) continue
      visible[i] = 1
      sum += a
      if (Math.abs((i % w) - outletX) < 6 && Math.abs(Math.floor(i / w) - outletY) < 4) {
        peak = Math.max(peak, a)
        queue.push(i)
        visible[i] = 0
      }
    }
    for (let n = 0; n < queue.length; n++) {
      const i = queue[n],
        x = i % w,
        y = Math.floor(i / w)
      connected += mask[i * 4 + 3]
      highest = Math.max(highest, y - outletY)
      for (let j = Math.max(0, y - 1); j <= Math.min(h - 1, y + 1); j++) {
        for (let k = Math.max(0, x - 1); k <= Math.min(w - 1, x + 1); k++) {
          const index = j * w + k
          if (!visible[index]) continue
          visible[index] = 0
          queue.push(index)
        }
      }
    }
    return { connected: connected / Math.max(1, sum), height: highest, contact: peak }
  }
  try {
    for (const gust of winds)
      for (const dt of frames) {
        smoke.clear()
        smoke.begin(source, 'smoke', 0.147)
        const wind = new Vector3(gust, 0, 0)
        let elapsed = 0,
          next = 0.28
        const samples = []
        while (elapsed < duration - 1e-6) {
          const step = Math.min(duration - elapsed, dt)
          const flux = Math.min(1, 0.21 + 8 * elapsed)
          smoke.inject(
            source.x,
            source.y,
            source.z,
            0.026 * Math.sin(elapsed * 13),
            2.13 * flux + 0.08,
            0.025 * Math.cos(elapsed * 19),
            0.048,
            0.58,
            5.6,
            22 * step * flux,
            [0.22, 0.58, 1.1],
          )
          if (smoke.ground.count) throw Error('Duplicate coarse outlet')
          smoke.update(step, wind)
          elapsed += step
          if (elapsed + 0.00001 >= next || elapsed + 0.00001 >= duration) {
            samples.push(measure(elapsed + 0.00001 >= duration))
            next += 0.42
            await new Promise((resolve) => setTimeout(resolve, 0))
          }
        }
        const result = { gust, dt, samples }
        if (samples.some((s) => s.contact < 0.03 || s.connected < 0.94 || s.height < 9))
          throw Error('Detached smoke ' + JSON.stringify(result))
        results.push(result)
      }
    return results
  } finally {
    renderer.setRenderTarget(null)
    target.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
  }
}

// Two simultaneous wakes rise through the former grid transition. Measure
// the rendered section on every row and catch accidental inter-shell links.
export function checkWakes() {
  const renderer = new WebGLRenderer({ alpha: true })
  const gl = renderer.getContext()
  const w = 256,
    h = 512
  const target = new WebGLRenderTarget(w, h, { type: HalfFloatType, depthTexture: new DepthTexture(w, h) })
  const camera = new PerspectiveCamera(38, w / h, 0.01, 50)
  camera.position.set(0, 6, 18)
  camera.lookAt(0, 6, 0)
  camera.updateMatrixWorld()
  const mask = new Float32Array(w * h * 4)
  const smoke = new Smoke(renderer)
  const wind = new Vector3()
  try {
    smoke.begin(new Vector3(0, 0.3, 0), 'rocket')
    for (let i = 0; i <= 80; i++) {
      for (let j = 0; j < 2; j++)
        smoke.inject(j ? 1 : -1, 0.3 + i * 0.141, 0, 0, 0, 0, 0.036, 0.059, 3.8, 0.29, [0.88, 0.89, 0.92], j)
      smoke.update(1 / 60, wind)
    }
    if (smoke.high.active || smoke.ground.active) throw Error('Wake splatted into burst grid')
    renderer.setClearColor(0, 0)
    renderer.setRenderTarget(target)
    renderer.clear()
    smoke.composite(target, camera, 1, new PointLight(0xffcc88, 0))
    gl.readPixels(0, 0, w, h, gl.RGBA, gl.FLOAT, mask)
    if (gl.getError() !== gl.NO_ERROR || gl.isContextLost()) throw Error('Failed to read wakes')
    let largest = 0,
      missing = 0
    for (let i = 31; i < h - 31; i++) {
      const count = [0, 0]
      for (let j = 0; j < w; j++) {
        const a = mask[(i * w + j) * 4 + 3]
        if (!Number.isFinite(a)) throw Error('Invalid wake density')
        if (a < 0.018) continue
        if (Math.abs(j - w / 2) < 20) throw Error('Two shells share a wake')
        count[Number(j >= w / 2)]++
      }
      largest = Math.max(largest, ...count)
      if (!count[0] || !count[1]) missing++
    }
    if (largest > 22 || missing > 2) throw Error('Discontinuous wake ' + JSON.stringify({ largest, missing }))
    return { largest, missing, rows: h - 62 }
  } finally {
    renderer.setRenderTarget(null)
    target.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
  }
}

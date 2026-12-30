// Runs inside Chrome via Vite. Read back the live density attachment only
// in the test. The game itself never needs to wait for a GPU -> CPU copy.
import { Vector3, WebGLRenderer } from 'three'
import { software } from '../src/world/device.ts'
import { Plume } from '../src/fluid/volume.ts'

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
  try {
    checkNozzle()
    recenter()
    return [run(0, 'smoke'), run(2, 'smoke'), run(-2, 'smoke'), run(0.85, 'wick')]
  } finally {
    renderer.dispose()
    renderer.forceContextLoss()
  }
}

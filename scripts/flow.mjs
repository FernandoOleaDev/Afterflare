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
  try {
    return [run(0, 'smoke'), run(2, 'smoke'), run(-2, 'smoke'), run(0.85, 'wick')]
  } finally {
    renderer.dispose()
    renderer.forceContextLoss()
  }
}

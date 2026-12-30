import type { WebGLRenderer } from 'three'

function softwareContext(gl: WebGLRenderingContext | WebGL2RenderingContext) {
  const info = gl.getExtension('WEBGL_debug_renderer_info')
  if (!info) return false
  return /swiftshader|llvmpipe|software rasterizer|softpipe|lavapipe/i.test(
    gl.getParameter(info.UNMASKED_RENDERER_WEBGL),
  )
}

// Some browsers recover a lost GPU through a software rasterizer. Preserve
// the same interaction and underlying fields but fit their resolution to it.
export function software(renderer: WebGLRenderer) {
  return softwareContext(renderer.getContext())
}

// Chrome can start a graphics process, allocate a context and then replace
// the process during its first draw. Warm up before creating any resources
// that persist through the game, especially the street lighting atlases.
export async function readyCanvas(canvas: HTMLCanvasElement) {
  const lost = (event: Event) => event.preventDefault()
  canvas.addEventListener('webglcontextlost', lost)
  try {
    const gl = canvas.getContext('webgl2', { alpha: true, powerPreference: 'high-performance' })
    if (!gl) throw new Error('WebGL 2 unavailable')
    const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms))
    const end = performance.now() + 14000
    do {
      if (!gl.isContextLost()) {
        gl.clear(gl.COLOR_BUFFER_BIT)
        gl.flush()
        // Software recovery restarts asynchronously on some drivers.
        await wait(softwareContext(gl) ? 205 : 16)
        if (!gl.isContextLost()) return
      }
      await wait(50)
    } while (performance.now() < end)
    throw new Error('WebGL 2 failed to restore the initial context')
  } finally {
    canvas.removeEventListener('webglcontextlost', lost)
  }
}

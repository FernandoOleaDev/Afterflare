import type { WebGLRenderer } from 'three'

// Some browsers recover a lost GPU through a software rasterizer. Preserve
// the same interaction and underlying fields but fit their resolution to it.
export function software(renderer: WebGLRenderer) {
  const gl = renderer.getContext()
  const info = gl.getExtension('WEBGL_debug_renderer_info')
  if (!info) return false
  return /swiftshader|llvmpipe|software rasterizer|softpipe|lavapipe/i.test(
    gl.getParameter(info.UNMASKED_RENDERER_WEBGL),
  )
}

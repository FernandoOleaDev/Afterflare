import * as T from 'three'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'

// Linear light all the way through compositing. A soft shoulder preserves the
// colour of hot metal and fireworks, then the very last pass encodes sRGB.
export function lens(renderer: T.WebGLRenderer, scene: T.Scene, eye: T.Camera) {
  const hdr = renderer.extensions.has('EXT_color_buffer_float')
  const target = new T.WebGLRenderTarget(1, 1, {
    type: hdr ? T.HalfFloatType : T.UnsignedByteType,
    samples: innerWidth > 720 && hdr ? Math.min(4, renderer.capabilities.maxSamples) : 0,
  })
  const bloom = hdr ? new UnrealBloomPass(new T.Vector2(320, 180), 0.39, 0.38, 1.04) : null
  const screen = new FullScreenQuad(
    new T.ShaderMaterial({
      uniforms: { image: { value: target.texture } },
      depthWrite: false,
      depthTest: false,
      vertexShader: `
      varying vec2 v;
      void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }
    `,
      fragmentShader: `
      varying vec2 v;
      uniform sampler2D image;
      void main(){
        vec3 c=texture2D(image,v).rgb;
        c*=1.02-.33*dot(v-.5,v-.5);
        vec3 excess=max(vec3(0.),c-.67);
        c=min(vec3(.67),c)+.33*(1.-exp(-excess/.33));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
        gl_FragColor.rgb+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.006;
      }
    `,
    }),
  )
  const size = new T.Vector2()
  function render(day: number, overlay?: T.Scene) {
    renderer.getDrawingBufferSize(size)
    if (size.x !== target.width || size.y !== target.height) {
      target.setSize(size.x, size.y)
      bloom?.setSize(Math.round(size.x * 0.67), Math.round(size.y * 0.67))
    }
    renderer.setRenderTarget(target)
    renderer.render(scene, eye)
    if (overlay) {
      renderer.autoClear = false
      renderer.clearDepth()
      renderer.render(overlay, eye)
      renderer.autoClear = true
    }
    if (bloom) {
      bloom.strength = 0.42 - 0.25 * day
      bloom.threshold = 0.92 + day * 0.43
      bloom.render(renderer, target, target, 0, false)
    }
    renderer.setRenderTarget(null)
    screen.render(renderer)
  }
  return render
}

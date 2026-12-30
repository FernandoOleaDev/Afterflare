import { software } from './device'
import { participatingAir } from './air'
import type { Smoke } from '../fluid/volume'
import * as T from 'three'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'

// Linear light all the way through compositing. A soft shoulder preserves the
// colour of hot metal and fireworks, then the very last pass encodes sRGB.
export function lens(
  renderer: T.WebGLRenderer,
  scene: T.Scene,
  eye: T.PerspectiveCamera,
  glow: T.PointLight,
  plume?: Smoke,
  sun?: T.DirectionalLight,
) {
  const hdr = renderer.extensions.has('EXT_color_buffer_float')
  const target = new T.WebGLRenderTarget(1, 1, {
    type: hdr ? T.HalfFloatType : T.UnsignedByteType,
    depthTexture: plume ? new T.DepthTexture(1, 1, T.UnsignedIntType) : null,
    samples: !software(renderer) && innerWidth > 720 && hdr ? Math.min(4, renderer.capabilities.maxSamples) : 0,
  })
  const bloom = hdr ? new UnrealBloomPass(new T.Vector2(320, 180), 0.39, 0.38, 1.04) : null
  const size = new T.Vector2()
  const air = hdr && sun ? participatingAir(renderer, sun) : null
  const daylight = { value: 0 }
  const color = { value: target.texture }
  // Only for the close lens. The circle of confusion is proportional to the
  // difference in reciprocal depths. Reject nearer samples when gathering
  // behind the sharp fibres to avoid a dark fringe around their silhouette.
  const macro = new T.WebGLRenderTarget(1, 1, { type: target.texture.type })
  const focus = { value: 0.4 }
  const aperture = new FullScreenQuad(
    new T.ShaderMaterial({
      depthTest: false,
      depthWrite: false,
      uniforms: {
        image: { value: target.texture },
        zmap: { value: target.depthTexture },
        focus,
        size: { value: size },
        clip: { value: new T.Vector2(eye.near, eye.far) },
      },
      vertexShader: `
      varying vec2 v;
      void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }
    `,
      fragmentShader: `
      varying vec2 v;
      uniform sampler2D image,zmap;
      uniform vec2 size,clip;
      uniform float focus;
      float defocus(vec2 uv){
        float z=texture2D(zmap,uv).r;
        return 1.-focus*mix(1./clip.x,1./clip.y,z);
      }
      void main(){
        vec3 base=texture2D(image,v).rgb;
        float delta=defocus(v);
        float radius=min(.011, max(0.,abs(delta)-.075)*.017)*size.y;
        // Transparent, incandescent points need to stay sharp even if the
        // depth buffer stores the road behind them.
        radius*=1.-smoothstep(.72,1.56,max(base.r,max(base.g,base.b)));
        vec3 acc=base;
        float weight=1.;
        if(radius>.48){
          vec2 dir=vec2(1.,0.);
          for(int i=0;i<30;i++){
            dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
            vec2 uv=v+dir*sqrt((float(i)+.5)/30.)*radius/size;
            float w=1.-smoothstep(.10,.24,delta-defocus(uv));
            vec3 c=texture2D(image,uv).rgb;
            w*=1.-smoothstep(.92,1.82,max(c.r,max(c.g,c.b)));
            acc+=c*w; weight+=w;
          }
        }
        gl_FragColor=vec4(acc/weight,1.);
      }
    `,
    }),
  )
  const screen = new FullScreenQuad(
    new T.ShaderMaterial({
      uniforms: { image: color, daylight },
      depthWrite: false,
      depthTest: false,
      vertexShader: `
      varying vec2 v;
      void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }
    `,
      fragmentShader: `
      varying vec2 v;
      uniform sampler2D image;
      uniform float daylight;
      void main(){
        vec3 c=texture2D(image,v).rgb;
        c*=1.054-.47*dot(v-.5,v-.5);
        // Modest film toe and chromatic adaptation between the two light rigs.
        c=max(vec3(.0),c-vec3(.0012,.0012,.0007));
        vec3 grade=mix(vec3(.98,1.,1.064),vec3(1.,.992,.98),daylight);
        c*=grade;
        float lum=dot(c,vec3(.2126,.7152,.0722));
        c=mix(c,vec3(lum),daylight*.076);
        c*=.888+.123*smoothstep(.003,.22,lum);
        c+=vec3(.001,.0012,.0023);
        vec3 excess=max(vec3(0.),c-.67);
        c=min(vec3(.67),c)+.33*(1.-exp(-excess/.33));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
        gl_FragColor.rgb+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.006;
      }
    `,
    }),
  )
  function render(day: number, overlay?: T.Scene, focalPlane = 0) {
    renderer.getDrawingBufferSize(size)
    if (size.x !== target.width || size.y !== target.height) {
      target.setSize(size.x, size.y)
      bloom?.setSize(Math.round(size.x * 0.67), Math.round(size.y * 0.67))
    }
    renderer.setRenderTarget(target)
    target.resolveDepthBuffer = true
    renderer.render(scene, eye)
    // Keep multisampling for the whole HDR chain. The air, smoke, and
    // bloom passes do not write scene depth, so reuse the one resolved
    // depth texture for every read instead of blitting it after each pass.
    target.resolveDepthBuffer = false
    daylight.value = day
    air?.(target, eye, day, glow)
    plume?.composite(target, eye, day, glow)
    let output = target
    if (focalPlane > 0 && target.depthTexture) {
      focus.value = focalPlane
      macro.setSize(size.x, size.y)
      renderer.setRenderTarget(macro)
      aperture.render(renderer)
      output = macro
    }
    if (overlay) {
      renderer.autoClear = false
      renderer.clearDepth()
      renderer.render(overlay, eye)
      renderer.autoClear = true
    }
    if (bloom) {
      bloom.strength = 0.42 - 0.25 * day
      bloom.threshold = 0.92 + day * 0.43
      bloom.render(renderer, output, output, 0, false)
    }
    renderer.setRenderTarget(null)
    color.value = output.texture
    screen.render(renderer)
  }
  return render
}

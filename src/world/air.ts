import * as T from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'

// Integrate light along camera rays in world space. Distribute more samples
// near the ground and the viewer. Keep scattering and remaining transmission
// separate from HDR scene color to avoid a framebuffer feedback loop.
const vertexShader = 'varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}'
const phase = /* glsl */ `
  precision highp sampler2DShadow;
  varying vec2 coord;
  uniform sampler2D sceneZ;
  uniform sampler2DShadow sunlight;
  uniform mat4 unproject,fromLight;
  uniform vec3 observer,flashAt,flash;
  uniform float day;
  const vec3 sun=vec3(.58,.71,.39);
  float exposed(vec3 pos){
    vec4 ndc=fromLight*vec4(pos,1.);
    vec3 uv=ndc.xyz/ndc.w;
    if(any(greaterThan(abs(uv-.5),vec3(.5))))return 1.;
    return texture(sunlight,uv);
  }
  float phaseHG(float mu,float g){
    float a=1.+g*g-2.*g*mu;
    return (1.-g*g)/(a*sqrt(a));
  }
  void main(){
    float z=texture2D(sceneZ,coord).r;
    vec4 hit=unproject*vec4(2.*coord-1.,2.*z-1.,1.);
    vec3 d=hit.xyz/hit.w-observer;
    float distanceLimit=min(127.,length(d));
    if(distanceLimit<.8){gl_FragColor=vec4(0.);return;}
    d=normalize(d);
    float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    float angular=phaseHG(dot(sun,d),.56);
    vec3 sunColor=vec3(.83,.74,.592)*(.19+.57*angular)*day;
    vec3 ambient=mix(vec3(.016,.03,.063),vec3(.21,.31,.52),day);
    vec3 sum=vec3(.0);
    float transmit=1.;
    float previous=0.;
    bool lit=any(greaterThan(flash,vec3(0.)));
    const int steps=54;
    float reach=sqrt(distanceLimit);
    for(int i=1;i<=steps;i++){
      float r=float(i)*reach/float(steps);
      float t=r*r;
      float stride=t-previous;
      vec3 p=observer+d*(previous+jitter*stride);
      previous=t;
      float density=.00215*exp(-max(.0,p.y)*.081);
      float tau=exp(-density*stride);
      vec3 radiance=ambient;
      if(day>.005)radiance+=sunColor*exposed(p);
      if(day<.997&&p.y<9.){
        float z=clamp(round((p.z+51.)/15.),.0,6.)*15.-51.;
        vec3 delta=vec3(mix(-7.55,7.55,step(.0,p.x)),4.56,z)-p;
        float r2=.17+dot(delta,delta);
        vec3 dir=delta*inversesqrt(r2);
        float shade=smoothstep(-.74,-.36,dir.y);
        float forwardLight=.49+.51*phaseHG(dot(d,dir),.43);
        radiance+=(1.-day)*vec3(8.15,4.52,1.96)*forwardLight*shade/r2;
      }
      if(lit){
        vec3 ff=flashAt-p;
        float r2=.39+dot(ff,ff);
        radiance+=flash*(.5+.5*phaseHG(dot(d,ff*inversesqrt(r2)),.32))/r2;
      }
      sum+=transmit*(1.-tau)*radiance;
      transmit*=tau;
    }
    gl_FragColor=vec4(sum,1.-transmit);
  }
`

export function participatingAir(renderer: T.WebGLRenderer, sun: T.DirectionalLight) {
  const u = {
    day: new T.Uniform(1),
    sceneZ: new T.Uniform<T.Texture | null>(null),
    sunlight: new T.Uniform<T.Texture | null>(null),
    fromLight: new T.Uniform(sun.shadow.matrix),
    unproject: new T.Uniform(new T.Matrix4()),
    observer: new T.Uniform(new T.Vector3()),
    flash: new T.Uniform(new T.Vector3()),
    flashAt: new T.Uniform(new T.Vector3()),
  }
  const scatter = new FullScreenQuad(
    new T.ShaderMaterial({
      vertexShader,
      fragmentShader: phase,
      uniforms: u,
      depthTest: false,
      depthWrite: false,
    }),
  )
  const field = new T.WebGLRenderTarget(1, 1, { depthBuffer: false, type: T.HalfFloatType })
  const pixel = new T.Vector2()
  const blend = new FullScreenQuad(
    new T.ShaderMaterial({
      uniforms: { fog: { value: field.texture }, pixel: { value: pixel } },
      vertexShader,
      fragmentShader: `
      varying vec2 coord;
      uniform sampler2D fog;
      uniform vec2 pixel;
      void main(){
        vec4 c=texture2D(fog,coord)*4.;
        c+=texture2D(fog,coord+pixel)+texture2D(fog,coord-pixel);
        c+=texture2D(fog,coord+vec2(pixel.x,-pixel.y))+texture2D(fog,coord-vec2(pixel.x,-pixel.y));
        gl_FragColor=c*.125;
      }
    `,
      transparent: true,
      premultipliedAlpha: true,
      depthTest: false,
      depthWrite: false,
    }),
  )
  return (target: T.WebGLRenderTarget, camera: T.Camera, day: number, glow: T.PointLight) => {
    if (!target.depthTexture || !sun.shadow.map?.depthTexture) return
    const scale = Math.min(0.57, Math.sqrt(674000 / (target.width * target.height)))
    field.setSize(Math.max(1, Math.round(target.width * scale)), Math.max(1, Math.round(target.height * scale)))
    pixel.set(0.73 / field.width, 0.73 / field.height)
    u.day.value = day
    u.unproject.value.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse)
    u.observer.value.copy(camera.position)
    u.sceneZ.value = target.depthTexture
    u.sunlight.value = sun.shadow.map.depthTexture
    u.flash.value
      .set(glow.color.r, glow.color.g, glow.color.b)
      .multiplyScalar(Math.min(164, glow.intensity * 0.32))
    u.flashAt.value.copy(glow.position)
    const auto = renderer.autoClear
    renderer.autoClear = false
    renderer.setRenderTarget(field)
    scatter.render(renderer)
    renderer.setRenderTarget(target)
    blend.render(renderer)
    renderer.autoClear = auto
  }
}

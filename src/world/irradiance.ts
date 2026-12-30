import { software } from './device'
import * as T from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'

// Unwrap both elevations and the pavement onto one strip. The elevation's
// depth is captured first so window frames, balconies and recesses actually
// sit at different distances from a light. All distances in scene units.
const gather = `
  uniform sampler2D occluders, west, east;
  uniform mat4 worldToLight;
  uniform vec3 light;
  uniform float mode, skyWeight;
  varying vec2 uv0;
  void main(){
    float u=44.*(uv0.x-.5);
    float z=112.*(uv0.y-.5)-6.;
    float y=abs(u)-11.;
    bool floorTile=y<=0.;
    vec3 n=vec3(-sign(u),0.,0.);
    vec3 p;
    if(floorTile){
      p=vec3(u,abs(u)>7.?.153:.014,z);
      n=vec3(0.,1.,0.);
    }else{
      float d=u>0.?texture2D(east,vec2(1.-y/11.,uv0.y)).r:
                   texture2D(west,vec2(y/11.,uv0.y)).r;
      p=vec3(sign(u)*(8.4+2.6*d-.029),y,z);
    }

    bool sunSample=mode==0.;
    vec3 L=light;
    float weight=skyWeight;
    if(!sunSample){
      // A downward view of the street and an outward view of its facade
      // together cover a lamp's near hemisphere without a cube shadow map.
      if(floorTile!=(mode==1.)) discard;
      L-=p;
      float d2=dot(L,L);
      if(d2>=208.)discard;
      L*=inversesqrt(max(d2,.001));
      weight=(1.-smoothstep(68.,208.,d2))/(1.+d2);
      weight*=1.-smoothstep(-.05,.81,-L.y)*.87;
    }
    float lambert=max(0.,dot(n,L));
    if(lambert<=0.)discard;
    vec4 projected=worldToLight*vec4(p,1.);
    vec3 st=projected.xyz/projected.w*.5+.5;
    float visible=1.;
    if(projected.w>0. && all(lessThan(abs(st.xy-.5),vec2(.4999)))){
      float bias=sunSample?.00014:.00021;
      visible=step(st.z-bias,texture2D(occluders,st.xy).r);
    }
    if(sunSample){
      gl_FragColor=vec4((1.-visible)*lambert*weight*(floorTile?1.:2.),0.,0.,0.);
    }else{
      // Store incident flux plus the unobstructed value. The latter lets
      // the runtime also attenuate view-dependent glossy reflections.
      float flux=weight*lambert*(floorTile?16.:3.);
      gl_FragColor=vec4(0.,visible*flux,flux,0.);
    }
  }`

// Once per district load. No readback and no per-frame offscreen passes.
// Only the filtered irradiance atlas survives. Use a private scene to avoid
// editing any render state, transforms or materials in the main scene.
export function bakeStreet(renderer: T.WebGLRenderer, source: T.Scene) {
  const size = software(renderer)
    ? 320
    : renderer.capabilities.maxTextureSize >= 3072 && innerWidth > 750
      ? 1536
      : 768
  const chart = new T.WebGLRenderTarget(size, size * 2, {
    depthBuffer: false,
    generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter,
  })
  const depth = (w: number, h: number) =>
    new T.WebGLRenderTarget(w, h, {
      depthTexture: new T.DepthTexture(w, h, T.UnsignedIntType),
    })
  const east = depth(size / 4, size * 2),
    west = depth(size / 4, size * 2)
  const sky = depth(size, size * 2),
    lamp = depth(size * 0.5, size * 0.5)
  const stage = new T.Scene()
  const solids = new T.MeshBasicMaterial({ side: T.DoubleSide, colorWrite: false })
  const materials = [solids]
  const posts: T.Mesh[] = []
  source.updateMatrixWorld(true)
  source.traverseVisible((node) => {
    if (!(node instanceof T.Mesh) || !node.castShadow) return
    const copy = node.clone(false)
    copy.matrixAutoUpdate = false
    copy.matrix.copy(node.matrixWorld)
    if (node.material.alphaTest) {
      // Preserve holes in crowns and palm fronds, including oblique rays.
      copy.material = new T.MeshBasicMaterial({
        side: T.DoubleSide,
        colorWrite: false,
        map: node.material.map,
        alphaTest: node.material.alphaTest,
      })
      materials.push(copy.material)
    } else copy.material = solids
    if (node.userData.lantern) posts.push(copy)
    stage.add(copy)
  })
  const quad = new FullScreenQuad(
    new T.ShaderMaterial({
      uniforms: {
        occluders: { value: sky.depthTexture },
        east: { value: east.depthTexture },
        west: { value: west.depthTexture },
        light: { value: new T.Vector3() },
        worldToLight: { value: new T.Matrix4() },
        mode: { value: 0 },
        skyWeight: { value: 0 },
      },
      vertexShader: `varying vec2 uv0; void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }`,
      fragmentShader: gather,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: T.CustomBlending,
      blendSrc: T.OneFactor,
      blendDst: T.OneFactor,
    }),
  )
  const material = quad.material as T.ShaderMaterial
  const target = renderer.getRenderTarget()
  const previousAuto = renderer.autoClear
  const color = renderer.getClearColor(new T.Color())
  const alpha = renderer.getClearAlpha()
  const u = material.uniforms
  function capture(camera: T.Camera, map: T.WebGLRenderTarget) {
    renderer.setRenderTarget(map)
    renderer.clearDepth()
    renderer.render(stage, camera)
  }
  function accumulate(camera: T.Camera, map: T.WebGLRenderTarget, mode: number) {
    u.occluders.value = map.depthTexture
    u.mode.value = mode
    u.worldToLight.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    renderer.setRenderTarget(chart)
    quad.render(renderer)
  }
  try {
    renderer.autoClear = false
    renderer.setClearColor(0, 0)
    renderer.setRenderTarget(chart)
    renderer.clear()
    chart.texture.generateMipmaps = false
    const facade = new T.OrthographicCamera(-5.5, 5.5, 56, -56, 8.4, 11)
    facade.position.set(0, 5.5, -6)
    facade.up.set(0, 0, 1)
    for (const sign of [-1, 1]) {
      facade.lookAt(sign, 5.5, -6)
      capture(facade, sign === 1 ? east : west)
    }
    // A Fibonacci hemisphere integrates visibility projected onto each
    // surface normal. Align the long side of the penumbra map with the street.
    const skyCam = new T.OrthographicCamera(-18, 18, 62, -62, 1, 160)
    skyCam.up.set(0, 0, 1)
    const samples = size === 1536 ? 32 : size === 320 ? 6 : 16
    u.skyWeight.value = 2 / samples
    for (let i = 0; i < samples; i++) {
      const y = (i + 0.5) / samples,
        r = Math.sqrt(1 - y * y),
        a = i * 2.39996323
      const dir = u.light.value.set(r * Math.cos(a), y, r * Math.sin(a))
      skyCam.position.set(0, 4, -6).addScaledVector(dir, 80)
      skyCam.lookAt(0, 4, -6)
      capture(skyCam, sky)
      accumulate(skyCam, sky, 0)
    }
    for (const post of posts) post.visible = false
    const bulb = new T.PerspectiveCamera(147, 1, 0.4, 16)
    for (const sign of [-1, 1])
      for (let z = -51; z <= 39; z += 15) {
        const x = sign * 7.55
        u.light.value.set(x, 4.56, z)
        bulb.position.copy(u.light.value)
        bulb.up.set(0, 0, 1)
        bulb.lookAt(x, 0, z)
        capture(bulb, lamp)
        accumulate(bulb, lamp, 1)
        bulb.up.set(0, 1, 0)
        bulb.lookAt(sign * 10, 4.56, z)
        capture(bulb, lamp)
        if (sign === 1 && z === 39) {
          chart.texture.generateMipmaps = true
          chart.texture.minFilter = T.LinearMipmapLinearFilter
        }
        accumulate(bulb, lamp, 2)
      }
  } finally {
    renderer.setRenderTarget(target)
    renderer.autoClear = previousAuto
    renderer.setClearColor(color, alpha)
    for (const rt of [sky, lamp, east, west]) rt.dispose()
    materials.forEach((m) => m.dispose())
    stage.traverse((node) => {
      if (node instanceof T.InstancedMesh) node.dispose()
    })
    material.dispose()
    quad.dispose()
  }
  return chart.texture
}

// Two planar radiance probes per lighting condition. This captures the actual
// street (including luminaires and lit rooms) in scene-linear light. At run
// time a reflected ray intersects the opposing wall, not a camera-facing
// backdrop. Mip selection approximates a widening rough specular cone.
export function captureFronts(renderer: T.WebGLRenderer, scene: T.Scene) {
  const high = !software(renderer) && renderer.capabilities.maxTextureSize >= 3072 && innerWidth > 750
  const w = high ? 320 : 192
  const h = high ? 3072 : software(renderer) ? 640 : 1536
  const probe = new T.WebGLRenderTarget(w * 2, h, {
    type: renderer.extensions.has('EXT_color_buffer_float') ? T.HalfFloatType : T.UnsignedByteType,
    minFilter: T.LinearMipmapLinearFilter,
    generateMipmaps: true,
  })
  const camera = new T.OrthographicCamera(-5.5, 5.5, 56, -56, 4.4, 11.3)
  camera.position.set(0, 5.5, -6)
  camera.up.set(0, 0, 1)
  const previous = renderer.getRenderTarget()
  const clear = renderer.autoClear
  const fog = scene.fog
  try {
    scene.fog = null
    renderer.autoClear = false
    renderer.setRenderTarget(probe)
    renderer.clear()
    for (const side of [1, -1]) {
      probe.viewport.set(side === 1 ? 0 : w, 0, w, h)
      renderer.setRenderTarget(probe)
      camera.lookAt(side, 5.5, -6)
      renderer.render(scene, camera)
    }
  } finally {
    renderer.setRenderTarget(previous)
    renderer.autoClear = clear
    scene.fog = fog
  }
  return probe.texture
}

export const radianceGLSL = `
  uniform sampler2D westEastDay,westEastNight;
  vec3 streetRadiance(vec3 p,vec3 r,float cone,float daylight){
    vec3 hit=p+r*((sign(r.x)*9.93-p.x)*sign(r.x)/max(.001,abs(r.x)));
    vec2 uv=vec2(.5-sign(r.x)*clamp(hit.y,.21,10.8)/22.,.5+(hit.z+6.)/112.);
    float inside=smoothstep(.003,.062,abs(r.x))*(1.-smoothstep(23.,56.,abs(hit.z+6.)))*(1.-smoothstep(6.7,9.6,hit.y))*smoothstep(-.4,.15,hit.y);
    vec3 walls=mix(textureLod(westEastNight,uv,cone).rgb,textureLod(westEastDay,uv,cone).rgb,daylight);
    vec3 air=mix(vec3(.019,.032,.069),vec3(.57,.74,.92),daylight);
    air*=.45+.55*smoothstep(-.12,.08,r.y);
    return mix(air,walls,inside);
  }
`

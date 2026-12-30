import * as T from 'three'
import { bakeStreet, radianceGLSL } from './irradiance'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Six-sided cast-iron lanterns, spaced on a regular grid so that the lighting
// shader only has to evaluate the four nearest lanterns at each fragment.
export function lamps(scene: T.Scene) {
  const post: T.BufferGeometry[] = []
  function turn(top: number, base: number, height: number, y: number, n = 12) {
    post.push(new T.CylinderGeometry(top, base, height, n).translate(0, y, 0))
  }
  turn(0.205, 0.25, 0.13, 0.205)
  turn(0.118, 0.17, 0.82, 0.67)
  turn(0.1, 0.175, 0.1, 1.12)
  turn(0.056, 0.097, 3.015, 2.664)
  for (const [h, r] of [
    [0.35, 0.187],
    [0.96, 0.14],
    [1.17, 0.109],
    [1.24, 0.104],
    [3.91, 0.083],
    [4.05, 0.112],
  ])
    turn(r, r, 0.055, h)
  turn(0.195, 0.056, 0.14, 4.21, 6)
  turn(0.2, 0.2, 0.04, 4.285, 6)
  turn(0.35, 0.323, 0.044, 4.83, 6)
  turn(0.05, 0.355, 0.235, 4.97, 6)
  turn(0.014, 0.071, 0.165, 5.15, 8)
  for (let i = 0; i < 6; i++)
    post.push(
      new T.BoxGeometry(0.025, 0.56, 0.022)
        .rotateX(0.21)
        .translate(0, 4.56, 0.242)
        .rotateY((i * Math.PI) / 3),
    )
  const frame = new T.InstancedMesh(
    mergeGeometries(post),
    new T.MeshStandardMaterial({ color: 0x344041, roughness: 0.48, metalness: 0.21 }),
    14,
  )
  const glass = new T.InstancedMesh(
    new T.CylinderGeometry(0.293, 0.179, 0.52, 6),
    new T.MeshStandardMaterial({ color: 0xb1b1aa, emissive: 0xffe6a3 }),
    14,
  )
  // The frosted panes taper to a dirtier rim. Tint ageing bulbs by
  // position, consistently with the light cast on neighbouring walls.
  glass.material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <emissivemap_fragment>',
      `
      #include <emissivemap_fragment>
      vec3 bulb=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
      float rim=smoothstep(.091,.266,abs(bulb.y-4.56));
      float tint=.5+.5*sin(round(bulb.x/7.55)*10.117+round(bulb.z)*.3);
      totalEmissiveRadiance*=mix(vec3(.8,1.,1.43),vec3(1.31,.86,.54),tint)*(1.-.81*rim);
    `,
    )
  }
  glass.material.userData.luminous = true
  frame.castShadow = frame.receiveShadow = glass.receiveShadow = true
  let id = 0
  for (const x of [-7.55, 7.55])
    for (let z = -51; z <= 39; z += 15) {
      frame.setMatrixAt(id, new T.Matrix4().makeTranslation(x, 0, z))
      glass.setMatrixAt(id++, new T.Matrix4().makeTranslation(x, 4.56, z))
    }
  frame.userData.lantern = true
  scene.add(frame, glass)
  return (day: number) => {
    glass.material.emissiveIntensity = 2.67 * (1 - day) ** 2
  }
}

export function lightStreet(scene: T.Scene, day: T.Uniform<number>, renderer: T.WebGLRenderer) {
  const atlas = { value: bakeStreet(renderer, scene) }
  const fronts = {
    westEastDay: new T.Uniform<T.Texture | null>(null),
    westEastNight: new T.Uniform<T.Texture | null>(null),
  }
  const done = new Set<T.Material>()
  scene.traverse((node) => {
    if (!(node instanceof T.Mesh)) return
    const m = node.material
    if (
      !(
        m instanceof T.MeshStandardMaterial ||
        m instanceof T.MeshLambertMaterial ||
        m instanceof T.MeshPhongMaterial
      ) ||
      m.userData.luminous ||
      done.has(m)
    )
      return
    done.add(m)
    const previous = m.onBeforeCompile.bind(m)
    const key = m.customProgramCacheKey()
    const surface = m.userData.window
      ? 'window'
      : m.userData.pavement
        ? 'asphalt'
        : m.userData.pavers
          ? 'pavers'
          : 'matte'
    m.customProgramCacheKey = () => key + '-lamp-' + surface
    m.onBeforeCompile = (shader, renderer) => {
      previous(shader, renderer)
      shader.uniforms.streetDay = day
      shader.uniforms.streetAtlas = atlas
      const reflective = surface !== 'matte'
      if (reflective) Object.assign(shader.uniforms, fronts)
      shader.fragmentShader =
        (reflective ? radianceGLSL : '') +
        'uniform float streetDay; uniform sampler2D streetAtlas;\n' +
        shader.fragmentShader.replace(
          '#include <lights_fragment_end>',
          `
        #include <lights_fragment_end>
        vec3 pos=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
        vec3 N=normalize((vec4(normal,0.)*viewMatrix).xyz);
        bool groundTile=pos.y<.168;
        vec2 atlasUV=vec2(groundTile?pos.x:sign(pos.x)*(11.+pos.y),pos.z+6.)/vec2(44.,112.)+.5;
        float coverage=(1.-smoothstep(53.,56.,abs(pos.z+6.)))*
          (groundTile?1.-smoothstep(10.,10.65,abs(pos.x)):
            smoothstep(8.65,9.34,abs(pos.x))*(1.-smoothstep(10.43,11.1,abs(pos.x)))*
            (1.-smoothstep(8.,9.2,pos.y))*smoothstep(-.2,.7,-N.x*sign(pos.x)));
        vec3 texel=texture2D(streetAtlas,atlasUV,1.15).rgb;
        vec3 bounce=textureLod(streetAtlas,atlasUV,4.35).rgb;
        float obscurance=coverage*mix(texel.r,bounce.r,.58);
        reflectedLight.indirectDiffuse*=max(.15,1.-1.05*obscurance);
        reflectedLight.indirectSpecular*=max(.2,1.-obscurance);
        if(streetDay<.999){
          vec3 V=normalize(cameraPosition-pos);
          float lampStart=floor((pos.z+51.)/15.)*15.-51.;
          vec3 gold=vec3(1.,.486,.194)*(1.-streetDay);
          float diffuseLamp=0.,specLamp=0.;
          vec3 warmth=vec3(0.);
          for(int i=0;i<4;i++){
            vec3 source=vec3(i<2?-7.55:7.55,4.56,lampStart+float(i%2)*15.);
            vec3 L=source-pos;
            float d2=dot(L,L);
            if(d2<208. && source.z>=-51. && source.z<=39.){
              L*=inversesqrt(max(d2,.001));
              float amount=(1.-smoothstep(68.,208.,d2))/(1.+d2);
              float ndl=max(0.,dot(N,L));
              float direct=ndl*amount*(1.-smoothstep(-.05,.81,-L.y)*.87);
              diffuseLamp+=direct;
              float age=sin(source.x*1.34+source.z*.3);
              warmth+=direct*mix(vec3(.63,.78,1.13),vec3(1.29,1.16,.85),.5+.5*age);
              vec3 H=normalize(L+V);
              float nh=clamp(dot(N,H),0.,1.);
              float fresnel=pow(1.-clamp(dot(V,H),0.,1.),5.);
              specLamp+=(pow(nh,64.)*(2.+25.*fresnel)+pow(nh,320.)*(6.+270.*fresnel))*amount*ndl;
            }
          }
          float lampVisibility=mix(1.,clamp((texel.g+.002)/(texel.b+.002),.08,1.),coverage);
          float lampScale=groundTile?16.:3.;
          float local=mix(diffuseLamp,(texel.g*.89+bounce.g*.11)/lampScale,coverage*.86);
          local+=.11*bounce.g/lampScale*coverage;
          gold*=mix(vec3(1.),warmth/max(.000001,diffuseLamp),smoothstep(.00001,.001,diffuseLamp));
          reflectedLight.directDiffuse+=gold*(22.*diffuseColor.rgb*local);
          reflectedLight.directSpecular+=gold*specLamp*lampVisibility;
        }
      `,
        )
      if (!reflective) return
      const glass = `
        vec3 viewDir=normalize(pos-cameraPosition);
        vec3 reflected=reflect(viewDir,N);
        float glancing=pow(1.-clamp(-dot(viewDir,N),0.,1.),5.);
        reflectedLight.indirectSpecular+=streetRadiance(pos,reflected,1.2,streetDay)*(.12+.46*glancing);
      `
      const ground = `
        vec3 viewDir=normalize(pos-cameraPosition);
        vec3 surfaceN=normalize(mix(vec3(0.,1.,0.),N,.43));
        vec3 reflected=reflect(viewDir,surfaceN);
        float glancing=pow(1.-clamp(-dot(viewDir,surfaceN),0.,1.),4.);
        float sheen=${surface === 'asphalt' ? 'polish' : '.10'};
        float cone=clamp(4.5-2.65*sheen+.65*abs(reflected.z),1.2,5.1);
        vec3 shine=streetRadiance(pos,reflected,cone,streetDay);
        float reflectance=(.018+.46*glancing)*(.19+.87*sheen)*mix(1.,.30,streetDay);
        reflectedLight.indirectSpecular+=shine*reflectance;
        vec2 post=vec2(abs(pos.x)-7.55,mod(pos.z+58.5,15.)-7.5);
        if(abs(pos.z+6.)<51.)reflectedLight.directDiffuse*=1.-.61*exp(-dot(post,post)*8.);
        vec2 indoorUV=vec2(.5-sign(pos.x)*.081,.5+(pos.z+6.)/112.);
        vec3 spill=textureLod(westEastNight,indoorUV,5.25).rgb;
        reflectedLight.indirectDiffuse+=spill*diffuseColor.rgb*coverage*
          smoothstep(5.3,9.82,abs(pos.x))*(1.-streetDay)*.86;
      `
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <aomap_fragment>',
        '#include <aomap_fragment>\n' + (surface === 'window' ? glass : ground),
      )
    }
  })
  return {
    ...fronts,
    rebake: () => {
      atlas.value = bakeStreet(renderer, scene)
    },
  }
}

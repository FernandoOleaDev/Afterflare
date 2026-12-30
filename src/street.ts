import { makeShadow } from './world/shadow'
import * as T from 'three'
import { assetURL } from './assets'
import { makeGarden } from './world/garden'
import { makeVillage } from './world/village'
import { makeVista } from './world/vista'
import { atmosphere } from './world/sky'
import { lamps, lightStreet } from './world/lamps'

export async function makeStreet(scene: T.Scene, renderer: T.WebGLRenderer) {
  const loader = new T.TextureLoader()
  const load = async (name: string) => {
    const tex = await loader.loadAsync(assetURL('surfaces/' + name + '.webp'))
    tex.wrapS = tex.wrapT = T.RepeatWrapping
    tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
    if (name.endsWith('diff')) tex.colorSpace = T.SRGBColorSpace
    return tex
  }
  const [plaster, stone, tiles, map, normalMap, roughnessMap, patches, walk, relief] = await Promise.all(
    [
      'white_stucco_02_diff',
      'white_sandstone_bricks_diff',
      'roof_tiles_diff',
      'asphalt_03_diff',
      'asphalt_03_nor_gl',
      'asphalt_03_rough',
      'aerial_asphalt_01_diff',
      'concrete_pavement_02_diff',
      'concrete_pavement_02_nor_gl',
    ].map(load),
  )
  const daytime = new T.Uniform(0)
  const contact = new T.Uniform(new T.Vector3())
  const radius = new T.Uniform(0)
  const sky = atmosphere(scene, daytime)
  const village = makeVillage(scene, plaster, stone, tiles)
  const lighting = lamps(scene)
  makeGarden(scene)
  const mesh = (g: T.BufferGeometry, m: T.Material, x: number, y: number, z: number) => {
    const object = new T.Mesh(g, m)
    object.receiveShadow = true
    object.position.set(x, y, z)
    scene.add(object)
    return object
  }
  const flat = (x: number, z: number) => new T.PlaneGeometry(x, z).rotateX(-Math.PI / 2)
  mesh(flat(680, 680), new T.MeshLambertMaterial({ color: 0x706752 }), 0, -0.055, 0)
  const road = new T.MeshStandardMaterial({
    map,
    normalMap,
    normalScale: new T.Vector2(0.82, 0.82),
    roughnessMap,
    roughness: 0.92,
  })
  for (const tex of [map, normalMap, roughnessMap]) tex.repeat.set(14 / 2.55, 180 / 2.55)
  road.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, { patches: { value: patches }, contact, radius })
    shader.fragmentShader =
      'uniform sampler2D patches; uniform vec3 contact; uniform float radius;\n' +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
      #include <map_fragment>
      vec3 worldPos=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
      vec2 p=worldPos.xz;
      vec3 old=texture2D(patches,p/26.+.31).rgb;
      float grain=diffuseColor.g;
      diffuseColor.rgb=diffuseColor.rgb*vec3(.78,1.15,1.67)*(.21+old*4.55);
      // Resolve a fine second layer of chips on close approaches to the asphalt.
      float scale=1.-smoothstep(.0,.004,length(fwidth(p)));
      float fleck=texture2D(map,p*2.15).g;
      diffuseColor.rgb*=1.+scale*clamp((fleck-.065)*19.,-.36,.68);
      float side=abs(p.x);
      float line=abs(side-5.22);
      float edge=1.-smoothstep(.043,.061+fwidth(p.x),line);
      float end=abs(p.y+6.);
      float stripe=abs(fract(p.x*.91)-.5);
      float zebra=(1.-smoothstep(.22,.24+fwidth(p.x),stripe))*(1.-smoothstep(1.48,1.56,abs(end-46.)))*(1.-smoothstep(5.,5.1,side));
      float paint=max(zebra,edge*smoothstep(1.89,2.,abs(end-46.)));
      diffuseColor.rgb+=vec3(.53,.524,.456)*paint*smoothstep(.03,.087,grain)*smoothstep(.045,.15,old.g);
      float wear=1.-smoothstep(.0,.49,abs(side-1.11));
      diffuseColor.rgb*=1.-.2*wear-.58*smoothstep(6.6,7.,side);
      vec2 offset=(p-contact.xz)/max(radius,.001);
      offset.y*=1.33;
      if(radius>.0)diffuseColor.rgb*=1.-.86*exp(-dot(offset,offset)*1.62);
    `,
      )
  }
  mesh(flat(14, 180), road, 0, 0, -5)
  for (const tex of [walk, relief]) tex.repeat.set(2, 90)
  const sidewalk = new T.MeshStandardMaterial({ map: walk, normalMap: relief, roughness: 0.92 })
  const curb = new T.InstancedMesh(
    new T.BoxGeometry(0.265, 0.193, 0.986),
    new T.MeshStandardMaterial({ map: stone, roughness: 0.94 }),
    360,
  )
  let i = 0
  for (const sign of [-1, 1]) {
    mesh(flat(4, 180), sidewalk, 9 * sign, 0.14, -5)
    for (let z = -94.5; z < 85; z++) {
      curb.setMatrixAt(i, new T.Matrix4().makeTranslation(7.13 * sign, 0.053, z))
      curb.setColorAt(i++, new T.Color().setScalar(0.69 + 0.19 * Math.sin(z * 1.14)))
    }
  }
  curb.receiveShadow = curb.castShadow = true
  scene.add(curb)
  const shadow = makeShadow(renderer, scene, road)
  lightStreet(scene, daytime)
  const vista = makeVista(scene)
  const nightMist = new T.Color('#22345d'),
    dayMist = new T.Color('#d4dfef')
  const fog = (scene.fog = new T.FogExp2(nightMist, 0.0039))
  const sun = new T.DirectionalLight('#9dbff5', 0.3)
  const hemi = new T.HemisphereLight('#8394da', '#af8263', 0.41)
  const sunNight = sun.color.clone(),
    sunDay = new T.Color('#fff1d2')
  const skyNight = hemi.color.clone(),
    skyDay = new T.Color('#e3f2ff')
  const floorNight = hemi.groundColor.clone(),
    floorDay = new T.Color('#c6b294')
  sun.position.set(42, 52, 21)
  sun.target.position.z = -7
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.needsUpdate = true
  sun.castShadow = true
  const size = innerWidth < 750 ? 2048 : 4096
  sun.shadow.mapSize.set(size, size)
  Object.assign(sun.shadow.camera, { left: -58, right: 58, top: 45, bottom: -45, near: 1, far: 147 })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.bias = -0.00015
  sun.shadow.normalBias = 0.027
  sun.shadow.radius = 1.6
  scene.add(sun, sun.target, hemi)
  let current = -1
  function update(eye: T.Vector3) {
    sky.position.copy(eye)
    const d = daytime.value
    if (d === current) return
    current = d
    fog.color.copy(nightMist).lerp(dayMist, d)
    fog.density = 0.0039 + 0.0006 * d
    sun.intensity = 0.3 + 3.12 * d
    hemi.intensity = 0.41 + 1.91 * d
    sun.color.copy(sunNight).lerp(sunDay, d)
    hemi.color.copy(skyNight).lerp(skyDay, d)
    hemi.groundColor.copy(floorNight).lerp(floorDay, d)
    village(d)
    lighting(d)
    vista(d)
  }
  return { daytime, contact, radius, update, shadow }
}

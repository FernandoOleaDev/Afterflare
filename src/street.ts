import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { pavingWear } from './world/furniture'
import { software } from './world/device'
import { captureFronts } from './world/irradiance'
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
  const [plaster, stone, tiles, map, normalMap, roughnessMap, patches, walk, relief, gravel, height, worn] =
    await Promise.all(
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
        'asphalt_07_diff',
        'asphalt_07_disp',
        'asphalt_02_diff',
      ].map(load),
    )
  const daytime = new T.Uniform(0)
  const contact = new T.Uniform(new T.Vector3())
  const radius = new T.Uniform(0)
  const contactCount = new T.Uniform(0)
  const capsules = new T.Uniform(Array.from({ length: 8 }, () => new T.Vector4()))
  const ends = new T.Uniform(Array.from({ length: 8 }, () => new T.Vector4()))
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
    roughness: 0.96,
  })
  road.userData.pavement = true
  for (const tex of [map, normalMap, roughnessMap]) tex.repeat.set(14 / 2.55, 180 / 2.55)
  const repairs = resurfacing(),
    aggregate = aggregateDetail(gravel, height)
  road.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      patches: { value: patches },
      worn: { value: worn },
      repairs: { value: repairs },
      aggregate: { value: aggregate },
      contact,
      contactCount,
      capsules,
      ends,
      radius,
    })
    shader.fragmentShader =
      'uniform sampler2D patches,repairs,aggregate,worn; uniform vec3 contact; uniform float radius; uniform int contactCount; uniform vec4 capsules[8], ends[8];\n' +
      shader.fragmentShader
        .replace(
          '#include <map_fragment>',
          `
      #include <map_fragment>
      vec3 worldPos=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
      vec2 p=worldPos.xz;
      vec3 old=texture2D(patches,p/26.+.31).rgb;
      vec2 seal=texture2D(repairs,p/vec2(14.,28.)+vec2(.5,.317)).rg;
      // A second survey breaks up the matte binder around old fractures.
      // Bend it over several metres to avoid rows of parallel seams.
      vec2 scarUV=mat2(.899,.438,-.438,.899)*(p+vec2(.0,5.3))/3.54;
      scarUV.x+=.094*sin(p.y*.82)+.163*sin(p.x*1.03);
      vec3 fissure=texture2D(worn,scarUV+vec2(.065,.31)).rgb;
      float grain=diffuseColor.g;
      diffuseColor.rgb=diffuseColor.rgb*vec3(.61,.96,1.22)*(.067+old*4.87);
      // Resolve a fine second layer of chips on close approaches to the asphalt.
      float footprint=max(length(dFdx(p)),length(dFdy(p)));
      float scale=1.-smoothstep(.001,.036,footprint);
      vec2 uvDetail=p/1.27;
      vec2 towardEye=(cameraPosition.xz-p)/max(.065,cameraPosition.y);
      // Trace a short segment of the height field while keeping derivatives
      // independent of the displaced UV. Otherwise ridges blur themselves.
      vec2 dx=dFdx(uvDetail),dy=dFdy(uvDetail);
      vec4 chip=textureGrad(aggregate,uvDetail,dx,dy);
      if(footprint<.009){
        vec2 shift=towardEye*.0037*(1.-smoothstep(.001,.009,footprint));
        float first=chip.b-.5;
        float next=textureGrad(aggregate,uvDetail+shift*first,dx,dy).b-.5;
        chip=textureGrad(aggregate,uvDetail+shift*mix(first,next,.61),dx,dy);
      }
      vec4 fines=texture2D(aggregate,p.yx*vec2(-1.,1.)/.334);
      float micro=1.-smoothstep(.0007,.0056,footprint);
      vec2 ridge=(chip.rg-.5)*scale;
      float cavity=smoothstep(.22,.62,chip.b);
      float fleck=.12+chip.a*chip.a*3.23;
      diffuseColor.rgb*=mix(1.,fleck*(.56+.64*cavity),scale);
      diffuseColor.rgb*=mix(1.,.26+fines.a*1.61,micro);
      diffuseColor.rgb+=scale*vec3(.012,.008,.003)*smoothstep(.73,.92,chip.a);
      float flaw=1.-smoothstep(.007,.082,fissure.g);
      float fracture=flaw*smoothstep(.058,.142,old.g);
      diffuseColor.rgb*=mix(vec3(1.),clamp(fissure*8.15,.19,2.1),.57);
      diffuseColor.rgb*=1.-fracture*.76;
      diffuseColor.rgb*=1.-seal.r*.87-seal.g*.24;
      float side=abs(p.x);
      float line=abs(side-5.22);
      float edge=1.-smoothstep(.043,.061+fwidth(p.x),line);
      float end=abs(p.y+6.);
      float stripe=abs(fract(p.x*.91)-.5);
      float zebra=(1.-smoothstep(.22,.24+fwidth(p.x),stripe))*(1.-smoothstep(1.48,1.56,abs(end-46.)))*(1.-smoothstep(5.,5.1,side));
      float bays=abs(mod(p.y+2.4,5.42)-2.71);
      float whiteTab=(1.-smoothstep(.038,.049+fwidth(p.y),bays))*
        smoothstep(5.18,5.23,side)*(1.-smoothstep(5.54,5.62,side))*(1.-smoothstep(36.,37.,end));
      float paint=max(zebra,max(whiteTab,edge)*smoothstep(1.89,2.,abs(end-46.)))*(1.-seal.r)*(1.-.78*fracture);
      paint*=smoothstep(.028,.115,texture2D(patches,p/4.61+.56).g);
      diffuseColor.rgb+=vec3(.53,.524,.456)*paint*smoothstep(.03,.087,grain)*smoothstep(.045,.15,old.g);
      float track=abs(abs(side-2.42+.15*sin(p.y*.54))-.79);
      float wear=1.-smoothstep(.02,.53,track);
      diffuseColor.rgb*=1.-(.16+old.g*.81)*wear-.58*smoothstep(6.6,7.,side);
      float scar=texture2D(patches,p/7.9+vec2(.13,.21)).g;
      float polish=clamp(.18+.43*wear+(old.g-.107)*7.4+(scar-.12)*3.8+(.102-grain)*2.8,.0,1.);
      polish*=1.-min(1.,seal.r+seal.g*.52+fracture*.91);
      diffuseColor.rgb*=1.23-.34*polish;
      // Build up grit on the verges and recover fine chip shadows at
      // inspection distance, where the normal map resolves each aggregate.
      float grit=smoothstep(5.8,7.21,side+scar*2.7+.51*grain)*smoothstep(.067,.27,old.g);
      diffuseColor.rgb+=grit*vec3(.039,.032,.019);
      diffuseColor.rgb*=1.-scale*.23*(1.-smoothstep(.03,.087,grain));
      vec2 offset=(p-contact.xz)/max(radius,.001);
      offset.y*=1.33;
      if(radius>.0)diffuseColor.rgb*=1.-.86*exp(-dot(offset,offset)*1.62);
      float occlusion=0.;
      for(int i=0;i<8;i++){
        if(i>=contactCount)break;
        vec4 cap=capsules[i];vec3 heights=ends[i].xyz;
        vec2 axis=cap.zw-cap.xy;
        float t=clamp(dot(p-cap.xy,axis)/max(1e-8,dot(axis,axis)),0.,1.);
        float elevation=max(0.,mix(heights.x,heights.y,t));
        vec2 d=(p-cap.xy-t*axis)/(heights.z*(1.17+.31*elevation));
        occlusion+=exp(-dot(d,d)-1.34*elevation);
      }
      diffuseColor.rgb*=1.-.88*min(1.,occlusion);
    `,
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor*(1.-.31*polish+(.22-.42*chip.b)*scale),.34,.99);
      `,
        )
        .replace(
          '#include <normal_fragment_maps>',
          `
        #include <normal_fragment_maps>
        float cavityDepth=fracture*.004+seal.r*.008;
        vec2 erosion=vec2(dFdx(cavityDepth),dFdy(cavityDepth));
        normal=normalize(normal+vec3(erosion/max(vec2(.002),vec2(length(dFdx(p)),length(dFdy(p)))),0.));
        vec2 detailSlope=ridge*vec2(1.72,-1.72)+vec2(1.13)*(fines.gr-.5)*micro;
        normal=normalize(normal+tbn*vec3(detailSlope,0.));
      `,
        )
  }
  mesh(flat(14, 180), road, 0, 0, -5)
  for (const tex of [walk, relief]) tex.repeat.set(2, 90)
  const sidewalk = new T.MeshStandardMaterial({ map: walk, normalMap: relief, roughness: 0.92 })
  pavingWear(sidewalk)
  sidewalk.userData.pavers = true
  const edges = new RoundedBoxGeometry(0.265, 0.193, 0.986, 1, 0.014)
  const uv = edges.getAttribute('uv')
  const vertices = edges.getAttribute('position')
  for (let i = 0; i < uv.count; i++) {
    const x = vertices.getX(i),
      y = vertices.getY(i),
      z = vertices.getZ(i)
    uv.setXY(i, z * 0.48 + 0.5, 0.4 + (Math.abs(x) - y) * 0.44)
  }
  const curb = new T.InstancedMesh(
    edges,
    new T.MeshStandardMaterial({ map: plaster, bumpMap: plaster, bumpScale: 0.007, roughness: 0.94 }),
    360,
  )
  let i = 0
  for (const sign of [-1, 1]) {
    mesh(flat(4, 180), sidewalk, 9 * sign, 0.14, -5)
    for (let z = -94.5; z < 85; z++) {
      curb.setMatrixAt(i, new T.Matrix4().makeTranslation(7.13 * sign, 0.053, z))
      curb.setColorAt(i++, new T.Color(0xdacdbb).multiplyScalar(0.69 + 0.092 * Math.sin(z * 1.14)))
    }
  }
  curb.receiveShadow = curb.castShadow = true
  scene.add(curb)
  ironwork(scene)
  const grit = scatterGrit(scene)
  const shadow = makeShadow(renderer, scene, road)
  const fronts = lightStreet(scene, daytime, renderer)
  const vista = makeVista(scene)
  const nightMist = new T.Color('#26364c'),
    dayMist = new T.Color('#afc6db')
  const fog = (scene.fog = new T.FogExp2(nightMist, 0.0039))
  const sun = new T.DirectionalLight('#adceff', 0.3)
  const hemi = new T.HemisphereLight('#739ed5', '#80695a', 0.41)
  const sunNight = sun.color.clone(),
    sunDay = new T.Color('#fff1d2')
  const skyNight = hemi.color.clone(),
    skyDay = new T.Color('#b0d1ff')
  const floorNight = hemi.groundColor.clone(),
    floorDay = new T.Color('#e4ae7f')
  sun.position.set(42, 52, 21)
  sun.target.position.z = -7
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.needsUpdate = true
  sun.castShadow = true
  const size = software(renderer) ? 1024 : innerWidth < 750 ? 2048 : 4096
  sun.shadow.mapSize.set(size, size)
  Object.assign(sun.shadow.camera, { left: -58, right: 58, top: 45, bottom: -45, near: 1, far: 147 })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.bias = size === 1024 ? -0.00038 : -0.00016
  sun.shadow.normalBias = size === 1024 ? 0.082 : 0.03
  sun.shadow.radius = size === 1024 ? 1.14 : 1.62
  scene.add(sun, sun.target, hemi)
  let current = -1
  function update(eye: T.Vector3) {
    sky.position.copy(eye)
    grit.visible = eye.y < 1.6
    const d = daytime.value
    if (d === current) return
    current = d
    fog.color.copy(nightMist).lerp(dayMist, d)
    fog.density = 0.0054 - 0.00202 * d
    sun.intensity = 0.17 + 5.34 * d
    hemi.intensity = 0.4 + 1.64 * d
    sun.color.copy(sunNight).lerp(sunDay, d)
    hemi.color.copy(skyNight).lerp(skyDay, d)
    hemi.groundColor.copy(floorNight).lerp(floorDay, d)
    village(d)
    lighting(d)
    vista(d)
  }
  // Bake before moving objects are inserted. Keep both exposures in linear
  // space so the lighting crossfade and reflections always agree.
  const centre = new T.Vector3(0, 3, -6)
  const fixed = new Set(scene.children)
  function bake(restoring = false) {
    const was = daytime.value
    const hide = scene.children.filter((child) => !fixed.has(child) && child.visible)
    for (const child of hide) child.visible = false
    if (restoring) {
      renderer.shadowMap.enabled = true
      renderer.shadowMap.autoUpdate = false
      renderer.shadowMap.type = T.PCFShadowMap
      renderer.shadowMap.needsUpdate = true
      fronts.westEastDay.value = fronts.westEastNight.value = null
      fronts.rebake()
    }
    daytime.value = 1
    update(centre)
    const noon = captureFronts(renderer, scene)
    daytime.value = 0
    update(centre)
    const midnight = captureFronts(renderer, scene)
    fronts.westEastDay.value = noon
    fronts.westEastNight.value = midnight
    for (const child of hide) child.visible = true
    daytime.value = was
    update(centre)
  }
  bake()
  return { daytime, contact, contactCount, capsules, ends, radius, update, shadow, sun, restore: () => bake(true) }
}

// A small material atlas, generated once. Bright seams encode the ragged
// repair edges. Broad, dark strokes are bitumen patches that break the
// specular response at grazing angles. About a centimetre per texel.
function resurfacing() {
  const canvas = document.createElement('canvas')
  canvas.width = 1536
  canvas.height = 3072
  const p = canvas.getContext('2d')!
  p.fillStyle = '#000'
  p.fillRect(0, 0, canvas.width, canvas.height)
  let seed = 813
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  // Midpoint displacement in the plane keeps the cracks coherent at
  // several scales, including their short branching hairlines.
  function join(x: number, y: number, u: number, v: number, rough: number) {
    const dx = u - x,
      dy = v - y
    if (dx * dx + dy * dy < 14) {
      p.lineTo(u, v)
      return
    }
    const offset = (rand() - 0.5) * rough
    const a = (x + u) * 0.5 - dy * offset,
      b = (y + v) * 0.5 + dx * offset
    join(x, y, a, b, rough)
    join(a, b, u, v, rough)
  }
  p.lineCap = 'round'
  p.lineJoin = 'round'
  for (let i = 0; i < 43; i++) {
    const a = rand() * Math.PI
    const x = 70 + rand() * 1380,
      y = 265 + rand() * 2540
    const d = 43 + rand() * 391
    const u = T.MathUtils.clamp(x + Math.cos(a) * d, 12, 1524)
    const v = y + Math.sin(a) * d * 0.61
    p.beginPath()
    p.moveTo(x, y)
    join(x, y, u, v, 0.4)
    p.strokeStyle = '#ff00002b'
    p.lineWidth = 2 + 6 * rand()
    p.stroke()
    p.strokeStyle = '#ff0000ab'
    p.lineWidth = 0.46 + rand() * 1.7
    p.stroke()
    p.beginPath()
    p.moveTo(x, y)
    join(x, y, x + (rand() - 0.5) * 152, y - 45 * rand(), 0.56)
    p.strokeStyle = '#ff000071'
    p.lineWidth = 0.96
    p.stroke()
  }
  // One longer patched joint near a service hatch. Its narrower cracks
  // branch out from underneath, so they don't read as painted stripes.
  p.beginPath()
  p.moveTo(202, 2652)
  join(202, 2652, 491, 2677, 0.177)
  join(491, 2677, 532, 2449, 0.23)
  join(532, 2449, 739, 2414, 0.184)
  p.strokeStyle = '#ff00004d'
  p.lineWidth = 7.6
  p.stroke()
  p.strokeStyle = '#ff000082'
  p.lineWidth = 2.3
  p.stroke()
  for (let i = 0; i < 17; i++) {
    const x = 54 + rand() * 1170,
      y = 17 + rand() * 2600,
      w = 38 + rand() * 205,
      h = 57 + rand() * 346
    p.beginPath()
    p.moveTo(x, y)
    join(x, y, x + w, y, 0.061)
    join(x + w, y, x + w, y + h, 0.044)
    join(x + w, y + h, x, y + h, 0.046)
    join(x, y + h, x, y, 0.054)
    p.closePath()
    p.fillStyle = 'rgba(0,255,0,' + (0.31 + 0.63 * rand()) + ')'
    p.fill()
    p.lineWidth = 1 + rand() * 3.8
    p.strokeStyle = '#ff00004d'
    p.stroke()
  }
  const map = new T.CanvasTexture(canvas)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.anisotropy = 8
  return map
}

// Instancing keeps the raised castings, narrow catch-basin slots and lids
// cheap even from the low camera, where the edge highlights are visible.
function ironwork(scene: T.Scene) {
  const iron = new T.MeshStandardMaterial({ color: 0x544d46, metalness: 0.29, roughness: 0.65 })
  const slot = new T.MeshStandardMaterial({ color: 0x211c18, roughness: 0.95 })
  const paint = document.createElement('canvas')
  paint.width = paint.height = 512
  const p = paint.getContext('2d')!
  p.translate(256, 256)
  p.fillStyle = '#6c655d'
  p.fillRect(-256, -256, 512, 512)
  for (const [r, w, color] of [
    [250, 10, '#161210'],
    [238, 6, '#a69481'],
    [226, 11, '#23201d'],
    [201, 6, '#897964'],
    [108, 9, '#292321'],
    [94, 5, '#94826c'],
  ] as const) {
    p.strokeStyle = color
    p.lineWidth = w
    p.beginPath()
    p.arc(0, 0, r, 0, Math.PI * 2)
    p.stroke()
  }
  for (const [r, n] of [
    [127, 18],
    [158, 21],
    [187, 26],
  ]) {
    for (let i = 0; i < n; i++) {
      p.rotate((Math.PI * 2) / n)
      p.fillStyle = '#382f27'
      p.fillRect(-12, r - 6, 32, 14)
      p.fillStyle = '#a89a87'
      p.fillRect(-12, r - 9, 28, 12)
    }
  }
  p.textAlign = 'center'
  p.font = 'bold 34px serif'
  p.fillStyle = '#b8aa96'
  p.fillText('AGUAS', 0, 10)
  p.fillStyle = '#221e1a'
  for (const y of [-62, 49]) p.fillRect(-18, y, 36, 13)
  const map = new T.CanvasTexture(paint)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 8
  const lid = new T.InstancedMesh(
    new T.CylinderGeometry(0.358, 0.361, 0.017, 48),
    new T.MeshStandardMaterial({ map, bumpMap: map, bumpScale: 0.013, metalness: 0.37, roughness: 0.54 }),
    6,
  )
  for (let i = 0; i < 6; i++)
    lid.setMatrixAt(i, new T.Matrix4().makeRotationY(i * 0.61 + 0.09).setPosition(-2.51, -0.004, 16.9 - i * 22.2))
  const grates = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), iron, 14 * 13)
  const pit = new T.InstancedMesh(new T.BoxGeometry(0.4, 0.014, 0.61), slot, 14)
  let r = 0,
    n = 0
  for (const side of [-1, 1])
    for (let i = 0; i < 7; i++) {
      const x = side * 6.765,
        z = -54 + 16 * i + side * 1.83
      pit.setMatrixAt(r++, new T.Matrix4().makeTranslation(x, -0.004, z))
      for (let j = 0; j <= 10; j++)
        grates.setMatrixAt(
          n++,
          new T.Matrix4().makeScale(0.39, 0.012, 0.024).setPosition(x, 0.001, z + (j - 5) * 0.058),
        )
      for (const k of [-1, 1])
        grates.setMatrixAt(
          n++,
          new T.Matrix4().makeScale(0.027, 0.012, 0.605).setPosition(x + k * 0.184, 0.001, z),
        )
    }
  for (const part of [lid, grates, pit]) {
    part.receiveShadow = true
    scene.add(part)
  }
}

// Pack the scanned asphalt into one tile for the steepest viewing angles.
// RG carry the slope, B relief, A the mineral reflectance corrected for the
// slow colour variation already provided by the wider road survey.
function aggregateDetail(gravel: T.Texture, height: T.Texture) {
  const n = (gravel.image as HTMLImageElement).width
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = n
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!
  const read = (texture: T.Texture) => {
    ctx.drawImage(texture.image as HTMLImageElement, 0, 0)
    return ctx.getImageData(0, 0, n, n).data
  }
  const albedo = read(gravel),
    relief = read(height)
  const pixels = new Uint8ClampedArray(n * n * 4)
  const index = (x: number, y: number) => 4 * ((y & (n - 1)) * n + (x & (n - 1)))
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const i = index(x, y)
      const dx = relief[index(x - 1, y)] - relief[index(x + 1, y)]
      const dy = relief[index(x, y - 1)] - relief[index(x, y + 1)]
      const mean =
        (albedo[index(x - 9, y) + 1] +
          albedo[index(x + 9, y) + 1] +
          albedo[index(x, y - 9) + 1] +
          albedo[index(x, y + 9) + 1]) *
        0.25
      pixels[i] = 128 + dx * 2.35
      pixels[i + 1] = 128 + dy * 2.35
      pixels[i + 2] = relief[i]
      pixels[i + 3] = 111 + 2.25 * (albedo[i + 1] - 71) + 0.55 * (albedo[i + 1] - mean)
    }
  }
  const map = new T.DataTexture(new Uint8Array(pixels.buffer), n, n)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.generateMipmaps = true
  map.magFilter = T.LinearFilter
  map.minFilter = T.LinearMipmapLinearFilter
  map.anisotropy = 8
  map.needsUpdate = true
  return map
}

// A sparse set of dislodged chips catches grazing light above the base
// material. Wrap the lattice around the eye in world coordinates, fading
// at its perimeter. The distribution stays fixed during a walk or orbit.
function scatterGrit(scene: T.Scene) {
  const stone = new T.IcosahedronGeometry(1, 0)
  const colour = stone.getAttribute('position')
  const rgb = new Float32Array(colour.count * 3)
  for (let i = 0; i < colour.count; i++) {
    const ao = 0.14 + 0.9 * T.MathUtils.smoothstep(colour.getY(i), -0.11, 0.8)
    rgb.fill(ao, 3 * i, 3 * i + 3)
  }
  stone.setAttribute('color', new T.BufferAttribute(rgb, 3))
  const material = new T.MeshStandardMaterial({ roughness: 0.71, vertexColors: true })
  const grit = new T.InstancedMesh(stone, material, 776)
  let seed = 42335
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const m = new T.Matrix4(),
    v = new T.Vector3(),
    q = new T.Quaternion(),
    scale = new T.Vector3()
  for (let i = 0; i < grit.count; i++) {
    const r = 0.00087 + rand() ** 3 * 0.0041
    v.set(rand() * 2.9, 0, rand() * 2.9)
    q.setFromAxisAngle(new T.Vector3(0, 1, 0), rand() * 6.28)
    scale.set(r, 0.46 * r, r * (rand() * 0.71 + 0.31))
    grit.setMatrixAt(i, m.compose(v, q, scale))
    grit.setColorAt(
      i,
      new T.Color(i % 7 === 0 ? 0x796b5b : i % 5 === 0 ? 0x545353 : 0x4b4945).multiplyScalar(rand() + 0.57),
    )
  }
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <project_vertex>',
        `
      vec2 origin=instanceMatrix[3].xz;
      vec2 tile=cameraPosition.xz+mod(origin-cameraPosition.xz+1.45,2.9)-1.45;
      vec2 delta=cameraPosition.xz-tile;
      float weight=(1.-smoothstep(.31,1.42,length(delta)))*
        (1.-smoothstep(.58,1.6,cameraPosition.y))*(1.-smoothstep(6.91,6.99,abs(tile.x)));
      vec4 mvPosition=instanceMatrix*vec4(transformed*weight,1.);
      mvPosition.xz+=tile-origin;
      mvPosition=modelViewMatrix*mvPosition;
      gl_Position=projectionMatrix*mvPosition;
      `,
      )
      .replace(
        '#include <worldpos_vertex>',
        `
      #include <worldpos_vertex>
      #ifdef USE_SHADOWMAP
        worldPosition.xz+=tile-origin;
      #endif
    `,
      )
  }
  grit.name = 'Gravilla suelta'
  grit.receiveShadow = true
  grit.frustumCulled = false
  scene.add(grit)
  return grit
}

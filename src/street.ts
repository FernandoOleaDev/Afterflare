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
    roughness: 0.96,
  })
  road.userData.pavement = true
  for (const tex of [map, normalMap, roughnessMap]) tex.repeat.set(14 / 2.55, 180 / 2.55)
  const repairs = resurfacing(),
    aggregate = aggregateDetail()
  road.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      patches: { value: patches },
      repairs: { value: repairs },
      aggregate: { value: aggregate },
      contact,
      radius,
    })
    shader.fragmentShader =
      'uniform sampler2D patches,repairs,aggregate; uniform vec3 contact; uniform float radius;\n' +
      shader.fragmentShader
        .replace(
          '#include <map_fragment>',
          `
      #include <map_fragment>
      vec3 worldPos=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
      vec2 p=worldPos.xz;
      vec3 old=texture2D(patches,p/26.+.31).rgb;
      vec2 seal=texture2D(repairs,p/vec2(14.,28.)+vec2(.5,.317)).rg;
      float grain=diffuseColor.g;
      diffuseColor.rgb=diffuseColor.rgb*vec3(.57,.96,1.32)*(.13+old*4.76);
      // Resolve a fine second layer of chips on close approaches to the asphalt.
      float scale=1.-smoothstep(.0,.004,length(fwidth(p)));
      vec2 uvDetail=p/.392;
      vec2 towardEye=(cameraPosition.xz-p)/max(.065,cameraPosition.y);
      float depth0=texture2D(aggregate,uvDetail).b;
      vec4 chip=texture2D(aggregate,uvDetail+towardEye*(depth0-.29)*.00186*scale);
      diffuseColor.rgb*=mix(1.,.30+.94*chip.a+.46*chip.b,scale);
      diffuseColor.rgb*=1.-seal.r*.87-seal.g*.24;
      float side=abs(p.x);
      float line=abs(side-5.22);
      float edge=1.-smoothstep(.043,.061+fwidth(p.x),line);
      float end=abs(p.y+6.);
      float stripe=abs(fract(p.x*.91)-.5);
      float zebra=(1.-smoothstep(.22,.24+fwidth(p.x),stripe))*(1.-smoothstep(1.48,1.56,abs(end-46.)))*(1.-smoothstep(5.,5.1,side));
      float paint=max(zebra,edge*smoothstep(1.89,2.,abs(end-46.)))*(1.-seal.r);
      paint*=smoothstep(.028,.115,texture2D(patches,p/4.61+.56).g);
      diffuseColor.rgb+=vec3(.53,.524,.456)*paint*smoothstep(.03,.087,grain)*smoothstep(.045,.15,old.g);
      float track=abs(abs(side-2.42+.15*sin(p.y*.54))-.79);
      float wear=1.-smoothstep(.02,.53,track);
      diffuseColor.rgb*=1.-(.16+old.g*.81)*wear-.58*smoothstep(6.6,7.,side);
      float scar=texture2D(patches,p/7.9+vec2(.13,.21)).g;
      float polish=clamp(.18+.43*wear+(old.g-.107)*7.4+(scar-.12)*3.8+(.102-grain)*2.8,.0,1.);
      polish*=1.-min(1.,seal.r+seal.g*.52);
      diffuseColor.rgb*=1.08-.32*polish;
      // Build up grit on the verges and recover fine chip shadows at
      // inspection distance, where the normal map resolves each aggregate.
      float grit=smoothstep(5.8,7.21,side+scar*2.7+.51*grain)*smoothstep(.067,.27,old.g);
      diffuseColor.rgb+=grit*vec3(.039,.032,.019);
      diffuseColor.rgb*=1.-scale*.23*(1.-smoothstep(.03,.087,grain));
      vec2 offset=(p-contact.xz)/max(radius,.001);
      offset.y*=1.33;
      if(radius>.0)diffuseColor.rgb*=1.-.86*exp(-dot(offset,offset)*1.62);
    `,
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor*(1.-.31*polish+(.18-.48*chip.b)*scale),.34,.99);
      `,
        )
        .replace(
          '#include <normal_fragment_maps>',
          `
        #include <normal_fragment_maps>
        vec2 detailSlope=(chip.rg-.5)*vec2(1.,-1.)*scale;
        normal=normalize(normal+tbn*vec3(detailSlope,0.));
      `,
        )
  }
  mesh(flat(14, 180), road, 0, 0, -5)
  for (const tex of [walk, relief]) tex.repeat.set(2, 90)
  const sidewalk = new T.MeshStandardMaterial({ map: walk, normalMap: relief, roughness: 0.92 })
  sidewalk.userData.pavers = true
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
  ironwork(scene)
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
    skyDay = new T.Color('#bbdaff')
  const floorNight = hemi.groundColor.clone(),
    floorDay = new T.Color('#d9b795')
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
    fog.density = 0.0054 - 0.0009 * d
    sun.intensity = 0.14 + 4.07 * d
    hemi.intensity = 0.38 + 2.05 * d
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
  return { daytime, contact, radius, update, shadow, sun, restore: () => bake(true) }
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

// A seamless height field of crushed aggregate for inspection-distance
// views. Rasterise chipped, irregular facets into the asphalt binder, then
// take central differences in the same texture to recover their normals.
function aggregateDetail() {
  const n = 512,
    mask = n - 1
  const pixels = new Uint8Array(4 * n * n)
  const elevation = new Float32Array(n * n)
  let seed = 8127
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const index = (x: number, y: number) => (y & mask) * n + (x & mask)
  for (let i = 0; i < elevation.length; i++) {
    elevation[i] = rand() * 0.16
    pixels[4 * i + 3] = 74 + rand() * 55
  }
  for (let i = 0; i < 9300; i++) {
    const x0 = rand() * n,
      y0 = rand() * n
    const radius = 1.1 + rand() ** 2 * 6.86,
      aspect = 0.51 + rand() * 0.45
    const angle = rand() * Math.PI,
      c = Math.cos(angle) / radius,
      s = Math.sin(angle) / radius
    const height = 0.18 + rand() * 0.55,
      tilt = (rand() - 0.5) * 0.49
    const tint = 94 + rand() ** 1.64 * 158
    for (let y = Math.floor(y0 - radius * 1.35); y <= y0 + radius * 1.35; y++)
      for (let x = Math.floor(x0 - radius * 1.35); x <= x0 + radius * 1.35; x++) {
        const a = (x - x0) * c + (y - y0) * s,
          b = ((y - y0) * c - (x - x0) * s) / aspect
        const d = Math.max(Math.abs(a), Math.abs(b), Math.abs(a + b) * 0.77, Math.abs(a - b) * 0.64)
        if (d > 1) continue
        const id = index(x, y)
        const h = Math.min((1 - d) * 2.1, height + tilt * a) + rand() * 0.071
        if (h <= elevation[id]) continue
        elevation[id] = h
        pixels[id * 4 + 3] = tint
      }
  }
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const i = index(x, y) * 4
      pixels[i] = 128 + 121 * (elevation[index(x - 1, y)] - elevation[index(x + 1, y)])
      pixels[i + 1] = 128 + 121 * (elevation[index(x, y - 1)] - elevation[index(x, y + 1)])
      pixels[i + 2] = Math.min(255, elevation[i / 4] * 255)
    }
  const map = new T.DataTexture(pixels, n, n)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.generateMipmaps = true
  map.magFilter = T.LinearFilter
  map.minFilter = T.LinearMipmapLinearFilter
  map.anisotropy = 4
  map.needsUpdate = true
  return map
}

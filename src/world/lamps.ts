import * as T from 'three'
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
  frame.castShadow = frame.receiveShadow = glass.receiveShadow = true
  const halo = document.createElement('canvas')
  halo.width = halo.height = 128
  const ctx = halo.getContext('2d')!
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  for (const [t, a] of [
    [0, 1],
    [0.08, 0.82],
    [0.14, 0.42],
    [0.25, 0.18],
    [0.5, 0.054],
    [0.75, 0.014],
    [1, 0],
  ])
    g.addColorStop(t, 'rgba(255,255,255,' + a + ')')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 128)
  const glow = new T.SpriteMaterial({
    map: new T.CanvasTexture(halo),
    transparent: true,
    color: 0xffb043,
    depthWrite: false,
    blending: T.AdditiveBlending,
  })
  let id = 0
  for (const x of [-7.55, 7.55])
    for (let z = -51; z <= 39; z += 15) {
      frame.setMatrixAt(id, new T.Matrix4().makeTranslation(x, 0, z))
      glass.setMatrixAt(id++, new T.Matrix4().makeTranslation(x, 4.56, z))
      const sprite = new T.Sprite(glow)
      sprite.position.set(x, 4.56, z)
      sprite.scale.setScalar(5.3)
      sprite.renderOrder = 1
      scene.add(sprite)
    }
  scene.add(frame, glass)
  return (day: number) => {
    glass.material.emissiveIntensity = 2.7 * (1 - day) ** 2
    glow.opacity = (1 - day) ** 2 * 0.79
  }
}

export function lightStreet(scene: T.Scene, day: T.Uniform<number>) {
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
      done.has(m)
    )
      return
    done.add(m)
    const previous = m.onBeforeCompile.bind(m)
    const key = m.customProgramCacheKey()
    m.customProgramCacheKey = () => key + '-lamp'
    m.onBeforeCompile = (shader, renderer) => {
      previous(shader, renderer)
      shader.uniforms.streetDay = day
      shader.fragmentShader =
        'uniform float streetDay;\n' +
        shader.fragmentShader.replace(
          '#include <lights_fragment_end>',
          `
        #include <lights_fragment_end>
        if(streetDay<.999){
          vec3 pos=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
          vec3 N=normalize((vec4(normal,0.)*viewMatrix).xyz);
          vec3 V=normalize(cameraPosition-pos);
          float lampStart=floor((pos.z+51.)/15.)*15.-51.;
          vec3 gold=vec3(1.,.436,.132)*(1.-streetDay);
          float diffuseLamp=0.,specLamp=0.;
          for(int i=0;i<4;i++){
            vec3 source=vec3(i<2?-7.55:7.55,4.56,lampStart+float(i%2)*15.);
            vec3 L=source-pos;
            float d2=dot(L,L);
            if(d2<208. && source.z>=-51. && source.z<=39.){
              L*=inversesqrt(max(d2,.001));
              float amount=(1.-smoothstep(68.,208.,d2))/(1.+d2);
              float ndl=max(0.,dot(N,L));
              diffuseLamp+=ndl*amount*(1.-smoothstep(-.05,.81,-L.y)*.87);
              specLamp+=pow(max(0.,dot(N,normalize(L+V))),38.)*amount*ndl;
            }
          }
          reflectedLight.directDiffuse+=gold*(23.*diffuseColor.rgb*diffuseLamp+1.8*specLamp);
        }
      `,
        )
    }
  })
}

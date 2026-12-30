import * as T from 'three'
import { Bed, cell, N, NX, NZ, stock } from './bed'
const top = (n: number) => n * cell * 0.97
const mul = (v: number) => v - Math.floor(v)
const seed = (i: number) => mul(Math.sin(44.741 * i + 17.7) * 8833.113)
export const centre = new T.Vector3(0, 0, -5.3)
export function site(i: number, h: number, out: T.Vector3) {
  return out
    .set(((i % NX) - (NX - 1) * 0.5) * cell, top(h) + 0.00048, (Math.floor(i / NX) - (NZ - 1) * 0.5) * cell)
    .add(centre)
}
function skin() {
  const m = new T.MeshStandardMaterial({ roughness: 0.86, vertexColors: true, side: T.DoubleSide })
  m.onBeforeCompile = (s) => {
    s.vertexShader =
      'attribute vec2 afCell; varying vec2 state; varying vec3 local;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nstate=afCell;local=position;')
    s.fragmentShader =
      'varying vec2 state; varying vec3 local;\n' +
      s.fragmentShader
        .replace(
          '#include <color_fragment>',
          `
      #include <color_fragment>
      vec3 grain=fract(floor(local*1116.)*vec3(.1031,.1983,.0973));
      grain+=dot(grain,grain.yzx+33.33);
      float noise=fract((grain.x+grain.y)*grain.z);
      if(state.y<.024+.16*noise)discard;
      diffuseColor.rgb*=.54+noise*.95;
    `,
        )
        .replace(
          '#include <emissivemap_fragment>',
          `
      #include <emissivemap_fragment>
      float red=max(0.,state.x-.12)*(.47+noise);
      totalEmissiveRadiance+=vec3(3.21,.195,.008)*red*red+vec3(2.5,1.3,.25)*pow(max(red-.91,0.),2.);
    `,
        )
  }
  return m
}
export class GranularSurface {
  readonly bed = new Bed()
  readonly root = new T.Group()
  private geometry = new T.PlaneGeometry((NX - 1) * cell, (NZ - 1) * cell, NX - 1, NZ - 1).rotateX(-Math.PI * 0.5)
  private sheet = new T.Mesh(this.geometry, skin())
  private attributes = new T.BufferAttribute(new Float32Array(N * 2), 2)
  private tint = new T.BufferAttribute(new Float32Array(N * 3), 3)
  private grains = new T.InstancedMesh(
    new T.IcosahedronGeometry(1, 0),
    new T.MeshStandardMaterial({ roughness: 0.67, metalness: 0.16, flatShading: true }),
    N * 3,
  )
  private transform = new T.Object3D()
  private color = new T.Color()
  private cast = new T.Raycaster()
  readonly point = new T.Vector3()
  readonly brush = new T.Vector2()
  private line = new T.LineLoop(
    new T.BufferGeometry(),
    new T.LineBasicMaterial({ color: '#ffdc8a', transparent: true, opacity: 0.83, depthWrite: false }),
  )
  private rim = new T.BufferAttribute(new Float32Array(84 * 3), 3)
  valid = false
  constructor(scene: T.Scene) {
    scene.add(this.root)
    this.root.position.copy(centre)
    this.geometry.setAttribute('color', this.tint)
    this.geometry.setAttribute('afCell', this.attributes)
    this.sheet.receiveShadow = this.grains.receiveShadow = true
    this.line.geometry.setAttribute('position', this.rim)
    this.line.frustumCulled = this.grains.frustumCulled = false
    this.grains.count = 0
    this.sheet.layers.enable(3)
    this.grains.layers.enable(3)
    this.root.add(this.sheet, this.grains, this.line)
    this.root.visible = false
  }
  // The brush is a ray hit on the displaced triangles, not a cursor mapped
  // to a flat plane. Both the lighter and added material follow this point.
  aim(pointer: T.Vector2, camera: T.PerspectiveCamera, radius: number, mode: number) {
    this.root.updateMatrixWorld()
    this.cast.setFromCamera(pointer, camera)
    const impact = this.cast.intersectObject(this.sheet, false)[0]
    this.valid = !!impact
    this.line.visible = this.valid && mode !== 3
    if (!impact) return
    this.point.copy(impact.point)
    this.brush.set(
      (impact.point.x - centre.x) / cell + (NX - 1) * 0.5,
      (impact.point.z - centre.z) / cell + (NZ - 1) * 0.5,
    )
    const h = this.bed.height
    this.line.material.color.set(mode < 0 ? '#ff785f' : '#ffdf84')
    for (let i = 0; i < this.rim.count; i++) {
      const a = (i / this.rim.count) * Math.PI * 2
      const x = Math.cos(a) * radius,
        z = Math.sin(a) * radius
      const k =
        T.MathUtils.clamp(Math.round(this.brush.x + x), 0, NX - 1) +
        NX * T.MathUtils.clamp(Math.round(this.brush.y + z), 0, NZ - 1)
      this.rim.setXYZ(
        i,
        this.point.x - centre.x + x * cell,
        top(h[k]) + 0.0035,
        this.point.z - centre.z + z * cell,
      )
    }
    this.rim.needsUpdate = true
  }
  sync() {
    const {
      layers: [a, b, c],
      height: h,
      heat,
      ash,
      grain,
    } = this.bed
    const [amber, silver, purple] = stock.map((t) => t.base)
    const pos = this.geometry.attributes.position
    const obj = this.transform
    let used = 0
    for (let i = 0; i < N; i++) {
      const mass = h[i],
        temp = heat[i]
      const y = top(mass)
      pos.setY(i, mass > 0 ? y + 0.00048 : 0.00004)
      this.attributes.setXY(i, temp, mass * 8)
      if (mass <= 0.002) continue
      const ao = 1 / (1 + 0.53 * Math.max(0, 0.25 * (h[i - 1] + h[i + 1] + h[i - NX] + h[i + NX]) - mass))
      const weight = (grain[i] * ao) / mass
      const residue = ash[i] * (0.082 + 0.115 * grain[(i * 7) % N])
      this.color.setRGB(
        (a[i] * amber[0] + b[i] * silver[0] + c[i] * purple[0] + residue) * weight,
        (a[i] * amber[1] + b[i] * silver[1] + c[i] * purple[1] + residue * 0.91) * weight,
        (a[i] * amber[2] + b[i] * silver[2] + c[i] * purple[2] + residue * 0.81) * weight,
      )
      this.tint.setXYZ(i, this.color.r, this.color.g, this.color.b)
      if (mass < 0.018) continue
      const left = h[i - 1] - h[i + 1],
        back = h[i - NX] - h[i + NX]
      const count = mass > 0.1 ? 3 : 1
      for (let j = 0; j < count; j++) {
        const key = 7 * i + 2 * j
        const u = seed(key) - 0.5,
          v = seed(key + 1) - 0.5
        const scale = cell * (0.105 + seed(i * 13 + j) * 0.255) * Math.min(1, 0.38 + mass)
        obj.position.set(
          pos.getX(i) + u * cell,
          Math.max(scale * 0.35, y - (u * left + v * back) * cell * 0.5) + 0.00068,
          pos.getZ(i) + v * cell,
        )
        obj.scale.set(scale, scale * (0.52 + 0.33 * grain[i]), scale * 0.85)
        obj.rotation.set(u * 4, v * 6, u * v * 10)
        obj.updateMatrix()
        this.grains.setMatrixAt(used, obj.matrix)
        const bright = 0.4 + seed(key * 3) * 1.9,
          ember = temp * temp * 1.1
        this.grains.setColorAt(
          used,
          this.color.setRGB(
            this.tint.getX(i) * bright + ember,
            this.tint.getY(i) * bright + ember * 0.24,
            this.tint.getZ(i) * bright + ember * 0.02,
          ),
        )
        used++
      }
    }
    this.grains.count = used
    this.grains.instanceMatrix.needsUpdate = true
    if (this.grains.instanceColor) this.grains.instanceColor.needsUpdate = true
    pos.needsUpdate = this.tint.needsUpdate = this.attributes.needsUpdate = true
    this.geometry.computeVertexNormals()
    this.geometry.computeBoundingSphere()
  }
}

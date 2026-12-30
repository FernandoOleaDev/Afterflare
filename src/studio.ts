import * as T from 'three'
import { createProduct, disposeProduct } from './products'
import { createPackage } from './products/package'
import type { Product } from './catalog'
import { readyCanvas, software } from './world/device'

// The selector, full inspection and detail shots use the same material,
// lights and meshes. The street has its own lights and thermal field.
const finish = /*glsl*/ `
  vec3 r=reflect(-normalize(vViewPosition),normal);
  float glare=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
  float width=.022+.23*roughnessFactor;
  float soft=1.-smoothstep(.17,.17+width,abs(r.x+.46+.08*r.y));
  soft*=1.-smoothstep(.43,.58+width,abs(r.y-.32));
  float rim=1.-smoothstep(.05,.05+width,abs(r.x-.81));
  rim*=1.-smoothstep(.52,.63+width,abs(r.y-.04));
  float lid=1.-smoothstep(.09,.09+width,abs(r.y-.72));
  float gloss=pow(1.-clamp(roughnessFactor,.01,1.),2.);
  reflectedLight.indirectSpecular+=
    (vec3(1.,.98,.96)*(soft+.28*lid)+vec3(.69,.85,1.)*rim)*
    (.025+.28*glare+gloss*(.29+metalnessFactor*.55));
`
function style(group: T.Group) {
  const done = new Set<T.Material>()
  group.traverse((mesh) => {
    if (!(mesh instanceof T.Mesh)) return
    const materials: T.Material[] = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
    mesh.castShadow = !materials.some((m) => m.transparent)
    mesh.receiveShadow = true
    for (const mat of materials) {
      if (done.has(mat) || !(mat instanceof T.MeshStandardMaterial)) continue
      done.add(mat)
      if (mat.map) mat.map.anisotropy = 4
      if (mat.transparent) continue
      const before = mat.onBeforeCompile.bind(mat),
        key = mat.customProgramCacheKey()
      mat.customProgramCacheKey = () => key + '-showroom'
      mat.onBeforeCompile = (shader, renderer) => {
        before(shader, renderer)
        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <aomap_fragment>',
          '#include <aomap_fragment>\n' + finish,
        )
      }
    }
  })
}
export class Studio {
  private renderer: T.WebGLRenderer
  private scene = new T.Scene()
  private eye = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 18)
  private rotor = new T.Group()
  private pivot = new T.Group()
  private prop?: T.Group
  private base = new T.Vector3()
  private span = new T.Vector3()
  private box = new T.Box3()
  private offset = new T.Vector3()
  private panX = 0
  private panY = 0
  private zoom = 1
  private tilt = 0
  private spin = 0
  private width = 0
  private height = 0
  private frame = 0
  private readonly soft: boolean
  private thumbnail: boolean
  static async make(canvas: HTMLCanvasElement, thumbnail = false) {
    await readyCanvas(canvas)
    return new Studio(canvas, thumbnail)
  }
  private constructor(canvas: HTMLCanvasElement, thumbnail: boolean) {
    this.thumbnail = thumbnail
    this.renderer = new T.WebGLRenderer({ canvas, alpha: true, powerPreference: 'high-performance' })
    const r = this.renderer
    r.setClearColor(0, 0)
    this.soft = software(r)
    this.eye.position.z = 7
    this.pivot.add(this.rotor)
    this.scene.add(this.pivot, new T.HemisphereLight('#fff8ef', '#b3acb0', 1.42))
    const key = new T.DirectionalLight('#fff8ef', 3.08)
    key.position.set(-3.4, 5.1, 4.2)
    const edge = new T.DirectionalLight('#c0deff', 3.65)
    edge.position.set(1.7, 2.1, -3.3)
    const fill = new T.DirectionalLight('#d6e5ff', 0.99)
    fill.position.set(4.5, 1.3, 1.8)
    const back = new T.DirectionalLight('#fff6dd', 1.67)
    back.position.set(-3, 1, -3)
    this.scene.add(key, fill, edge, back)
    r.shadowMap.enabled = true
    r.shadowMap.type = T.PCFShadowMap
    key.castShadow = true
    const size = this.soft && !thumbnail ? 768 : 1536
    key.shadow.mapSize.set(size, size)
    Object.assign(key.shadow.camera, { left: -0.87, right: 0.87, bottom: -0.87, top: 0.87, near: 3, far: 12 })
    key.shadow.normalBias = 0.0011
    key.shadow.bias = -0.00015
    key.shadow.radius = 2
    key.shadow.camera.updateProjectionMatrix()
    canvas.addEventListener('webglcontextrestored', () => {
      r.shadowMap.enabled = true
      r.shadowMap.type = T.PCFShadowMap
      this.draw()
    })
  }
  clear() {
    if (this.prop) {
      this.rotor.remove(this.prop)
      disposeProduct(this.prop)
      this.prop = undefined
    }
    cancelAnimationFrame(this.frame)
  }
  display(p: Product, pack: boolean) {
    this.clear()
    const prop = pack ? createPackage(p) : createProduct(p, true)
    style(prop)
    const box = this.box.setFromObject(prop, true)
    box.getCenter(this.offset)
    const dim = box.getSize(this.span)
    const factor = 1 / Math.max(dim.x, dim.y, dim.z, 0.001)
    prop.position.sub(this.offset).multiplyScalar(factor)
    prop.scale.multiplyScalar(factor)
    this.prop = prop
    this.rotor.add(prop)
    const kind = p.kind
    const roll = {
      rocket: -0.78,
      cracker: -0.66,
      roman: -0.82,
      smoke: -0.18,
      cake: 0,
      fountain: -0.08,
      chain: -0.38,
      spinner: -0.38,
      sparkler: -0.49,
    }[kind]
    if (p.id === 'nitro' && pack) this.base.set(0.93, 0.34, 0.04)
    else if (p.id === 'carcajada' && pack) this.base.set(0.38, 0.32, 0.035)
    else if (kind === 'cracker' && pack) this.base.set(0.34, -0.23, -0.025)
    else if (kind === 'cake' && p.id !== 'amazon') this.base.set(0.245, 0.39, 0)
    else if (kind === 'rocket' && pack)
      this.base.set(0.135, -0.19, ['halo', 'corazon', 'sauce'].includes(p.id) ? -0.14 : -0.69)
    else if (kind === 'sparkler' && pack) this.base.set(0.15, -0.21, -0.78)
    else if (kind === 'chain' && pack) this.base.set(0.32, -0.53, -0.115)
    else if (kind === 'fountain' && !pack) this.base.set(0.145, -0.07, 0)
    else if (pack) this.base.set(0.165, -0.345, -0.035)
    else this.base.set(kind === 'spinner' ? 0.1 : 0.215, -0.13, p.id === 'amazon' ? -0.79 : roll)
    this.rotor.rotation.set(this.base.x, this.base.y, this.base.z, 'XZY')
    this.pivot.rotation.set(0, 0, 0)
    this.pivot.position.setScalar(0)
    this.pivot.updateMatrixWorld(true)
    this.box.setFromObject(this.rotor, true).getCenter(this.offset)
    this.box.getSize(this.span)
    this.reset()
  }
  reset() {
    this.panX = this.panY = this.spin = this.tilt = 0
    this.zoom = 1
    this.draw()
  }
  turn(dx: number, dy: number) {
    this.spin += dx * 0.011
    this.tilt += dy * 0.011
    this.draw()
  }
  pan(x: number, y: number) {
    this.panX = T.MathUtils.clamp(this.panX + x, -0.75, 0.75)
    this.panY = T.MathUtils.clamp(this.panY + y, -0.75, 0.75)
    this.draw()
  }
  magnify(factor: number) {
    this.zoom = T.MathUtils.clamp(this.zoom * factor, 0.65, 3.8)
    this.draw()
  }
  size(w: number, h: number) {
    if (w < 1 || h < 1) return
    const scale = this.thumbnail
      ? 1
      : Math.min(this.soft ? 1.48 : 2.2, Math.sqrt((this.soft ? 1020000 : 3200000) / (w * h)))
    this.width = Math.max(1, Math.round(w * scale))
    this.height = Math.max(1, Math.round(h * scale))
    if (this.renderer.domElement.width !== this.width || this.renderer.domElement.height !== this.height)
      this.renderer.setSize(this.width, this.height, false)
    this.draw()
  }
  private draw() {
    if (this.thumbnail || !this.prop) return
    cancelAnimationFrame(this.frame)
    this.frame = requestAnimationFrame(() => this.render())
  }
  render() {
    if (!this.prop || !this.width || !this.height) return
    const a = this.width / this.height
    const h = Math.max(this.span.y, this.span.x / a) / (this.thumbnail ? 0.938 : 0.84)
    this.pivot.rotation.set(this.tilt, this.spin, 0, 'XYZ')
    this.pivot.position.copy(this.offset).multiplyScalar(-1).applyQuaternion(this.pivot.quaternion)
    this.pivot.position.x += (this.panX * h * a) / this.zoom
    this.pivot.position.y -= (this.panY * h) / this.zoom
    Object.assign(this.eye, {
      left: (-h * a) / 2,
      right: (h * a) / 2,
      bottom: -h / 2,
      top: h / 2,
      zoom: this.zoom,
    })
    this.eye.updateProjectionMatrix()
    this.renderer.render(this.scene, this.eye)
  }
}

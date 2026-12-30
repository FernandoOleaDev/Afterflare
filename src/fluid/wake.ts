import * as T from 'three'

// Flying sources cross many voxels between updates. Keep their slender
// wakes as Lagrangian line elements with a continuous Gaussian section.
// This avoids quantizing their diameter to cells of the aerial burst grid.
type Sample = {
  p: T.Vector3
  velocity: T.Vector3
  age: number
  life: number
  radius: number
  growth: number
  id: number
  pending: number
  amount: number
  pigment: T.Color
  prev?: Sample
}
const vertex = /* glsl */ `
  attribute vec4 first,last,ink;
  varying vec4 a,b,color;
  varying vec3 exitPoint;
  void main(){
    a=first;b=last;color=ink;
    // Conservative boxes only bound the ray integration. The volume is
    // evaluated inside and its depth is written from the actual centreline.
    vec3 reach=abs(b.xyz-a.xyz)+5.6*max(a.w,b.w);
    exitPoint=.5*(a.xyz+b.xyz)+position*reach;
    gl_Position=projectionMatrix*viewMatrix*vec4(exitPoint,1.);
  }
`
const fragment = /* glsl */ `
  precision highp sampler3D;
  uniform sampler3D detail;
  uniform mat4 clipFromWorld;
  uniform float day;
  uniform vec3 drift,flash,lightAt;
  varying vec4 a,b,color;
  varying vec3 exitPoint;
  float erfApprox(float x){
    // Winitzki's approximation keeps adjacent line integrals additive.
    float q=x*x;
    return sign(x)*sqrt(max(0.,1.-exp(-q*(1.27324+.147*q)/(1.+.147*q))));
  }
  void main(){
    vec3 ray=normalize(exitPoint-cameraPosition);
    vec3 start=a.xyz-cameraPosition,seg=b.xyz-a.xyz;
    vec3 chord=seg-ray*dot(ray,seg);
    vec3 delta=start-ray*dot(ray,start);
    float L=length(chord);
    float along=-dot(chord,delta)/max(L,.000001);
    float t=L<.00001?.5:clamp(along/L,0.,1.);
    vec3 world=mix(a.xyz,b.xyz,t);
    float depth=dot(world-cameraPosition,ray);
    if(depth<=0.)discard;
    vec4 ndc=clipFromWorld*vec4(world,1.);
    gl_FragDepth=.5+.5*ndc.z/ndc.w;
    float width=mix(a.w,b.w,t);
    // Filter subpixel sections without changing their integrated density.
    vec3 footprint=depth*fwidth(ray);
    float sigma=sqrt(width*width+.16*dot(footprint,footprint));
    // Transport the warp with the wind, including the slow upward
    // motion shared with the smoke volume. The thinner ends erode first.
    vec3 q=(cameraPosition+depth*ray-drift)*.44;
    vec4 n=textureLod(detail,q,0.);
    vec4 m=textureLod(detail,q*2.83+n.zxy*.12,0.);
    vec3 bend=((n.xyz-.5)*1.79+(m.xyz-.5)*.72)*width;
    delta+=bend-ray*dot(ray,bend);
    float value;
    if(L<.02*sigma){
      vec3 r=delta+.5*chord;
      value=length(seg)*exp(-dot(r,r)/(sigma*sigma))/(1.77245*sigma);
    }else{
      // Integrate the Gaussian projected onto the plane normal to the
      // eye ray. The error functions truncate it at both endpoints.
      along=-dot(chord,delta)/L;
      vec3 r=(delta+chord*(along/L))/sigma;
      float integral=.5*(erfApprox(along/sigma)+erfApprox((L-along)/sigma));
      value=length(seg)/L*exp(-dot(r,r))*max(0.,integral);
    }
    float tau=value*color.a*(width/sigma)*max(.024,1.+1.78*(n.w-.5)+1.08*(m.w-.5));
    if(tau<.0002)discard;
    vec3 d=world-lightAt;
    vec3 ambient=mix(vec3(.164,.181,.227),vec3(.86,.917,.964),day);
    vec3 scattering=ambient+flash/(.83+dot(d,d));
    gl_FragColor=vec4(color.rgb*scattering,1.-exp(-tau));
  }
`
// A small velocity lattice travels with the mean wind. Take the discrete
// curl of a periodic vector potential once. Nearby moving sources then see
// the same local eddies, including at the boundary between two voxels.
const size = 32
const cell = (x: number, y: number, z: number) => 3 * ((x & 31) + size * ((y & 31) + size * (z & 31)))
function curlNoise() {
  let seed = 2409
  const psi = Float32Array.from({ length: 3 * size ** 3 }, () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 2147483648 - 1
  })
  const field = new Float32Array(psi.length)
  for (let z = 0; z < size; z++)
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const i = cell(x, y, z),
          xp = cell(x + 1, y, z),
          xm = cell(x - 1, y, z)
        const yp = cell(x, y + 1, z),
          ym = cell(x, y - 1, z),
          zp = cell(x, y, z + 1),
          zm = cell(x, y, z - 1)
        field[i] = psi[yp + 2] - psi[ym + 2] - psi[zp + 1] + psi[zm + 1]
        field[i + 1] = psi[zp] - psi[zm] - psi[xp + 2] + psi[xm + 2]
        field[i + 2] = psi[xp + 1] - psi[xm + 1] - psi[yp] + psi[ym]
      }
  return field
}
const flow = curlNoise()
function advect(p: T.Vector3, x: number, y: number, z: number, step: number) {
  const i = Math.floor(x),
    j = Math.floor(y),
    k = Math.floor(z)
  const u = x - i,
    v = y - j,
    w = z - k
  for (let c = 0; c < 8; c++) {
    const dx = c & 1,
      dy = (c >> 1) & 1,
      dz = c >> 2
    const base = cell(i + dx, j + dy, k + dz)
    const weight = step * (dx ? u : 1 - u) * (dy ? v : 1 - v) * (dz ? w : 1 - w)
    p.x += weight * flow[base]
    p.y += weight * flow[base + 1]
    p.z += weight * flow[base + 2]
  }
}
const capacity = 12288
const channel = () =>
  new T.InstancedBufferAttribute(new Float32Array(capacity * 4), 4).setUsage(T.DynamicDrawUsage)
export class Wake {
  private points: Sample[] = []
  private readonly head = new Map<number, Sample>()
  private readonly geometry = new T.InstancedBufferGeometry()
  private readonly scene = new T.Scene()
  private readonly first = channel()
  private readonly last = channel()
  private readonly ink = channel()
  private readonly drift = new T.Vector3()
  private readonly u = {
    flash: new T.Uniform(new T.Color()),
    lightAt: new T.Uniform(new T.Vector3()),
    drift: new T.Uniform(this.drift),
    day: new T.Uniform(0),
    clipFromWorld: new T.Uniform(new T.Matrix4()),
  }
  constructor(
    private renderer: T.WebGLRenderer,
    detail: T.Data3DTexture,
  ) {
    const box = new T.BoxGeometry()
    this.geometry.setIndex(box.index)
    this.geometry.setAttribute('position', box.getAttribute('position'))
    this.geometry.setAttribute('first', this.first)
    this.geometry.setAttribute('last', this.last)
    this.geometry.setAttribute('ink', this.ink)
    const field = new T.Mesh(
      this.geometry,
      new T.ShaderMaterial({
        vertexShader: vertex,
        fragmentShader: fragment,
        uniforms: { ...this.u, detail: new T.Uniform(detail) },
        side: T.BackSide,
        depthTest: true,
        depthWrite: false,
        transparent: true,
      }),
    )
    field.frustumCulled = false
    this.scene.add(field)
  }
  get active() {
    return this.points.length > 0
  }
  clear() {
    this.points.length = 0
    this.head.clear()
    this.drift.setScalar(0)
  }
  // Start a new family of launches without connecting reused shell indices.
  detach() {
    this.head.clear()
  }
  inject(
    x: number,
    y: number,
    z: number,
    vx: number,
    vy: number,
    vz: number,
    radius: number,
    growth: number,
    life: number,
    opacity: number,
    tint: readonly number[],
    index = 0,
  ) {
    const p = new T.Vector3(x, y, z),
      prev = this.head.get(index)
    const sample: Sample = {
      id: index,
      pending: (prev?.pending ?? 0) + 1,
      p,
      velocity: new T.Vector3(vx, vy, vz).multiplyScalar(0.42),
      age: 0,
      life,
      radius,
      growth,
      amount: opacity,
      pigment: new T.Color(tint[0], tint[1], tint[2]).convertSRGBToLinear(),
      prev: prev && prev.age < 0.33 && prev.p.distanceToSquared(p) < 36 ? prev : undefined,
    }
    this.head.set(index, sample)
    this.points.push(sample)
  }
  update(dt: number, wind: T.Vector3) {
    if (!this.active) return
    let n = 0
    this.drift.addScaledVector(wind, dt * 0.62)
    this.drift.y += dt * 0.106
    const drag = Math.exp(-2.2 * dt)
    for (const node of this.points) {
      // Several flight substeps may precede the same draw. Integrate each
      // new element only from its sample time and leave the tip on the jet.
      const total = node.pending ? this.head.get(node.id)?.pending : 0
      const step = total ? dt * (1 - node.pending / total) : dt
      node.pending = 0
      node.age += step
      if (node.age > node.life) {
        node.prev = undefined
        continue
      }
      const { p, velocity: v } = node
      v.multiplyScalar(step === dt ? drag : Math.exp(-2.2 * step))
      v.y += step * 0.24
      const x = p.x - this.drift.x,
        y = p.y - this.drift.y,
        z = p.z - this.drift.z
      const dtAir = Math.min(1, node.age * 1.25) * step
      // Integrate a broad crossflow and smaller ripples at a different
      // spatial scale. Newly emitted parcels keep their outlet position.
      advect(p, x * 0.37 + 5.33, y * 0.37 + 1.57, z * 0.37, dtAir * 0.219)
      advect(p, x * 0.862 + 18.19, y * 0.862 + 8.23, z * 0.862 + 11.71, dtAir * 0.094)
      const shear = 0.075 * Math.tanh((y - 16) * 0.064)
      p.addScaledVector(v, step).addScaledVector(wind, 0.62 * step + shear * dtAir)
      this.points[n++] = node
    }
    this.points.length = n
    for (const [id, p] of this.head) if (p.age > p.life) this.head.delete(id)
  }
  composite(target: T.WebGLRenderTarget, camera: T.Camera, day: number, glow: T.PointLight) {
    if (!this.active) return
    let n = 0
    // On a very dense finale favour the newest sources. Oldest samples
    // have already lost most of their optical thickness.
    for (let i = this.points.length - 1; i >= 0; i--) {
      const point = this.points[i]
      const a = point.prev,
        b = point
      if (!a || a.age >= a.life || a.p.distanceToSquared(b.p) < 1e-8) continue
      const ra = a.radius + a.age * a.growth,
        rb = b.radius + b.age * b.growth
      const fade = 1 - T.MathUtils.smoothstep(b.age / b.life, 0.38, 1)
      const thin = b.id < 0 ? 0.69 : 0.61
      const opacity = b.amount * fade * Math.pow(b.radius / rb, thin)
      this.first.setXYZW(n, a.p.x, a.p.y, a.p.z, ra)
      this.last.setXYZW(n, b.p.x, b.p.y, b.p.z, rb)
      this.ink.setXYZW(n, b.pigment.r, b.pigment.g, b.pigment.b, opacity)
      if (++n === capacity) break
    }
    if (!n) return
    this.geometry.instanceCount = n
    for (const attribute of [this.first, this.last, this.ink]) {
      attribute.clearUpdateRanges()
      attribute.addUpdateRange(0, n * 4)
      attribute.needsUpdate = true
    }
    this.u.clipFromWorld.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    this.u.flash.value
      .copy(glow.color)
      .multiplyScalar(Math.min(29, glow.intensity * (glow.position.y > 4 ? 0.013 : 0.024)))
    this.u.lightAt.value.copy(glow.position)
    this.u.day.value = day
    const auto = this.renderer.autoClear
    this.renderer.autoClear = false
    this.renderer.setRenderTarget(target)
    this.renderer.render(this.scene, camera)
    this.renderer.autoClear = auto
  }
}

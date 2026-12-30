import {
  AdditiveBlending,
  BackSide,
  BufferAttribute,
  DataTexture,
  DynamicDrawUsage,
  InstancedBufferGeometry,
  InstancedInterleavedBuffer,
  InterleavedBufferAttribute,
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  NormalBlending,
  RepeatWrapping,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  Vector4,
} from 'three'

/** Emissive intensities here are expressed in display RGB, for direct rendering. */
export type RGB = readonly [number, number, number]

/** One shared quad, one dynamic float buffer and one draw per pass. */
function batch(
  scene: Scene,
  name: string,
  capacity: number,
  attributes: Record<string, number>,
  vertexShader: string,
  fragmentShader: string,
  order: number,
  additive: boolean,
  uniforms: ShaderMaterial['uniforms'],
) {
  const size = Object.values(attributes).reduce((a, b) => a + b)
  const data = new Float32Array(size * capacity)
  const buffer = new InstancedInterleavedBuffer(data, size).setUsage(DynamicDrawUsage)
  const geometry = new InstancedBufferGeometry()
  geometry.setIndex([0, 1, 2, 0, 2, 3])
  geometry.setAttribute(
    'position',
    new BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3),
  )
  let offset = 0
  for (const [label, count] of Object.entries(attributes)) {
    geometry.setAttribute(label, new InterleavedBufferAttribute(buffer, count, offset))
    offset += count
  }
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    blending: additive ? AdditiveBlending : NormalBlending,
    toneMapped: false,
    uniforms,
  })
  const mesh = new Mesh(geometry, material)
  mesh.frustumCulled = false
  mesh.renderOrder = order
  mesh.name = name
  mesh.visible = false
  scene.add(mesh)
  return {
    data,
    mesh,
    commit: (floats: number) => {
      mesh.visible = floats > 0
      geometry.instanceCount = floats / size
      if (floats > 0) {
        buffer.clearUpdateRanges()
        buffer.addUpdateRange(0, floats)
        buffer.needsUpdate = true
      }
    },
    dispose: () => {
      scene.remove(mesh)
      geometry.dispose()
      material.dispose()
    },
  }
}

// Orient each segment between its two *projected* endpoints. The antialiasing
// footprint stays stable through depth, close flybys and changes of pixel ratio.
const streakVertex = /* glsl */ `
  attribute vec3 aStart, aEnd, aColor;
  attribute vec2 aStyle;
  uniform vec2 viewport;
  varying vec2 uvPx;
  varying vec3 radiance;
  varying vec3 shape;
  void main() {
    vec4 p = projectionMatrix * modelViewMatrix * vec4(aStart, 1.);
    vec4 q = projectionMatrix * modelViewMatrix * vec4(aEnd, 1.);
    if (p.w < .05 || q.w < .05) {
      gl_Position = vec4(3., 3., 3., 1.);
      return;
    }
    vec2 ab = (q.xy / q.w - p.xy / p.w) * (.5 * viewport);
    float len = length(ab);
    vec2 dir = len < .001 ? vec2(1.,0.) : ab / len;
    float w = aStyle.x * .5 * projectionMatrix[1][1] * viewport.y / q.w;
    // aStyle.y = 0 for sparks, 1 for diffused flashes, 2 for star tips
    float width = max(w, .96);
    float radius = width * (aStyle.y < .5 ? 3.8 : 1.);
    float t = .5 + .5 * position.x;
    vec2 corner = position.xy * radius;
    vec4 clip = mix(p, q, t);
    clip.xy += (dir * corner.x + vec2(-dir.y, dir.x) * corner.y) * 2. * clip.w / viewport;
    gl_Position = clip;
    uvPx = vec2(t * len, 0.) + corner;
    shape = vec3(len, width, aStyle.y);
    radiance = aColor * min(1., max(.35, w / width));
  }
`
const streakFragment = /* glsl */ `
  varying vec2 uvPx;
  varying vec3 radiance;
  varying vec3 shape;
  void main() {
    vec2 delta = vec2(max(0.,max(-uvPx.x,uvPx.x-shape.x)), uvPx.y) / shape.y;
    float r = length(delta);
    if(shape.z < .5) {
      float core = exp2(-3.65 * r * r);
      float halo = .26 * exp2(-1.72 * r);
      // Avoid bright knots where adjacent trail segments overlap.
      float overlap = shape.x > 1. ? .5 + .5 * clamp(min(uvPx.x,shape.x-uvPx.x)+.05,-1.,1.) : 1.;
      gl_FragColor = vec4(radiance * radiance * (core + halo*.34) * overlap, 1.);
    } else {
      float edge = 1. - smoothstep(.5, 1., r);
      float glow = exp2(-5.6 * r) * edge;
      if(shape.z > 1.5) {
        float spike = exp2(-60. * abs(delta.y) - 6. * abs(delta.x));
        glow += .25 * spike * edge;
        glow += exp2(-155. * r * r);
      }
      gl_FragColor = vec4(radiance * radiance * glow * .85, 1.);
    }
  }
`

/** Tileable turbulence, generated once. Separate channels avoid the repetitive
 * patterns of using one texture as both a displacement field and a density. */
function cloudNoise() {
  const n = 256
  const pixels = new Uint8Array(n * n * 4)
  let seed = 298734
  for (let channel = 0; channel < 4; channel++) {
    const field = new Float32Array(n * n)
    let weight = 1
    let norm = 0
    for (let freq = 4; freq <= n; freq *= 2) {
      const lattice = new Float32Array(freq * freq)
      for (let i = 0; i < lattice.length; i++) {
        seed = (1664525 * seed + 1013904223) >>> 0
        lattice[i] = seed / 4294967296
      }
      for (let y = 0; y < n; y++) {
        const fy = (y * freq) / n
        const base = Math.floor(fy)
        const sy = fy - base
        const ty = sy * sy * (3 - 2 * sy)
        const y0 = base * freq
        const y1 = ((base + 1) % freq) * freq
        for (let x = 0; x < n; x++) {
          const fx = (x * freq) / n
          const x0 = Math.floor(fx)
          const x1 = (x0 + 1) % freq
          const sx = fx - x0
          const tx = sx * sx * (3 - 2 * sx)
          const low = lattice[y0 + x0] * (1 - tx) + lattice[y0 + x1] * tx
          const high = lattice[y1 + x0] * (1 - tx) + lattice[y1 + x1] * tx
          field[y * n + x] += (low * (1 - ty) + high * ty) * weight
        }
      }
      norm += weight
      weight *= channel < 2 ? 0.59 : 0.72
    }
    for (let i = 0; i < field.length; i++)
      pixels[i * 4 + channel] = Math.min(255, Math.max(0, 128 + (field[i] / norm - 0.5) * 412))
  }
  const texture = new DataTexture(pixels, n, n)
  texture.wrapS = texture.wrapT = RepeatWrapping
  texture.magFilter = LinearFilter
  texture.minFilter = LinearMipmapLinearFilter
  texture.generateMipmaps = true
  texture.needsUpdate = true
  return texture
}

const fogVertex = /* glsl */ `
  attribute vec3 aPos, aTint;
  attribute vec4 aData;
  uniform vec4 lightSphere;
  uniform vec3 lightColor;
  uniform float daylight;
  varying vec3 uvw, scatter, lighting;
  varying vec2 outline;
  varying float opacity, height;
  void main() {
    float radius = aData.x;
    float spin = aData.z;
    vec2 local = position.xy;
    vec4 view = modelViewMatrix * vec4(aPos, 1.);
    float dist = -view.z;
    if (dist < radius * .57) {
      gl_Position = vec4(3., 3., 3., 1.);
      return;
    }
    view.xy += local * radius;
    gl_Position = projectionMatrix * view;
    mat2 rot = mat2(cos(spin), sin(spin), -sin(spin), cos(spin));
    uvw = vec3(rot * local, aData.w);
    outline = local;
    height = aPos.y / radius + local.y;
    opacity = aData.y * smoothstep(.57, 1.38, dist / radius);
    vec3 albedo = mix(vec3(.32,.355,.435),vec3(.85,.855,.86),daylight);
    scatter = albedo * aTint;
    vec3 localLight = (viewMatrix * vec4(lightSphere.xyz,1.)).xyz - view.xyz;
    float attenuation = 1. + dot(localLight,localLight) / max(.01,lightSphere.w * lightSphere.w);
    lighting = lightColor / attenuation;
  }
`
const fogFragment = /* glsl */ `
  uniform sampler2D turbulence;
  varying vec3 uvw, scatter, lighting;
  varying vec2 outline;
  varying float opacity, height;
  void main() {
    vec2 uv = uvw.xy * .46;
    float t = uvw.z;
    vec4 f1 = texture2D(turbulence, uv * .63 + vec2(.15*t, -.07*t));
    vec2 warp = (f1.rg - .5) * .52;
    vec4 f2 = texture2D(turbulence, uv + warp * .48 + vec2(-.08*t,.1*t));
    vec4 f3 = texture2D(turbulence, uv * 1.96 + warp * .95 + t * .045);
    float detail = f2.b * .62 + f3.a * .38;
    float r = length(uvw.xy + warp * .72);
    float volume = clamp(1. - r*r, 0., 1.);
    float cloud = smoothstep(.15, .95, volume + (detail-.61) * 1.36);
    float cutoff = 1. - smoothstep(.68, 1., length(outline));
    float density = cloud * cutoff * (.22 + .8 * detail) * smoothstep(-.18, .16, height);
    // Broad shadow lobes and a high-frequency, sunlit turbulent edge.
    float shade = f1.a * .65 + f2.g * .35;
    float ambient = .43 + .42 * detail + .48 * shade + .19 * outline.y;
    vec3 shaded = scatter * ambient + lighting * (1.3 - .5 * cloud);
    gl_FragColor = sRGBTransferEOTF(vec4(shaded, density * opacity));
  }
`

// A pool of reflected light on horizontal surfaces. The low-frequency streaks
// run towards the camera, so the patch is elongated on grazing views.
const groundVertex = /* glsl */ `
  attribute vec3 aPos, aTint;
  attribute float aRadius;
  varying vec2 vLocal;
  varying vec3 vTint;
  void main() {
    vLocal = position.xy;
    vTint = aTint;
    vec3 p = aPos + vec3(position.x,0.,position.y * 1.24) * aRadius;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
  }
`
const groundFragment = /* glsl */ `
  varying vec2 vLocal;
  varying vec3 vTint;
  uniform sampler2D turbulence;
  void main() {
    float d = length(vLocal);
    float rough = texture2D(turbulence,vLocal * vec2(7.5,2.)).b;
    float gain = (1. - smoothstep(.65, 1., d)) * exp2(-5.5 * d);
    gl_FragColor = vec4(vTint * gain * (.38 + 1.25 * rough), 1.);
  }
`

// Thin layers of projected extinction overlap on the road beneath a plume.
const shadowFragment = /* glsl */ `
  varying vec2 vLocal;
  varying vec3 vTint;
  uniform sampler2D turbulence;
  void main(){
    float f=texture2D(turbulence, vLocal*.66+vTint.zy).r;
    float density=1.-smoothstep(.0,.98,length(vLocal)+.28*(f-.5));
    gl_FragColor=vec4(.04,.045,.086,density*vTint.x);
  }
`

export class ParticleRenderer {
  private shadows: ReturnType<typeof batch>
  private shadeCount = 0
  private streaks: ReturnType<typeof batch>
  private smoke: ReturnType<typeof batch>
  private pools: ReturnType<typeof batch>
  private noise = cloudNoise()
  private lightSphere = new Vector4()
  private light = new Vector3()
  private day = { value: 0 }
  private lines = 0
  private puffs = 0
  private spots = 0

  constructor(scene: Scene) {
    const size = new Vector2()
    const turbulence = { value: this.noise }
    this.streaks = batch(
      scene,
      'Chispas y estelas',
      45000,
      { aStart: 3, aEnd: 3, aColor: 3, aStyle: 2 },
      streakVertex,
      streakFragment,
      23,
      true,
      { viewport: { value: size } },
    )
    this.streaks.mesh.onBeforeRender = (renderer) => {
      renderer.getDrawingBufferSize(size)
    }
    this.smoke = batch(
      scene,
      'Humo turbulento',
      640,
      { aPos: 3, aTint: 3, aData: 4 },
      fogVertex,
      fogFragment,
      21,
      false,
      {
        lightSphere: { value: this.lightSphere },
        lightColor: { value: this.light },
        daylight: this.day,
        turbulence,
      },
    )
    this.shadows = batch(
      scene,
      'Sombra del humo',
      640,
      { aPos: 3, aTint: 3, aRadius: 1 },
      groundVertex,
      shadowFragment,
      19,
      false,
      { turbulence },
    )
    this.shadows.mesh.material.side = BackSide
    this.pools = batch(
      scene,
      'Reflejo en el asfalto',
      12,
      { aPos: 3, aTint: 3, aRadius: 1 },
      groundVertex,
      groundFragment,
      20,
      true,
      { turbulence },
    )
    // The local XZ quad faces down by construction.
    this.pools.mesh.material.side = BackSide
  }

  streak(
    x1: number,
    y1: number,
    z1: number,
    x2: number,
    y2: number,
    z2: number,
    width: number,
    color: RGB,
    intensity: number,
    style = 0,
  ) {
    const a = this.streaks.data
    let i = this.lines
    if (i >= a.length || intensity < 0.006) return
    a[i++] = x1
    a[i++] = y1
    a[i++] = z1
    a[i++] = x2
    a[i++] = y2
    a[i++] = z2
    a[i++] = color[0] * intensity
    a[i++] = color[1] * intensity
    a[i++] = color[2] * intensity
    a[i++] = width
    a[i++] = style
    this.lines = i
  }

  glow(x: number, y: number, z: number, radius: number, color: RGB, intensity: number, star = false) {
    this.streak(x, y, z, x, y, z, radius, color, intensity, star ? 2 : 1)
  }

  puff(x: number, y: number, z: number, radius: number, color: RGB, opacity: number, spin: number, phase: number) {
    const a = this.smoke.data
    let i = this.puffs
    if (i >= a.length || opacity < 0.008) return
    a[i++] = x
    a[i++] = y
    a[i++] = z
    a[i++] = color[0]
    a[i++] = color[1]
    a[i++] = color[2]
    a[i++] = radius
    a[i++] = opacity
    a[i++] = spin
    a[i++] = phase
    this.puffs = i
    if (Math.abs(x) < 7 && y < 5 && this.shadeCount < this.shadows.data.length) {
      const shadow = this.shadows.data
      let k = this.shadeCount
      shadow[k++] = x - y * 0.72
      shadow[k++] = 0.006
      shadow[k++] = z - y * 0.53
      shadow[k++] = (opacity * 0.066) / (1 + y * 0.35)
      shadow[k++] = phase
      shadow[k++] = spin
      shadow[k++] = Math.min(radius * 1.15, 3.2)
      this.shadeCount = k
    }
  }

  pool(x: number, z: number, radius: number, color: RGB, intensity: number) {
    const a = this.pools.data
    let i = this.spots
    if (i >= a.length || intensity < 0.006) return
    a[i++] = x
    a[i++] = 0.012
    a[i++] = z
    a[i++] = color[0] * intensity
    a[i++] = color[1] * intensity
    a[i++] = color[2] * intensity
    a[i++] = radius
    this.spots = i
  }

  draw(day: boolean, source: Vector3, tint: RGB, strength: number, range: number) {
    this.lightSphere.set(source.x, source.y, source.z, range)
    this.light.set(tint[0], tint[1], tint[2]).multiplyScalar(strength)
    this.day.value = day ? 1 : 0
    this.flush()
  }

  private flush() {
    this.streaks.commit(this.lines)
    this.smoke.commit(this.puffs)
    this.shadows.commit(this.day.value ? this.shadeCount : 0)
    this.shadeCount = 0
    this.pools.commit(this.spots)
    this.lines = this.puffs = this.spots = 0
  }

  clear() {
    this.lines = this.puffs = this.spots = 0
    this.flush()
  }

  dispose() {
    this.streaks.dispose()
    this.smoke.dispose()
    this.shadows.dispose()
    this.pools.dispose()
    this.noise.dispose()
  }
}

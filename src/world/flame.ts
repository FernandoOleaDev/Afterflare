import * as T from 'three'

// Dimensionless, tip-local fluid field. Keep it CPU-readable for direct
// interaction without a framebuffer readback, then upload one RG slice stack.
// Inspired by Crane, Llamas and Tariq, GPU Gems 3, chapter 30.
const N = 24,
  H = 44,
  Z = N * H,
  count = N * Z,
  mid = (N - 1) * 0.5
const { min, max, sqrt, cos, sin } = Math
const field = () => new Float32Array(count)

function sample(a: Float32Array, i: number, u: number, v: number, w: number) {
  const j = i + Z
  const p = (a[i] * (1 - u) + a[i + 1] * u) * (1 - v) + (a[i + N] * (1 - u) + a[i + N + 1] * u) * v
  const q = (a[j] * (1 - u) + a[j + 1] * u) * (1 - v) + (a[j + N] * (1 - u) + a[j + N + 1] * u) * v
  return p * (1 - w) + q * w
}

class Grid {
  vx = field()
  vy = field()
  vz = field()
  heat = field()
  dye = field()
}

class Plume {
  cells = new Grid()
  private scratch = new Grid()
  private pressure = field()
  private divergence = field()
  private curl = field()
  private clock = Math.random() * 100
  private pulse = 1
  private swayX = 0
  private swayZ = 0
  brightness = 1
  readonly lighter: boolean
  constructor(lighter: boolean) {
    this.lighter = lighter
  }

  clear() {
    for (const a of Object.values(this.cells)) a.fill(0)
    this.pressure.fill(0)
    this.swayX = this.swayZ = 0
    this.brightness = this.pulse = 1
  }

  step(windX: number, windZ: number, relative: T.Vector3) {
    this.clock += 1 / 60
    const t = this.clock
    const l = this.lighter
    const gain = l ? 0.53 : 1
    this.pulse += 0.31 * (1 + (Math.random() - 0.5) * 0.49 * gain - this.pulse)
    this.swayX += 0.18 * ((Math.random() - 0.5) * 0.81 - this.swayX)
    this.swayZ += 0.18 * ((Math.random() - 0.5) * 0.81 - this.swayZ)
    const pulse = this.pulse + gain * (0.072 * sin(t * 34) + 0.046 * sin(t * 18.87) + 0.037 * cos(t * 49.7))
    const incomingX = windX * (l ? 0.36 : 0.29),
      incomingZ = windZ * (l ? 0.36 : 0.29)
    const next = this.scratch,
      old = this.cells
    const { vx, vy, vz, heat, dye } = next
    const biasX = (this.swayX + 0.21 * cos(t * 15.3) + 0.09 * sin(t * 26.7)) * gain
    const biasZ = (this.swayZ + 0.18 * sin(t * 16.1) + 0.09 * cos(t * 31.2)) * gain
    const radius = (l ? 0.116 : 0.086) / pulse
    let thermalMass = 0
    // Trace backwards through the previous velocity field, carrying momentum,
    // a heat scalar and a faster-decaying tracer in the same characteristic.
    for (let z = 1; z < N - 1; z++)
      for (let y = 1; y < H - 1; y++) {
        const foot = min(1, y * 0.14)
        // The grid follows the nozzle. Advect the gas in that moving
        // frame. Fresh gas sticks only at the orifice, not at the tip.
        const tFree = Math.min(1, Math.max(0, (y - 2) / (l ? 11 : 6)))
        const free = tFree * tFree * (3 - 2 * tFree)
        const wx = incomingX * foot + relative.x * free,
          wy = relative.y * free,
          wz = incomingZ * foot + relative.z * free
        for (let x = 1, i = z * Z + y * N + 1; x < N - 1; x++, i++) {
          // Midpoint backtrace limits spiralling error around small vortices.
          const mx = min(N - 1.001, max(0, x - 0.5 * (old.vx[i] + wx)))
          const my = min(H - 1.001, max(0, y - 0.5 * (old.vy[i] + wy)))
          const mz = min(N - 1.001, max(0, z - 0.5 * (old.vz[i] + wz)))
          const ma = mx | 0,
            mb = my | 0,
            mc = mz | 0,
            k = ma + mb * N + mc * Z
          const tx = mx - ma,
            ty = my - mb,
            tz = mz - mc
          const X = min(N - 1.001, max(0, x - sample(old.vx, k, tx, ty, tz) - wx))
          const Y = min(H - 1.001, max(0, y - sample(old.vy, k, tx, ty, tz) - wy))
          const W = min(N - 1.001, max(0, z - sample(old.vz, k, tx, ty, tz) - wz))
          const a = X | 0,
            b = Y | 0,
            c = W | 0,
            j = a + b * N + c * Z
          const u = X - a,
            v = Y - b,
            w = W - c
          let dx = sample(old.vx, j, u, v, w) * 0.962
          let dy = sample(old.vy, j, u, v, w) * 0.981
          let dz = sample(old.vz, j, u, v, w) * 0.962
          let h = max(0, sample(old.heat, j, u, v, w) * 0.985 - 0.021)
          let q = max(0, sample(old.dye, j, u, v, w) * 0.916 - 0.084)
          if (y < 5) {
            const x0 = x - mid,
              z0 = z - mid
            const r2 = x0 * x0 + z0 * z0
            if (r2 < 42) {
              const r = Math.exp(-radius * r2)
              h = max(h, r * min(1.12, pulse))
              q = max(q, r)
              dy += (2.3 * pulse - dy) * r
              dx += (biasX + 0.073 * z0 - dx) * r
              dz += (biasZ - 0.073 * x0 - dz) * r
            }
          }
          // Buoyancy is local to the hot core. A moving source injects a
          // small rotational impulse. The rest of the flow remains free.
          vy[i] = dy + 0.207 * h
          vx[i] = dx
          vz[i] = dz
          thermalMass += h
          heat[i] = h
          dye[i] = q
        }
      }
    const radiance = thermalMass / (l ? 425 : 560)
    this.brightness += 0.34 * (max(0.42, min(1.42, pulse * 0.59 + radiance * 0.41)) - this.brightness)
    this.scratch = old
    this.cells = next
    this.confine()
    this.project()
  }

  private confine() {
    const { vx: u, vy: v, vz: w } = this.cells
    // The old velocity buffer is available until the next transport pass.
    const { vx: ox, vy: oy, vz: oz } = this.scratch
    const norm = this.curl
    for (let z = 1; z < N - 1; z++)
      for (let y = 1; y < H - 1; y++)
        for (let i = z * Z + y * N + 1, end = i + N - 2; i < end; i++) {
          const x = 0.5 * (w[i + N] - w[i - N] - v[i + Z] + v[i - Z])
          const yy = 0.5 * (u[i + Z] - u[i - Z] - w[i + 1] + w[i - 1])
          const zz = 0.5 * (v[i + 1] - v[i - 1] - u[i + N] + u[i - N])
          ox[i] = x
          oy[i] = yy
          oz[i] = zz
          norm[i] = sqrt(x * x + yy * yy + zz * zz)
        }
    const gain = this.lighter ? 0.058 : 0.139
    for (let z = 1; z < N - 1; z++)
      for (let y = 1; y < H - 1; y++)
        for (let i = z * Z + y * N + 1, end = i + N - 2; i < end; i++) {
          if (norm[i] < 0.006) continue
          const x = norm[i + 1] - norm[i - 1],
            yy = norm[i + N] - norm[i - N],
            zz = norm[i + Z] - norm[i - Z]
          const f = gain / sqrt(x * x + yy * yy + zz * zz + 0.0002)
          u[i] += f * (yy * oz[i] - zz * oy[i])
          v[i] += f * (zz * ox[i] - x * oz[i])
          w[i] += f * (x * oy[i] - yy * ox[i])
        }
  }

  private project() {
    const { vx: u, vy: v, vz: w } = this.cells
    const p = this.pressure,
      d = this.divergence
    // Paired backward differences and forward pressure gradient give the
    // ordinary six-neighbour Laplacian. Zero pressure at the open boundary.
    for (let z = 1; z < N - 1; z++)
      for (let y = 1; y < H - 1; y++)
        for (let i = z * Z + y * N + 1, end = i + N - 2; i < end; i++) {
          d[i] = u[i] - u[i - 1] + v[i] - v[i - N] + w[i] - w[i - Z]
        }
    // Warm-started Gauss-Seidel with successive overrelaxation.
    for (let k = 0; k < 6; k++)
      for (let z = 1; z < N - 1; z++)
        for (let y = 1; y < H - 1; y++) {
          for (let i = z * Z + y * N + 1, end = i + N - 2; i < end; i++) {
            const sum = p[i - 1] + p[i + 1] + p[i - N] + p[i + N] + p[i - Z] + p[i + Z]
            p[i] += (sum - d[i] - 6 * p[i]) * 0.226
          }
        }
    for (let z = 1; z < N - 1; z++)
      for (let y = 1; y < H - 1; y++)
        for (let i = z * Z + y * N + 1, end = i + N - 2; i < end; i++) {
          u[i] += p[i] - p[i + 1]
          v[i] += p[i] - p[i + N]
          w[i] += p[i] - p[i + Z]
        }
  }
}

// A small repeatable vector-noise tile perturbs only subcell coordinates.
// Large curls and heat still come from the simulated velocity field.
let detail: T.Data3DTexture | undefined
function detailField() {
  if (detail) return detail
  const n = 32,
    b = new Uint8Array(n * n * n * 2)
  let seed = 6843519
  for (let i = 0; i < b.length; i++) {
    seed = Math.imul(seed, 16807) >>> 0
    b[i] = seed >>> 24
  }
  detail = new T.Data3DTexture(b, n, n, n)
  detail.wrapS = detail.wrapT = detail.wrapR = T.RepeatWrapping
  detail.format = T.RGFormat
  detail.minFilter = detail.magFilter = T.LinearFilter
  detail.needsUpdate = true
  return detail
}

const fragment = /*glsl*/ `
  precision highp sampler3D;
  uniform sampler3D heat, detail;
  uniform float intensity, clock, lighter;
  varying vec3 local,eye;
  void main(){
    vec3 d=normalize(local-eye);
    vec3 p=local+.5;
    vec3 limits=mix(p,1.-p,step(vec3(0.),d))/max(vec3(.000001),abs(d));
    float extent=min(min(limits.x,limits.y),limits.z);
    float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    vec3 result=vec3(0.);
    float optical=1.;
    for(int i=0;i<64;i++){
      vec3 q=p+d*extent*(float(i)+jitter)/64.;
      float y=q.y;
      float grow=smoothstep(.04,.44,y);
      q.xz=.5+(q.xz-.5)*(1.+lighter*.86*(1.-smoothstep(.0,.32,y)));
      vec3 v=q*vec3(.39,.21,.39)-vec3(.011,.339,.022)*clock;
      vec2 n=texture(detail,v).rg-.5;
      vec2 m=texture(detail,2.38*v.yzx+vec3(.0,-.1,.23)*clock).rg-.5;
      vec2 warp=(n+.31*m)*mix(.011,.097,grow)*(1.-.36*lighter);
      q.xz+=warp;
      vec2 f=texture(heat,q).rg;
      float limit=smoothstep(.74,.975,y)+smoothstep(.37,.491,max(abs(q.x-.5),abs(q.z-.5)));
      float h=f.x-.36*limit+(.034*m.x+.046*n.y)*grow;
      if(h<.042)continue;
      float fresh=lighter*smoothstep(.04,.22,f.y*.68+.34*h+.159-y*.84);
      float core=smoothstep(.63,.91,h)*fresh;
      float strength=smoothstep(.185,.299,h);
      float rim=exp2(-186.*(h-.205)*(h-.205));
      float ribbon=exp2(-70.*(h-.49)*(h-.49));
      float blue=smoothstep(.117,.44,h)*(1.-.92*core);
      vec3 cold=vec3(.016,.101,.67)*blue+vec3(.033,.472,1.18)*ribbon+vec3(.12,.052,.77)*rim;
      vec3 hot=mix(vec3(1.38,.118,.004),vec3(3.21,1.54,.22),smoothstep(.18,.61,h));
      hot=hot*(strength+.151*rim)+vec3(.43,.16,.006)*ribbon;
      hot*=mix(.71,.32+.61*grow,lighter);
      vec3 radiation=mix(hot,cold,fresh);
      result+=radiation*(.052*extent)*optical;
      optical*=1.-.026*strength*extent;
    }
    gl_FragColor=vec4(result*intensity,1.);
  }`

export class Flame {
  readonly mesh: T.Mesh<T.BoxGeometry, T.ShaderMaterial>
  private plume: Plume
  private bytes = new Uint8Array(2 * count)
  private field = new T.Data3DTexture(this.bytes, N, H, N)
  private age = 0
  private clock = Math.random() * 24
  private previous = new T.Vector3()
  private relative = new T.Vector3()
  private travel = new T.Vector3()
  // Heat-weighted centre for headless checks and the moving light.
  centre(out: T.Vector3, low = 0.19, high = 1) {
    const heat = this.plume.cells.heat
    let mass = 0
    out.setScalar(0)
    for (let i = 0; i < heat.length; i++) {
      const v = heat[i]
      if (v < 0.12) continue
      const y = ((Math.floor(i / N) % H) + 0.5) / H
      if (y < low || y >= high) continue
      mass += v
      out.x += v * (((i % N) + 0.5) / N - 0.5)
      out.y += v * (y - 0.5)
      out.z += v * ((Math.floor(i / Z) + 0.5) / N - 0.5)
    }
    if (!mass) return out.copy(this.mesh.position)
    return out
      .multiplyScalar(1 / mass)
      .multiply(this.mesh.scale)
      .add(this.mesh.position)
  }
  constructor(scene: T.Scene, variant: 'lighter' | 'wick' = 'wick') {
    this.plume = new Plume(variant === 'lighter')
    const t = this.field
    t.format = T.RGFormat
    t.minFilter = t.magFilter = T.LinearFilter
    t.unpackAlignment = 1
    t.needsUpdate = true
    const material = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.FrontSide,
      blending: T.AdditiveBlending,
      uniforms: {
        heat: { value: t },
        detail: { value: detailField() },
        intensity: { value: 1 },
        clock: { value: this.clock },
        lighter: { value: variant === 'lighter' ? 1 : 0 },
      },
      vertexShader: `
        varying vec3 local,eye;
        void main(){
          local=position;
          eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader: fragment,
    })
    this.mesh = new T.Mesh(new T.BoxGeometry(1, 1, 1), material)
    this.mesh.renderOrder = 33
    this.mesh.visible = false
    scene.add(this.mesh)
  }

  get brightness() {
    return this.plume.brightness
  }

  // Probe the visible flame along the eye ray that intersects the fibre.
  // Max over a small cross-section accounts for the projected fuse radius.
  contact(eye: T.Camera, tip: T.Vector3) {
    if (!this.mesh.visible) return 0
    const from = eye.position,
      dir = tip.clone().sub(from).normalize(),
      scale = this.mesh.scale
    const to = this.mesh.position.clone().sub(from),
      range = to.dot(dir)
    let highest = 0
    for (let i = -16; i <= 16; i++) {
      const d = range + (i * scale.z) / 26
      const x = Math.floor(N * (0.5 + (dir.x * d - to.x) / scale.x))
      const y = Math.floor(H * (0.5 + (dir.y * d - to.y) / scale.y))
      const z = Math.floor(N * (0.5 + (dir.z * d - to.z) / scale.z))
      if (z < 0 || z >= N || y < 0 || y >= H || x < -4 || x >= N + 4) continue
      for (let k = -4; k <= 4; k++) {
        if (x + k < 0 || x + k >= N) continue
        const value = this.plume.cells.heat[x + k + N * y + N * H * z]
        highest = Math.max(highest, value * (1 - Math.abs(k) * 0.086))
      }
    }
    return T.MathUtils.smoothstep(highest, 0.024, 0.24)
  }

  off() {
    if (!this.mesh.visible) return
    this.plume.clear()
    this.relative.setScalar(0)
    this.travel.setScalar(0)
    this.mesh.visible = false
    this.age = 0
  }

  burn(at: T.Vector3, height: number, dt: number, wind: T.Vector3, power = 1) {
    if (dt <= 0) return
    const width = height * (this.plume.lighter ? 0.86 : 0.64)
    // Accumulate sub-frame travel on fast displays. Convert a world-space
    // displacement to grid cells for each fixed integration interval.
    if (this.mesh.visible) this.travel.add(this.previous).sub(at)
    this.previous.copy(at)
    this.mesh.visible = true
    this.mesh.scale.set(width, height, width)
    this.mesh.position.copy(at).y += height * 0.467
    this.age += Math.min(0.1, dt)
    const steps = Math.max(0, Math.ceil(this.age * 60 - 1e-8))
    if (steps > 0) {
      this.travel.x *= N / (width * steps)
      this.travel.y *= H / (height * steps)
      this.travel.z *= N / (width * steps)
      const speed = this.travel.length()
      // Fast movement sheds hot gas through the open sides. A bounded
      // response prevents a pointer warp from injecting arbitrary energy.
      const limit = this.plume.lighter ? 0.97 : 1.55
      if (speed > 0) this.travel.multiplyScalar((limit * Math.tanh(speed / limit)) / speed)
      this.travel.y = T.MathUtils.clamp(this.travel.y, -1.52, 2.1)
      for (let j = 0; j < steps; j++) {
        this.relative.lerp(this.travel, this.plume.lighter ? 0.39 : 0.55)
        this.age -= 1 / 60
        this.clock += 1 / 60
        this.plume.step(wind.x, wind.z, this.relative)
      }
      this.travel.setScalar(0)
    }
    const { heat, dye } = this.plume.cells
    for (let i = 0; i < count; i++) {
      this.bytes[2 * i] = Math.min(255, 255 * heat[i])
      this.bytes[2 * i + 1] = Math.min(255, 255 * dye[i])
    }
    this.mesh.material.uniforms.intensity.value = power
    this.mesh.material.uniforms.clock.value = this.clock
    this.field.needsUpdate = true
  }
}

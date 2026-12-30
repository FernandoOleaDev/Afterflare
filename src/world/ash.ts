import * as T from 'three'

const { sin, cos, exp, PI } = Math
const { clamp, lerp, smoothstep } = T.MathUtils
const random = (lo: number, hi: number) => lerp(lo, hi, Math.random())
const turn = () => random(0, 2 * PI)
const ground = (x: number) => (Math.abs(x) > 7 ? 0.14 : 0)

// A radial scorch with a broken ash rim, charred centre, and fine sprays of carbon.
// Mipmaps keep the individual grains from flashing as the camera recedes.
function residue() {
  const size = 256
  const pixels = new Uint8Array(size * size * 4)
  const field = Float32Array.from({ length: 256 * 256 }, () => Math.random())
  const sample = (x: number, y: number) => field[(x & 255) + 256 * (y & 255)]
  const noise = (x: number, y: number) => {
    const i = Math.floor(x),
      j = Math.floor(y),
      u = x - i,
      v = y - j
    return lerp(lerp(sample(i, j), sample(i + 1, j), u), lerp(sample(i, j + 1), sample(i + 1, j + 1), u), v)
  }
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const index = 4 * (y * size + x)
      const u = (x + 0.5) / 128 - 1,
        v = (y + 0.5) / 128 - 1
      const radius = Math.hypot(u, v)
      const angle = Math.atan2(u, v)
      const clumps = noise(5 * u, 5 * v) * 0.47 + noise(17 * u, 17 * v) * 0.33 + noise(49 * u, 49 * v) * 0.2
      const streaks = noise(17 * cos(angle), 17 * sin(angle))
      const grain = sample(x, y)
      const r = radius + (clumps - 0.5) * 0.49 + (streaks - 0.5) * 0.3 + (grain - 0.5) * 0.14
      const soot = 1 - smoothstep(r, 0.09, 0.75)
      const powder = smoothstep(clumps * grain, 0.32, 0.7) * (1 - smoothstep(r, 0.37, 0.87))
      const fleck = grain > 0.986 && r < 0.86
      const c = fleck ? random(4, 143) : 5 + grain * 6 + powder * 103
      pixels[index] = c
      pixels[index + 1] = c * 0.94
      pixels[index + 2] = c * 0.91
      pixels[index + 3] =
        255 * Math.max(0.88 * soot, 0.77 * powder, fleck ? 0.92 : 0) * (1 - smoothstep(radius, 0.87, 1))
    }
  const map = new T.DataTexture(pixels, size, size)
  map.colorSpace = T.SRGBColorSpace
  map.generateMipmaps = true
  map.minFilter = T.LinearMipmapLinearFilter
  map.magFilter = T.LinearFilter
  map.anisotropy = 4
  map.needsUpdate = true
  return map
}

// An actual folded scrap. The raised seam and torn edges also read from below.
function fragmentGeometry(capacity: number) {
  const geo = new T.BufferGeometry()
  geo.setAttribute(
    'position',
    new T.Float32BufferAttribute(
      [
        -0.45, 0.06, -0.44, 0.14, 0.13, -0.31, 0.49, 0, -0.52, -0.39, 0, 0.03, 0.04, 0.23, 0.09, 0.48, 0.05, -0.08,
        -0.53, 0.13, 0.47, -0.11, 0.07, 0.39, 0.31, 0.01, 0.58,
      ],
      3,
    ),
  )
  geo.setIndex([0, 3, 1, 1, 3, 4, 1, 4, 2, 2, 4, 5, 3, 6, 4, 4, 6, 7, 4, 7, 5, 5, 7, 8])
  geo.computeVertexNormals()
  geo.setAttribute(
    'heat',
    new T.InstancedBufferAttribute(new Float32Array(capacity), 1).setUsage(T.DynamicDrawUsage),
  )
  geo.setAttribute(
    'consumed',
    new T.InstancedBufferAttribute(new Float32Array(capacity), 1).setUsage(T.DynamicDrawUsage),
  )
  return geo
}

function fragmentMaterial(day: T.Uniform<number>) {
  const mat = new T.MeshLambertMaterial({ side: T.DoubleSide })
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.daylight = day
    shader.vertexShader =
      'attribute float heat, consumed; varying vec4 ash;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        float seed=float(gl_InstanceID)*37.1+float(gl_VertexID)*11.3;
        transformed.xz+=.15*sin(vec2(seed,seed*1.72));
        transformed.y*=1.+.63*cos(seed*.75);
        transformed.y+=consumed*.21*pow(abs(position.z+.2),2.);
        ash=vec4(position.x,position.z,heat,consumed);
        `,
      )
    shader.fragmentShader =
      'uniform float daylight; varying vec4 ash;\n' +
      shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `
        #include <emissivemap_fragment>
        float edge=ash.y+.12*sin(ash.x*14.+ash.y*8.)+.07*sin(ash.x*26.);
        float front=edge-.46+ash.w;
        float ember=ash.z*(.33+.67*exp(-abs(front)*11.));
        float fibres=fract(sin(dot(floor(ash.xy*52.),vec2(67.17,28.76)))*535.18);
        diffuseColor.rgb*=(.63+.39*fibres)*(1.-.88*smoothstep(-.23,.37,edge));
        float fissure=.06*sin(42.*ash.x-6.*ash.y)+fibres*.108;
        if(ash.w>.015 && front+fissure>.17) discard;
        float crust=smoothstep(-.23,-.017,front+fissure)*smoothstep(.0,.13,ash.w);
        vec3 carbon=mix(vec3(.012,.008,.005),vec3(.39,.36,.33),fibres*fibres*(1.-ash.z));
        diffuseColor.rgb=mix(diffuseColor.rgb,carbon,crust);
        totalEmissiveRadiance+=vec3(3.9,.55*ember,.035*ember*ember)*ember;
        totalEmissiveRadiance+=diffuseColor.rgb*vec3(.11,.076,.056)*(1.-daylight);
      `,
      )
  }
  return mat
}

type Flake = {
  mesh: T.InstancedMesh
  slot: number
  position: T.Vector3
  velocity: T.Vector3
  scale: T.Vector3
  age: number
  glow: number
  burn: number
  drag: number
  lift: number
  phase: number
  spin: number
  yaw: number
  landed: boolean
}

const piecesPerMesh = 1024
const marksPerMesh = 128

/** Fragments stop integrating after impact and cooling. Their instance slots stay until clear(). */
export class Ash {
  private day = new T.Uniform(0)
  private material = fragmentMaterial(this.day)
  private trail = new T.MeshLambertMaterial({
    map: residue(),
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  })
  private plane = new T.PlaneGeometry(2, 2).rotateX(-PI * 0.5)
  private clouds: T.InstancedMesh[] = []
  private marks: T.InstancedMesh[] = []
  private moving: Flake[] = []
  private transform = new T.Object3D()
  private color = new T.Color()

  private settling = 0
  constructor(
    private scene: T.Scene,
    private impact?: (point: T.Vector3, strength: number) => void,
    private smoke?: (point: T.Vector3, energy: number) => void,
  ) {}

  get active() {
    return this.moving.length > 0
  }

  clear() {
    this.settling = 0
    this.moving.length = 0
    for (const mesh of [...this.clouds, ...this.marks]) {
      mesh.count = 0
      mesh.visible = false
    }
  }

  private batch(marks = false) {
    const list = marks ? this.marks : this.clouds
    const capacity = marks ? marksPerMesh : piecesPerMesh
    let mesh = list.find((m) => m.count < capacity)
    // Recycle the oldest settled batch on long sessions with repeated shots.
    if (!mesh && list.length >= 8) {
      const inactive = list.findIndex((batch) => !this.moving.some((f) => f.mesh === batch))
      if (inactive >= 0) {
        mesh = list.splice(inactive, 1)[0]
        mesh.count = 0
        list.push(mesh)
      }
    }
    if (!mesh) {
      mesh = new T.InstancedMesh(
        marks ? this.plane : fragmentGeometry(capacity),
        marks ? this.trail : this.material,
        capacity,
      )
      mesh.count = 0
      mesh.name = marks ? 'Hollín en el asfalto' : 'Cenizas y papel chamuscado'
      mesh.frustumCulled = false
      if (!marks) mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
      list.push(mesh)
      this.scene.add(mesh)
    }
    mesh.visible = true
    return mesh
  }

  mark(at: T.Vector3, radius: number) {
    if (radius <= 0) return
    const mesh = this.batch(true)
    const t = this.transform
    t.position.set(at.x, ground(at.x) + 0.001, at.z)
    t.rotation.set(0, turn(), 0)
    t.scale.set(radius * random(1.16, 1.56), 1, radius * random(0.91, 1.36))
    t.updateMatrix()
    mesh.setMatrixAt(mesh.count++, t.matrix)
    mesh.instanceMatrix.needsUpdate = true
  }

  emit(at: T.Vector3, amount: number, color: string, power: number) {
    const p = clamp(power, 0, 1)
    const high = at.y > 4
    for (let i = 0; i < amount; i++) {
      const mesh = this.batch()
      const slot = mesh.count++
      const paper = Math.random() < p * 0.29
      const dust = !paper && Math.random() < 0.54
      const size =
        (dust ? random(0.004, 0.016) : paper ? random(0.018, 0.051) : random(0.01, 0.033)) *
        (p < 0.04 ? 0.153 : 0.62 + p * 0.52)
      const phase = turn()
      const speed = (0.24 + 7.5 * p * p) * random(0.16, 1.35) * (high ? 1.8 : 1)
      const vy = high ? speed * random(-0.76, 0.66) : random(0.24, 1.32) * (1 + p * 3.1)
      const bit: Flake = {
        mesh,
        slot,
        position: at.clone(),
        velocity: new T.Vector3(cos(phase) * speed, vy, sin(phase) * speed),
        scale: new T.Vector3(
          size * random(0.53, 1.12),
          size * random(0.33, 1.25),
          size * (paper ? random(1, 2.1) : random(0.61, 1.28)),
        ),
        age: 0,
        glow: Math.random() < (paper ? 0.46 : 0.34) ? random(0.28, paper ? 3.28 : 1.68) : 0,
        burn: paper ? random(0.31, 0.91) : random(0.04, 0.31),
        drag: high ? random(0.62, 1.76) : dust ? random(4, 7.2) : random(1.48, 3.8),
        lift: high ? 0 : dust || p === 0 ? random(7, 18) : random(0, 4),
        phase,
        spin: random(-16, 16),
        yaw: turn(),
        landed: false,
      }
      bit.position.y = Math.max(ground(at.x) + 0.013, bit.position.y)
      if (paper) this.color.set(color).multiplyScalar(random(0.34, 0.95))
      else if (dust) this.color.set(Math.random() < 0.51 ? 0xccbfb0 : 0x736d63).multiplyScalar(random(0.51, 1.12))
      else this.color.set(Math.random() < 0.77 ? 0x221f1c : 0x624837).multiplyScalar(random(0.42, 1.06))
      mesh.setColorAt(slot, this.color)
      mesh.instanceColor!.needsUpdate = true
      this.moving.push(bit)
      this.write(bit)
    }
  }

  private write(f: Flake) {
    const t = this.transform
    const flutter = f.age * f.spin + f.phase
    t.position.copy(f.position)
    t.scale.copy(f.scale)
    t.rotation.set(f.landed ? 0 : flutter, f.yaw, f.landed ? 0 : sin(flutter * 0.74) * 1.13, 'YXZ')
    t.updateMatrix()
    f.mesh.setMatrixAt(f.slot, t.matrix)
    f.mesh.instanceMatrix.needsUpdate = true
    const heat = f.mesh.geometry.getAttribute('heat')
    const glow = f.glow > f.age ? (1 - f.age / f.glow) * (0.94 + 0.1 * sin(f.age * 29 + f.phase)) : 0
    heat.setX(f.slot, glow)
    heat.needsUpdate = true
    if (f.glow || !f.age) {
      const charred = f.mesh.geometry.getAttribute('consumed')
      charred.setX(f.slot, f.glow ? f.burn * smoothstep(f.age, 0, f.glow) : 0)
      charred.needsUpdate = true
    }
  }

  update(dt: number, wind: T.Vector3, day: boolean) {
    this.day.value = Number(day)
    // Select a single strong contact per short interval, even when many
    // flakes land in the same frame. The impact is spatialized at the curb.
    this.settling -= dt
    let loudest = 0
    let contact: T.Vector3 | undefined
    for (let i = this.moving.length - 1; i >= 0; i--) {
      const f = this.moving[i]
      const v = f.velocity,
        p = f.position
      for (let left = dt; left > 0;) {
        const h = Math.min(left, 1 / 60)
        left -= h
        f.age += h
        if (f.burn > 0.3 && f.glow > f.age && f.scale.z > 0.025 && Math.random() < h * 4.3)
          this.smoke?.(p, 1 - f.age / f.glow)
        if (f.landed) continue
        const wave = sin(f.age * f.spin + f.phase)
        const drag = 1 - exp(-h * f.drag * (1 + wave * 0.3))
        const gust = 0.61 * smoothstep(p.y, 0.018, 1.8) + 0.09
        v.x += (wind.x * gust + wave * 0.45 - v.x) * drag
        v.z += (wind.z * gust + cos(f.age * 7 + f.phase) * 0.39 - v.z) * drag
        v.y += (f.lift * exp(-f.age * 2.35) - 9.81) * h
        v.y *= 1 - drag
        p.addScaledVector(v, h)
        if (p.y < 8 && Math.abs(p.x) > 9.73 && p.z > -60 && p.z < 48) {
          p.x = Math.sign(p.x) * 9.73
          v.x *= -0.26
          v.y *= 0.82
        }
        f.yaw += f.spin * h * 0.56
        const floor = ground(p.x) + 0.002
        if (p.y <= floor) {
          p.y = floor
          if (this.settling <= 0 && f.scale.z > 0.027 && v.y < -0.67) {
            const strength = Math.min(1, -v.y * f.scale.z * 4)
            if (strength > loudest) {
              loudest = strength
              contact = p
            }
          }
          if (v.y < -1.7 && f.drag < 3) {
            v.y *= -0.19
            v.x *= 0.43
            v.z *= 0.43
            f.spin *= 0.48
          } else f.landed = true
        }
      }
      this.write(f)
      if (f.landed && f.age >= f.glow) {
        this.moving[i] = this.moving[this.moving.length - 1]
        this.moving.pop()
      }
    }
    if (contact) {
      this.impact?.(contact, loudest)
      this.settling = random(0.022, 0.054)
    }
  }
}

import * as T from 'three'

// A small world-space thermal grid for close-up burning. Semi-Lagrangian
// transport retains a hot wake as the wind changes. The velocity field uses
// buoyancy, lateral entrainment and counter-rotating eddies around the source.
// Pressure and chemical species are not solved.
const N = 20,
  H = 40,
  S = N * N * H
export class Flame {
  readonly mesh: T.Mesh<T.BoxGeometry, T.ShaderMaterial>
  private current = new Float32Array(S)
  private scratch = new Float32Array(S)
  private bytes = new Uint8Array(S)
  private field = new T.Data3DTexture(this.bytes, N, H, N)
  private clock = Math.random() * 12
  private age = 0
  private seed = Math.random() * 100
  constructor(scene: T.Scene) {
    const t = this.field
    t.format = T.RedFormat
    t.minFilter = t.magFilter = T.LinearFilter
    t.unpackAlignment = 1
    t.needsUpdate = true
    const material = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.FrontSide,
      blending: T.AdditiveBlending,
      uniforms: { heat: { value: t }, intensity: { value: 1 } },
      vertexShader: `
        varying vec3 local,eye;
        void main(){
          local=position;
          eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }
      `,
      fragmentShader: `
        precision highp sampler3D;
        uniform sampler3D heat;
        uniform float intensity;
        varying vec3 local,eye;
        void main(){
          vec3 d=normalize(local-eye);
          vec3 p=local+.5;
          vec3 limits=max(-p/d,(1.-p)/d);
          float extent=min(min(limits.x,limits.y),limits.z);
          float jitter=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.54);
          vec3 result=vec3(0.);
          for(int i=0;i<36;i++){
            vec3 q=p+d*extent*(float(i)+jitter)/36.;
            float h=texture(heat,q).r;
            float base=1.-smoothstep(.067,.24,q.y);
            float edge=smoothstep(.058,.54,h);
            vec3 c=mix(vec3(1.,.092,.007),vec3(1.9,1.08,.24),smoothstep(.32,.85,h));
            c=mix(c,vec3(.059,.343,1.22),base);
            result+=c*edge*(.35+1.5*h)*extent*.225;
          }
          gl_FragColor=vec4(result*intensity,1.);
        }
      `,
    })
    this.mesh = new T.Mesh(new T.BoxGeometry(1, 1, 1), material)
    this.mesh.renderOrder = 33
    this.mesh.visible = false
    scene.add(this.mesh)
  }
  // Probe the visible flame along the eye ray that intersects the fibre.
  // Max over a small cross-section accounts for the projected fuse radius.
  contact(eye: T.Camera, tip: T.Vector3) {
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
        const value = this.current[x + k + N * y + N * H * z]
        highest = Math.max(highest, value * (1 - Math.abs(k) * 0.086))
      }
    }
    return T.MathUtils.smoothstep(highest, 0.024, 0.24)
  }
  off() {
    if (!this.mesh.visible) return
    this.current.fill(0)
    this.mesh.visible = false
  }
  burn(at: T.Vector3, height: number, dt: number, wind: T.Vector3, power = 1) {
    this.mesh.visible = true
    this.mesh.scale.set(height * 0.73, height, height * 0.73)
    this.mesh.position.copy(at).y += height * 0.46
    this.mesh.material.uniforms.intensity.value = power
    this.age += Math.min(0.06, dt)
    while (this.age > 0) {
      this.age -= 1 / 60
      this.step(wind)
    }
    for (let i = 0; i < S; i++) this.bytes[i] = Math.min(255, 255 * this.current[i])
    this.field.needsUpdate = true
  }
  private step(wind: T.Vector3) {
    const n = N,
      h = H,
      stride = n * h,
      f = this.current,
      next = this.scratch
    this.clock += 1 / 60
    const tick = this.clock
    const pulse = 0.89 + 0.09 * Math.sin(tick * 28) + 0.07 * Math.cos(tick * 43 + this.seed) + Math.random() * 0.14
    for (let y = 1; y < h - 1; y++) {
      const u = y / h,
        foot = Math.min(1, u * 7)
      const curl = 0.19 * Math.sin(tick * 13 - y * 0.41) + 0.29 * Math.sin(tick * 5 - y * 0.16)
      const twist = 0.39 * Math.cos(tick * 9 + y * 0.23)
      const wx = (wind.x * 0.49 + curl) * foot,
        wz = (wind.z * 0.49 + twist) * foot
      for (let z = 1; z < n - 1; z++)
        for (let x = 1; x < n - 1; x++) {
          const i = x + y * n + z * stride
          const dx = x - 9.5,
            dz = z - 9.5
          const r2 = dx * dx + dz * dz
          const rise = 0.59 + 1.96 * f[i] + 0.37 * foot
          const X = x - wx + dx * 0.034 - dz * 0.026,
            Y = Math.max(0, y - rise),
            Z = z - wz + dz * 0.034 + dx * 0.026
          let transported = 0
          if (X >= 0 && X < n - 1 && Z >= 0 && Z < n - 1) {
            const a = Math.floor(X),
              b = Math.floor(Y),
              c = Math.floor(Z),
              tx = X - a,
              ty = Y - b,
              tz = Z - c
            const j = a + n * b + stride * c,
              k = j + stride
            const lo =
              (1 - ty) * (f[j] * (1 - tx) + f[j + 1] * tx) + ty * (f[j + n] * (1 - tx) + f[j + n + 1] * tx)
            const hi =
              (1 - ty) * (f[k] * (1 - tx) + f[k + 1] * tx) + ty * (f[k + n] * (1 - tx) + f[k + n + 1] * tx)
            transported = lo + (hi - lo) * tz
          }
          let value = Math.max(0, transported * 0.978 - 0.018 - u * 0.019)
          if (y < 5 && r2 < 20) value = Math.max(value, pulse * Math.exp(-r2 / (5 + y * 0.93)))
          next[i] = value
        }
    }
    this.scratch = f
    this.current = next
  }
}

import * as T from 'three'

const { clamp, smoothstep } = T.MathUtils

/** Each detached surface carries four thermal samples. Heat diffuses across
 * the sheet while fibre turns into char, and char leaves a little mineral ash.
 * The renderer interpolates those same samples across every folded triangle. */
export class Remnant {
  readonly heat = new Float32Array(4)
  readonly fibre = new Float32Array(4)
  readonly mass = new Float32Array(4).fill(1)
  private char = new Float32Array(4)
  private next = new Float32Array(4)
  private density = 0.8 + Math.random() * 0.4
  peak = 0
  weight = 1

  constructor(paper: boolean, dust: boolean, energy: number, detached = false) {
    const hot = Math.floor(Math.random() * 4)
    for (let i = 0; i < 4; i++) {
      const load = i === hot ? 1 : i === (hot ^ 3) ? 0.13 : 0.21 + 0.57 * Math.random()
      const t = load * clamp(energy, 0, 1.6)
      this.heat[i] = t
      this.peak = Math.max(this.peak, t)
      // A flake torn off an oxidising surface is already carbonised,
      // including its cold side. Preserve a little of the printed edge.
      const singed = detached ? (0.22 + 0.46 * smoothstep(energy, 0.19, 0.91)) * (0.46 + 0.76 * Math.random()) : 0
      const preheated = Math.min(1, singed + 0.51 * smoothstep(t, 0.12, 1.42))
      if (detached && paper) this.mass[i] -= preheated * 0.4
      this.fibre[i] = paper ? 1 - preheated : dust ? 0.018 : 0.24
      this.char[i] = paper ? preheated : dust ? 0.09 : 0.54
    }
  }

  step(dt: number, speed: number, landed: boolean) {
    if (!this.peak) return 0
    const old = this.heat
    const flow = Math.min(1, speed * 0.19)
    const cooling = 0.61 + flow * 0.47 + (landed ? 0.72 : 0)
    let smoke = 0,
      peak = 0,
      weight = 0
    for (let i = 0; i < 4; i++) {
      const t = old[i]
      const diffusion = (old[i ^ 1] + old[i ^ 2] - 2 * t) * 0.46
      const oxygen = landed ? 0.69 : 1 + 0.38 * flow
      const singe = Math.min(this.fibre[i], dt * 1.25 * oxygen * smoothstep(t, 0.28, 0.84))
      const ember = Math.min(this.char[i], dt * 0.51 * oxygen * smoothstep(t, 0.19, 0.72))
      this.fibre[i] -= singe
      this.char[i] += 0.47 * singe - ember
      this.mass[i] = Math.max(0, this.mass[i] - 0.53 * singe - 0.81 * ember)
      smoke += singe * 0.83 + ember * 0.29
      weight += this.mass[i]
      const capacity = this.density * (0.38 + 0.62 * this.mass[i])
      const coolingRate = (cooling + 0.19 * t * t) * t
      const heat = (diffusion - coolingRate) * dt + 0.68 * singe + 0.51 * ember
      this.next[i] = clamp(t + heat / capacity, 0, 1.6)
      peak = Math.max(peak, this.next[i])
    }
    this.heat.set(this.next)
    this.weight = weight * 0.25
    this.peak = peak > 0.018 ? peak : 0
    if (!this.peak) this.heat.fill(0)
    return smoke
  }

  write(geo: T.BufferGeometry, slot: number, face: number) {
    // When the print lands face down preserve that orientation, but bend
    // corners away from the contact plane, not through the ground.
    const facing = geo.getAttribute('restFace')
    facing.setX(slot, face)
    facing.needsUpdate = true
    for (const name of samples) {
      const attr = geo.getAttribute(name)
      const values = this[name]
      attr.setXYZW(slot, values[0], values[1], values[2], values[3])
      attr.needsUpdate = true
    }
  }
}

const samples = ['heat', 'fibre', 'mass'] as const
export function fragmentGeometry(capacity: number) {
  const geo = new T.PlaneGeometry(1, 1, 6, 6).rotateX(-Math.PI / 2)
  geo.setAttribute(
    'restFace',
    new T.InstancedBufferAttribute(new Float32Array(capacity), 1).setUsage(T.DynamicDrawUsage),
  )
  for (const name of samples)
    geo.setAttribute(
      name,
      new T.InstancedBufferAttribute(new Float32Array(capacity * 4), 4).setUsage(T.DynamicDrawUsage),
    )
  return geo
}

export function fragmentMaterial(day: T.Uniform<number>) {
  const mat = new T.MeshLambertMaterial({ side: T.DoubleSide, flatShading: true })
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.daylight = day
    const attributes = 'varying vec3 state, paper;\n'
    shader.vertexShader =
      attributes +
      'attribute vec4 heat, fibre, mass; attribute float restFace;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        /* glsl */ `
        #include <begin_vertex>
        vec2 s=position.xz+.5;
        vec4 weights=vec4((1.-s.x)*(1.-s.y),s.x*(1.-s.y),(1.-s.x)*s.y,s.x*s.y);
        state=vec3(dot(heat,weights),dot(fibre,weights),dot(mass,weights));
        float seed=float(gl_InstanceID)*37.1;
        vec2 spot=position.xz;
        paper=vec3(spot,sin(seed+.57));
        float edge=smoothstep(.22,.5,max(abs(spot.x),abs(spot.y)));
        float id=seed+float(gl_VertexID)*13.49;
        vec2 tear=fract(sin(vec2(id,id*1.63))*413.29)*2.-1.;
        transformed.xz+=(.008+.072*edge)*tear;
        transformed.x*=.86+spot.y*.55*sin(seed);
        transformed.x+=.125*sin(seed+spot.y*5.)+.13*spot.y;
        float crease=abs(spot.x+.47*spot.y*sin(seed*1.81)+.054*tear.x);
        float bend=.45+.43*sin(seed*1.67);
        float curl=clamp(1.-state.z+.33*state.x,.0,1.);
        transformed.y=.017+.145*max(.0,1.-4.2*crease)
           +bend*pow(abs(spot.y-.16),2.)*(.46+.76*curl)
           +.44*curl*abs(spot.x)+.022*tear.y;
        transformed.y*=restFace;
      `,
      )
    shader.fragmentShader =
      attributes +
      'uniform float daylight;\n' +
      shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        /* glsl */ `
        #include <emissivemap_fragment>
        vec2 p=paper.xy+paper.z*vec2(.17,.08);
        float grain=fract(sin(dot(floor(p*71.),vec2(67.17,28.76)))*535.18);
        float fibreNoise=.5+.5*sin(p.x*39.+sin(p.y*8.)+p.y*4.);
        float clump=.5+.5*sin(16.*p.y+sin(11.*p.x))*sin(13.*p.x-8.*p.y);
        float fracture=.31*grain+.28*fibreNoise+.41*clump;
        float stock=state.z;
        // Expose the torn stock. Some flakes retain portions of the printed stripe.
        float edge=max(abs(paper.x),abs(paper.y));
        float nick=smoothstep(.46,.51,edge+.09*(fracture-.5));
        float band=abs(p.x+.31*p.y+.82*paper.z+.021*fibreNoise);
        float foil=1.-smoothstep(.054,.059+fwidth(band),band);
        if(stock<.15+.28*fracture)discard;
        vec3 pulp=vec3(.39,.29,.19)*(.52+.83*fracture);
        float reverse=gl_FrontFacing?.0:.89;
        vec3 stockInk=mix(diffuseColor.rgb,vec3(.77,.49,.21),foil);
        stockInk=mix(stockInk,pulp,max(nick,reverse));
        diffuseColor.rgb=mix(diffuseColor.rgb,stockInk,smoothstep(.3,.72,state.y));
        float dark=1.-smoothstep(.17,.87,state.y+.21*(fracture-.5));
        float chalk=smoothstep(.21,.83,1.-stock)*smoothstep(.29,.83,fracture);
        vec3 carbon=vec3(.014,.012,.009)*(.41+grain);
        vec3 flakes=mix(carbon,vec3(.58,.52,.45),chalk);
        // Keep the pale dust colour on fragments that start fully mineral.
        float pigment=smoothstep(.02,.07,state.y)+smoothstep(.1,.45,1.-stock);
        diffuseColor.rgb=mix(diffuseColor.rgb,flakes,dark*min(1.,pigment));
        diffuseColor.rgb*=.63+.46*fracture+.16*grain;
        float glow=smoothstep(.24,1.16,state.x)*(.38+1.14*fracture);
        totalEmissiveRadiance+=vec3(3.43,.68*glow,.069*glow*glow)*glow;
        totalEmissiveRadiance+=diffuseColor.rgb*vec3(.11,.076,.056)*(1.-daylight);
      `,
      )
  }
  return mat
}

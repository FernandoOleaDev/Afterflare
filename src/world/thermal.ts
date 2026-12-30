// Surface heat transport, in dimensionless game units. All local reactions
// read the old temperatures before the next heat field is exchanged.
// Paper, char, moisture, material left attached and heat evolve separately.
// Nothing in these fields is looked up from a burn-progress animation.
export const WIDTH = 112
export const ROWS = 88
export const STRANDS = 12
export const WICK = ROWS
export const TOP = WICK + STRANDS
export const RODS = TOP + WIDTH
export const LINKS = RODS + 5
export const LINING = LINKS + 1
export const HEIGHT = LINING + ROWS

const cap = (v: number) => Math.max(0, Math.min(1, v))
const range = (lo: number, hi: number) => lo + (hi - lo) * Math.random()
const scratch = (count: number) => new Float32Array(count)

export class Textile {
  readonly count = WIDTH * STRANDS
  private warm = scratch(this.count)
  private next = scratch(this.count)
  private mass = scratch(this.count)
  private density = scratch(this.count)
  private dry = scratch(this.count)
  private front = scratch(WIDTH)
  private remainder = 0
  private speed = 1
  private travel = 0

  // All braids use the same grid resolution. Rescale its clock so that
  // a longer exposed rocket tail takes longer to traverse in either view.
  setArc(length: number) {
    this.travel = Math.max(1.2, Math.min(1.98, 0.79 + 13.4 * length))
  }
  private edge = WIDTH - 1
  private segment = 0
  public position = 0
  public flux = 0
  public live = false
  public end = false
  constructor() {
    this.reset()
  }
  reset() {
    this.warm.fill(0)
    this.next.fill(0)
    this.mass.fill(1)
    this.front.fill(0)
    this.position = this.flux = this.remainder = this.segment = 0
    this.edge = WIDTH - 1
    this.live = this.end = false
    this.speed = range(0.94, 1.05)
    // Slowly varying compression shared by the strands in each section
    // of cord, superimposed on the irregularity of the individual yarn.
    const weave = scratch(WIDTH)
    for (let x = 0; x < WIDTH; x++)
      weave[x] = Math.max(-0.15, Math.min(0.15, (weave[x - 1] || 0) * 0.865 + range(-0.08, 0.08)))
    let flock = 0
    for (let i = 0; i < this.count; i++) {
      if (i % WIDTH === 0) flock = range(-0.16, 0.16)
      flock = 0.79 * flock + range(-0.046, 0.046)
      this.density[i] = range(0.845, 1.19) + flock + weave[i % WIDTH]
      this.dry[i] = range(0.04, 0.18)
    }
  }
  // h is the measured contact with the hot part of the virtual lighter.
  touch(h: number, dt: number) {
    let high = 0
    for (let j = 0; j < STRANDS; j++) {
      const i = WIDTH * (j + 1) - 1
      const gain = 1 + 0.14 * Math.cos((j * 2 * Math.PI) / STRANDS)
      this.warm[i] = Math.max(
        0,
        this.warm[i] + dt * ((h * gain * 1.52) / this.density[i] - 0.33 * this.warm[i] - 0.49 * (1 - h)),
      )
      this.warm[i - 1] = 0.42 * this.warm[i]
      high += this.warm[i]
    }
    return cap(high / (STRANDS * 0.69))
  }
  light(manual: boolean) {
    this.live = true
    this.speed *= this.travel ? 1 / this.travel : manual ? 0.58 : 1
    for (let j = 0; j < STRANDS; j++) {
      const i = WIDTH * (j + 1) - 1
      this.warm[i] = Math.max(this.warm[i], 0.8 + Math.random() * 0.37)
    }
  }
  step(dt: number, air: number) {
    if (!this.live || this.end) return
    this.remainder += dt * 282 * this.speed
    let loss = 0,
      n = 0
    while (this.remainder >= 1 && !this.end) {
      this.remainder -= 1
      n++
      loss += this.conduct(air)
    }
    if (n) this.flux += Math.min(1, n * 0.16) * (cap((loss / n - 2.6) / 3.18) - this.flux)
  }
  private conduct(air: number) {
    const t = this.warm,
      output = this.next,
      high = this.mass,
      front = this.front
    const lo = Math.max(0, this.edge - 23),
      hi = Math.min(WIDTH - 1, this.edge + 23)
    front.fill(0, lo, hi + 1)
    let total = 0
    for (let j = 0; j < STRANDS; j++) {
      const k = j * WIDTH
      const a = j ? k - WIDTH : this.count - WIDTH
      const b = j < STRANDS - 1 ? k + WIDTH : 0
      for (let x = lo; x <= hi; x++) {
        const i = k + x
        const local = t[i]
        if (high[i] < 0.001) {
          output[i] = local * 0.72
          front[x] += 1
          continue
        }
        // Heat crosses neighboring strands as well as running along the braid.
        const ahead = x < WIDTH - 1 ? t[i + 1] : local
        const back = x > 0 ? t[i - 1] : local
        const adjacent = t[a + x] + t[b + x]
        const influx = 0.193 * (ahead - local) + 0.108 * (back - local) + 0.112 * (adjacent - 2 * local)
        let h = Math.max(0, local + influx / this.density[i] - local * (0.013 + 0.0012 * air))
        const dry = Math.min(this.dry[i], h * 0.052)
        h -= dry * 0.31
        this.dry[i] -= dry
        const reaction = cap((h - 0.259) * 3.81)
        const spent = Math.min(high[i], (reaction * 0.105 * (1 + 0.018 * air)) / this.density[i])
        high[i] -= spent
        total += spent
        output[i] = Math.min(1.48, h + spent * 2.85)
        front[x] += 1 - high[i]
      }
    }
    this.warm = output
    this.next = t
    while (this.edge >= lo && front[this.edge] > STRANDS * 0.58) this.edge--
    const e = this.edge
    const blend = e < 0 ? 1 : cap(front[e] / (STRANDS * 0.58))
    this.segment = Math.max(this.segment, WIDTH - 1 - e + blend)
    this.position = cap(this.segment / WIDTH)
    if (e < 0) {
      this.end = true
      this.position = 1
    }
    return total
  }
  writeRod(pixels: Uint8Array, rod: number) {
    for (let i = 0; i < WIDTH; i++) {
      const p = 4 * ((RODS + rod) * WIDTH + i)
      const idx = (rod + 3) * WIDTH + i
      const left = this.mass[idx]
      pixels[p] = cap(this.warm[idx] * 0.88) * 255
      pixels[p + 1] = left * 255
      pixels[p + 2] = cap(1 - left) * 255
      pixels[p + 3] = 255
    }
  }
  write(pixels: Uint8Array) {
    for (let i = 0; i < this.count; i++) {
      const p = 4 * (WICK * WIDTH + i)
      const left = this.mass[i]
      pixels[p] = cap(this.warm[i] * 0.86) * 255
      pixels[p + 1] = left * 255
      pixels[p + 2] = cap((1 - left) * 1.61) * 255
      pixels[p + 3] = left * 255
    }
  }
}

export type Loss = (u: number, v: number, heat: number, amount: number) => void

// A connected sheet, optionally joined around the back of a cylinder.
// A flood from its attachment points releases islands of paper when the
// last connecting fibre fails. Each island is handed to the debris solver.
export class Sheet {
  private size: number
  private t: Float32Array
  private out: Float32Array
  private stock: Float32Array
  private coal: Float32Array
  private water: Float32Array
  private mass: Float32Array
  private thickness: Float32Array
  private links: Uint8Array
  private queue: Int32Array
  private changed = false
  private cadence = 0
  private dx = new Float32Array(WIDTH)
  private dz = new Float32Array(WIDTH)
  private rem = 0
  private fragments = 0
  private edge?: Uint8Array
  // A flame stays on the same reacting patch until it runs out of stock.
  // Prefer connected hot neighbours so tiny temperature changes on a distant
  // face do not teleport the flame around the object every frame.
  private patch = -1
  burningPatch() {
    const t = this.t,
      stock = this.stock,
      ax = this.patch % WIDTH,
      ay = Math.floor(this.patch / WIDTH)
    let best = 0.013,
      cell = -1
    for (let i = 0; i < this.size; i++) {
      if (t[i] < 0.42 || !this.mass[i]) continue
      const rate = cap((t[i] - 0.31) * 3.82) * Math.min(1, stock[i] * 4)
      if (!rate) continue
      const y = Math.floor(i / WIDTH)
      const x = Math.abs((i % WIDTH) - ax)
      const dx = this.wrap ? Math.min(x, WIDTH - x) : x
      const d2 = dx * dx + (y - ay) ** 2
      const score = rate * (0.3 + t[i]) * (this.patch < 0 ? 1 : 1 + 9 / (1 + 0.24 * d2))
      if (score > best) {
        best = score
        cell = i
      }
    }
    return (this.patch = cell)
  }
  // First moment of the lost load-bearing material. Early weak sectors
  // determine which side gives way even when all sectors eventually char.
  momentX = 0
  momentZ = 0
  peak = 0
  hot = 0
  loss = 0
  released = 0
  active = false
  readonly rows: number
  private wrap: boolean
  private backing: number
  constructor(
    rows: number,
    wrap: boolean,
    backing: number,
    private readonly cooling = 0,
    private readonly layer: 'free' | 'sleeve' | 'core' = 'free',
  ) {
    this.rows = rows
    this.wrap = wrap
    this.backing = backing
    const n = (this.size = rows * WIDTH)
    this.t = scratch(n)
    this.out = scratch(n)
    this.stock = scratch(n)
    this.coal = scratch(n)
    this.mass = scratch(n)
    this.water = scratch(n)
    this.thickness = scratch(n)
    this.links = new Uint8Array(n)
    this.queue = new Int32Array(n)
    for (let x = 0; x < WIDTH; x++) {
      const a = ((x + 0.5) / WIDTH - 0.5) * Math.PI * 2
      this.dx[x] = Math.sin(a)
      this.dz[x] = Math.cos(a)
    }
    this.reset()
  }
  reset() {
    this.patch = -1
    this.momentX = this.momentZ = 0
    this.hot = this.peak = this.loss = this.released = this.cadence = this.rem = this.fragments = 0
    this.t.fill(0)
    this.out.fill(0)
    this.stock.fill(1)
    this.coal.fill(0)
    this.mass.fill(1)
    this.active = this.changed = false
    let w = 0
    for (let i = 0; i < this.size; i++) {
      w = 0.86 * w + range(-0.081, 0.081)
      const above = i >= WIDTH ? this.thickness[i - WIDTH] - 1 : 0
      this.thickness[i] = Math.max(0.63, 1 + 0.54 * above + range(-0.18, 0.18) + w)
      this.water[i] = range(0.012, 0.121)
    }
    if (this.layer !== 'free') {
      // Long creases in pressed paper act on adjoining strands. Varying
      // heat capacity in coherent bands lets fingers outrun the main front.
      const a = range(0, 6.284),
        b = range(0, 6.284),
        c = range(0, 6.284)
      for (let i = 0; i < this.size; i++) {
        const u = (((i % WIDTH) + 0.5) * Math.PI * 2) / WIDTH,
          v = Math.floor(i / WIDTH) / this.rows
        const warp =
          0.24 * Math.sin(3 * u + v * 5 + a) +
          0.21 * Math.cos(8 * u - 7 * v + b) +
          0.13 * Math.sin(15 * u + 14 * v + c)
        this.thickness[i] = Math.max(0.63, Math.min(1.47, this.thickness[i] * (1 + warp)))
        this.water[i] *= 1 + 0.64 * warp
      }
    }
  }
  // Mask out the missing corners of a round or hexagonal lid. Insulate
  // those cut edges from nonexistent neighbours instead of burning a square
  // patch of empty space above the sleeve.
  trim(mask: Uint8Array) {
    this.edge = mask
    for (let i = 0; i < this.size; i++) if (!mask[i]) this.mass[i] = this.stock[i] = 0
  }
  // Heat conducted through the folded joint. The indices on the two sides
  // need not share a parameterization (polar sleeve vs. planar lid).
  joint(source: Sheet, edge: Int32Array, dt: number) {
    const row = (this.rows - 1) * WIDTH
    const conduct = 1 - Math.exp(-22 * dt)
    for (let x = 0; x < WIDTH; x++) {
      const i = row + x,
        j = edge[x]
      if (!this.mass[i] || !source.mass[j]) continue
      const delta = (source.t[j] - this.t[i]) * conduct
      if (Math.abs(delta) < 0.00025) continue
      source.t[j] -= delta
      this.t[i] += delta
      if (this.t[i] > 0.003) this.active = true
      if (source.t[j] > 0.003) source.active = true
    }
  }
  // The sleeve and the heavy inner card share an angular/axial chart.
  // Exchange heat only while there is contact between those two layers.
  contact(source: Sheet, dt: number) {
    const k = 1 - Math.exp(-0.72 * dt)
    for (let i = 0; i < this.size; i++) {
      if (!source.mass[i] || !this.mass[i]) continue
      const flux = (source.t[i] - this.t[i]) * k
      if (Math.abs(flux) < 0.000008) continue
      source.t[i] -= flux
      this.t[i] += flux * 0.78
      if (this.t[i] > 0.003) this.active = true
      if (source.t[i] > 0.003) source.active = true
    }
  }
  heat(u: number, v: number, size: number, power: number) {
    const cx = u * WIDTH - 0.5,
      cy = v * this.rows - 0.5
    for (let y = Math.max(0, Math.floor(cy - size)); y <= Math.min(this.rows - 1, cy + size); y++) {
      for (let x = Math.floor(cx - size); x <= cx + size; x++) {
        if (!this.wrap && (x < 0 || x >= WIDTH)) continue
        const i = y * WIDTH + ((x + WIDTH) % WIDTH)
        if (!this.mass[i]) continue
        const r2 = ((cx - x) ** 2 + (cy - y) ** 2) / (size * size)
        if (r2 >= 1) continue
        this.t[i] = Math.min(1.64, this.t[i] + (power * (1 - r2)) / this.thickness[i])
        this.active = true
      }
    }
  }
  sample(i: number) {
    return { temperature: this.t[i], paper: this.stock[i], char: this.coal[i], solid: this.mass[i] }
  }
  step(dt: number, wx: number, wz: number, emit: Loss) {
    if (!this.active) return
    this.rem += dt
    while (this.rem >= 1 / 96) {
      this.rem -= 1 / 96
      this.evolve(wx, wz, emit)
    }
  }
  private evolve(wx: number, wz: number, emit: Loss) {
    const t = this.t,
      next = this.out,
      stock = this.stock,
      coal = this.coal,
      mass = this.mass
    const bottom = this.size - WIDTH
    let highest = 0,
      peak = 0,
      total = 0
    for (let i = 0; i < this.size; i++) {
      const x = i % WIDTH
      if (mass[i] <= 0) {
        next[i] = 0
        continue
      }
      let l = x ? i - 1 : this.wrap ? i + WIDTH - 1 : i
      let r = x < WIDTH - 1 ? i + 1 : this.wrap ? i - WIDTH + 1 : i
      let up = i < bottom ? i + WIDTH : i
      let down = i >= WIDTH ? i - WIDTH : i
      if (this.edge) {
        if (!this.edge[l]) l = i
        if (!this.edge[r]) r = i
        if (!this.edge[up]) up = i
        if (!this.edge[down]) down = i
      }
      const h = t[i]
      if (h + t[l] + t[r] + t[up] + t[down] < 0.00035) {
        next[i] = 0
        continue
      }
      const tangent = this.wrap ? this.dz[x] * wx - this.dx[x] * wz : wx
      const axial = this.wrap ? 0.55 + 0.26 * (wx * this.dx[x] + wz * this.dz[x]) : wz
      const shear = 0.016 * Math.max(-3, Math.min(3, tangent))
      const pull = 0.019 * Math.max(-3, Math.min(3, axial))
      const conduction = 0.117 * (t[l] + t[r] - 2 * h) + 0.125 * (t[up] + t[down] - 2 * h)
      const advection = shear * (t[l] - t[r]) + pull * (t[down] - t[up])
      const weight = this.thickness[i]
      const f = stock[i]
      const leak = 0.011 + this.cooling + 0.0025 * Math.abs(axial) + 0.007 * (1 - f)
      let heat = Math.max(0, h + ((0.72 + 0.28 * f) * (conduction + advection)) / weight - h * leak)
      const steam = Math.min(this.water[i], 0.028 * heat)
      this.water[i] -= steam
      heat -= steam * 0.48
      const rate = cap((heat - 0.31) * 3.82)
      const incoming = 1 + 0.087 * Math.abs(tangent)
      const burn = Math.min(f, (rate * incoming * 0.032) / weight)
      const oxidation = Math.min(coal[i], 0.0078 * cap((heat - 0.18) * 2.34) * incoming)
      stock[i] -= burn
      coal[i] += burn * 0.72 - oxidation
      heat = Math.min(1.6, heat + burn * (this.layer === 'free' ? 1.93 : 2.26) + oxidation * 0.88)
      const was = mass[i]
      mass[i] = Math.min(was, stock[i] + coal[i] + (1 - stock[i]) * this.backing)
      // Brittle edges flake off the inner card as the char oxidises.
      if (this.layer === 'core' && was > 0.51 && mass[i] <= 0.51) {
        this.fragments += 0.012
        if (this.fragments >= 1) {
          this.fragments--
          emit((x + 0.5) / WIDTH, (Math.floor(i / WIDTH) + 0.5) / this.rows, heat, 1)
        }
      }
      if (mass[i] < 0.065) {
        mass[i] = 0
        this.changed = true
        this.fragments += this.layer === 'sleeve' ? 0.022 : 0.062
        if (this.fragments >= 1) {
          this.fragments--
          emit((x + 0.5) / WIDTH, (Math.floor(i / WIDTH) + 0.5) / this.rows, heat, 1)
        }
      }
      next[i] = heat
      if (heat > peak) {
        peak = heat
        highest = i
      }
      if (this.layer === 'core' && was > mass[i]) {
        const lost = (was - mass[i]) * (1 - this.loss / this.size) ** 2
        this.momentX += this.dx[x] * lost
        this.momentZ += this.dz[x] * lost
      }
      this.loss += was - mass[i]
      total += burn + oxidation
    }
    this.hot = highest
    this.peak = peak
    this.t = next
    this.out = t
    this.active = peak > 0.003 || total > 0.0001
    if ((++this.cadence % 7 === 0 || !this.active) && this.changed) {
      this.detach(emit)
      this.changed = false
    }
  }
  private detach(emit: Loss) {
    const mark = this.links,
      q = this.queue
    mark.fill(0)
    let n = 0
    const hold = (i: number) => {
      if (!mark[i] && this.mass[i] > 0) {
        q[n++] = i
        mark[i] = 1
      }
    }
    for (let i = 0; i < WIDTH; i++) hold(i)
    for (let head = 0; head < n; head++) {
      const i = q[head],
        x = i % WIDTH
      if (i >= WIDTH) hold(i - WIDTH)
      if (i < this.size - WIDTH) hold(i + WIDTH)
      if (x) hold(i - 1)
      else if (this.wrap) hold(i + WIDTH - 1)
      if (x < WIDTH - 1) hold(i + 1)
      else if (this.wrap) hold(i - WIDTH + 1)
    }
    for (let i = 0; i < this.size; i++) {
      if (!mark[i] && this.mass[i] > 0) {
        this.loss += this.mass[i]
        this.mass[i] = 0
        this.released++
        if (this.released % 13 === 1)
          emit(((i % WIDTH) + 0.5) / WIDTH, (Math.floor(i / WIDTH) + 0.5) / this.rows, this.t[i], 2)
      }
    }
  }
  write(pixels: Uint8Array, offset: number) {
    let p = 4 * WIDTH * offset
    for (let i = 0; i < this.size; i++) {
      pixels[p++] = 255 * cap(this.t[i] * 0.812)
      pixels[p++] = 255 * this.stock[i]
      pixels[p++] = 255 * this.coal[i]
      pixels[p++] = 255 * this.mass[i]
    }
  }
}

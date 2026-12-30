// An artistic cellular model, all fields dimensionless. Each cell has a
// separate inventory of three fictional stocks, dry residue and thermal
// energy. The height renderer and the light/smoke source read that same bed.
export const NX = 144,
  NZ = 104,
  N = NX * NZ,
  cell = 0.0085
export const stock = [
  {
    name: 'Ámbar',
    tint: '#eda156',
    base: [0.057, 0.039, 0.025],
    glow: [1, 0.47, 0.09],
    smoke: [0.8, 0.77, 0.71],
    spray: 470,
    haze: 2.9,
  },
  {
    name: 'Plata',
    tint: '#c6deff',
    base: [0.132, 0.156, 0.175],
    glow: [0.76, 0.86, 1],
    smoke: [0.87, 0.9, 0.95],
    spray: 910,
    haze: 1.55,
  },
  {
    name: 'Violeta',
    tint: '#bf89ea',
    base: [0.081, 0.04, 0.081],
    glow: [1, 0.32, 0.49],
    smoke: [0.65, 0.19, 0.95],
    spray: 98,
    haze: 7.54,
  },
] as const
const field = () => new Float32Array(N)
const min = Math.min,
  max = Math.max
const neighbours = [1, -1, NX, -NX, NX + 1, NX - 1, -NX + 1, -NX - 1]
export class Bed {
  readonly layers = [field(), field(), field()]
  readonly height = field()
  readonly ash = field()
  readonly heat = field()
  readonly flux = field()
  readonly grain = Float32Array.from({ length: N }, () => 0.65 + 0.68 * Math.random())
  private next = field()
  private settling = 0
  private remainder = 0
  private parity = 0
  private hot = false
  spent = 0
  removed = 0
  added = 0
  get moving() {
    return this.hot || this.settling > 0
  }
  clear() {
    for (const f of [...this.layers, this.height, this.heat, this.ash, this.flux, this.next]) f.fill(0)
    this.removed = this.added = this.spent = this.settling = this.remainder = 0
    this.hot = false
  }
  brush(x: number, z: number, r: number, amount: number, kind: number) {
    for (let b = max(2, Math.floor(z - r)); b <= min(NZ - 3, z + r); b++)
      for (let a = max(2, Math.floor(x - r)); a <= min(NX - 3, x + r); a++) {
        const d2 = ((x - a) ** 2 + (z - b) ** 2) / (r * r)
        if (d2 >= 1) continue
        const i = b * NX + a
        const w = (1 - d2) ** 2
        if (kind < 0) {
          this.removed += this.height[i]
          for (const f of this.layers) f[i] = 0
          this.height[i] = this.heat[i] = this.ash[i] = this.flux[i] = 0
        } else if (kind === 3) {
          if (this.height[i] > 0.007) {
            this.heat[i] = min(2, this.heat[i] + w * amount)
            this.hot = true
          }
        } else {
          const poured = min(max(0, 15 - this.height[i]), amount * w * this.grain[i])
          if (poured <= 0) continue
          this.layers[kind][i] += poured
          this.height[i] += poured
          this.added += poured
        }
      }
    if (kind !== 3) this.settling = 28
  }
  private slump() {
    const h = this.height,
      t = this.heat
    // Alternate sweep direction. Transport both pigment and sensible
    // energy with moving grains, conserving inventory at each transfer.
    const flip = this.parity++ % 2
    let shift = 0
    for (let k = NX * 2; k < N - NX * 2; k++) {
      const i = flip ? N - 1 - k : k
      const col = i % NX
      if (col < 2 || col >= NX - 2 || h[i] < 0.18) continue
      let low = i,
        excess = 0
      // An avalanche chooses the greatest excess over the local rest slope.
      // Compare diagonal gradients in the same metric as axial gradients.
      for (let m = 0; m < 8; m++) {
        const n = (m + i + this.parity) % 8
        const j = i + neighbours[n]
        const d = n < 4 ? 1 : Math.SQRT2
        const difference = (h[i] - h[j]) / d - 0.56 * this.grain[i] - 0.07 * this.grain[j]
        if (difference > excess) {
          low = j
          excess = difference
        }
      }
      if (excess < 0.001) continue
      const moved = excess * 0.39
      const q = moved / h[i]
      for (let lane = 0; lane <= 3; lane++) {
        const f = lane === 3 ? this.ash : this.layers[lane]
        const d = f[i] * q
        f[i] -= d
        f[low] += d
      }
      t[low] = (t[low] * h[low] + t[i] * moved) / (h[low] + moved)
      h[i] -= moved
      h[low] += moved
      shift += moved
    }
    if (shift < 0.018) this.settling = 0
    else this.settling--
  }
  private evolve(wx: number, wz: number) {
    const t = this.heat,
      h = this.height,
      ash = this.ash,
      burn = this.flux,
      next = this.next
    const [a, b, c] = this.layers
    const x = Math.tanh(wx * 0.22) * 0.039,
      z = Math.tanh(wz * 0.22) * 0.039
    let high = 0,
      lost = 0
    for (let i = NX + 1; i < N - NX - 1; i++) {
      const total = h[i]
      if (total < 0.001) {
        next[i] = burn[i] = 0
        continue
      }
      const fuel = a[i] + b[i] + c[i]
      const contact = (t[i - 1] + t[i + 1] + t[i - NX] + t[i + NX] - 4 * t[i]) * 0.148
      const drift = x * (t[i - 1] - t[i + 1]) + z * (t[i - NX] - t[i + NX])
      let energy = max(0, (t[i] + contact + drift) * 0.966)
      const exposure = min(1, max(0, (energy - 0.245) * 3.1)) * this.grain[i]
      const fraction =
        fuel > 0.0001 ? min(1, (exposure * (0.09 * a[i] + 0.246 * b[i] + 0.054 * c[i])) / (fuel * fuel)) : 0
      const consumed = fraction * fuel
      if (consumed > 0) {
        const residue = fraction * (0.125 * a[i] + 0.055 * b[i] + 0.21 * c[i])
        ash[i] += residue
        a[i] *= 1 - fraction
        b[i] *= 1 - fraction
        c[i] *= 1 - fraction
        lost += consumed - residue
        h[i] -= consumed - residue
        energy = min(2.4, energy + consumed * 4.65)
      }
      next[i] = energy < 0.001 ? 0 : energy
      burn[i] = 0.53 * burn[i] + 0.47 * consumed
      high = max(high, next[i], burn[i])
    }
    this.spent += lost
    t.set(next)
    this.hot = high > 0.001
    if (lost > 0.02) this.settling = 16
    if (!this.hot) {
      t.fill(0)
      burn.fill(0)
    }
  }
  step(dt: number, x: number, z: number) {
    this.remainder += Math.min(0.2, dt)
    while (this.remainder >= 1 / 90) {
      this.remainder -= 1 / 90
      if (this.settling > 0) this.slump()
      if (this.hot) this.evolve(x, z)
    }
  }
  sample() {
    this.clear()
    // Disconnected islands are useful for checking that contact is local.
    for (const [x, z, r, k] of [
      [30, 57, 12, 0],
      [74, 44, 10, 1],
      [114, 56, 13, 2],
    ]) {
      for (let j = 0; j < 7; j++) {
        this.brush(x + Math.sin(j * 2.7) * 3, z + Math.cos(j * 2.7) * 2, r, 3.8, k)
        for (let l = 0; l < 25; l++) {
          const a = Math.random() * Math.PI * 2
          const d = (1.08 + Math.random() ** 2 * 0.46) * r
          this.brush(x + Math.cos(a) * d, z + Math.sin(a) * d, 1 + Math.random(), 0.06 + 0.29 * Math.random(), k)
        }
        this.step(0.065, 0, 0)
      }
    }
    for (let j = 0; j < 38; j++) this.step(0.06, 0, 0)
  }
}

// Procedural sound sources. Units below are audio sample counts and mix
// coefficients, not properties of the articles. Nothing is downloaded.
const { exp, sin, PI } = Math
const TAU = 2 * PI
const between = (lo: number, hi: number) => lo + (hi - lo) * Math.random()
const noise = () => 2 * Math.random() - 1
const pole = (hz: number, rate: number) => 1 - exp((-TAU * hz) / rate)
const clip = (x: number) => x / (1 + 0.38 * Math.abs(x))
export type Flow = 'fuse' | 'motor' | 'wake' | 'whistle' | 'hiss' | 'flame' | 'air'

// Overlapping, irregular, very short events. A separate noise state and
// decay for each grain avoids the regular "zip" of a looping sample.
function flecks(out: Float32Array, sr: number, density: number, amount: number, length: number) {
  const n = out.length
  for (let j = 0; j < (density * n) / sr; j++) {
    const first = (Math.random() * n) | 0
    const span = sr * length * between(0.24, 1.8)
    const tail = exp(-5 / span),
      tone = pole(between(1500, 7900), sr)
    let a = amount * (0.17 + 0.83 * Math.random() ** 3),
      lp = 0,
      prev = 0
    for (let i = 0; i < span; i++) {
      lp += tone * (noise() - lp)
      const v = lp - 0.65 * prev
      out[(first + i) % n] += a * v
      prev = lp
      a *= tail
    }
  }
}

// Several bands of continuously excited turbulence. The supply is
// independent of the display frame rate. Transport, distance and envelope
// follow the live emitter in StreetAudio.
export function texture(ctx: BaseAudioContext, kind: Flow, id: string) {
  const motor = kind === 'motor',
    wing = kind === 'whistle',
    fuse = kind === 'fuse',
    air = kind === 'air'
  const smoke = id.startsWith('xxl-'),
    thin = ['estrellas', 'all-stars', 'sunset', 'max-gold'].includes(id)
  const buzzer = id === 'abejas' || id === 'abejitas' || id === 'ovni'
  const whistleHz: Record<string, number> = {
    'silba-skull': 3330,
    discobolo: 2420,
    vesubio: 2910,
    krakatoa: 1940,
    misiles: 3900,
    abejas: 214,
    abejitas: 328,
    ovni: 540,
  }
  const deep = id === 'moai' || id === 'teide'
  const shower = id === 'kilimanjaro' || id === 'etna' || id === 'imperial'
  const whistle = wing || (motor && ['roncador', 'carcajada'].includes(id))
  const sr = ctx.sampleRate
  const n = Math.floor(sr * (motor ? 2.45 : air ? 5.19 : 3.37))
  const cross = Math.floor(sr * 0.083)
  const result = ctx.createBuffer(1, n, sr)
  const a = new Float32Array(n + cross)
  const rumble = pole(65, sr),
    warm = pole(220, sr),
    mid = pole(860, sr),
    presence = pole(3440, sr),
    airband = pole(10900, sr)
  const flutter = pole(46, sr),
    gust = pole(6, sr),
    wander = pole(1.7, sr)
  let l = 0,
    m = 0,
    h = 0,
    f = 0,
    top = 0,
    fast = 0,
    swirl = 0,
    slow = 0
  // Moving band of jet noise. The broad peak follows the pressure
  // envelope, then falls away under the receding Doppler shift.
  let jet1 = 0,
    jet2 = 0,
    prior = 0,
    older = 0,
    alpha = 0,
    cosine = 0
  const centre = between(5300, 6150)
  let phase = between(0, TAU),
    flutterPhase = phase,
    chirp = 0,
    grain = 0
  const pitch =
    (wing ? (whistleHz[id] ?? 450) : id === 'roncador' ? 3940 : id === 'carcajada' ? 2230 : 3930) *
    between(0.94, 1.07)
  const rough = id === 'roncador' || buzzer
  const colour = between(0.86, 1.1)
  for (let i = 0; i < a.length; i++) {
    const w = noise(),
      b = noise()
    l += rumble * (w - l)
    m += warm * (w - m)
    h += mid * (w - h)
    f += presence * (w - f)
    top += airband * (w - top)
    fast += flutter * (b - fast)
    swirl += gust * (b - swirl)
    slow += wander * (b - slow)
    const low = 11 * (m - l),
      body = 5.8 * (h - m),
      rush = 3.1 * (f - h),
      sizzle = 2.1 * (top - f)
    const churn = Math.max(0.31, Math.min(1.67, 1 + fast * 3.1 + swirl * 8 + slow * 18))
    let v = 0
    if (motor) {
      // A soft granular jet brightens during the initial rush. A small
      // flutter lives on top of it. There is no impact or sub-bass onset.
      const t = i / sr
      const onset = 1 - exp(-t * 10)
      const shut = 1 / (1 + exp(20 * (t - 0.54)))
      const breath = (0.47 + onset * 0.65) * (0.49 + 0.51 * shut)
      if ((i & 31) === 0) {
        const freq = centre * (0.39 + 0.65 * onset) * (0.71 + 0.29 * shut) * (1 + swirl * 0.78 + 0.23 * fast)
        const omega = TAU * Math.min(freq / sr, 0.42)
        alpha = sin(omega) / 12
        cosine = 2 * Math.cos(omega)
      }
      const jet = (alpha * (w - older) + cosine * jet1 - (1 - alpha) * jet2) / (1 + alpha)
      older = prior
      prior = w
      jet2 = jet1
      jet1 = jet
      v =
        (low * 0.0019 + body * 0.004 + rush * 0.017 * colour + sizzle * 0.038 + (w - top) * 0.01 + jet * 0.262) *
        breath *
        churn
      if (whistle) v *= 0.61
    } else if (kind === 'wake') {
      // Soft broadband turbulence behind the moving body. No jet or
      // whistle in this layer. Relative airspeed controls its envelope.
      v = (0.008 * low + 0.026 * body + 0.034 * rush + 0.006 * sizzle) * (0.62 + 0.38 * churn)
    } else if (fuse) {
      const sputter = 0.29 + Math.min(1.6, Math.abs(fast) * 18 + Math.max(0, swirl * 21))
      v = (rush * 0.0042 + sizzle * 0.01 + (w - top) * 0.0039) * churn * sputter
    } else if (air) {
      v = (l * 0.049 + low * 0.0032 + body * 0.0021 + rush * 0.00091) * (0.77 + slow * 16)
    } else if (kind === 'hiss') {
      const heat = smoke ? 0.46 : thin ? 0.69 : 1
      v =
        ((thin ? 0.013 : 0.067) * body + 0.071 * rush + (smoke ? 0.025 : 0.063) * sizzle + 0.026 * low) *
        heat *
        churn
      if (thin) v *= 0.59 + 0.33 * Math.min(1, Math.abs(swirl) * 82)
      if (shower) v = 0.69 * v + 0.062 * sizzle * churn
      if (deep) v = (0.64 * v + 0.071 * low + 0.027 * body) * (1 + 0.26 * sin((i / sr) * 17 + slow * 30))
    } else if (wing)
      v = (buzzer ? 0.044 * body + 0.029 * rush : 0.012 * body + 0.027 * rush + 0.036 * sizzle) * churn
    else v = (0.008 * body + 0.009 * rush + 0.003 * sizzle) * churn
    if (whistle) {
      // Turbulent air excites a wandering fundamental with weaker upper
      // partials. The intermittent and spinning voices have different gates.
      const t = i / sr
      chirp += Math.max(2.6, 6.65 + 0.65 * slow * 62 + swirl * 15) / sr
      const syllable = chirp % 1
      flutterPhase += (TAU * ((wing ? 41 : rough ? 83 : 21) + swirl * 185)) / sr
      const tremor = sin(flutterPhase)
      const sweep =
        id === 'carcajada'
          ? 0.76 + 0.45 * syllable
          : wing
            ? buzzer
              ? 0.97 + 0.11 * sin(41 * t) + 0.06 * sin(17 * t)
              : id === 'misiles'
                ? 1 - (0.19 * t) / (0.47 + t) + swirl * 0.86
                : id === 'silba-skull'
                  ? 1 + 0.115 * Math.sin(t * 23) + 0.038 * sin(t * 93)
                  : 0.98 + 0.11 * sin((deep ? 9 : 17) * t) + 0.03 * sin(113 * t)
            : 1 - 0.18 * (1 - exp(-3.65 * t)) - 0.04 * t
      const hz = pitch * sweep * (1 + 0.79 * slow + 0.19 * swirl + fast * 0.051 + (rough ? 0.041 : 0.012) * tremor)
      phase += (TAU * hz) / sr
      const gate = id === 'carcajada' ? Math.max(0.06, sin(PI * syllable) ** 2) : 1
      const tone =
        sin(phase) +
        ((buzzer ? 0.68 : 0.2) + fast * 0.7) * sin(2 * phase + 0.61) +
        (buzzer ? 0.42 : 0.088) * sin(3 * phase + 1.79) +
        (buzzer ? 0.22 * sin(5 * phase) * tremor : 0)
      grain += 0.12 * (b - grain)
      v +=
        gate *
        (wing ? (id === 'misiles' ? 0.074 : buzzer ? 0.085 : 0.103) : rough ? 0.054 : 0.053) *
        (0.8 + tremor * (rough ? 0.29 : 0.09) + grain * 0.37) *
        tone
    }
    a[i] = clip(v)
  }
  if (fuse) flecks(a, sr, between(87, 127), 0.145, 0.0056)
  if (motor) flecks(a, sr, 279, 0.056, 0.0037)
  if (kind === 'hiss' && !smoke) {
    const density = id === 'max-gold' ? 257 : id === 'all-stars' ? 138 : thin ? 193 : shower ? 412 : deep ? 36 : 89
    flecks(a, sr, density, shower ? 0.126 : thin ? 0.245 : 0.19, thin ? 0.006 : deep ? 0.045 : 0.012)
  }
  const output = result.getChannelData(0)
  output.set(a.subarray(0, n))
  if (!motor)
    for (let i = 0; i < cross; i++) {
      const k = i / cross
      output[i] = a[i] * Math.sqrt(k) + a[n + i] * Math.sqrt(1 - k)
    }
  return result
}

// Aerial reports, dry paper snaps and individual cake tubes have separate
// transients and very different spectral decay. Build a single waveform per
// event so even dense strings do not schedule dozens of nodes per report.
export function report(ctx: BaseAudioContext, event: string, level: number, id: string) {
  const sky = event === 'boom',
    tube = event === 'launch'
  const compact = !sky && !tube && (level < 0.535 || id === 'chen-chins')
  const sr = ctx.sampleRate
  if (sky && id === 'volador') {
    const burst = ctx.createBuffer(1, Math.floor(sr * 0.53), sr)
    flecks(burst.getChannelData(0), sr, 145, 0.65, 0.023)
    return burst
  }
  const heavy = ['trueno-rojo', 'thunder', 'falcon', 'bomba-triple'].includes(id)
  const weight: Record<string, number> = {
    falcon: 0.91,
    'bomba-triple': 1.26,
    'mini-trueno': 0.6,
    'candela-trueno': 0.8,
    'silba-skull': 0.74,
    demolition: 1.32,
    nagasaki: 1.05,
    ragnarok: 1.51,
    misiles: 0.61,
    'traca-30': 0.94,
    'traca-50': 1.07,
    unicorn: 0.85,
    'space-x': 1.12,
  }
  const finalPop = (id.startsWith('traca-') || id.startsWith('luz-')) && level > 0.61
  const light = sky && !heavy
  const scale = between(0.81, 1.18) * (weight[id] ?? (heavy ? 1.19 : 1)) * (finalPop ? 1.32 : 1)
  const seconds = (light ? 0.58 : sky ? 0.95 : tube ? 0.18 : compact ? 0.125 : 0.33) * scale
  const result = ctx.createBuffer(1, Math.ceil(sr * seconds), sr)
  const out = result.getChannelData(0)
  const body = pole((light ? 430 : sky ? 286 : tube ? 345 : compact ? 1250 : 815) / scale, sr)
  const bass = pole((light ? 129 : sky ? 87 : tube ? 122 : compact ? 270 : 170) / scale, sr)
  const edge = pole((light ? 6900 : sky ? 4900 : tube ? 1540 : compact ? 11400 : 7500) / scale, sr)
  const dc = pole(light ? 79 : sky ? 45 : 56, sr)
  let bottom = 0,
    center = 0,
    bright = 0,
    avg = 0
  const peak = sky ? 3.05 : tube ? 0.45 : compact ? 2.54 : 2.08
  const air = light ? 0.96 : sky ? 0.82 : tube ? 0.14 : compact ? 1.04 : 0.96
  const colour = between(0.82, 1.22)
  const topTime = (light ? 0.009 : sky ? 0.015 : tube ? 0.012 : compact ? 0.009 : 0.009) * scale
  const bodyTime = (light ? 0.019 : sky ? 0.041 : tube ? 0.034 : compact ? 0.023 : 0.023) * scale
  const bassTime = seconds * (light ? 0.104 : sky ? 0.121 : compact ? 0.26 : 0.14)
  const fadeA = exp(-1 / (sr * topTime)),
    fadeB = exp(-1 / (sr * bodyTime)),
    fadeC = exp(-1 / (sr * bassTime))
  let a = 1,
    b = 1,
    c = 1
  const width = (light ? 0.00055 : sky ? 0.00097 : tube ? 0.0018 : compact ? 0.000205 : 0.00024) * scale * sr
  for (let i = 0; i < out.length; i++) {
    const w = noise()
    bottom += bass * (w - bottom)
    center += body * (w - center)
    bright += edge * (w - bright)
    const x = i / width
    const snap = x < 13 ? (1 - x) * exp(-x) * Math.min(1, 18 * x) : 0
    const rumble = (light ? 2.75 : sky ? 3.05 : tube ? 0.96 : compact ? 1.36 : 1.43) * bottom
    const roar = (light ? 3.88 : sky ? 3.28 : tube ? 0.93 : compact ? 1.49 : 1.5) * (center - bottom)
    const crack = (bright - center) * air * colour
    // Distinct short positive and negative lobes, followed by turbulent
    // decay. The low end does not sweep through a musical pitch.
    const v = peak * snap + a * crack + b * roar + c * rumble
    avg += dc * (v - avg)
    out[i] = clip(v - avg)
    a *= fadeA
    b *= fadeB
    c *= fadeC
  }
  if (id === 'demolition' || id === 'ragnarok' || finalPop) {
    // Paper rips and small reflected arrivals around a sharp close report.
    flecks(out.subarray(Math.floor(0.006 * sr), Math.floor(0.063 * sr)), sr, 156, 0.21, 0.019)
  }
  if (sky) {
    // Sporadic sub-arrivals in the opening, with different brightness
    // and spacing. The street reflections are applied to the result once.
    for (let j = 0; j < (heavy ? 6 : 14); j++) {
      const at = Math.floor(sr * between(0.001, 0.043) * scale)
      const span = Math.floor(sr * between(0.009, 0.058))
      const decay = exp(-6 / span),
        k = pole(between(180, 2800), sr)
      let level = between(0.1, 0.42),
        f = 0
      for (let i = 0; i < span && at + i < out.length; i++) {
        f += k * (noise() - f)
        out[at + i] += f * level
        level *= decay
      }
    }
  }
  return result
}

// Each fractured tip is one spatial source. Its smaller neighbours form
// a short irregular cluster, with individual attacks and cooling rates.
export function crackle(ctx: BaseAudioContext, id: string) {
  const fine = id === 'color-show' || id === 'volador' || id === 'fantasy'
  const wide = id === 'roncador' || id === 'atlantis' || id === 'acropolis'
  const sr = ctx.sampleRate
  const n = Math.floor(between(3, wide ? 14 : fine ? 6 : 9))
  const result = ctx.createBuffer(1, Math.ceil(sr * (wide ? 0.215 : 0.132)), sr)
  const out = result.getChannelData(0)
  for (let i = 0; i < n; i++) {
    const at = i ? Math.floor(sr * between(0.002, wide ? 0.168 : 0.092)) : 0
    const width = sr * between(0.000054, fine ? 0.000118 : 0.00028)
    const damp = pole(between(2800, 10600), sr)
    const dark = pole(fine ? 2170 : 978, sr)
    const decay = exp(-1 / (sr * between(0.0016, 0.0063)))
    let m = (i ? 0.85 : 1.15) * between(0.22, 0.74),
      lp = 0,
      base = 0
    for (let k = 0; k < 0.038 * sr && at + k < out.length; k++) {
      const u = k / width
      lp += damp * (noise() - lp)
      base += dark * (lp - base)
      out[at + k] += m * (lp - base + (u < 12 ? 2 * (1 - u) * exp(-u) : 0))
      m *= decay
    }
  }
  return result
}

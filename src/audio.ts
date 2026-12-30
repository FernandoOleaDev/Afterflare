import type { PerspectiveCamera, Vector3 } from 'three'

const range = (a: number, b: number) => a + Math.random() * (b - a)

const propagation = 343
const clamp = (x: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, x))

// The direct and first reflected paths are rebuilt for each source below.
// The shared convolution models only the later, diffuse field. Its left
// and right channels decorrelate progressively behind the first echoes.
function street(ctx: BaseAudioContext) {
  const hz = ctx.sampleRate,
    ir = ctx.createBuffer(2, Math.floor(hz * 2.45), hz)
  for (let side = 0; side < 2; side++) {
    const out = ir.getChannelData(side)
    let low = 0,
      middle = 0
    for (let i = 0; i < out.length; i++) {
      const t = i / hz
      low += (range(-1, 1) - low) * 0.065
      middle += (range(-1, 1) - middle) * 0.3
      if (t > 0.062) {
        const build = 1 - Math.exp(-(t - 0.062) * 28)
        out[i] = build * (low * 0.085 * Math.exp(-t * 2.9) + middle * 0.038 * Math.exp(-t * 5.2))
      }
    }
    for (const [t, vol] of [
      [0.128, 0.26],
      [0.21, 0.22],
      [0.36, 0.15],
      [0.59, 0.094],
      [0.84, 0.045],
    ]) {
      const idx = Math.round((t * range(0.89, 1.1) + side * 0.003) * hz)
      for (let j = 0; j < 480; j++) out[idx + j] += vol * Math.exp(-j / 90) * (j === 0 ? 1 : range(-0.17, 0.17))
    }
  }
  return ir
}

export class StreetAudio {
  private ctx?: AudioContext
  private noise!: AudioBuffer
  private master!: GainNode
  private dry!: GainNode
  private returns!: ConvolverNode
  private level = 0.65
  private speed = 1
  private paused = false
  transport(speed: number, paused: boolean) {
    this.speed = speed
    if (this.paused !== paused) {
      this.paused = paused
      this.visibility(document.hidden)
    }
  }
  private lastTick = -1
  private wing?: { distance: number; time: number }
  private voices = new Set<AudioScheduledSourceNode>()
  muted = false

  private listener?: PerspectiveCamera
  setListener(eye: PerspectiveCamera) {
    this.listener = eye
  }

  recording() {
    this.start()
    if (!this.ctx) return
    const tap = this.ctx.createMediaStreamDestination()
    this.master.connect(tap)
    return { track: tap.stream.getAudioTracks()[0], disconnect: () => this.master.disconnect(tap) }
  }

  start() {
    if (this.muted || !window.AudioContext) return
    if (!this.ctx) {
      const ctx = (this.ctx = new AudioContext({ latencyHint: 'interactive' }))
      this.noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate)
      const channel = this.noise.getChannelData(0)
      for (let i = 0; i < channel.length; i++) channel[i] = range(-1, 1)
      this.master = ctx.createGain()
      this.master.gain.value = this.level
      this.dry = ctx.createGain()
      const guard = ctx.createDynamicsCompressor()
      guard.threshold.value = -13
      guard.knee.value = 6
      guard.ratio.value = 9
      guard.attack.value = 0.002
      guard.release.value = 0.3
      this.dry.connect(guard).connect(this.master).connect(ctx.destination)
      this.returns = ctx.createConvolver()
      this.returns.normalize = false
      this.returns.buffer = street(ctx)
      const rolloff = ctx.createBiquadFilter()
      rolloff.frequency.value = 3600
      this.returns.connect(rolloff).connect(this.dry)
    }
    if (!this.paused && this.ctx.state !== 'running') void this.ctx.resume()
  }

  toggle() {
    this.muted = !this.muted
    if (!this.muted) this.start()
    this.setVolume(this.level)
  }

  setVolume(level: number) {
    this.level = level
    if (this.ctx) this.master.gain.setTargetAtTime(this.muted ? 0 : this.level, this.ctx.currentTime, 0.015)
  }

  visibility(hidden: boolean) {
    if (hidden || this.paused) void this.ctx?.suspend()
    else if (!this.muted) void this.ctx?.resume()
  }

  stop() {
    if (!this.ctx) return
    const t = this.ctx.currentTime
    this.dry.gain.cancelScheduledValues(t)
    this.dry.gain.setTargetAtTime(0, t, 0.007)
    for (const voice of this.voices) voice.stop(t + 0.03)
    this.voices.clear()
    this.wing = undefined
    this.lastTick = -1
    this.dry.gain.setTargetAtTime(1, t + 0.04, 0.018)
  }

  private track<T extends AudioScheduledSourceNode>(node: T) {
    this.voices.add(node)
    node.onended = () => this.voices.delete(node)
    return node
  }

  play(event: string, position: Vector3, intensity = 1, after = 0) {
    const ctx = this.ctx
    if (!ctx || this.paused || this.muted || !intensity) return
    const eye = this.listener
    const ox = eye?.position.x ?? 0,
      oy = eye?.position.y ?? 1.65,
      oz = eye?.position.z ?? 0
    const dx = position.x - ox,
      dy = position.y - oy,
      dz = position.z - oz
    const axes = eye?.matrixWorld.elements
    const distance = Math.hypot(dx, dy, dz)
    const emitted = ctx.currentTime + after + 0.004
    const speed = propagation * this.speed
    const t = emitted + distance / speed
    if (event === 'crackle') {
      if (Math.abs(t - this.lastTick) < 0.012) return
      this.lastTick = t
    }
    const report = event === 'bang' || event === 'boom'
    const moving = event === 'whistle'
    const directional = report || moving || event === 'launch' || event === 'scream' || event === 'laugh'
    const gain = ctx.createGain()
    gain.gain.value = (intensity * range(0.92, 1.065)) / (1 + distance * 0.024)
    const bearing = (x: number, y: number, z: number) => {
      const right = axes ? x * axes[0] + y * axes[1] + z * axes[2] : x
      return clamp((1.38 * right) / Math.max(0.26, Math.hypot(x, y, z)), -0.98, 0.98)
    }
    const behind = clamp(
      (axes ? dx * axes[8] + dy * axes[9] + dz * axes[10] : dz) / Math.max(0.26, distance),
      0,
      1,
    )
    const pan = ctx.createStereoPanner()
    const balance = (pan.pan.value = bearing(dx, dy, dz))
    const air = ctx.createBiquadFilter()
    air.type = 'lowpass'
    air.Q.value = -2.4
    air.frequency.value = 18300 / (1 + distance * 0.035 + behind * 1.35)
    gain.connect(air).connect(pan)
    if (directional && Math.abs(balance) > 0.065) {
      // Head shadow and extra travel to the far ear. Only the direct
      // source gets the short interaural delay; reflections pan separately.
      const split = ctx.createChannelSplitter(2),
        join = ctx.createChannelMerger(2)
      const far = balance > 0 ? 0 : 1
      const around = ctx.createDelay(0.002)
      around.delayTime.value = Math.abs(balance) * 0.00057
      const shade = ctx.createBiquadFilter()
      shade.frequency.value = 16500 - 10100 * Math.abs(balance)
      pan.connect(split)
      split.connect(join, 1 - far, 1 - far)
      split.connect(around, far).connect(shade).connect(join, 0, far)
      join.connect(this.dry)
    } else pan.connect(this.dry)

    const echoes = ctx.createGain()
    echoes.gain.value = 0.18 + Math.min(0.36, distance * 0.0084)
    pan.connect(echoes).connect(this.returns)
    if (directional) {
      // A single synthesised waveform feeds every image source. Reflections
      // inherit the exact transient and cannot precede the direct wave.
      const reflect = (x: number, y: number, z: number, level: number, cutoff: number) => {
        const travel =
          Math.hypot(x - ox, y - oy, z - oz) + Math.hypot(x - position.x, y - position.y, z - position.z)
        const extra = Math.max(0, travel - distance) / speed
        if (extra > 1.3) return
        const lag = ctx.createDelay(extra + 0.005),
          surface = ctx.createBiquadFilter()
        lag.delayTime.value = extra
        surface.type = 'lowpass'
        surface.Q.value = -2
        surface.frequency.value = cutoff / (1 + travel * 0.016)
        const amplitude = ctx.createGain()
        amplitude.gain.value = (level * (1 + distance * 0.105)) / (1 + travel * 0.105)
        const image = ctx.createStereoPanner()
        image.pan.value = bearing(x - ox, y - oy, z - oz)
        gain.connect(lag).connect(surface).connect(amplitude).connect(image).connect(this.dry)
      }
      // Mirror the emitter about the finite façades along the avenue. If
      // the specular ray passes above the roof, keep a weaker, darker edge
      // return at the eaves instead of extending an invisible wall upward.
      for (const side of [-1, 1]) {
        const wall = side * 9.9
        if (side * position.x >= 9.9 || side * ox >= 9.9) continue
        const fraction = (wall - ox) / (2 * wall - position.x - ox)
        const y = oy + fraction * dy,
          z = oz + fraction * dz
        if (z < -60 || z > 48) continue
        const eaves = 9.6 + 1.23 * Math.sin(0.63 * z + side * 2)
        const edge = 1 / (1 + Math.max(0, y - eaves) * 0.145)
        reflect(wall, Math.min(y, eaves), z, (report ? 0.44 : 0.27) * edge, 1850 + 4700 * edge)
      }
      if (report) {
        // The hard road adds a short comb, most audible from low viewpoints.
        const fraction = oy / Math.max(0.01, oy + position.y)
        reflect(ox + fraction * dx, 0, oz + fraction * dz, 0.18, 4600)
        // The far end of the street returns a late, narrow slap.
        const end = -60
        if (oz > end && position.z > end) {
          const k = (end - oz) / (2 * end - position.z - oz)
          reflect(clamp(ox + k * dx, -8, 8), Math.min(13, oy + k * dy), end, 0.235, 3200)
        }
      }
    }
    let shift = 1
    if (moving) {
      if (this.wing) {
        const dt = (emitted - this.wing.time) * this.speed
        if (dt > 0.09 && dt < 0.75) {
          const radial = (distance - this.wing.distance) / dt
          shift = propagation / (propagation + clamp(radial, -32, 32))
        }
      }
      this.wing = { distance, time: emitted }
    }
    const pitch = Math.sqrt(this.speed)
    const rate = (moving ? range(0.98, 1.02) : range(0.88, 1.12)) * pitch * shift
    const stretch = event === 'fuse' || event === 'hiss' || event === 'flame' ? 1 / this.speed : 1 / pitch
    const envelope = (start: number, attack: number, duration: number, amp: number) => {
      const g = ctx.createGain()
      g.gain.setValueAtTime(0, start)
      g.gain.linearRampToValueAtTime(amp, start + attack)
      if (event === 'hiss' && duration > 0.5 * stretch) {
        g.gain.linearRampToValueAtTime(amp * 0.93, start + 0.4 * stretch)
        g.gain.linearRampToValueAtTime(0, start + 0.4 * stretch + attack)
      } else g.gain.exponentialRampToValueAtTime(0.00005, start + duration)
      g.connect(gain)
      return g
    }
    const noise = (
      start: number,
      sec: number,
      amp: number,
      hz: number,
      end: number,
      attack = 0.0008,
      type: BiquadFilterType = 'lowpass',
      q = 0.7,
    ) => {
      const buf = this.track(ctx.createBufferSource()),
        filter = ctx.createBiquadFilter()
      const sourceDuration = sec
      buf.buffer = this.noise
      buf.playbackRate.value = 1 / stretch
      sec *= stretch
      attack *= stretch
      filter.type = type
      filter.Q.value = q
      filter.frequency.setValueAtTime(hz * rate, start)
      filter.frequency.exponentialRampToValueAtTime(end * rate, start + sec)
      buf.connect(filter).connect(envelope(start, attack, sec, amp))
      buf.start(start, range(0, Math.max(0, 2.95 - sourceDuration)), sourceDuration)
    }
    const tone = (start: number, sec: number, amp: number, from: number, to: number) => {
      const osc = this.track(ctx.createOscillator())
      sec *= stretch
      osc.frequency.setValueAtTime(from * rate, start)
      osc.frequency.exponentialRampToValueAtTime(to * rate, start + sec)
      osc.connect(envelope(start, 0.002, sec, amp))
      osc.start(start)
      osc.stop(start + sec)
    }
    const crackles = (at: number, n: number, span: number, vol: number) => {
      for (let i = 0; i < n; i++) {
        const tt = at + range(0, span * stretch)
        noise(tt, range(0.016, 0.09), vol * range(0.26, 1), range(3000, 11900), 580)
      }
    }
    if (event === 'click') {
      noise(t, 0.022, 0.49, 8100, 4100)
      noise(t + 0.034, 0.045, 0.36, 4700, 870)
      tone(t + 0.036, 0.031, 0.042, 2450, 820)
    } else if (event === 'flame') {
      noise(t, 0.21, 0.045, 3250, 1810, 0.024, 'bandpass')
    } else if (event === 'boom' || event === 'bang') {
      const sky = event === 'boom'
      const sharp = !sky && intensity < 0.61
      const decay = (sky ? 1.47 : sharp ? 0.38 : 0.76) * range(0.84, 1.18)
      const brightness = 1 / (1 + distance * 0.0105)
      const body = (sharp ? 1.34 : sky ? 0.84 : 1) * range(0.88, 1.12)
      // A short asymmetric click with a negative lobe makes the first
      // pressure transient distinct from the slower turbulent rumble.
      const samples = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.018), ctx.sampleRate)
      const pulse = samples.getChannelData(0)
      const width = (ctx.sampleRate * range(0.00016, 0.00043)) / (body * brightness)
      for (let i = 0; i < pulse.length; i++) {
        const s = i / width
        pulse[i] = (1 - s) * Math.exp(-s) * (1 - Math.exp(-s * 19))
      }
      const snap = this.track(ctx.createBufferSource())
      snap.buffer = samples
      snap.playbackRate.value = pitch
      snap.connect(gain)
      snap.start(t)
      noise(t, sky ? 0.13 : sharp ? 0.037 : 0.067, sky ? 1.13 : 0.92, 14500, 850, 0.00026 + distance * 0.000024)
      noise(t + 0.002, decay * 0.38, 2.13, 1580 * body, 190, 0.0014)
      tone(t + 0.001, decay * 0.31, sky ? 0.51 : 0.32, 133 * body, 72 * body)
      noise(t + 0.012, decay, 3.54, 341 * body, 65, 0.012)
      noise(t + 0.003, decay * 0.83, sky ? 2.45 : 1.55, 104 * body, 46, 0.021)
      if (!sky) noise(t, sharp ? 0.027 : 0.042, 0.78, 8400, 2230, 0.00013, 'highpass')
      // The late tail has separate, slightly detuned bands. Short snaps
      // leave room for their neighbours rather than blurring a whole chain.
      for (let i = 0; i < (sharp ? 2 : sky ? 6 : 4); i++) {
        const centre = range(270, 1610) * body
        noise(
          t + range(0.017, 0.19) * decay * stretch,
          decay * 0.4,
          range(0.29, 0.64),
          centre,
          centre * 0.32,
          0.002,
          'bandpass',
          range(0.7, 1.84),
        )
      }
    } else if (event === 'paper') {
      const crumple = range(1600, 3700)
      noise(t, 0.036, 0.2, crumple, 760, 0.001, 'bandpass', 0.72)
      noise(t + range(0.002, 0.011), 0.084, 0.11, 8200, 2200, 0.003, 'highpass')
      noise(t + 0.014, 0.049, 0.12, 2100, 450, 0.002, 'bandpass')
    } else if (event === 'tap') {
      noise(t, 0.056, 0.26, 4300, 800)
      tone(t, 0.045, 0.081, 570, 235)
    } else if (event === 'launch') {
      noise(t, 0.2, 1.22, 2800, 160)
      tone(t, 0.2, 0.34, 220, 70)
      noise(t + 0.02, 0.92, 0.62, 800, 5500, 0.1, 'bandpass')
      noise(t + 0.01, 1.1, 0.5, 460, 1600, 0.14)
      crackles(t, 10, 0.53, 0.1)
    } else if (event === 'crackle') {
      noise(t, 0.087, 0.58, 9600, 840)
      crackles(t, 5, 0.155, 0.38)
    } else if (event === 'fuse') {
      noise(t, 0.49, 0.21, 5200, 2200, 0.15, 'highpass')
      crackles(t, 18, 0.4, 0.13)
    } else if (event === 'hiss') {
      noise(t, 0.72, 0.138, 5200, 7900, 0.17, 'bandpass')
      noise(t, 0.75, 0.26, 1300, 620, 0.17)
      crackles(t, 21, 0.41, 0.13)
    } else if (event === 'scream' || event === 'whistle' || event === 'laugh') {
      const spinning = event === 'whistle'
      const sec = (spinning ? 0.51 : 1.69) * stretch
      const osc = this.track(ctx.createOscillator()),
        vol = ctx.createGain()
      const frequency = spinning ? 480 : 1700
      const tremolo = range(17, 29)
      for (let i = 0; i <= 100; i++) {
        const r = i / 100,
          phase = r * sec * tremolo
        const base = spinning ? 1 + 0.08 * Math.sin(phase * 6.28) : 1 + 0.35 * Math.sin(r * 3.9)
        const cycle = (r * 6.4) % 1
        const contour = event === 'laugh' ? 0.86 + 0.35 * cycle : 1
        const gate = event === 'laugh' ? Math.sin(cycle * Math.PI) ** 2 : 1
        osc.frequency.linearRampToValueAtTime(frequency * base * rate * range(0.98, 1.02) * contour, t + r * sec)
        vol.gain.linearRampToValueAtTime(
          gate * (spinning ? 0.058 : 0.048) * Math.sin(Math.PI * r) ** 0.5 * (0.7 + 0.3 * Math.cos(phase * 6.28)),
          t + r * sec,
        )
      }
      osc.connect(vol).connect(gain)
      osc.start(t)
      osc.stop(t + sec)
      noise(t, sec / stretch, 0.108, frequency, 2100, (sec / stretch) * 0.42, 'bandpass', 1.8)
    }
  }
}

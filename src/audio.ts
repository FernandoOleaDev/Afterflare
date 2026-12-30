import type { PerspectiveCamera, Vector3 } from 'three'

const range = (a: number, b: number) => a + Math.random() * (b - a)

// A short outdoor impulse. Irregular early returns from the walls, followed by
// two decorrelated, increasingly muffled tails. Calculated once per context.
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
      if (t > 0.062) out[i] = low * 0.086 * Math.exp(-t * 2.9) + middle * 0.024 * Math.exp(-t * 5.2)
    }
    for (const [t, vol] of [
      [0.032, 0.47],
      [0.071, 0.39],
      [0.128, 0.33],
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
    const dx = position.x - (eye?.position.x ?? 0),
      dy = position.y - (eye?.position.y ?? 1.65),
      dz = position.z - (eye?.position.z ?? 0)
    const right = eye?.matrixWorld.elements
    const lateral = right ? dx * right[0] + dy * right[1] + dz * right[2] : dx
    const distance = Math.hypot(dx, dy, dz)
    const t = ctx.currentTime + after + 0.004 + distance / 343
    if (event === 'crackle') {
      if (t - this.lastTick < 0.012) return
      this.lastTick = t
    }
    const pan = ctx.createStereoPanner()
    pan.pan.value = Math.max(-1, Math.min(1, (1.6 * lateral) / Math.max(1, distance)))
    const gain = ctx.createGain()
    gain.gain.value = (intensity * range(0.9, 1.07)) / (1 + distance * 0.023)
    const air = ctx.createBiquadFilter()
    air.type = 'lowpass'
    air.frequency.value = 17800 / (1 + distance * 0.029)
    const echoes = ctx.createGain()
    echoes.gain.value = 0.26 + Math.min(0.38, distance * 0.013)
    gain.connect(air).connect(pan).connect(this.dry)
    pan.connect(echoes).connect(this.returns)
    const pitch = Math.sqrt(this.speed)
    const rate = range(0.88, 1.12) * pitch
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
      const far = event === 'boom'
      // The leading snap, resonant low impact and turbulent tail have different
      // envelopes. The tail lasts longer over the rooftops than on the ground.
      noise(t, far ? 0.115 : 0.064, far ? 1.32 : 1.04, 14500, 850)
      noise(t + 0.004, far ? 0.57 : 0.27, 2.6, 1550, 160, 0.0015)
      tone(t + 0.001, far ? 0.64 : 0.29, 0.65, far ? 103 : 163, 37)
      noise(t + 0.018, far ? 1.65 : 0.8, 3.65, 310, 65, 0.016)
      noise(t + 0.002, far ? 1.65 : 0.36, 1.82, 94, 46, 0.024)
      if (!far) noise(t, 0.041, 0.88, 8100, 2250, 0.0001, 'highpass')
      for (let i = 0; i < 4; i++) noise(t + range(0.025, 0.16), 0.26, 0.45, range(390, 1900), 97)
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
      const sec = (spinning ? 0.53 : 1.09) * stretch
      const osc = this.track(ctx.createOscillator()),
        vol = ctx.createGain()
      const frequency = spinning ? 480 : 1700
      const tremolo = range(19, 31)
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

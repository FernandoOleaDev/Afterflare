import type { PerspectiveCamera, Vector3 } from 'three'
import { report as renderReport, crackle, texture, type Flow } from './acoustics/textures'
import { AirPath, Wavefronts, type Site, type Signal } from './acoustics/propagation'
type Stream = {
  source: AudioBufferSourceNode
  gain: GainNode
  pan: StereoPannerNode
  air: BiquadFilterNode
  send: GainNode
  first: number
  time: number
  last: number
  travel: number
  base: number
  shift: number
  until: number
}

const offlineOrigin = { x: 0, y: 1.65, z: 0 }
const range = (a: number, b: number) => a + Math.random() * (b - a)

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
        out[i] = build * (low * 0.039 * Math.exp(-t * 2.8) + middle * 0.023 * Math.exp(-t * 4.25))
      }
    }
    for (const [t, vol] of [
      [0.087, 0.24],
      [0.136, 0.197],
      [0.21, 0.225],
      [0.269, 0.171],
      [0.375, 0.174],
      [0.421, 0.117],
      [0.592, 0.13],
      [0.694, 0.079],
      [0.84, 0.065],
      [1.046, 0.043],
    ]) {
      const idx = Math.round((t * range(0.82, 1.18) + side * 0.004) * hz)
      // A late return scatters across façades, railings and recesses.
      // Widen each cluster with distance instead of repeating a dry click.
      const spread = hz * (0.026 + 0.072 * t)
      let scatter = 0
      const scale = (vol * 3.08) / Math.sqrt(spread)
      for (let j = 0; j < spread * 4; j++) {
        scatter += 0.23 * (range(-1, 1) - scatter)
        out[idx + j] += scale * scatter * Math.exp(-j / spread)
      }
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
  readonly air = new AirPath()
  private waves = new Wavefronts()
  onSource?: (p: Site, event: string) => void
  onPresentation?: () => { delay: number }
  onReport?: (metres: number, seconds: number, name: string) => void
  get inTransit() {
    return this.waves.active
  }
  private speed = 1
  private paused = false
  transport(speed: number, paused: boolean) {
    if (this.ctx) this.waves.clock(this.ctx.currentTime, paused ? 0 : speed)
    this.speed = speed
    if (this.paused !== paused) {
      this.paused = paused
      this.visibility(document.hidden)
    }
  }
  private dirty = false
  private lastTick = -1
  private streams = new Map<string, Stream>()
  private buffers = new Map<string, AudioBuffer>()
  private guard!: DynamicsCompressorNode
  private response!: AudioBuffer
  private voices = new Set<AudioScheduledSourceNode>()
  muted = false

  private captures = 0
  private opusTaps = 0
  private leadTime = 0
  private listener?: PerspectiveCamera
  setListener(eye: PerspectiveCamera) {
    this.listener = eye
  }

  recording(opus = false) {
    this.start()
    if (!this.ctx) return
    const tap = this.ctx.createMediaStreamDestination()
    this.master.connect(tap)
    this.captures++
    if (opus) this.opusTaps++
    return {
      track: tap.stream.getAudioTracks()[0],
      disconnect: () => {
        this.captures--
        if (opus) this.opusTaps--
        this.master.disconnect(tap)
      },
    }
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
      const guard = (this.guard = ctx.createDynamicsCompressor())
      guard.threshold.value = -10
      guard.knee.value = 6
      guard.ratio.value = 9
      guard.attack.value = 0.002
      guard.release.value = 0.159
      guard.connect(this.master).connect(ctx.destination)
      this.response = street(ctx)
      this.stage(ctx)
    }
    if (!this.paused && this.ctx.state !== 'running') void this.ctx.resume()
  }

  private stage(ctx: AudioContext) {
    this.dry = ctx.createGain()
    this.dry.connect(this.guard)
    this.returns = ctx.createConvolver()
    this.returns.normalize = false
    this.returns.buffer = this.response
    const rolloff = ctx.createBiquadFilter()
    rolloff.frequency.value = 2120
    const room = ctx.createBiquadFilter()
    room.type = 'highpass'
    room.frequency.value = 99
    room.Q.value = -3
    this.returns.connect(room).connect(rolloff).connect(this.dry)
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
    this.waves.clear()
    if (!this.ctx || !this.dirty) return
    this.dirty = false
    const t = this.ctx.currentTime
    this.dry.gain.cancelScheduledValues(t)
    this.dry.gain.setTargetAtTime(0, t, 0.007)
    for (const voice of this.voices) voice.stop(t + 0.03)
    this.voices.clear()
    this.streams.clear()
    this.lastTick = -1
    // Pending façade delays must never arrive in the next shot. Retire
    // the whole old bus (including the late tail) after its short fade.
    const old = this.dry,
      oldRoom = this.returns
    this.stage(this.ctx)
    setTimeout(() => {
      old.disconnect()
      oldRoom.disconnect()
    }, 65)
  }

  private track<T extends AudioScheduledSourceNode>(node: T) {
    this.voices.add(node)
    node.onended = () => this.voices.delete(node)
    return node
  }

  // One sustained voice per moving source. Updating its gain, air filter
  // and playback rate cannot restart the attack or cut a hole in a flight.
  // Expiry is scheduled on the audio clock and renewed by the simulation.
  private follow(
    kind: Flow,
    id: string,
    tag: number,
    emitted: number,
    arrival: number,
    distance: number,
    balance: number,
    behind: number,
    level: number,
    travel = 0,
  ) {
    const ctx = this.ctx!
    const motor = kind === 'motor',
      wing = kind === 'whistle',
      fire = kind === 'flame',
      wick = kind === 'fuse',
      air = kind === 'air'
    const key = kind + '#' + tag
    const sample = kind + ':' + (motor || wing || kind === 'hiss' ? id : '')
    const speed = this.speed
    let voice = this.streams.get(key)
    if (!voice || arrival >= voice.until) {
      const source = this.track(ctx.createBufferSource())
      let buffer = this.buffers.get(sample)
      if (!buffer) {
        buffer = texture(ctx, kind, id)
        // Bounded even when switching between custom designs.
        if (this.buffers.size >= 16) this.buffers.delete(this.buffers.keys().next().value!)
        this.buffers.set(sample, buffer)
      }
      source.buffer = buffer
      source.loop = true
      const gain = ctx.createGain(),
        pan = ctx.createStereoPanner(),
        filter = ctx.createBiquadFilter(),
        send = ctx.createGain()
      filter.Q.value = -2
      gain.gain.value = 0
      pan.pan.value = balance
      source.connect(filter).connect(gain).connect(pan).connect(this.dry)
      pan.connect(send).connect(this.returns)
      send.gain.value = 0
      const base = wing && id === 'misiles' ? range(0.79, 1.22) : range(0.965, 1.045)
      source.playbackRate.value = base * Math.sqrt(speed)
      const start = Math.max(ctx.currentTime + 0.002, arrival)
      source.start(start, motor ? 0 : Math.random() * buffer.duration)
      voice = {
        source,
        gain,
        pan,
        air: filter,
        send,
        first: emitted,
        time: emitted,
        last: start,
        travel,
        base,
        shift: 1,
        until: start,
      }
      this.streams.set(key, voice)
      source.onended = () => {
        this.voices.delete(source)
        if (this.streams.get(key)?.source === source) this.streams.delete(key)
      }
    }
    const v = voice
    // Successive emissions arrive closer together on approach. Derive
    // Doppler from the actual travel times, including camera motion and
    // wind. Exclude discontinuities when switching between views.
    const elapsed = emitted - v.time
    if ((motor || wing || kind === 'wake') && elapsed > 0.008 && elapsed < 0.66) {
      const rate = (travel - v.travel) / elapsed
      const target = Math.abs(rate) < 0.35 ? 1 / (1 + rate) : 1
      v.shift += (target - v.shift) * (1 - Math.exp(-elapsed / 0.096))
    }
    const t = Math.max(v.last, arrival, ctx.currentTime + 0.002)
    v.time = emitted
    v.travel = travel
    v.last = t
    const cutoff = (motor ? 18200 : 16600) / (1 + distance * (motor ? 0.015 : 0.024) + behind * 0.72)
    const hold =
      (wing && id === 'misiles'
        ? 0.231
        : air
          ? 3.2
          : fire
            ? 0.184
            : wick
              ? 0.155
              : wing || kind === 'hiss'
                ? 0.49
                : 0.128) / speed
    const release =
      (wing && id === 'misiles' ? 0.065 : motor ? 0.087 : air ? 0.84 : fire ? 0.019 : 0.051) / Math.sqrt(speed)
    const rate =
      (wing && id === 'silba-skull' ? 0.016 : motor ? 0.071 : wick ? 0.023 : fire ? 0.02 : 0.041) /
      Math.sqrt(speed)
    const attack = motor ? 0.27 + 0.73 * (1 - Math.exp(-Math.max(0, emitted - v.first) * 5.5)) : 1
    const amplitude =
      level * attack * (air ? 1 : (wick ? 0.76 : 1) / (1 + distance * (motor ? 0.044 : wick ? 0.21 : 0.066)))
    v.gain.gain.cancelScheduledValues(t)
    v.gain.gain.setTargetAtTime(amplitude, t, rate)
    v.gain.gain.setTargetAtTime(0, t + hold, release)
    v.pan.pan.setTargetAtTime(balance, t, 0.036)
    v.air.frequency.setTargetAtTime(cutoff, t, 0.027)
    v.send.gain.setTargetAtTime(air ? 0 : motor ? 0.151 + Math.min(0.24, distance * 0.008) : 0.098, t, 0.041)
    v.source.playbackRate.setTargetAtTime(v.base * v.shift * Math.sqrt(speed), t, 0.043)
    v.until = t + hold + release * 5
    v.source.stop(v.until)
  }
  release(kind: Flow, tag = 0) {
    if (this.waves.end(kind, tag)) return
    this.endVoice(kind, tag)
  }
  private endVoice(kind: string, tag: number) {
    const ctx = this.ctx
    const key = kind + '#' + tag
    const v = this.streams.get(key)
    if (!v || !ctx) return
    const t = Math.max(ctx.currentTime + 0.002, v.last)
    v.gain.gain.cancelScheduledValues(t)
    v.gain.gain.setTargetAtTime(0, t, 0.016 / Math.sqrt(this.speed))
    v.source.stop(t + 0.12 / Math.sqrt(this.speed))
    this.streams.delete(key)
  }

  play(event: string, position: Vector3, intensity = 1, after = 0, id = '', tag = 0) {
    const ctx = this.ctx
    if (!this.paused && intensity && event !== 'paper' && event !== 'crackle' && event !== 'tap')
      this.onSource?.(position, event)
    if (!ctx || this.paused || this.muted || !intensity) return
    this.dirty = true
    if (this.listener) {
      this.waves.emit(event, position, intensity, after, id, tag)
      return
    }
    // Offline contexts can schedule the entire score up front.
    this.renderSignal(event, position, intensity, after, id, tag)
  }

  // Reserve the transient as soon as the flash frame is submitted.
  // A later compositor timestamp can refine the start before playback.
  // If the ear changes trajectory, retime the same waveform while it is
  // still silent. Never trigger a second report after playback has begun.
  private pending = new WeakMap<Signal, { player: AudioBufferSourceNode; start: number; ear: Site; pan: number }>()
  private predict = (s: Signal, lead: number, travel: number, ear: Site) => {
    this.schedule(s, lead, travel, ear, true)
  }
  private arrive = (s: Signal, lead: number, travel: number, ear: Site) => {
    this.schedule(s, lead, travel, ear, false)
    if (s.end) this.endVoice(s.event, s.tag)
  }
  private schedule(s: Signal, lead: number, travel: number, ear: Site, provisional: boolean) {
    const p = s.position
    const dx = p.x - ear.x,
      dy = p.y - ear.y,
      dz = p.z - ear.z
    const distance = Math.hypot(dx, dy, dz)
    if (!provisional && ['boom', 'bang', 'launch', 'whistle', 'hiss', 'fuse', 'motor'].includes(s.event))
      this.onReport?.(distance, travel, s.event)
    // The projected flash belongs to a specific frame, even when the
    // observer responds during a later frame. The internal recorder taps
    // the canvas directly and therefore bypasses screen presentation.
    const previous = this.pending.get(s)
    if (!previous && !this.captures && (s.event === 'bang' || s.event === 'boom' || s.event === 'launch'))
      s.presentation = this.onPresentation?.()
    const offset = s.presentation?.delay ?? 0
    let pan = 0
    if (previous || provisional) {
      const axes = this.listener!.matrixWorld.elements
      pan = (dx * axes[0] + dy * axes[1] + dz * axes[2]) / Math.max(0.26, distance)
      if (previous) {
        const now = this.ctx!.currentTime
        const shifted = Math.abs(previous.start - (now + lead + offset - this.leadTime)) > 0.003
        const turned = Math.abs(previous.pan - pan) > 0.05
        const moved = Math.hypot(previous.ear.x - ear.x, previous.ear.y - ear.y, previous.ear.z - ear.z) > 1.1
        if (previous.start <= now + 0.006 || (!shifted && !turned && !moved)) return
        previous.player.stop(now)
      }
    }
    const job = this.renderSignal(
      s.event,
      p,
      s.intensity,
      0,
      s.id,
      s.tag,
      lead,
      travel,
      ear,
      s.stamp,
      previous?.player.buffer,
      offset,
    )
    if (provisional && job) this.pending.set(s, { ...job, ear: { ...ear }, pan })
  }
  // Sample the eye and orientation of the submitted WebGL frame.
  present() {
    if (!this.ctx || this.paused || !this.listener) return
    const ctx = this.ctx
    // Retain camera history through silent intervals such as rocket coast.
    // Once a wave comes near, only schedule the last frame and device lag.
    if (!this.waves.active) {
      this.waves.advance(ctx.currentTime, this.speed, this.air, this.listener.position, this.arrive)
      return
    }
    const timestamp = ctx.getOutputTimestamp?.()
    const output =
      timestamp?.contextTime && timestamp.performanceTime !== undefined && timestamp.contextTime > 0
        ? ctx.currentTime - timestamp.contextTime - (performance.now() - timestamp.performanceTime) / 1000
        : (ctx.outputLatency || 0) + (ctx.baseLatency || 0)
    // The device queue and compressor lookahead are already part of
    // what reaches the ear. Account for the Opus packet in captures too.
    this.leadTime = 0.006 + (this.captures ? (this.opusTaps ? 0.02 : 0) : clamp(output, 0, 0.2))
    this.waves.advance(
      ctx.currentTime,
      this.speed,
      this.air,
      this.listener.position,
      this.arrive,
      0.023 + this.leadTime,
      this.predict,
    )
  }
  private renderSignal(
    event: string,
    position: Site,
    intensity: number,
    after: number,
    id: string,
    tag: number,
    lead?: number,
    travelSeconds?: number,
    receiver: Site = offlineOrigin,
    stamp?: number,
    waveform?: AudioBuffer | null,
    displayDelay = 0,
  ) {
    const ctx = this.ctx!
    const eye = this.listener
    const { x: ox, y: oy, z: oz } = receiver
    const dx = position.x - ox,
      dy = position.y - oy,
      dz = position.z - oz
    const axes = eye?.matrixWorld.elements
    const distance = Math.hypot(dx, dy, dz)
    const direct = travelSeconds ?? this.air.seconds(position, receiver)
    const t =
      ctx.currentTime +
      after +
      (lead === undefined ? 0.004 + direct / this.speed : Math.max(0.002, lead + displayDelay - this.leadTime))
    const emitted = stamp ?? t * this.speed - direct
    if (event === 'crackle') {
      if (Math.abs(t - this.lastTick) < 0.012) return
      this.lastTick = t
    }
    const report = event === 'bang' || event === 'boom'
    const directional = report || event === 'launch'
    const bearing = (x: number, y: number, z: number) => {
      const right = axes ? x * axes[0] + y * axes[1] + z * axes[2] : x
      return clamp((1.38 * right) / Math.max(0.26, Math.hypot(x, y, z)), -0.98, 0.98)
    }
    const behind = clamp(
      (axes ? dx * axes[8] + dy * axes[9] + dz * axes[10] : dz) / Math.max(0.26, distance),
      0,
      1,
    )
    const balance = bearing(dx, dy, dz)
    if (
      event === 'motor' ||
      event === 'wake' ||
      event === 'flame' ||
      event === 'fuse' ||
      event === 'hiss' ||
      event === 'whistle'
    ) {
      // Exaggerate the wait only. Keep Doppler tied to physical motion.
      const physical = this.air.multiplier === 1 ? direct : this.air.natural(position, receiver)
      this.follow(event, id, tag, emitted, t, distance, balance, behind, intensity, physical)
      if (event === 'motor' || (event === 'fuse' && !tag)) this.follow('air', '', 0, t, t, 0, 0, 0, 0.7)
      return
    }
    const distant = clamp((distance - 45) / 305, 0, 1)
    const gain = ctx.createGain()
    const factor =
      event === 'boom'
        ? 1.85
        : event === 'bang'
          ? intensity < 0.535
            ? 2.37
            : 1.55
          : event === 'launch'
            ? 0.79
            : event === 'paper'
              ? 0.28
              : 1
    gain.gain.value =
      (factor * intensity * range(0.92, 1.065)) / (1 + distance * (event === 'boom' ? 0.018 : 0.034))
    const pan = ctx.createStereoPanner()
    pan.pan.value = balance
    const air = ctx.createBiquadFilter()
    air.type = 'lowpass'
    air.Q.value = -2.4
    air.frequency.value =
      17900 / (1 + distance * ((event === 'boom' ? 0.038 : 0.026) + distant * 0.006) + behind * 1.35)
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
    echoes.gain.value = (event === 'boom' ? 0.45 : 0.31) + Math.min(0.32, distance * 0.0065) + distant * 0.29
    pan.connect(echoes).connect(this.returns)
    if (directional) {
      // A single synthesised waveform feeds every image source. Reflections
      // inherit the exact transient and cannot precede the direct wave.
      const reflect = (x: number, y: number, z: number, level: number, cutoff: number) => {
        const travel =
          Math.hypot(x - ox, y - oy, z - oz) + Math.hypot(x - position.x, y - position.y, z - position.z)
        const surfacePoint = { x, y, z }
        const extra =
          Math.max(
            0,
            // A reflection traverses the natural near field just once.
            this.air.stretched(
              this.air.natural(position, surfacePoint) + this.air.natural(surfacePoint, receiver),
            ) - direct,
          ) / this.speed
        if (extra > 1.3) return
        const lag = ctx.createDelay(extra + 0.005),
          surface = ctx.createBiquadFilter()
        lag.delayTime.value = extra
        surface.type = 'lowpass'
        surface.Q.value = -2
        surface.frequency.value = cutoff / (1 + travel * 0.012)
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
        const surfaceY = Math.min(y, eaves)
        reflect(wall, surfaceY, z, (report ? 0.31 : 0.18) * edge, 1540 + 3910 * edge)
        // The curb, inset doorways and opposite balconies break up a
        // single hard slap into several arrivals, staggered across ears.
        if (report && intensity > 0.35) {
          const drift = side * range(2.4, 6.8)
          reflect(wall + side * 0.7, Math.max(1, surfaceY - 2.7), z + drift, 0.164 * Math.sqrt(edge), 2610)
          reflect(
            wall - side * 0.54,
            Math.min(eaves, surfaceY + 4),
            z - drift * 2.7,
            0.117 * Math.sqrt(edge),
            1770,
          )
        }
      }
      if (report) {
        if (distant > 0.01) {
          // Diffuse returns off the end blocks on either side of the
          // open road. Calculate the two legs of each path separately.
          for (const side of [-1, 1]) {
            reflect(side * range(19, 31), range(5, 15), position.z - range(6, 23), distant * 0.21, 3900)
            reflect(side * range(45, 76), range(7, 18), position.z - range(19, 50), distant * 0.145, 2610)
          }
        }
        // The hard road adds a short comb, most audible from low viewpoints.
        const fraction = oy / Math.max(0.01, oy + position.y)
        reflect(ox + fraction * dx, 0, oz + fraction * dz, 0.18, 4600)
        // The far end of the street returns a late, narrow slap.
        const end = -60
        if (oz > end && position.z > end) {
          const k = (end - oz) / (2 * end - position.z - oz)
          reflect(clamp(ox + k * dx, -8, 8), Math.min(13, oy + k * dy), end, 0.12, 2740)
        }
      }
    }
    const pitch = Math.sqrt(this.speed)
    if (report || event === 'launch' || event === 'crackle') {
      const player = this.track(ctx.createBufferSource())
      player.buffer =
        waveform ?? (event === 'crackle' ? crackle(ctx, id) : renderReport(ctx, event, intensity, id))
      player.playbackRate.value = pitch
      player.connect(gain)
      player.start(t)
      return { player, start: t }
    }
    const rate = range(0.86, 1.15) * pitch
    const stretch = 1 / pitch
    const envelope = (start: number, attack: number, duration: number, amp: number) => {
      const g = ctx.createGain()
      g.gain.setValueAtTime(0, start)
      g.gain.linearRampToValueAtTime(amp, start + attack)
      g.gain.exponentialRampToValueAtTime(0.00005, start + duration)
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
    if (event === 'click') {
      noise(t, 0.022, 0.49, 8100, 4100)
      noise(t + 0.034, 0.045, 0.36, 4700, 870)
      tone(t + 0.036, 0.031, 0.042, 2450, 820)
    } else if (event === 'paper') {
      const crumple = range(1600, 3700)
      noise(t, 0.036, 0.2, crumple, 760, 0.001, 'bandpass', 0.72)
      noise(t + range(0.002, 0.011), 0.084, 0.11, 8200, 2200, 0.003, 'highpass')
      noise(t + 0.014, 0.049, 0.12, 2100, 450, 0.002, 'bandpass')
    } else if (event === 'tap') {
      noise(t, 0.056, 0.26, 4300, 800)
      tone(t, 0.045, 0.081, 570, 235)
    }
  }
}

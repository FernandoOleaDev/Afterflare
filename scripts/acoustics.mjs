// Self-contained so Playwright can serialize this function into the dev page.
// Render a moving rocket without its fuse, then a single isolated aerial report.
export async function checkAcoustics() {
  const { StreetAudio } = await import('/src/audio.ts')
  const hz = 48000,
    lift = 0.1,
    report = 2.4
  const original = window.AudioContext,
    random = Math.random
  const active = new Set()
  const check = (ok, message) => {
    if (!ok) throw new Error('Rocket audio: ' + message)
  }
  let ctx,
    seed = 0x7af23f19,
    voices = 0
  // Count sources on the Web Audio graph, independently of the mixer's registry.
  class Recorder extends OfflineAudioContext {
    constructor() {
      super(2, 10 * hz, hz)
      ctx = this
    }
    resume() {
      return Promise.resolve()
    }
    createBufferSource() {
      const node = super.createBufferSource()
      voices++
      active.add(node)
      node.addEventListener('ended', () => active.delete(node), { once: true })
      return node
    }
  }
  try {
    window.AudioContext = Recorder
    Math.random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
    const engine = new StreetAudio()
    engine.start()
    let sustained
    for (let i = 0; i < 12; i++) {
      const u = i / 11
      const position = { x: -1.6 + 4 * u, y: 0.21 + 12 * u * u, z: -4.6 }
      const level = [0.055, 0.64, 1, 1, 1, 1, 1, 1, 1, 0.94, 0.63, 0.16][i]
      engine.play('motor', position, level, lift + i * 0.075, 'color-show')
      if (!i) sustained = voices
      check(voices === sustained, 'the motor restarted during flight')
    }
    // The default listener is 1.65 above the ground.
    engine.play('boom', { x: 0, y: 36.65, z: 0 }, 1, report, 'color-show')
  } finally {
    Math.random = random
    window.AudioContext = original
  }
  const buffer = await ctx.startRendering()
  const stereo = [buffer.getChannelData(0), buffer.getChannelData(1)]
  const db = (a, b) => 20 * Math.log10(Math.max(1e-12, a) / Math.max(1e-12, b))
  // Differencing weights higher frequencies more strongly. Normalize by
  // broadband RMS to compare spectral brightness independently of volume.
  function windowStats(from, to) {
    const start = Math.round(hz * from),
      end = Math.round(hz * to)
    let energy = 0,
      edges = 0,
      peak = 0
    for (const channel of stereo)
      for (let i = start; i < end; i++) {
        const x = channel[i]
        energy += x * x
        edges += (x - (channel[i - 1] ?? 0)) ** 2
        peak = Math.max(peak, Math.abs(x))
      }
    return {
      rms: Math.sqrt(energy / (2 * (end - start))),
      brightness: Math.sqrt(edges / Math.max(1e-20, energy)),
      peak,
    }
  }
  function windows(from, to, length, step) {
    const out = []
    for (let i = from; i + length <= to; i += step) out.push(windowStats(i, i + length).rms)
    return out.sort((a, b) => a - b)
  }
  const motor = windowStats(lift + 0.18, lift + 0.81),
    burst = windowStats(report + 0.1, report + 0.38)
  const m = windows(lift, lift + 1.15, 0.043, 0.005).at(-1)
  const b = windows(report, report + 0.75, 0.043, 0.005).at(-1)
  const rolling = windows(lift + 0.2, lift + 0.81, 0.015, 0.005)
  const peak = windowStats(0, buffer.duration).peak
  const metrics = {
    motorRms: motor.rms,
    burstRms: burst.rms,
    peak,
    liftVsReportDb: db(m, b),
    brightnessDifferenceDb: db(motor.brightness, burst.brightness),
    minimumVsMedianDb: db(rolling[0], rolling[Math.floor(rolling.length / 2)]),
    onsetDb: db(windowStats(lift, lift + 0.06).rms, motor.rms),
    coastDb: db(windowStats(1.7, 2.3).rms, motor.rms),
    tailRms: windowStats(9, 10).rms,
    voices,
  }
  const requireMix = (ok, what) => check(ok, what + ' ' + JSON.stringify(metrics))
  requireMix(peak < 1 && peak > 0.01 && m > 0.0001, 'clipping or silent output')
  requireMix(metrics.minimumVsMedianDb > -11, 'hole in moving source')
  requireMix(metrics.liftVsReportDb < -6, 'takeoff sounds like a report')
  requireMix(metrics.brightnessDifferenceDb > 6, 'motor lost its bright hiss')
  requireMix(metrics.onsetDb < -14, 'impulsive attack at ignition')
  requireMix(metrics.coastDb < -12, 'motor did not decay')
  requireMix(metrics.tailRms < 1e-6, 'unreleased tail')
  // Some engines deliver ended in a task after the rendering promise.
  for (let i = 0; i < 20 && active.size; i++) await new Promise((resolve) => setTimeout(resolve, 10))
  check(voices > 1 && active.size === 0, active.size + ' source(s) left playing')
  return metrics
}

// Compare onsets in PCM rather than a JavaScript timer. Each pass gets the
// same transient and includes the browser compressor and the whole wet bus.
export async function checkDelay() {
  const { StreetAudio } = await import('/src/audio.ts')
  const original = window.AudioContext,
    random = Math.random
  const hz = 48000,
    results = []
  let ctx, seed
  class Recorder extends OfflineAudioContext {
    constructor() {
      super(2, 3 * hz, hz)
      ctx = this
    }
    resume() {
      return Promise.resolve()
    }
  }
  try {
    window.AudioContext = Recorder
    Math.random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
    for (const [metres, factor] of [
      [0, 1],
      [100, 1],
      [300, 1],
      [600, 1],
      [4, 4],
      [10, 4],
      [100, 2],
      [100, 3.5],
      [100, 4],
    ]) {
      seed = 1234567
      const engine = new StreetAudio()
      engine.air.multiplier = factor
      engine.start()
      engine.play('boom', { x: 0, y: 1.65, z: -metres }, 1, 0, 'color-show')
      const pcm = (await ctx.startRendering()).getChannelData(0)
      const onset = pcm.findIndex((x) => Math.abs(x) > 1e-5)
      if (onset < 0 || pcm.some((x) => !Number.isFinite(x) || Math.abs(x) >= 1))
        throw Error('Missing or clipped report at ' + metres)
      const measured = (onset - (results[0]?.onset ?? onset)) / hz
      const expected =
        (Math.min(metres, 10) + Math.max(0, metres - 10) * factor) / (331.3 * Math.sqrt(293.15 / 273.15))
      if (Math.abs(measured - expected) > 0.001)
        throw Error('Propagation at ' + metres + ' m and ' + factor + '×: ' + measured + ' s vs ' + expected)
      results.push({ metres, factor, onset, milliseconds: Math.round(measured * 1000) })
    }
  } finally {
    window.AudioContext = original
    Math.random = random
  }
  return results
}

// Exercise the live scheduler with a camera, then render the scheduled
// graph to PCM. Simulate a dropped frame by skipping the mixer update
// across the arrival itself. Audio must remain on the device clock.
export async function checkCameraAudio() {
  const { StreetAudio } = await import('/src/audio.ts')
  const original = window.AudioContext
  const hz = 48000,
    results = []
  let ctx,
    now = 0
  class Recorder extends OfflineAudioContext {
    constructor() {
      super(2, hz, hz)
      ctx = this
    }
    resume() {
      return Promise.resolve()
    }
    get currentTime() {
      return now
    }
  }
  try {
    window.AudioContext = Recorder
    for (const motion of ['still', 'approach', 'retreat', 'late-frame', 'cut', 'late-paint']) {
      now = 0
      const engine = new StreetAudio()
      const eye = {
        position: { x: 0, y: 1.65, z: 0 },
        matrixWorld: { elements: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1] },
      }
      const published = { delay: 0.016 }
      if (motion === 'late-paint') engine.onPresentation = () => published
      engine.setListener(eye)
      engine.start()
      const e = { x: 0, y: 1.65, z: -75 }
      const velocity = motion === 'approach' ? -12 : motion === 'retreat' ? 12 : 0
      const reports = []
      engine.onReport = (m, t) => reports.push([m, t])
      engine.play('boom', e, 0.6, 0, 'color-show')
      engine.present()
      e.z = 1000
      for (let f = 1; f <= 35; f++) {
        now = f / 60
        // At 100 ms the compositor reports that the first visible frame
        // actually arrived 83 ms after submission. The wave stays the same.
        if (f === 6) published.delay = 0.083
        eye.position.z = motion === 'cut' ? 26 : velocity * now
        if (motion !== 'late-frame' || f === 35) engine.present()
      }
      const pcm = (await ctx.startRendering()).getChannelData(0)
      const onset = pcm.findIndex((x) => Math.abs(x) > 1e-5) / hz
      const expected = (motion === 'cut' ? 101 : 75) / (343.215 - velocity)
      if (
        Math.abs(onset - expected - (motion === 'late-paint' ? 0.083 : 0)) > 0.0035 ||
        reports.length !== 1 ||
        Math.abs(reports[0][1] - expected) > 0.001
      )
        throw Error('Camera ' + motion + ': ' + JSON.stringify({ onset, expected, reports }))
      results.push({ motion, ms: Math.round(onset * 1000) })
    }
  } finally {
    window.AudioContext = original
  }
  return results
}

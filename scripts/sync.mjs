// Fixed Chrome captures from the game, one isolated burst per video.
// Keep packet timestamps because the video track has variable frame spacing.
import { execFileSync } from 'node:child_process'
import { strict as assert } from 'node:assert'
const read = (app, args) => execFileSync(app, ['-v', 'error', ...args], { maxBuffer: 48e6 })
function measure(file) {
  const probe = (type, entries) =>
    String(read('ffprobe', ['-select_streams', type, '-show_entries', entries, '-of', 'csv=p=0', file])).trim()
  const pts = probe('v', 'frame=best_effort_timestamp_time').split('\n').map(parseFloat)
  const frames = read('ffmpeg', [
    '-i',
    file,
    '-an',
    '-vf',
    'scale=200:125,format=gray',
    '-fps_mode',
    'passthrough',
    '-enc_time_base',
    '1:1000',
    '-f',
    'rawvideo',
    '-',
  ])
  const pixels = 200 * 125
  assert.equal(pts.length * pixels, frames.length)
  // Detect the sharp leading edge. The expanding stars can eventually
  // occupy more pixels than the initial flash in a frame-limited video.
  let previous = 0,
    flash = 0,
    light = 0
  for (let f = 0; f < pts.length; f++) {
    let white = 0
    for (let i = pixels * f; i < pixels * (f + 1); i++) white += Math.max(0, frames[i] - 224)
    const rise = white - previous
    previous = white
    if (rise > light) {
      light = rise
      flash = pts[f]
    }
  }
  const rate = 24000
  const samples = read('ffmpeg', ['-i', file, '-vn', '-ar', String(rate), '-ac', '1', '-f', 'f32le', '-'])
  const pcm = new Float32Array(samples.buffer, samples.byteOffset, samples.length / 4)
  const energies = []
  const block = rate / 200
  for (let i = 0; i < pcm.length - block; i += block) {
    let energy = 0
    for (let j = 0; j < block; j++) energy += pcm[i + j] ** 2
    energies.push(energy)
  }
  const peak = Math.max(...energies)
  assert.ok(peak > 0 && light > 0)
  const impact = Number(probe('a', 'stream=start_time')) + energies.findIndex((e) => e > peak * 0.1) / 200
  return { flash, impact, ms: Math.round((impact - flash) * 1000) }
}
for (const [id, prediction, version = '0.9'] of [
  ['color-show-300m', 880],
  ['nitro-600m', 1749],
  ['seguimiento', 135, '0.10'],
  ['calle', 144, '0.10'],
  ['seguimiento', 226, '0.11'],
  ['mirador', 575, '0.11'],
  ['cerca', 3, '0.11'],
  ['seguimiento', 239, '0.12'],
  ['calle', 252, '0.12'],
]) {
  const result = measure('docs/' + id + '-' + version + '.webm')
  console.log(id, version, { ...result, prediction })
  // Allow for video sampling (30 fps), 5 ms audio bins and Opus onset.
  assert.ok(Math.abs(result.ms - prediction) < 50, id + ' A/V outside 50 ms')
}

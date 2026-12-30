// Optional measurement of the actual game captures. Run with Node and FFmpeg
// from the checkout. The Web Audio regression runs independently in browser.mjs.
import { execFileSync } from 'node:child_process'
import { strict as assert } from 'node:assert'

const rate = 24000,
  size = 1024,
  stride = 120
const taper = Float64Array.from({ length: size }, (_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (size - 1)))
// Peak energy in a Hann window using Parseval, with the DC bin included
// and the Nyquist bin excluded as in the one-sided spectrum.
function peak(samples, start, end) {
  let max = 0,
    time = 0
  for (
    let from = Math.round(start * rate);
    from + size < Math.min(end * rate + size / 2, samples.length);
    from += stride
  ) {
    let energy = 0,
      dc = 0,
      nyquist = 0
    for (let j = 0; j < size; j++) {
      const x = samples[from + j] * taper[j]
      dc += x
      nyquist += j % 2 ? -x : x
      energy += x * x
    }
    const power = (size * energy + dc * dc - nyquist * nyquist) / 2
    if (power > max) {
      max = power
      time = (from + size / 2) / rate
    }
  }
  assert.ok(max > 0, 'Missing audio in the selected window')
  return { time, power: max }
}

for (const [file, start, stop, burst, end] of [
  ['rocket-0.7', 1.1, 1.8, 4.1, 5.2],
  ['color-show-0.8', 1.5, 3.1, 3.2, 6.3],
  ['roncador-0.8', 1.1, 2.64, 3.3, 5.79],
]) {
  const raw = execFileSync(
    'ffmpeg',
    ['-v', 'error', '-i', 'docs/' + file + '.webm', '-vn', '-ac', '1', '-ar', String(rate), '-f', 'f32le', '-'],
    { maxBuffer: 8 * 1024 * 1024 },
  )
  const mono = new Float32Array(raw.buffer, raw.byteOffset, raw.byteLength / 4)
  const a = peak(mono, start, stop)
  const b = peak(mono, burst, end)
  const db = 10 * Math.log10(a.power / b.power)
  console.log(
    file,
    'motor',
    a.time.toFixed(3),
    's, burst',
    b.time.toFixed(3),
    's, motor/burst',
    db.toFixed(2),
    'dB',
  )
  if (file.endsWith('0.8')) assert.ok(db < -6, 'Motor too loud in saved recording')
}

// Run from checkout: node scripts/presentation.mjs
// No recorder, sound taps, screen access or files. Element Timing reports
// the presentation of a visible text marker added in the same animation
// frame as the burst. This is a compositor estimate, not a photodiode.
import { strict as assert } from 'node:assert'
import { chromium } from 'playwright'
import { createServer } from 'vite'
const server = await createServer({
  server: { watch: null, hmr: false, host: '127.0.0.1', port: 0 },
  logLevel: 'error',
})
await server.listen()
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const page = await browser.newPage({
  viewport: { width: 1280, height: 800 },
  deviceScaleFactor: +(process.env.DPR || 1),
})
const errors = []
page.on('pageerror', (msg) => errors.push(String(msg).slice(0, 200)))
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text().slice(0, 200))
})
const delay = (n) => page.waitForTimeout(n)
const press = (k) => page.keyboard.press(k)
try {
  await page.addInitScript(() => {
    let seed = 5
    Math.random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
    window.resetSeed = () => (seed = 9071)
    const raf = window.requestAnimationFrame.bind(window)
    window.requestAnimationFrame = (cb) =>
      raf((t) => {
        const prior = window.shot
        cb(t)
        const flash = window.shot
        if (flash && flash !== prior) {
          flash.submit = performance.now()
          raf(() => {
            flash.next = performance.now()
          })
        }
      })
  })
  await page.goto('http://127.0.0.1:' + server.httpServer.address().port + '/#color-show')
  await page.waitForSelector('#launch:enabled', { timeout: 85000 })
  await press('j')
  await delay(700)
  await page.evaluate(async () => {
    const { StreetAudio } = await import('/src/audio.ts')
    const play = StreetAudio.prototype.play
    const starts = new WeakMap()
    const render = StreetAudio.prototype.renderSignal
    let current = null,
      serial = 0
    StreetAudio.prototype.renderSignal = function (kind, ...args) {
      current = kind
      try {
        return render.call(this, kind, ...args)
      } finally {
        current = null
      }
    }
    const start = AudioBufferSourceNode.prototype.start,
      stop = AudioBufferSourceNode.prototype.stop
    AudioBufferSourceNode.prototype.start = function (at = 0, ...rest) {
      const f = window.shot
      if (f && (current === 'boom' || current === 'bang')) {
        const item = {
          start: Math.max(at, this.context.currentTime),
          scheduled: performance.now(),
          at,
          kind: current,
        }
        starts.set(this, item)
        f.events.push(item)
      }
      return start.call(this, at, ...rest)
    }
    AudioBufferSourceNode.prototype.stop = function (at = 0) {
      const item = starts.get(this)
      if (item) item.stop = Math.max(at, this.context.currentTime)
      return stop.call(this, at)
    }
    const observer = new PerformanceObserver((list) => {
      const f = window.shot
      for (const e of list.getEntries())
        if (f && e.identifier === 'burst' + f.id) f.present = e.renderTime || e.startTime
    })
    observer.observe({ type: 'element', buffered: true })
    window.observer = observer
    StreetAudio.prototype.play = function (kind, p, ...rest) {
      if ((kind === 'boom' || kind === 'bang') && !window.shot) {
        const ctx = this.ctx
        const f = (window.shot = {
          id: ++serial,
          cpu: performance.now(),
          events: [],
          clock: [],
          base: ctx.baseLatency,
          output: ctx.outputLatency,
          d: Math.hypot(
            p.x - this.listener.position.x,
            p.y - this.listener.position.y,
            p.z - this.listener.position.z,
          ),
        })
        document.querySelector('#af-sync-marker')?.remove()
        const marker = document.createElement('span')
        marker.id = 'af-sync-marker'
        marker.setAttribute('elementtiming', 'burst' + serial)
        marker.style.cssText =
          'position:fixed;top:51%;left:10px;font:18px Arial;color:white;background:#202020;z-index:100000;padding:4px'
        marker.textContent = 'Flash ' + serial
        document.body.append(marker)

        const tick = () => {
          if (window.shot !== f) return
          const s = ctx.getOutputTimestamp()
          if (s.contextTime > 0 && s.performanceTime > 0) f.clock.push([s.contextTime, s.performanceTime])
          if (performance.now() - f.cpu < 1900) requestAnimationFrame(tick)
        }
        tick()
      }
      return play.call(this, kind, p, ...rest)
    }
  })
  const modes = process.argv.slice(2)
  for (const mode of modes.length ? modes : ['t', 'r', 'g', 'nitro']) {
    await press('Escape')
    await delay(220)
    await page.evaluate(
      (id) => {
        location.hash = id
      },
      mode === 'nitro' ? 'nitro' : 'color-show',
    )
    await delay(250)
    await press(mode === 'nitro' ? 't' : mode)
    await delay(1350)
    await page.evaluate(() => {
      window.shot = null
      window.resetSeed()
    })
    await page.locator('#launch').click()
    await page.waitForFunction(() => window.shot?.events.length > 0, undefined, { timeout: 30000 })
    await delay(1150)
    const { f, hud, view } = await page.evaluate(() => ({
      f: window.shot,
      hud: document.querySelector('#instruments output').textContent,
      view: document.querySelector('#camera').textContent.trim(),
    }))
    const valid = f.events.filter((e) => e.stop === undefined || e.stop > e.start)
    assert.ok(valid.length && f.clock.length, JSON.stringify(f.events))
    const event = valid.at(-1),
      onset = event.start + 0.006
    const pairs = f.clock.filter(([a]) => a >= onset && a < onset + 0.18)
    const times = (pairs.length ? pairs : f.clock).map(([a, b]) => b + (onset - a) * 1000).sort((a, b) => a - b)
    const audible = times[times.length >> 1]
    const ms = (x) => (Number.isFinite(x) ? +x.toFixed(1) : null)
    const theoretical = Number(hud.match(/(\d+) ms/)?.[1])
    const reading = {
      mode,
      view,
      hud,
      firstCameraMetres: ms(f.d),
      reservations: f.events.length,
      effective: valid.length,
      submitMs: ms(f.submit - f.cpu),
      nextRafMs: ms(f.next - f.cpu),
      presentMs: ms(f.present - f.cpu),
      audibleMs: ms(audible - f.cpu),
      avMs: ms(audible - f.present),
      errorMs: ms(audible - f.present - theoretical),
      audioClockSpreadMs: ms(times.at(-1) - times[0]),
      audioLatencyMs: ms(1000 * (f.output + f.base)),
    }
    console.log(reading)
    assert.equal(valid.length, 1, 'Multiple audible attacks')
    assert.ok(f.present && theoretical > 0, 'Missing presentation timestamp or travel time')
    assert.ok(Math.abs(reading.errorMs) < 50, 'A/V error beyond 50 ms')
    if (mode === 'nitro') assert.ok(reading.avMs < 55 && theoretical < 12, 'Expected close report')
    if (mode === 'g') assert.ok(reading.avMs > 450, 'Expected distant listener')
    if (mode === 't') assert.ok(reading.avMs > 150, 'Expected distinct flash and report')
  }
  assert.deepEqual(errors, [])
} finally {
  if (errors.length) console.log('Errors', errors)
  await browser.close()
  await server.close()
}

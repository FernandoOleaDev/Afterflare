// Fixed visual timestep for comparing the same number of simulation
// frames on the same display. Wall times come from Chrome's real clock.
// Run this script from either checkout to measure the current directory.
import { createRequire } from 'node:module'
const req = createRequire(process.cwd() + '/package.json')
const { chromium } = req('playwright')
const { createServer } = req('vite')
const server = await createServer({
  server: { watch: null, hmr: false, host: '127.0.0.1', port: 0 },
  logLevel: 'error',
})
await server.listen()
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2 })
const errors = []
page.on('pageerror', (msg) => errors.push(msg.message))
await page.addInitScript(() => {
  let seed = 5
  Math.random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const raf = window.requestAnimationFrame.bind(window)
  let sim, trial
  window.requestAnimationFrame = (cb) =>
    raf((t) => {
      // Only the simulation loop gets a fixed dt. Leave UI callbacks alone.
      if (cb.name !== 'frame') return cb(t)
      sim = sim === undefined ? t : sim + 1000 / 60
      const now = performance.now()
      cb(sim)
      if (trial) {
        if (trial.last) trial.rows.push(now - trial.last)
        trial.last = now
        if (trial.rows.length === trial.frames) {
          trial.done(trial.rows)
          trial = null
        }
      }
    })
  window.trial = (frames, launch) =>
    new Promise((done) => {
      if (launch) {
        seed = 9071
        document.querySelector('#launch').click()
      }
      trial = { rows: [], frames, done }
    })
})
try {
  for (const [id, n] of [
    ['color-show', 645],
    ['xxl-azul', 520],
  ]) {
    await page.goto('http://127.0.0.1:' + server.httpServer.address().port + '/#' + id)
    await page.waitForSelector('#launch:enabled', { timeout: 90000 })
    const info = await page.evaluate(() => {
      const c = document.querySelector('#scene'),
        gl = c.getContext('webgl2')
      const ext = gl.getExtension('WEBGL_debug_renderer_info')
      return [c.width, c.height, ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)]
    })
    await page.locator('#night').click()
    await page.evaluate(() => window.trial(70, false))
    const times = await page.evaluate((n) => window.trial(n, true), n)
    if (errors.length) throw Error(errors.join('\n'))
    const fps = (n * 1000) / times.reduce((t, v) => t + v, 0)
    const p95 = times.sort((a, b) => a - b)[Math.floor(n * 0.95)]
    console.log(JSON.stringify({ id, info, n, fps: +fps.toFixed(2), p95ms: +p95.toFixed(2) }))
  }
} finally {
  await browser.close()
  await server.close()
}

import { checkRocketControls } from './rocket-controls.mjs'
import { checkListener } from './listener.mjs'
import { checkAcoustics, checkCameraAudio, checkDelay } from './acoustics.mjs'
import { origins } from './origins.mjs'
import { chromium } from 'playwright'
import { strict as assert } from 'node:assert'
import { createServer } from 'vite'
import { writeFile } from 'node:fs/promises'

// Browser integration. A URL may point to a deployed build, where TypeScript
// sources are intentionally unavailable and the isolated audio test is skipped.
const remote = process.argv[2]
const server = remote
  ? null
  : await createServer({ server: { host: '127.0.0.1', port: 0, watch: null, hmr: false }, logLevel: 'error' })
const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
  args: process.env.AFTERFLARE_CPU
    ? ['--use-angle=swiftshader', '--disable-skia-graphite', '--disable-features=SkiaGraphite']
    : [],
})
try {
  await server?.listen()
  const url = remote || 'http://127.0.0.1:' + server.httpServer.address().port + '/'
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const faults = []
  page.on('pageerror', (err) => faults.push(err.message))
  page.on('console', (msg) => {
    if (msg.type() === 'error') faults.push(msg.text())
  })
  page.on('response', (resp) => {
    if (resp.status() >= 400) faults.push(resp.url())
  })
  await page.goto(url)
  await page.waitForSelector('#launch:enabled', { timeout: 90000 })
  const cpu = await page.evaluate(() => {
    const gl = document.querySelector('#scene').getContext('webgl2')
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    return (
      !!info &&
      /swiftshader|llvmpipe|software rasterizer|softpipe|lavapipe/i.test(
        gl.getParameter(info.UNMASKED_RENDERER_WEBGL),
      )
    )
  })
  console.log('WebGL renderer', cpu ? 'software' : 'hardware')
  const snap = async (name) => {
    if (process.env.AFTERFLARE_CAPTURE)
      await page.screenshot({ path: process.env.AFTERFLARE_CAPTURE + '/' + name + '.png' })
  }
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(420)
  await snap('opening')
  await page.locator('#listen').click()
  assert.equal(await page.locator('[data-ear],#distance').count(), 0)
  assert.equal(await page.locator('#sound-speed').innerText(), '343 m/s')
  assert.match(await page.locator('#ear-distance').innerText(), /^[0-9]+,[0-9] m$/)
  await page.locator('#air-temp').fill('-10')
  assert.equal(await page.locator('#sound-speed').innerText(), '325 m/s')
  await page.locator('#air-temp').fill('20')
  await page.waitForTimeout(240)
  await snap('listen')
  await page.keyboard.press('Escape')
  await page.locator('#wind').click()
  await page.locator('#velocity').fill('0')
  assert.equal(await page.locator('#speed').innerText(), '0 km/h')
  await page.locator('#velocity').fill('9')
  await page.locator('[data-dir="180"]').click()
  await page.keyboard.press('Escape')
  await page.locator('#launch').click()
  await page.waitForSelector('#launch.stop')
  await page.locator('#launch').click()
  await page.locator('#day').click()
  await page.locator('#browse').click()
  const total = await page.locator('.grid .card').count()
  assert.equal(total, 139)
  await page.locator('.grid img').evaluateAll((imgs) => Promise.all(imgs.map((img) => img.decode())))
  const viewReady = async () =>
    page.waitForFunction(
      () => document.querySelector('#poster').hidden && document.querySelector('#model').width > 100,
      null,
      { timeout: 16000 },
    )
  const choose = async () => page.locator('#choose').click()
  await viewReady()
  await snap('catalogo')
  await page.locator('#shelf-new').click()
  assert.equal(await page.locator('.grid .card').count(), 56)
  await page.locator('.grid img,#sky-view').evaluateAll((imgs) => Promise.all(imgs.map((img) => img.decode())))
  assert.equal(await page.locator('#sky-view').isVisible(), true)
  await snap('nuevos')
  await page.click('[data-premiere=rocket]')
  assert.equal(await page.locator('.grid .card').count(), 32)
  await page.click('[data-premiere=cake]')
  assert.equal(await page.locator('.grid .card').count(), 24)
  // Some platforms open the native picker on the first arrow. The grid
  // must leave the event and focus to the select in either case.
  assert.ok(
    await page.locator('#effect-picker').evaluate((picker) => {
      picker.focus()
      const event = new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true })
      return picker.dispatchEvent(event) && document.activeElement === picker
    }),
  )
  await page.selectOption('#effect-picker', 'snow')
  assert.ok((await page.locator('.grid .card').count()) > 1)
  await page.locator('.grid [data-id="af-apoteosis"]').click()
  assert.equal(await page.locator('.score-track i').count(), 66)
  await page.locator('#sky-view').evaluate((img) => img.decode())
  await snap('baterias')
  await page.click('[data-variant=pack]')
  await viewReady()
  await snap('nuevo-envase')
  await page.click('[data-variant=piece]')
  await viewReady()
  await page.click('[data-variant=sky]')
  await page.selectOption('#effect-picker', '')
  await page.click('[data-premiere=""]')
  await page.locator('#shelf-all').click()
  await viewReady()
  assert.equal(await page.locator('#photo').getAttribute('src'), null)
  await page.locator('#find').fill('corazon')
  assert.equal(await page.locator('.grid [data-id=corazon], .grid [data-id=af-heart]').count(), 2)
  await page.locator('#find').fill('no hay nada de esto')
  assert.ok(await page.locator('#no-results').isVisible())
  await page.locator('#no-results button').click()
  await page.locator('#category').selectOption('cracker')
  await page.locator('.grid [data-id="nitro"]').click()
  await viewReady()
  assert.equal(await page.locator('[data-variant=pack]').getAttribute('aria-pressed'), 'true')
  await page.locator('#save-fav').click()
  await page.locator('#shelf-favs').click()
  assert.equal(await page.locator('.grid .card').count(), 1)
  await page.locator('[data-variant=piece]').click()
  await viewReady()
  await page.locator('#enlarge').click()
  await page.locator('#model').focus()
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('+')
  await page.keyboard.press('Escape')
  await page.waitForSelector('#library[open]:not(.wide)')
  await page.locator('#reset-view').click()
  await choose()
  assert.equal(await page.locator('#pin').getAttribute('aria-pressed'), 'true')
  await page.locator('#pin').click()
  await page.waitForTimeout(600)
  await page.mouse.click(800, 530)
  await page.waitForSelector('#launch.stop')
  // Stop the simulation before a potentially slow canvas readback.
  await page.waitForTimeout(cpu ? 650 : 1250)
  await page.keyboard.press('p')
  await snap('smoke')
  assert.equal(await page.locator('#pause').getAttribute('aria-pressed'), 'true')
  await page.keyboard.press('v')
  await page.locator('#rate').click()
  assert.equal(await page.locator('#rate').innerText(), '0,25×')
  await page.keyboard.press('o')
  await page.waitForTimeout(1400)
  assert.equal(await page.locator('#launchname').innerText(), 'Detener')
  await snap('paused')
  await page.keyboard.press('.')
  await page.locator('#advance').click()
  await page.keyboard.press('v')
  assert.equal(await page.locator('#rate').innerText(), '0,1×')
  await page.locator('#pause').click()
  await page.waitForTimeout(310)
  await page.keyboard.press('v')
  await page.keyboard.press('r')
  assert.equal(await page.locator('#rate').innerText(), '1×')
  assert.equal(await page.locator('#pause').getAttribute('aria-pressed'), 'false')
  await page.waitForSelector('#launch:not(.stop)', { timeout: cpu ? 60000 : 10000 })
  await page.keyboard.press('i')
  await page.waitForSelector('#info[open]')
  await viewReady()
  assert.equal(await page.locator('#name').textContent(), 'Nitro')
  await snap('ficha')
  await page.keyboard.press('Escape')
  await page.keyboard.press('m')
  assert.equal(await page.locator('#sound').getAttribute('aria-pressed'), 'false')
  await page.keyboard.press('m')
  await page.locator('#night').click()
  await page.locator('#browse').click()
  await page.locator('.grid [data-id="corazon"]').click()
  await choose()
  await page.keyboard.press('Space')
  await page.waitForSelector('#launch.stop')
  await page.keyboard.press('j')
  await page.waitForTimeout(4260)
  assert.equal(await page.locator('#instruments h3').textContent(), 'Altura de vuelo')
  assert.ok((await page.locator('#instruments path').getAttribute('d')).includes('L'))
  await page.keyboard.press('j')
  await snap('heart')
  await page.keyboard.press('Escape')
  await page.keyboard.press('2')
  await page.locator('#browse').click()
  await page.locator('.grid [data-id="nitro"]').click()
  await choose()
  await page.locator('#day').click()
  await page.locator('#ignite').click()
  await page.mouse.move(964, 395)
  await page.mouse.down()
  await page.waitForTimeout(900)
  assert.equal(await page.locator('#launchname').innerText(), 'Lanzar')
  await snap('lighter')
  await page.mouse.move(720, 392)
  await page.waitForSelector('#launch.stop', { timeout: cpu ? 30000 : 5000 })
  await page.mouse.up()
  await page.waitForTimeout(380)
  await snap('wick')
  await page.waitForSelector('#launch:not(.stop)', { timeout: cpu ? 60000 : 12000 })
  await snap('residue')
  await page.keyboard.down('w')
  await page.waitForTimeout(290)
  await page.keyboard.up('w')
  assert.equal(await page.locator('#viewname').innerText(), 'Libre')
  await page.mouse.move(330, 430)
  await page.mouse.down()
  await page.mouse.move(840, 390, { steps: 4 })
  await page.mouse.up()
  assert.equal(await page.locator('#launchname').innerText(), 'Lanzar')
  await page.keyboard.press('o')
  assert.equal(await page.locator('#viewname').innerText(), 'Órbita')
  await page.locator('#camera').click()
  await page.locator('[data-view="follow"]').click()
  await page.locator('#camera').click()
  if (!remote && (await page.locator('#record').isVisible())) {
    await page.locator('#record').click()
    await page.keyboard.press('Space')
    await page.waitForTimeout(1830)
    const download = page.waitForEvent('download', { timeout: cpu ? 60000 : 12000 })
    await page.locator('#recstop').click()
    const file = await download
    const { stat } = await import('node:fs/promises')
    assert.ok((await stat(await file.path())).size > 5000)
    assert.match(file.suggestedFilename(), /Afterflare-nitro-.+\.(webm|mp4)$/)
    if (process.env.AFTERFLARE_CAPTURE)
      await file.saveAs(process.env.AFTERFLARE_CAPTURE + '/' + file.suggestedFilename())
    await page.keyboard.press('Escape')
  } else await page.keyboard.press('Escape')
  await page.keyboard.press('r')
  await page.keyboard.press('h')
  assert.equal(await page.locator('header').isVisible(), false)
  await page.keyboard.press('h')
  await page.locator('#browse').click()
  await page.locator('#af-open-editor').click()
  assert.equal(await page.locator('#af-pattern option').count(), 39)
  await page.selectOption('#af-pattern', 'af-butterfly')
  await page.locator('.af-shape-view').evaluate((img) => img.decode())
  await page.click('#af-next-shape')
  await page.click('#af-prev-shape')
  assert.equal(await page.inputValue('#af-pattern'), 'af-butterfly')
  await page.locator('#af-rocket-name').fill('Sol granate')
  await page.locator('#af-save').click()
  await snap('workshop')
  await page.locator('#af-use').click()
  assert.equal(await page.locator('#current').textContent(), 'Sol granate')
  await page.keyboard.press('Space')
  await page.waitForSelector('#launch.stop')
  await page.keyboard.press('Escape')
  await page.waitForSelector('#launch:not(.stop)')
  for (const [id, label] of [
    ['chen-chins', '2 petardos'],
    ['traca-chinos', '2 tracas'],
  ]) {
    await page.evaluate((id) => (location.hash = id), id)
    await page.waitForSelector('#batch-tools:visible')
    await page.locator('#plus-pack').click()
    assert.equal(await page.locator('#quantity').textContent(), label)
    if (id === 'chen-chins') await page.locator('[data-layout=pile]').click()
    await snap(id)
    await page.locator('#launch').click()
    await page.waitForSelector('#launch.stop')
    await page.keyboard.press('Escape')
    await page.waitForSelector('#launch:not(.stop)')
  }
  await page.locator('#grains-open').click()
  await page.waitForSelector('#grain-auto')
  await page.locator('[data-grain="3"]').click()
  await page.mouse.move(736, 390)
  await page.mouse.down()
  await page.waitForFunction(() => document.querySelector('#grain-state').textContent.includes('%'), null, {
    timeout: cpu ? 30000 : 5000,
  })
  await page.mouse.up()
  await snap('polvos')
  await page.locator('#grain-clear').click()
  assert.equal(await page.locator('#grain-state').innerText(), 'Superficie vacía')
  await page.keyboard.press('2')
  await page.mouse.move(716, 445)
  await page.mouse.down()
  await page.waitForFunction(() => document.querySelector('#grain-state').textContent.includes('Listos'))
  await page.mouse.up()
  await page.locator('#grain-auto').click()
  await page.waitForFunction(() => document.querySelector('#grain-state').textContent.includes('%'))
  await page.keyboard.press('Escape')
  await page.waitForSelector('#launch:enabled')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.locator('#camera').click()
  const cam = await page.locator('#cameras').boundingBox()
  assert.ok(cam.x >= 0 && cam.x + cam.width <= 390)
  await page.keyboard.press('Escape')
  await page.locator('#wind').click()
  await page.waitForTimeout(350)
  await snap('mobile')
  const box = await page.locator('#breeze').boundingBox()
  assert.ok(box.x >= 0 && box.x + box.width <= 390)
  await page.keyboard.press('Escape')
  await page.locator('#browse').click()
  await page.locator('.grid [data-id="petra"]').click()
  await viewReady()
  await page.locator('#catalog-back').click()
  await page.locator('.grid [data-id="color-show"]').click()
  await choose()
  assert.equal(await page.locator('#current').textContent(), 'Color Show')
  assert.deepEqual(faults, [])
  console.log(
    'Chrome WebGL OK · ' +
      url +
      ' · ' +
      total +
      ' icons, showroom, packs, favorites, filters, light, launches, wind, sound, manual ignition, slow motion, pause, orbit, cameras, workshop and mobile panels',
  )
  if (!remote) {
    await origins(page)
    console.log('Rocket mix', await page.evaluate(checkAcoustics))
    console.log('Web Audio delays', await page.evaluate(checkDelay))
    console.log('Camera and scheduling', await page.evaluate(checkCameraAudio))
    console.log(
      'Batch ignition and contacts',
      await page.evaluate(async () => (await import('/scripts/batch.mjs')).checkBatch()),
    )
    const wake = await page.evaluate(async () => (await import('/scripts/flow.mjs')).checkWakes())
    console.log('Rocket trails', wake)
    if (process.env.AFTERFLARE_FLUID) {
      const samples = await page.evaluate(async () => (await import('/scripts/flow.mjs')).checkContinuity())
      console.log(
        'Minimum connected smoke fraction',
        Math.min(...samples.flatMap((x) => x.samples.map((m) => m.connected))),
      )
    }
    const flow = await page.evaluate(async () => (await import('/scripts/flow.mjs')).checkFlow())
    console.log('GPU fluid: still, right, left, wick', flow)
    for (const { first, last } of flow) {
      assert.ok(first.mass > 0 && last.mass > 0 && last.mass < first.mass)
      assert.ok(last.y > first.y)
      assert.ok(Math.abs(last.z + 7) < 0.05)
    }
    assert.ok(Math.abs(flow[0].last.x) < 0.05)
    assert.ok(flow[1].last.x > 0.4 && flow[2].last.x < -0.4)
    assert.ok(flow[3].last.x > 0.02)
    assert.deepEqual(faults, [])
    const audio = await page.evaluate(async (capture) => {
      const { StreetAudio } = await import('/src/audio.ts')
      const original = window.AudioContext
      let ctx
      const hz = 44100
      window.AudioContext = class extends OfflineAudioContext {
        constructor() {
          super(2, hz * 12, hz)
          ctx = this
        }
        resume() {
          return Promise.resolve()
        }
      }
      const sound = new StreetAudio()
      sound.start()
      const a = { x: -3, y: 0.1, z: -5 },
        b = { x: 4, y: 8, z: -24 }
      sound.play('fuse', a, 0.8)
      sound.play('bang', a, 1.2, 0.51)
      sound.play('paper', a, 0.42, 1.86)
      for (let j = 0; j < 12; j++)
        sound.play('motor', { ...b, y: 8 + j }, Math.min(1, 0.055 + j * 0.42), 2.1 + j * 0.075, 'roncador')
      sound.play('boom', b, 1, 3.25)
      for (let i = 0; i < 5; i++) sound.play('crackle', b, 0.5, 3.75 + i * 0.076)
      for (let i = 0; i < 6; i++) sound.play('hiss', a, 0.8, 5.6 + i * 0.4)
      for (let j = 0; j < 12; j++)
        sound.play('motor', { ...b, y: 8 + j }, Math.min(1, 0.055 + j * 0.42), 8.4 + j * 0.075, 'carcajada')
      sound.play('boom', b, 1, 9.52)
      window.AudioContext = original
      const buf = await ctx.startRendering()
      const stats = [0, 1].map((n) => {
        const values = buf.getChannelData(n)
        const peak = values.reduce((p, x) => Math.max(p, Math.abs(x)), 0)
        const rms = [
          [0, 0.4],
          [0.51, 0.85],
          [0.9, 1.8],
          [2.1, 3],
          [3.3, 4],
          [5.8, 7.6],
          [8.5, 9.3],
          [9.6, 10.1],
        ].map(([from, to]) =>
          Math.sqrt(values.subarray(from * hz, to * hz).reduce((s, x) => s + x * x, 0) / ((to - from) * hz)),
        )
        return { peak, rms }
      })
      const pcm = capture
        ? Array.from(buf.getChannelData(0), (x, i) => Math.round(16384 * (x + buf.getChannelData(1)[i])))
        : []
      return { stats, pcm }
    }, !!process.env.AFTERFLARE_CAPTURE)
    console.log('Offline mix', audio.stats)
    for (const channel of audio.stats) {
      assert.ok(channel.peak < 1 && channel.peak > 0.05)
      assert.ok(channel.rms.every((x) => Number.isFinite(x) && x > 0.0001))
    }
    assert.ok(audio.stats[0].rms[1] > audio.stats[1].rms[1])
    if (audio.pcm.length)
      await writeFile(process.env.AFTERFLARE_CAPTURE + '/synth.pcm', Buffer.from(new Int16Array(audio.pcm).buffer))
  }
  if (!cpu) {
    await page.setViewportSize({ width: 1440, height: 900 })
    await checkListener(page, url, snap)
    await checkRocketControls(page, url, snap)
    assert.deepEqual(faults, [])
  }
} finally {
  await browser.close()
  await server?.close()
}

// Redraw the static selector thumbnails from the same WebGL props used in the scene.
// Requires a locally installed Google Chrome and the project's dev dependencies.
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const root = fileURLToPath(new URL('../', import.meta.url))
const icons = new URL('../public/icons/', import.meta.url)
const server = await createServer({
  root,
  configFile: false,
  cacheDir: 'node_modules/.vite-icons',
  server: { host: '127.0.0.1', port: 0, watch: null, hmr: false },
  optimizeDeps: { include: ['three', 'three/addons/geometries/RoundedBoxGeometry.js'] },
  logLevel: 'error',
})
let browser
try {
  await server.listen()
  const { port } = server.httpServer.address()
  browser = await chromium.launch({
    channel: 'chrome',
    headless: true,
    args: process.env.AFTERFLARE_CPU
      ? ['--use-angle=swiftshader', '--disable-skia-graphite', '--disable-features=SkiaGraphite']
      : [],
  })
  const page = await browser.newPage()
  // Keep the studio independent of game startup, audio and asset loading.
  await page.route('**/studio.html', (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: '<!doctype html><meta charset="utf-8"><title>Afterflare</title>',
    }),
  )
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  await page.goto(`http://127.0.0.1:${port}/studio.html`)
  const files = await page.evaluate(async (prefix) => {
    const { catalog } = await import('/src/catalog.ts')
    const { Studio } = await import('/src/studio.ts')
    const { hasPackage } = await import('/src/products/package.ts')
    const viewport = document.createElement('canvas'),
      result = document.createElement('canvas')
    result.width = 384
    result.height = 288
    const ctx = result.getContext('2d', { willReadFrequently: true })
    ctx.imageSmoothingQuality = 'high'
    const studio = await Studio.make(viewport, true)
    studio.size(1152, 864)
    const icons = []
    for (const product of catalog) {
      if (!product.id.startsWith(prefix)) continue
      for (const pack of hasPackage(product) ? [false, true] : [false]) {
        studio.display(product, pack)
        studio.render()
        ctx.clearRect(0, 0, result.width, result.height)
        ctx.drawImage(viewport, 0, 0, result.width, result.height)
        const pixels = ctx.getImageData(0, 0, result.width, result.height).data
        let count = 0
        for (let i = 3; i < pixels.length; i += 4) if (pixels[i] > 80) count++
        if (count < 300) throw new Error('Empty image for ' + product.id)
        const name = product.id + (pack ? '-pack.webp' : '.webp')
        icons.push([name, result.toDataURL('image/webp', 0.96)])
        studio.clear()
      }
    }
    return icons
  }, process.env.AFTERFLARE_ICONS || '')
  if (errors.length) throw new Error(errors.join('\n').slice(0, 2000))
  await mkdir(icons, { recursive: true })
  const ids = new Set()
  for (const [id, url] of files) {
    if (!/^[a-z0-9-]+\.webp$/.test(id) || ids.has(id)) throw new Error(`Invalid icon name: ${id}`)
    ids.add(id)
    if (!url.startsWith('data:image/' + id.split('.').pop() + ';base64,'))
      throw new Error(`Rendering failed: ${id}`)
    await writeFile(new URL(id, icons), Buffer.from(url.split(',')[1], 'base64'))
  }
  console.log(`Rendered ${ids.size} product icons in public/icons`)
} finally {
  await browser?.close()
  await server.close()
}

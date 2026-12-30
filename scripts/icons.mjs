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
  browser = await chromium.launch({ channel: 'chrome', headless: true })
  const page = await browser.newPage()
  // Keep the studio independent of game startup, audio and asset loading.
  await page.route('**/studio.html', (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: '<!doctype html><meta charset="utf-8"><title>Afterflare</title>',
    }),
  )
  page.on('console', (msg) => {
    if (msg.type() === 'error') console.error(msg.text())
  })
  await page.goto(`http://127.0.0.1:${port}/studio.html`)
  const files = await page.evaluate(async () => {
    const { catalog } = await import('/src/catalog.ts')
    const { renderProductIcon, disposeIconRenderer } = await import('/src/products.ts')
    try {
      return catalog.map((item) => [item.id, renderProductIcon(item, 240)])
    } finally {
      disposeIconRenderer()
    }
  })
  await mkdir(icons, { recursive: true })
  const ids = new Set()
  for (const [id, url] of files) {
    if (!/^[a-z0-9-]+$/.test(id) || ids.has(id)) throw new Error(`Invalid icon name: ${id}`)
    ids.add(id)
    if (!url.startsWith('data:image/png;base64,')) throw new Error(`Rendering failed: ${id}`)
    await writeFile(new URL(`${id}.png`, icons), Buffer.from(url.split(',')[1], 'base64'))
  }
  console.log(`Rendered ${ids.size} product icons in public/icons`)
} finally {
  await browser?.close()
  await server.close()
}

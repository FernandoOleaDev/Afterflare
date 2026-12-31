// Redraw the static selector thumbnails from the same WebGL effects used in the scene.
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
  plugins: [
    {
      name: 'sky-scene',
      resolveId(id) {
        if (id === '/sky-scene.js') return id
      },
      load(id) {
        if (id === '/sky-scene.js') return 'export * from "three"'
      },
    },
  ],
  cacheDir: 'node_modules/.vite-skies',
  server: { host: '127.0.0.1', port: 0, watch: null, hmr: false },
  optimizeDeps: {
    include: ['three', 'three/addons/postprocessing/UnrealBloomPass.js', 'three/addons/postprocessing/Pass.js'],
  },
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
  // Render the live integrator with the reference lens in an empty night sky.
  // Frame a characteristic moment. No animation or image is read by gameplay.
  const files = await page.evaluate(
    async (only) => {
      const { premieres } = await import('/src/catalog.ts')
      const { showProgram } = await import('/src/shows.ts')
      const { Fireworks } = await import('/src/fx.ts')
      const { lens } = await import('/src/world/lens.ts')
      const { Vector3, PointLight, Scene, Color, PerspectiveCamera, WebGLRenderer } = await import('/sky-scene.js')
      const viewport = new WebGLRenderer({ preserveDrawingBuffer: true })
      viewport.setSize(960, 720)
      const result = document.createElement('canvas')
      result.width = 480
      result.height = 360
      const ctx = result.getContext('2d')
      ctx.imageSmoothingQuality = 'high'
      const scene = new Scene()
      scene.background = new Color('#090d19')
      const eye = new PerspectiveCamera(38, 4 / 3, 0.2, 420)
      const render = lens(viewport, scene, eye, new PointLight())
      const fx = new Fireworks(scene, () => {})
      const wind = new Vector3(0.52, 0, 0.2)
      const icons = []
      const seconds = {
        spider: 0.83,
        jellyfish: 1.37,
        twin: 1.28,
        crossette: 1.22,
        bouquet: 1.2,
        horsetail: 1.52,
        waterfall: 1.68,
        kamuro: 1.68,
        willow: 1.64,
        ghost: 1.28,
        crackle: 1.04,
      }
      const showTimes = {
        mascara: 9.18,
        nieve: 13.9,
        eclipse: 11.45,
        latido: 12.62,
        contrapunto: 9.15,
        torbellino: 10.15,
        apoteosis: 33.69,
        'marea-viva': 13.14,
        'gran-via': 7.79,
        sismografo: 7.11,
        tormenta: 18.62,
        invernadero: 10.96,
        geometria: 20.55,
        planetario: 16.93,
        pendulo: 11.8,
        levante: 11.15,
        azahar: 13.24,
        abanicos: 8.61,
      }
      for (const p of premieres) {
        if (only && !only.includes(p.id)) continue
        const single = !!p.effect
        let noise = 37
        for (const c of p.id) noise = (31 * noise + c.charCodeAt(0)) | 0
        Math.random = () => (noise = (Math.imul(1664525, noise) + 1013904223) >>> 0) / 4294967296
        fx.clear()
        fx.setView(new Vector3(0, 0, -1), eye.quaternion)
        fx.fire(p, new Vector3(0, 0.51, 0))
        const t = single
          ? fx.flightTime + (seconds[p.effect] ?? 1.07)
          : (showTimes[p.id.slice(3)] ?? showProgram(p).shots.at(-1).at + 3.1)
        for (let f = 0; f < Math.round(t * 30); f++) fx.update(1 / 30, wind, false)
        const points = fx.embers.filter((e) => e.aerial && e.y > 2)
        if (!points.length) throw Error('Empty aerial view ' + p.id)
        if (['waterfall', 'horsetail'].includes(p.effect))
          points.push(...points.flatMap((s) => s.history.filter((k) => s.age - k.age < s.trail)))
        const range = (k) => {
          const values = points.map((e) => e[k]).sort((a, b) => a - b)
          return [values[Math.floor(values.length * 0.01)], values[Math.floor(values.length * 0.99)]]
        }
        const [x, X] = range('x'),
          [y, Y] = range('y'),
          [z, Z] = range('z')
        const width = Math.max(21, (X - x) * 0.75, Y - y)
        eye.position.set((x + X) / 2, (y + Y) / 2, (z + Z) / 2 + 150)
        eye.zoom = 103 / (width * 1.28)
        eye.updateProjectionMatrix()
        render(0)
        ctx.drawImage(viewport.domElement, 0, 0, 480, 360)
        icons.push([p.id + '-sky.webp', result.toDataURL('image/webp', 0.95)])
      }
      fx.dispose()
      viewport.dispose()
      return icons
    },
    process.argv.slice(2).length ? process.argv.slice(2) : null,
  )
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

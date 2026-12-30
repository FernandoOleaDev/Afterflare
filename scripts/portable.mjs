import { build } from 'vite'
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { strict as assert } from 'node:assert'

const media = {}
for (const dir of ['icons', 'surfaces']) {
  for (const name of await readdir('public/' + dir)) {
    if (!/\.(webp|png)$/.test(name)) continue
    const key = dir + '/' + name
    const bytes = await readFile('public/' + key)
    media[key] = 'data:image/' + name.split('.').pop() + ';base64,' + bytes.toString('base64')
  }
}
const logo = 'data:image/svg+xml;base64,' + (await readFile('public/burst.svg')).toString('base64')
const notices = await Promise.all(
  (await readdir('public/licenses')).map((f) => readFile('public/licenses/' + f, 'utf8')),
)
const result = await build({
  mode: 'portable',
  logLevel: 'error',
  define: { __AFTERFLARE_MEDIA__: JSON.stringify(media) },
  build: { write: false, assetsInlineLimit: 256000, copyPublicDir: false },
})
const { output } = Array.isArray(result) ? result[0] : result
const app = output.find((asset) => asset.type === 'chunk' && asset.isEntry)
const style = output.find((asset) => asset.fileName.endsWith('.css'))
const index = output.find((asset) => asset.fileName === 'index.html')
assert.ok(app && style && index)
const html = String(index.source)
  .replaceAll('./burst.svg', logo)
  .replace(/<link rel="preload".*?>/, '')
  .replace(
    /<script type="module".*?<\/script>/,
    () => '<script type="module">' + app.code.replaceAll('</script', '<\\/script') + '</script>',
  )
  .replace(/<link rel="stylesheet".*?>/, () => '<style>' + style.source + '</style>')
  .replace(
    '</body>',
    () =>
      '<template id="licenses"><pre>' +
      notices.join('\n').replaceAll('&', '&amp;').replaceAll('<', '&lt;') +
      '</pre></template></body>',
  )
assert.ok(!html.includes('./assets/') && html.includes('data:image/webp') && html.includes('data:image/png'))
await mkdir('dist', { recursive: true })
await writeFile('dist/Afterflare.html', html)
console.log('Portable build: dist/Afterflare.html')

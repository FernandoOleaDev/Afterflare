import {
  Check,
  ChevronLeft,
  ChevronRight,
  Dice5,
  Plus,
  Rocket,
  Save,
  Sparkles,
  Trash2,
  X,
  createElement,
} from 'lucide'
import type { Product, Pattern } from './catalog'
import { assetURL } from './assets'
import type { SkyEffect } from './effects'
import { skyRockets, effectNames } from './skyCollection'
import { renderProductIcon } from './products'
import './editor.css'

type Shape = Exclude<Pattern, 'multi'>
type Design = Pick<Product, 'name' | 'colors' | 'wrap' | 'trailColor' | 'fadeColor'> & {
  id: string
  pattern: Shape
  effect?: SkyEffect
}
const patterns: Record<Shape, string> = {
  chrysanthemum: 'Crisantemo',
  peony: 'Peonía',
  ring: 'Anillo',
  palm: 'Palmera',
  willow: 'Sauce',
  crackle: 'Crepitante',
  strobe: 'Destellos',
}
const palette = {
  '#ff3357': 'Carmesí',
  '#ff833b': 'Mandarina',
  '#ffc64b': 'Oro',
  '#56ff99': 'Menta',
  '#43ddff': 'Hielo',
  '#527aff': 'Azul',
  '#b26aff': 'Violeta',
  '#ff64ce': 'Rosa',
  '#fff8ef': 'Marfil',
}
const swatches = Object.keys(palette)
const shapes = Object.keys(patterns) as Shape[]
// Keep the seven original option values and a compatible fallback pattern
// in each saved design. In particular, 'willow' and 'af-willow' are distinct.
const sources = new Map(skyRockets.map((p) => [p.id, p]))
const group = (p: Product) => {
  if (p.effect === 'jellyfish' || p.effect === 'leaves' || p.pattern === 'willow') return 'Caídas'
  if (p.pattern === 'ring') return 'Figuras'
  if (p.pattern === 'multi' || p.effect === 'ghost') return 'Movimiento y estallidos'
  return 'Coronas'
}

function shape(key: string): Pick<Design, 'pattern' | 'effect'> {
  const source = sources.get(key)
  if (!source) return { pattern: key as Shape }
  return { pattern: source.pattern === 'multi' ? 'chrysanthemum' : source.pattern, effect: source.effect }
}
const shapeName = (d: Design) => (d.effect ? effectNames[d.effect] : patterns[d.pattern])
const storageKey = 'afterflare.rocket-designs.v1'
const validName = (s: unknown): s is string =>
  typeof s === 'string' && /^[\p{L}\p{N}][\p{L}\p{N} -]{0,17}$/u.test(s)
const validColor = (s: unknown): s is string => typeof s === 'string' && /^#[\da-f]{6}$/i.test(s)
const uid = () => 'custom-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 9)
function fresh(): Design {
  return {
    id: uid(),
    name: 'Solsticio',
    pattern: 'chrysanthemum',
    colors: ['#ff3357', '#ff64ce', '#ffc64b'],
    wrap: '#eb385a',
    trailColor: '#ffc64b',
  }
}

function load() {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(storageKey) || '[]')
    if (!Array.isArray(data)) return []
    return data.filter(
      (d): d is Design =>
        d &&
        typeof d.id === 'string' &&
        /^custom-[a-z0-9-]{1,48}$/.test(d.id) &&
        validName(d.name) &&
        shapes.includes(d.pattern) &&
        (d.effect === undefined || (typeof d.effect === 'string' && sources.has('af-' + d.effect))) &&
        Array.isArray(d.colors) &&
        d.colors.length > 0 &&
        d.colors.length <= swatches.length &&
        d.colors.every((c: unknown) => typeof c === 'string' && swatches.includes(c)) &&
        validColor(d.wrap) &&
        (d.trailColor === undefined || validColor(d.trailColor)) &&
        (d.fadeColor === undefined || validColor(d.fadeColor)),
    )
  } catch {
    return []
  }
}

// Presets store only appearance. All game behaviour comes from the same
// fictional single-rocket profile, even when local storage is modified.
function product(d: Design): Product {
  return {
    kind: 'rocket',
    id: d.id,
    name: d.name,
    label: d.name,
    pattern: d.pattern,
    effect: d.effect,
    colors: [...d.colors],
    wrap: d.wrap,
    trailColor: d.trailColor,
    fadeColor: d.fadeColor,
    shots: 1,
    power: 1,
    duration: 1.15,
    reference: '',
    description: shapeName(d) + ' del taller de Afterflare. Abre el catálogo para editar tus diseños.',
  }
}

// A still colour study of the selected effect. The street uses the full
// simulator, so this sketch never starts a second simulation in the dialog.
function sketch(canvas: HTMLCanvasElement, d: Design) {
  const c = canvas.getContext('2d')!
  const { pattern, colors } = d
  let seed = 9421
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  c.clearRect(0, 0, canvas.width, canvas.height)
  c.save()
  c.scale(2, 2)
  c.translate(185, 156)
  c.globalCompositeOperation = 'lighter'
  function glow(x: number, y: number, r: number, color: string, strength: number) {
    const g = c.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, color)
    g.addColorStop(0.24, color + '53')
    g.addColorStop(1, color + '00')
    c.fillStyle = g
    c.globalAlpha = strength
    c.fillRect(x - r, y - r, 2 * r, 2 * r)
  }
  for (let i = 0; i < 220; i++)
    glow(rand() * 370 - 185, rand() * 322 - 161, 0.4 + rand() * 1.25, '#aec7ff', 0.15 + rand() * 0.65)
  const palm = pattern === 'palm',
    ring = pattern === 'ring',
    willow = pattern === 'willow'
  const count = palm ? 65 : ring ? 81 : 154
  for (let i = 0; i < count; i++) {
    const a = 2 * Math.PI * (palm ? Math.floor(i / 5) / 13 + rand() * 0.012 : i / count)
    const radius = ring
      ? 121 + rand() * 5
      : palm
        ? 107 + rand() * 30
        : 25 + Math.sqrt(1 - rand() ** 2) * rand() ** 0.34 * 116
    const x = radius * Math.cos(a)
    const y = radius * Math.sin(a) * (ring ? 0.79 : willow ? 0.65 : 0.92) - (willow ? 51 : palm ? 24 : 11)
    const sag = willow ? 68 + rand() * 41 : palm ? 43 + rand() * 9 : ring ? 11 : 20
    const ink = colors[i % colors.length]
    const end = d.fadeColor ?? ink
    const tail = d.trailColor ?? (ring || pattern === 'peony' ? ink : '#ffb759')
    const offset = ring ? 0.93 : pattern === 'peony' ? 0.71 : 0.05 + rand() * 0.25
    const path = (t: number) => [x * t, y * t + sag * t * t]
    const g = c.createLinearGradient(0, 0, x, y + sag)
    g.addColorStop(0, tail + '00')
    g.addColorStop(0.57, tail)
    g.addColorStop(0.9, ink)
    g.addColorStop(1, end)
    c.strokeStyle = g
    c.lineWidth = 0.4 + rand() * 0.8
    c.globalAlpha = 0.22 + rand() * 0.68
    c.beginPath()
    for (let k = 0; k <= 17; k++) {
      const [px, py] = path(offset + ((1 - offset) * k) / 17)
      if (!k) c.moveTo(px, py)
      else if (pattern === 'strobe' && k % 4 === 0) c.moveTo(px, py)
      else c.lineTo(px, py)
    }
    c.stroke()
    for (let j = 0; j < 7; j++) {
      const [px, py] = path(offset + rand() * (1 - offset))
      glow(px + rand() * 3 - 1.5, py + rand() * 3 - 1.5, rand() * 2.2, tail, 0.74)
    }
    const tip = y + sag
    glow(x, tip, 8 + rand() * 9, end, 0.48)
    glow(x, tip, 3.8, end, 0.97)
    glow(x, tip, 1.9, '#ffffff', 0.9)
    if (pattern === 'crackle')
      for (let j = 0; j < 12; j++) glow(x + rand() * 22 - 11, tip + rand() * 22 - 11, 2, ink, 0.88)
    if (pattern === 'strobe' && i % 4 === 0) {
      c.fillStyle = '#fffbec'
      c.fillRect(x - 0.45, tip - 6, 0.9, 12)
      c.fillRect(x - 4, tip - 0.45, 8, 0.9)
    }
  }
  if (!ring) glow(0, 0, 67, d.trailColor || colors[0], 0.57)
  c.restore()
}

export function installEditor(use: (p: Product) => void) {
  const library = document.querySelector<HTMLDialogElement>('#library')!
  const open = document.createElement('button')
  open.id = 'af-open-editor'
  open.append(createElement(Sparkles), 'Taller de cohetes')
  open.setAttribute('aria-haspopup', 'dialog')
  library.querySelector('.modal-header .close')!.before(open)
  const dialog = document.createElement('dialog')
  dialog.id = 'af-editor'
  dialog.setAttribute('aria-labelledby', 'af-editor-title')
  dialog.innerHTML = `
    <div class="modal-header">
      <h2 id="af-editor-title">Taller de cohetes</h2>
      <button class="close" aria-label="Volver al catálogo"></button>
    </div>
    <div class="af-editor-body">
      <div class="af-study">
        <canvas width="740" height="644" aria-hidden="true"></canvas>
        <img class="af-shape-view" alt="" draggable="false" hidden>
        <div class="af-legend">
          <img alt="" draggable="false">
          <div><small>Vista previa</small><strong></strong><span></span>
            <div class="af-design-palette" aria-label="Colores elegidos"></div>
          </div>
        </div>
      </div>
      <div class="af-controls">
        <div class="af-shelf">
          <select aria-label="Mis diseños" id="af-presets"></select>
          <button id="af-new" title="Nuevo diseño">Nuevo</button>
          <button id="af-delete" aria-label="Eliminar diseño" title="Eliminar diseño"></button>
        </div>
        <div class="af-line"><label for="af-rocket-name">Nombre</label>
          <button id="af-roll" type="button" title="Generar un diseño nuevo al azar">Al azar</button>
        </div>
        <input type="text" id="af-rocket-name" maxlength="18" required autocomplete="off" spellcheck="false">
        <label for="af-pattern">Forma <span class="af-shape-count"></span></label>
        <div class="af-shape-controls">
          <button type="button" id="af-prev-shape" aria-label="Forma anterior"></button>
          <select id="af-pattern"></select>
          <button type="button" id="af-next-shape" aria-label="Forma siguiente"></button>
        </div>
        <fieldset><legend>Colores de la explosión</legend><div class="af-swatches"></div></fieldset>
        <div class="af-finishes">
          <label>Papel<input type="color" id="af-wrap"></label>
          <label>Estela<select id="af-trail"></select></label>
          <label>Color final<select id="af-fade"></select></label>
        </div>
      </div>
    </div>
    <div class="af-editor-actions">
      <div role="status" aria-live="polite"></div>
      <button id="af-save">Guardar</button>
      <button id="af-use">Usar cohete</button>
    </div>`
  library.after(dialog)
  const el = <T extends HTMLElement = HTMLButtonElement>(selector: string) => dialog.querySelector<T>(selector)!
  const close = el('.close'),
    save = el('#af-save'),
    remove = el('#af-delete')
  const name = el<HTMLInputElement>('#af-rocket-name')
  const list = el<HTMLSelectElement>('#af-presets'),
    pattern = el<HTMLSelectElement>('#af-pattern')
  const wrap = el<HTMLInputElement>('#af-wrap')
  const trail = el<HTMLSelectElement>('#af-trail'),
    fade = el<HTMLSelectElement>('#af-fade')
  const status = el<HTMLElement>('[role=status]')
  const icon = el<HTMLImageElement>('.af-legend img')
  const preview = el<HTMLImageElement>('.af-shape-view')
  const canvas = el<HTMLCanvasElement>('canvas')
  const strip = el<HTMLElement>('.af-design-palette')
  let draft = fresh()
  let presets = load()
  let thumb = 0
  let confirming = false
  const copy = (d: Design) => ({ ...d, colors: [...d.colors] })
  close.append(createElement(X))
  el('#af-roll').prepend(createElement(Dice5))
  el('#af-new').prepend(createElement(Plus))
  remove.append(createElement(Trash2))
  save.prepend(createElement(Save))
  el('#af-use').prepend(createElement(Rocket))
  function section(title: string) {
    const group = document.createElement('optgroup')
    group.label = title
    pattern.append(group)
    return group
  }
  for (const name of ['Figuras', 'Movimiento y estallidos', 'Caídas', 'Coronas']) {
    const options = section(name)
    for (const source of skyRockets) {
      if (source.effect && group(source) === name)
        options.append(new Option(effectNames[source.effect], source.id))
    }
  }
  const classic = section('Clásicas')
  for (const key of shapes) classic.append(new Option(patterns[key], key))
  function stepShape(selector: string, step: number) {
    const button = el(selector)
    button.append(createElement(step < 0 ? ChevronLeft : ChevronRight))
    button.onclick = () => {
      pattern.selectedIndex = (pattern.selectedIndex + step + pattern.length) % pattern.length
      update()
    }
  }
  stepShape('#af-prev-shape', -1)
  stepShape('#af-next-shape', 1)
  trail.add(new Option('Natural', ''))
  fade.add(new Option('Original', ''))
  for (const [hex, title] of Object.entries(palette)) {
    trail.add(new Option(title, hex))
    fade.add(new Option(title, hex))
    const b = document.createElement('button')
    b.style.setProperty('--swatch', hex)
    b.title = title
    b.setAttribute('aria-label', title)
    b.append(createElement(Check))
    b.onclick = () => {
      if (draft.colors.length === 1 && draft.colors[0] === hex) {
        status.textContent = 'Elige al menos un color.'
        return
      }
      draft.colors = draft.colors.includes(hex) ? draft.colors.filter((c) => c !== hex) : [...draft.colors, hex]
      update()
    }
    el<HTMLElement>('.af-swatches').append(b)
  }
  function message(text: string) {
    status.textContent = text
    confirming = false
    remove.classList.remove('af-confirm')
    remove.title = 'Eliminar diseño'
    remove.setAttribute('aria-label', remove.title)
  }
  function update() {
    message('')
    const title = name.value.trim().normalize('NFC')
    const valid = validName(title)
    name.setCustomValidity(
      valid ? '' : 'Escribe un nombre de hasta 18 letras o números. Puedes incluir espacios y guiones.',
    )
    draft.name = valid ? title : 'Sin nombre'
    const choice = shape(pattern.value)
    draft.pattern = choice.pattern
    draft.effect = choice.effect
    draft.wrap = wrap.value
    draft.trailColor = trail.value || undefined
    draft.fadeColor = fade.value || undefined
    dialog
      .querySelectorAll('.af-swatches button')
      .forEach((b, i) => b.setAttribute('aria-pressed', String(draft.colors.includes(swatches[i]))))
    // Use the simulator's reference frame for complex shapes. The colour
    // strip shows the actual ordered palette, independently of the sample.
    canvas.hidden = !!draft.effect
    preview.hidden = !draft.effect
    if (draft.effect) {
      const src = assetURL('icons/af-' + draft.effect + '-sky.webp')
      if (preview.getAttribute('src') !== src) preview.src = src
      preview.alt = 'Ejemplo de ' + shapeName(draft) + ' con los colores del catálogo'
    } else sketch(canvas, draft)
    strip.replaceChildren(
      ...draft.colors.map((color) => {
        const chip = document.createElement('i')
        chip.style.background = color
        return chip
      }),
    )
    el<HTMLElement>('.af-shape-count').textContent = pattern.selectedIndex + 1 + ' / ' + pattern.length
    el<HTMLElement>('.af-legend small').textContent = draft.effect ? 'Muestra de la forma' : 'Vista previa'
    el<HTMLElement>('.af-legend strong').textContent = draft.name
    el<HTMLElement>('.af-legend span').textContent = shapeName(draft)
    clearTimeout(thumb)
    thumb = window.setTimeout(() => {
      if (!dialog.open) return
      try {
        icon.src = renderProductIcon(product(draft), 168)
        icon.hidden = false
      } catch {
        icon.hidden = true
      }
    }, 95)
  }
  function edit(design: Design) {
    draft = copy(design)
    name.value = draft.name
    pattern.value = draft.effect ? 'af-' + draft.effect : draft.pattern
    wrap.value = draft.wrap
    trail.value = draft.trailColor || ''
    fade.value = draft.fadeColor || ''
    list.replaceChildren(new Option('Nuevo diseño', ''), ...presets.map((d) => new Option(d.name, d.id)))
    const existing = presets.some((d) => d.id === draft.id)
    list.value = existing ? draft.id : ''
    remove.disabled = !existing
    update()
  }
  function persist(next: Design[]) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      message('No se pudo guardar en este navegador.')
      return false
    }
    presets = next
    return true
  }
  name.oninput = wrap.oninput = update
  pattern.onchange = trail.onchange = fade.onchange = update
  el('#af-new').onclick = () => {
    edit(fresh())
    name.select()
  }
  list.onchange = () => edit(presets.find((d) => d.id === list.value) ?? fresh())
  el('#af-roll').onclick = () => {
    const pick = <T>(values: T[]) => values[Math.floor(Math.random() * values.length)]
    edit({
      ...fresh(),
      name:
        pick(['Aster', 'Iris', 'Boreal', 'Delta', 'Cenit', 'Vega', 'Nova']) +
        ' ' +
        (1 + Math.floor(Math.random() * 99)),
      ...shape(pick(Array.from(pattern.options)).value),
      colors: [...new Set([pick(swatches), pick(swatches), pick(swatches)])],
      wrap: pick(swatches),
      trailColor: pick(swatches),
      fadeColor: pick(swatches),
    })
  }
  save.onclick = () => {
    if (!name.reportValidity()) return
    const next = [copy(draft), ...presets.filter((d) => d.id !== draft.id)]
    if (!persist(next)) return
    edit(draft)
    message('Guardado en este navegador.')
  }
  remove.onclick = () => {
    if (!confirming) {
      confirming = true
      status.textContent = 'Pulsa la papelera otra vez para eliminar el diseño.'
      remove.classList.add('af-confirm')
      remove.title = 'Confirmar eliminación'
      remove.setAttribute('aria-label', remove.title)
      return
    }
    if (!persist(presets.filter((d) => d.id !== draft.id))) return
    edit(fresh())
    message('Diseño eliminado.')
    list.focus()
  }
  remove.onblur = () => {
    if (confirming) message('')
  }
  open.onclick = () => {
    dialog.showModal()
    edit(draft)
  }
  close.onclick = () => dialog.close()
  el('#af-use').onclick = () => {
    if (!name.reportValidity()) return
    dialog.close()
    library.close()
    use(product(draft))
  }
}

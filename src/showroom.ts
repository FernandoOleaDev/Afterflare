import { createElement, Heart, Check, ChevronRight } from 'lucide'
import { assetURL } from './assets'
import { families, newIds, familyName, type Product, type Kind } from './catalog'
import { identity } from './products/identity'
import { hasPackage as packed } from './products/package'
import { effectNames } from './skyCollection'
import { showProgram } from './shows'
import { Studio } from './studio'
import './showroom.css'

const get = <E extends HTMLElement = HTMLElement>(s: string) => document.querySelector<E>(s)!
const button = (s: string) => get<HTMLButtonElement>(s)
const press = (el: Element, on: boolean) => el.setAttribute('aria-pressed', String(on))
const label = (s: string, value: string) => (get(s).textContent = value)
const narrow = matchMedia('(max-width: 860px)')
const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
const savedKey = 'afterflare.favorites.v1'
const tint = (p: Product) => identity[p.id]?.base ?? p.wrap
const color = (p: Product) => identity[p.id]?.accent ?? p.colors[0]
export function illustration(p: Product, unit: string) {
  return packed(p) && !!identity[p.id] ? assetURL('icons/' + p.id + '-pack.webp') : unit
}
export function paint(target: HTMLElement, p: Product) {
  target.style.setProperty('--ink', tint(p))
  target.style.setProperty('--foil', color(p))
}
function palette(s: string, p: Product) {
  const element = get(s)
  element.setAttribute('aria-hidden', 'true')
  element.replaceChildren(
    ...p.colors.slice(0, 6).map((c) => {
      const dot = document.createElement('i')
      dot.style.setProperty('--pigment', c)
      return dot
    }),
  )
}

type Mode = 'piece' | 'pack' | 'photo' | 'sky'
const skyPreview = (p: Product) => assetURL('icons/' + p.id + '-sky.webp')
const effectsOf = (p: Product) => (p.effect ? [p.effect] : (showProgram(p)?.effects ?? []))

function score(product: Product) {
  const box = get('#show-score')
  const program = showProgram(product)
  box.hidden = !program
  if (!program) return
  label('#show-score b', program.formation)
  label('#show-score span', program.effects.length + ' efectos · ' + product.duration + ' s')
  const track = get('.score-track')
  const names = program.effects.map((effect) => effectNames[effect]).join(', ')
  track.setAttribute('aria-label', 'Secuencia de disparos. ' + names)
  track.title = names
  track.replaceChildren(
    ...program.shots.map((shot) => {
      const point = document.createElement('i')
      point.style.left = (100 * shot.at) / product.duration + '%'
      point.style.bottom = shot.tier * 75 + '%'
      point.style.backgroundColor = product.colors[shot.color % product.colors.length]
      point.title = shot.at.toFixed(1).replace('.', ',') + ' s · ' + effectNames[shot.effect]
      return point
    }),
  )
}

type Inventory = {
  items: Product[]
  current: () => number
  pick: (index: number) => void
  image: (index: number) => string
  suspend: (on: boolean) => void
}
export function showroom({ items, current, pick, image, suspend }: Inventory) {
  const library = get<HTMLDialogElement>('#library'),
    info = get<HTMLDialogElement>('#info')
  const inspector = get('#inspector'),
    grid = get('.grid'),
    empty = get('#no-results')
  const query = get<HTMLInputElement>('#find'),
    category = get<HTMLSelectElement>('#category')
  const canvas = get<HTMLCanvasElement>('#model'),
    bay = get('.turntable')
  const photo = get<HTMLImageElement>('#photo'),
    poster = get<HTMLImageElement>('#poster')
  const credit = get<HTMLAnchorElement>('#photo-credit')
  const ref = get<HTMLAnchorElement>('#source')
  const guide = get('#guide'),
    zoom = get('.lens-keys')
  const sky = get<HTMLImageElement>('#sky-view')
  const effectPicker = get<HTMLSelectElement>('#effect-picker')
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-premiere]'))
  label('#premieres-badge', '+' + newIds.size)
  effectPicker.add(new Option('Todos los efectos', ''))
  for (const [effect, title] of Object.entries(effectNames).sort((a, b) => a[1].localeCompare(b[1], 'es')))
    effectPicker.add(new Option(title, effect))
  effectPicker.onchange = () => filter()
  for (const tab of tabs) {
    const kind = tab.dataset.premiere
    if (kind)
      tab.querySelector('span')!.textContent = String(
        items.filter((p) => newIds.has(p.id) && p.kind === kind).length,
      )
    tab.onclick = () => {
      category.value = kind || ''
      filter()
    }
  }
  const photos = button('#real-photos')
  const loupe = button('#inspect-photo')
  let authentic = false
  const pins = new Set<string>()
  try {
    const ids: unknown = JSON.parse(localStorage.getItem(savedKey) || '[]')
    if (Array.isArray(ids)) for (const id of ids) if (items.some((p) => p.id === id)) pins.add(id)
  } catch {}
  let mode: Mode = 'piece',
    index = 0,
    matching: number[] = [],
    newest = false,
    starred = false
  let studio: Studio | undefined, preparation: Promise<Studio> | undefined
  let ticket = 0,
    timer = 0,
    photoTimer = 0
  let comparing = false,
    lastObject: Mode = 'piece'
  const compare = button('#compare')
  compare.onclick = () => {
    expand(true)
    comparing = true
    exhibit(lastObject)
  }
  const isOpen = () => library.open || info.open
  const focused = () => items[index]
  const active = () => items[current()]
  function heart(b: HTMLButtonElement, p: Product) {
    const marked = pins.has(p.id)
    press(b, marked)
    b.hidden = p.id.startsWith('custom-')
    b.title = marked ? 'Quitar de favoritos' : 'Añadir a favoritos'
    b.setAttribute('aria-label', b.title + ' · ' + p.name)
  }
  function updateActive() {
    heart(button('#pin'), active())
    palette('#palette', active())
  }
  function toggle(i: number) {
    const id = items[i].id
    if (pins.has(id)) pins.delete(id)
    else pins.add(id)
    try {
      localStorage.setItem(savedKey, JSON.stringify([...pins]))
    } catch {}
    updateActive()
    if (!isOpen()) return
    if (starred && library.open) filter(false)
    else {
      const fav = grid.querySelector<HTMLButtonElement>('[data-save="' + i + '"]')
      if (fav) heart(fav, items[i])
      label('#fav-count', String(pins.size))
      heart(button('#save-fav'), focused())
    }
  }
  button('#pin').onclick = () => toggle(current())
  button('#save-fav').onclick = () => toggle(index)
  function resize() {
    if (studio && isOpen() && !bay.hidden) studio.size(bay.clientWidth, bay.clientHeight)
  }
  new ResizeObserver(resize).observe(bay)
  const points = new Map<number, { x: number; y: number }>()
  const distance = () => {
    const [a, b] = [...points.values()]
    return b ? Math.hypot(a.x - b.x, a.y - b.y) : 0
  }
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId)
    points.set(e.pointerId, { x: e.clientX, y: e.clientY })
  }
  canvas.onlostpointercapture = canvas.onpointerup = canvas.onpointercancel = (e) => points.delete(e.pointerId)
  canvas.onpointermove = (e) => {
    const pointer = points.get(e.pointerId)
    if (!pointer || !studio) return
    const span = distance(),
      x = e.clientX - pointer.x,
      y = e.clientY - pointer.y
    pointer.x = e.clientX
    pointer.y = e.clientY
    if (span > 2 && points.size === 2) studio.magnify(distance() / span)
    else if (e.shiftKey || e.buttons === 2) studio.pan(x / canvas.clientWidth, y / canvas.clientHeight)
    else studio.turn(x, y)
  }
  canvas.oncontextmenu = (e) => e.preventDefault()
  canvas.ondblclick = () => studio?.reset()
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault()
      studio?.magnify(Math.exp(-Math.max(-160, Math.min(160, e.deltaY)) * 0.002))
    },
    { passive: false },
  )
  canvas.onkeydown = (e) => {
    if (!studio) return
    switch (e.key) {
      case 'ArrowLeft':
        studio.turn(-19, 0)
        break
      case 'ArrowRight':
        studio.turn(19, 0)
        break
      case 'ArrowUp':
        studio.turn(0, -19)
        break
      case 'ArrowDown':
        studio.turn(0, 19)
        break
      case '+':
      case '=':
        studio.magnify(1.22)
        break
      case '-':
        studio.magnify(1 / 1.22)
        break
      case '0':
      case 'Home':
        studio.reset()
        break
      default:
        return
    }
    e.preventDefault()
    e.stopPropagation()
  }
  button('#out').onclick = () => studio?.magnify(1 / 1.25)
  button('#in').onclick = () => studio?.magnify(1.25)
  button('#reset-view').onclick = () => studio?.reset()
  function expand(on: boolean) {
    inspector.classList.toggle('expanded', on)
    const dialog = inspector.closest('dialog')
    dialog?.classList.toggle('wide', on)
    const b = button('#enlarge')
    b.title = on ? 'Reducir visor' : 'Ampliar visor'
    b.setAttribute('aria-label', b.title)
    press(b, on)
    if (!on && comparing) {
      comparing = false
      if (isOpen()) exhibit('photo')
    }
    resize()
  }
  button('#enlarge').onclick = () => expand(!inspector.classList.contains('expanded'))
  function magnifyPhoto(on: boolean) {
    photo.classList.toggle('magnified', on)
    press(loupe, on)
    loupe.title = on ? 'Reducir foto' : 'Ampliar foto'
    loupe.setAttribute('aria-label', loupe.title)
    if (!on) photo.style.removeProperty('transform-origin')
  }
  function focusPhoto(e: PointerEvent | MouseEvent) {
    const box = photo.parentElement!.getBoundingClientRect()
    const pos = (n: number, size: number) => Math.max(0, Math.min(100, (n / size) * 100)) + '%'
    photo.style.transformOrigin = pos(e.clientX - box.x, box.width) + ' ' + pos(e.clientY - box.y, box.height)
  }
  photo.onpointermove = (e) => {
    if (photo.classList.contains('magnified')) focusPhoto(e)
  }
  photo.onclick = (e) => {
    focusPhoto(e)
    magnifyPhoto(!photo.classList.contains('magnified'))
  }
  loupe.onclick = () => magnifyPhoto(!photo.classList.contains('magnified'))
  function cancelLoad() {
    loupe.hidden = true
    magnifyPhoto(false)
    ticket++
    clearTimeout(timer)
    clearTimeout(photoTimer)
    points.clear()
    photo.onload = photo.onerror = null
    photo.removeAttribute('src')
  }
  function exhibit(which: Mode) {
    const product = focused(),
      meta = identity[product.id]
    mode = which
    cancelLoad()
    const stamp = ticket
    if (mode === 'photo') comparing = false
    else lastObject = mode
    const inSky = mode === 'sky'
    sky.hidden = !inSky
    if (inSky) {
      sky.src = skyPreview(product)
      sky.alt = 'Vista de ' + product.name + ' en la simulación'
    }
    const original = (mode === 'photo' || comparing) && !!meta?.photo
    inspector.classList.toggle('comparing', comparing)
    compare.hidden = !original || comparing
    get('.photo-bay').hidden = !original
    bay.hidden = inSky || (original && !comparing)
    zoom.hidden = bay.hidden
    guide.hidden = bay.hidden
    credit.hidden = !original
    for (const node of inspector.querySelectorAll<HTMLButtonElement>('[data-variant]')) {
      const id = node.dataset.variant
      node.hidden =
        (id === 'sky' && !newIds.has(product.id)) ||
        (id === 'pack' && !packed(product)) ||
        (id === 'photo' && !meta?.photo)
      press(node, id === mode)
    }
    if (inSky) {
      studio?.clear()
      guide.hidden = false
      guide.lastChild!.textContent = ' Vista de la simulación'
      return
    }
    if (original) {
      const note = get('#photo-wait')
      note.hidden = false
      note.textContent = 'Cargando fotografía…'
      photo.hidden = true
      photo.alt = meta.title + ' · fotografía del catálogo comercial'
      credit.href = meta.source
      credit.textContent = new URL(meta.source).hostname.replace(/^www\./, '') + ' ↗'
      const unavailable = () => {
        if (stamp !== ticket) return
        note.hidden = false
        note.textContent = 'Fotografía no disponible. Abre la ficha de la tienda o vuelve a la vista 3D.'
      }
      photo.onerror = unavailable
      photo.onload = () => {
        if (stamp !== ticket) return
        clearTimeout(photoTimer)
        note.hidden = true
        photo.hidden = false
        loupe.hidden = false
      }
      photoTimer = window.setTimeout(unavailable, 9500)
      // No network requests for reference photography until the player opts in.
      photo.src = meta.photo!
      if (!comparing) return
    }
    canvas.style.opacity = '0'
    poster.hidden = false
    poster.src = mode === 'pack' ? illustration(product, image(index)) : image(index)
    guide.lastChild!.textContent = ' Arrastra para girar'
    if (narrow.matches && library.open && !library.classList.contains('inspecting')) return
    timer = window.setTimeout(async () => {
      try {
        studio = await (preparation ??= Studio.make(canvas))
        if (stamp !== ticket || !isOpen()) return
        studio.display(product, mode === 'pack')
        resize()
        requestAnimationFrame(() => {
          if (stamp !== ticket || !isOpen()) return
          canvas.style.opacity = '1'
          poster.hidden = true
        })
      } catch (error) {
        console.warn('Vista 3D no disponible', error)
        preparation = undefined
        if (stamp !== ticket) return
        guide.lastChild!.textContent = ' Vista estática'
        zoom.hidden = true
      }
    }, 55)
  }
  for (const b of inspector.querySelectorAll<HTMLButtonElement>('[data-variant]'))
    b.onclick = () => exhibit(b.dataset.variant as Mode)
  function preview(i: number, manual = false) {
    index = i
    comparing = false
    const product = focused(),
      meta = identity[product.id]
    if (manual && narrow.matches) {
      library.classList.add('inspecting')
      button('#catalog-back').focus({ preventScroll: true })
    }
    const shots =
      product.shots > 1 ? ' · ' + product.shots + (product.kind === 'chain' ? ' piezas' : ' disparos') : ''
    label('#name', product.name)
    label('#type', familyName(product) + shots)
    label('#description', product.description)
    score(product)
    label(
      '#format',
      meta?.status === 'documented'
        ? meta.format
        : meta?.status === 'related'
          ? 'Recreación de la familia'
          : product.id.startsWith('custom-')
            ? 'Tu diseño'
            : 'Diseño de Afterflare',
    )
    const source = meta?.source || (meta?.status === 'original' ? '' : product.reference)
    ref.hidden = !source
    if (source) {
      ref.href = source
      label('#source span', meta?.status === 'documented' ? 'Ficha original' : 'Referencia')
      ref.title = meta?.title || product.name
    }
    paint(inspector, product)
    palette('#pigments', product)
    heart(button('#save-fav'), product)
    label('#choose span', current() === i ? 'Volver al juego' : 'Seleccionar')
    for (const card of grid.querySelectorAll<HTMLElement>('.card')) press(card, card.dataset.id === product.id)
    exhibit(
      library.open && newest && newIds.has(product.id)
        ? 'sky'
        : library.open && packed(product) && identity[product.id]
          ? 'pack'
          : 'piece',
    )
  }
  function commit() {
    if (!matching.length) return
    library.close()
    if (index !== current()) pick(index)
  }
  button('#choose').onclick = commit
  function make(i: number) {
    const p = items[i],
      slot = document.createElement('div')
    slot.className = 'product'
    const card = document.createElement('button')
    card.type = 'button'
    card.className = 'card'
    card.dataset.id = p.id
    card.title = 'Ver ' + p.name
    card.setAttribute('aria-label', p.name + ' · ' + familyName(p))
    paint(card, p)
    const imageEl = document.createElement('img')
    imageEl.draggable = false
    const fallback = illustration(p, image(i))
    const inSky = newest && newIds.has(p.id)
    card.classList.toggle('sky-card', inSky)
    imageEl.src = inSky ? skyPreview(p) : fallback
    imageEl.alt = ''
    const url = identity[p.id]?.photo
    if (authentic && url) {
      const remote = new Image()
      remote.referrerPolicy = 'no-referrer'
      remote.alt = ''
      remote.loading = 'lazy'
      remote.draggable = false
      remote.className = 'original-thumb'
      remote.onload = () => {
        if (!card.isConnected) return
        imageEl.hidden = true
        card.classList.add('authentic')
      }
      remote.onerror = () => remote.remove()
      remote.src = url
      card.append(remote)
    }
    const name = document.createElement('span')
    name.textContent = p.name
    const family = document.createElement('small')
    const kind =
      p.kind === 'cake'
        ? p.shots + ' disparos · ' + p.duration + ' s'
        : p.effect
          ? effectNames[p.effect]
          : familyName(p)
    family.textContent = inSky && kind !== p.name ? kind : familyName(p)
    const next = createElement(ChevronRight)
    next.classList.add('inspect-link')
    card.append(imageEl, name, family, next)
    if (current() === i) {
      const tick = createElement(Check)
      tick.classList.add('equipped')
      card.append(tick)
    }
    press(card, i === index)
    card.onclick = () => preview(i, true)
    card.ondblclick = () => {
      if (!narrow.matches) commit()
    }
    const heartButton = document.createElement('button')
    heartButton.dataset.save = String(i)
    heartButton.append(createElement(Heart))
    heart(heartButton, p)
    heartButton.onclick = () => toggle(i)
    slot.append(card, heartButton)
    return slot
  }
  function filter(top = true) {
    const q = norm(query.value)
    get('#premiere-bar').hidden = !newest
    get('.filter-options').hidden = newest
    for (const tab of tabs) press(tab, tab.dataset.premiere === category.value)
    matching = []
    let count = 0,
      additions = 0
    items.forEach((p, i) => {
      if (!newest && category.value && category.value !== p.kind) return
      const effects = effectsOf(p)
      if (
        q &&
        !norm(
          [
            p.name,
            p.label,
            familyName(p),
            ...families[p.kind],
            identity[p.id]?.title || '',
            p.description,
            showProgram(p)?.formation,
            ...effects.flatMap((key) => [effectNames[key], key]),
          ].join(' '),
        ).includes(q)
      )
        return
      count++
      if (newest && category.value && category.value !== p.kind) return
      if (newest && effectPicker.value && !effects.some((e) => e === effectPicker.value)) return
      if (newIds.has(p.id)) additions++
      if (newest ? newIds.has(p.id) : !starred || pins.has(p.id)) matching.push(i)
    })
    press(button('#shelf-all'), !starred && !newest)
    press(button('#shelf-new'), newest)
    label('#new-count', String(additions))
    press(button('#shelf-favs'), starred)
    label('#total', String(count))
    label('#fav-count', String(pins.size))
    const before = grid.scrollTop
    grid.replaceChildren(...matching.map(make))
    empty.hidden = !!matching.length
    grid.hidden = !matching.length
    if (matching.length) {
      if (!matching.includes(index)) index = matching[0]
      preview(index)
      grid.scrollTop = top ? 0 : before
    } else {
      if (!info.open) {
        cancelLoad()
        studio?.clear()
        library.classList.remove('inspecting')
      }
      const none = starred && !pins.size
      label('#no-results b', none ? 'Todavía no tienes favoritos' : 'Sin coincidencias')
      label(
        '#no-results span',
        none ? 'Pulsa el corazón de una pieza para guardarla.' : 'Prueba otra palabra o cambia la familia.',
      )
    }
    library.classList.toggle('empty', !matching.length)
  }
  function all() {
    category.value = ''
    effectPicker.value = ''
    query.value = ''
    newest = false
    starred = false
    filter()
  }
  category.add(new Option('Todas las familias', ''))
  for (const kind of Object.keys(families) as Kind[]) category.add(new Option(families[kind][1], kind))
  category.onchange = () => filter()
  query.oninput = () => filter()
  photos.onclick = () => {
    authentic = !authentic
    press(photos, authentic)
    photos.title = authentic
      ? 'Volver a las miniaturas 3D'
      : 'Mostrar fotos originales de las tiendas (requiere conexión)'
    photos.setAttribute('aria-label', photos.title)
    filter(false)
  }
  button('#shelf-new').onclick = () => {
    if (!newest) {
      category.value = ''
      effectPicker.value = ''
    }
    newest = true
    starred = false
    filter()
  }
  button('#shelf-all').onclick = () => {
    if (newest) category.value = ''
    newest = false
    starred = false
    filter()
  }
  button('#shelf-favs').onclick = () => {
    if (newest) category.value = ''
    newest = false
    starred = true
    filter()
  }
  button('#no-results button').onclick = all
  function back() {
    if (inspector.classList.contains('expanded')) expand(false)
    library.classList.remove('inspecting')
    if (narrow.matches) {
      cancelLoad()
      studio?.clear()
    }
    grid.querySelector<HTMLElement>('.card[aria-pressed=true]')?.focus({ preventScroll: true })
  }
  button('#catalog-back').onclick = back
  function visible() {
    grid.querySelector<HTMLElement>('.card[aria-pressed=true]')?.scrollIntoView({ block: 'nearest' })
  }
  narrow.onchange = () => {
    if (!library.open) return
    if (library.classList.contains('wide')) {
      if (narrow.matches) library.classList.add('inspecting')
      return
    }
    back()
    if (matching.length) preview(index)
  }
  function libraryOpen() {
    suspend(true)
    get('#catalog-detail').append(inspector)
    library.classList.remove('empty')
    library.classList.remove('inspecting')
    index = current()
    if (narrow.matches) library.querySelector('button.close')?.setAttribute('autofocus', '')
    else library.querySelector('button.close')?.removeAttribute('autofocus')
    library.showModal()
    if (newIds.has(active().id)) {
      newest = true
      starred = false
      category.value = active().kind
      query.value = effectPicker.value = ''
      filter()
    } else all()
    visible()
  }
  function infoOpen() {
    suspend(true)
    get('#info-detail').append(inspector)
    info.showModal()
    preview(current())
  }
  for (const dialog of [library, info]) {
    dialog.addEventListener('cancel', (e) => {
      if (inspector.classList.contains('expanded')) {
        e.preventDefault()
        expand(false)
      } else if (dialog === library && library.classList.contains('inspecting')) {
        e.preventDefault()
        back()
      }
    })
    dialog.addEventListener('close', () => {
      if (isOpen()) return
      expand(false)
      cancelLoad()
      grid.replaceChildren()
      studio?.clear()
      suspend(false)
    })
  }
  library.addEventListener('keydown', (e) => {
    if (
      e.altKey ||
      e.metaKey ||
      e.ctrlKey ||
      e.target === canvas ||
      library.classList.contains('wide') ||
      library.classList.contains('inspecting')
    )
      return
    if (e.key === '/' && !library.classList.contains('inspecting')) {
      e.preventDefault()
      query.focus()
      query.select()
      return
    }
    if (e.key === 'Escape' && query.value && e.target === query) {
      e.preventDefault()
      query.value = ''
      filter()
      return
    }
    if (!matching.length || e.target === category || e.target === effectPicker) return
    if (
      e.key === 'Enter' &&
      (e.target === query || e.target === library || (e.target as Element).closest('.grid .card'))
    ) {
      e.preventDefault()
      const slot = (e.target as HTMLElement).dataset.id
      if (slot) index = items.findIndex((p) => p.id === slot)
      commit()
      return
    }
    if (!['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return
    if (e.target === query && ['ArrowLeft', 'ArrowRight'].includes(e.key)) return
    e.preventDefault()
    const cols = Math.max(1, getComputedStyle(grid).gridTemplateColumns.split(' ').length)
    const step = e.key === 'ArrowDown' ? cols : e.key === 'ArrowUp' ? -cols : e.key === 'ArrowLeft' ? -1 : 1
    const i = Math.max(0, Math.min(matching.length - 1, matching.indexOf(index) + step))
    preview(matching[i])
    visible()
    grid.querySelector<HTMLElement>('.card[aria-pressed=true]')?.focus({ preventScroll: true })
  })
  return { libraryOpen, infoOpen, updateActive }
}

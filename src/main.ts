import '@fontsource/barlow-condensed/latin-800-italic.css'
import '@fontsource-variable/manrope'
import './style.css'
import {
  createIcons,
  createElement,
  ArrowUpRight,
  ArrowUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Wind,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Flame,
  Info,
  X,
  Square,
} from 'lucide'
import { catalog, families, familyName, type Kind } from './catalog'
import { assetURL } from './assets'
import { simulator } from './simulator'

const get = <E extends HTMLElement = HTMLElement>(selector: string) => document.querySelector<E>(selector)!
const button = (selector: string) => get<HTMLButtonElement>(selector)
const $ = (selector: string, text: string | number) => (get(selector).textContent = String(text))
const canvas = get<HTMLCanvasElement>('#scene')
const launch = button('#launch')
const rack = get('.rack')
const info = get<HTMLDialogElement>('#info')
const library = get<HTMLDialogElement>('#library')
const wind = get('#breeze')
const speed = get<HTMLInputElement>('#velocity')
const n = catalog.length
let keyboard = false
let selected = 0,
  start = 0,
  count = 0,
  busy = false,
  direction = 0
let game: Awaited<ReturnType<typeof simulator>> | undefined
createIcons({
  icons: {
    ArrowUpRight,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    LayoutGrid,
    Wind,
    Sun,
    Moon,
    Volume2,
    VolumeX,
    Maximize,
    Minimize,
    Flame,
    Info,
    X,
    Square,
  },
})
const press = (el: Element, yes: boolean) => el.setAttribute('aria-pressed', String(yes))
const wrap = (idx: number) => (idx + n) % n
const img = (i: number) => assetURL('icons/' + catalog[i].id + '.png')

function card(i: number, shortcut = 0) {
  const b = document.createElement('button')
  b.type = 'button'
  b.className = 'card'
  b.dataset.id = catalog[i].id
  b.title = catalog[i].name + ' · ' + familyName(catalog[i])
  b.innerHTML =
    (shortcut ? '<small aria-hidden="true">' + shortcut + '</small>' : '') +
    '<img alt="" draggable="false" src="' +
    img(i) +
    '"><span>' +
    catalog[i].name +
    '</span>'
  press(b, i === selected)
  b.onclick = () => {
    if (library.open) library.close()
    select(i)
  }
  return b
}
function drawRack() {
  rack.replaceChildren(...Array.from({ length: count }, (_, j) => card(wrap(start + j), j + 1)))
}
function fitRack() {
  const next =
    innerWidth < 470
      ? 3
      : innerWidth < 640
        ? 4
        : innerWidth < 800
          ? 5
          : innerWidth < 1000
            ? 6
            : innerWidth < 1190
              ? 7
              : 8
  if (count === next) return
  count = next
  if (wrap(selected - start) >= count) start = selected
  drawRack()
}
function select(index: number) {
  selected = wrap(index)
  const p = catalog[selected]
  $('#family', familyName(p))
  $('#current', p.name)
  if (wrap(selected - start) >= count) {
    start = selected === wrap(start - 1) ? selected : wrap(selected - count + 1)
    drawRack()
  }
  for (const el of rack.children) press(el, (el as HTMLElement).dataset.id === p.id)
  game?.choose(p)
  if (document.activeElement instanceof HTMLElement && !keyboard) document.activeElement.blur()
}

function move(delta: number) {
  start = wrap(start + delta)
  drawRack()
}
function openInfo() {
  const p = catalog[selected]
  $('#name', p.name)
  $('#type', familyName(p) + (p.shots > 1 ? ' · ' + p.shots + ' disparos' : ''))
  $('#description', p.description)
  get<HTMLImageElement>('#photo').src = img(selected)
  const ref = get<HTMLAnchorElement>('#source')
  ref.hidden = !p.reference
  ref.href = p.reference
  if (!p.reference) $('#type', get('#type').textContent + ' · Afterflare')
  info.showModal()
}
function filter(kind?: Kind) {
  for (const el of get('.filters').children) press(el, (el as HTMLElement).dataset.group === (kind || ''))
  const cards = catalog.flatMap((p, i) => (!kind || p.kind === kind ? [card(i)] : []))
  get('.grid').replaceChildren(...cards)
  get('.grid').scrollTop = 0
  $('#total', cards.length)
}
function openLibrary() {
  filter()
  library.showModal()
}
function setBusy(next: boolean) {
  busy = next
  launch.classList.toggle('stop', busy)
  $('#launchname', busy ? 'Detener' : 'Lanzar')
  canvas.classList.toggle('busy', busy)
}
function fire() {
  if (busy) game?.stop()
  else game?.launch()
}
function light(day: boolean) {
  game?.setDay(day)
  press(get('#day'), day)
  press(get('#night'), !day)
}
function sound() {
  if (!game) return
  game.audio.toggle()
  const label = game.audio.muted ? 'Activar sonido' : 'Silenciar'
  press(get('#sound'), !game.audio.muted)
  get('#sound').title = label + ' (M)'
  get('#sound').setAttribute('aria-label', label)
}
async function fullscreen() {
  if (document.fullscreenElement) await document.exitFullscreen()
  else await document.documentElement.requestFullscreen()
}
function updateWind() {
  $('#speed', speed.value + ' km/h')
  $('#measure', speed.value + ' km/h')
  game?.breeze(+speed.value, direction)
  for (const el of get('#directions').children) press(el, Number((el as HTMLElement).dataset.dir) === direction)
}
function windMenu(show: boolean) {
  wind.hidden = !show
  get('#wind').setAttribute('aria-expanded', String(show))
}
for (const [dir, desc] of [
  [180, 'Izquierda'],
  [270, 'Fondo'],
  [0, 'Derecha'],
  [90, 'Hacia la cámara'],
] as const) {
  const b = document.createElement('button')
  b.dataset.dir = String(dir)
  b.title = desc
  b.setAttribute('aria-label', desc)
  b.onclick = () => {
    direction = dir
    updateWind()
  }
  const arrow = createElement(ArrowUp)
  arrow.style.transform = 'rotate(' + (dir + 90) + 'deg)'
  b.append(arrow)
  get('#directions').append(b)
}
speed.oninput = updateWind
get('#wind').onclick = () => windMenu(!!wind.hidden)
document.addEventListener('pointerdown', (e) => {
  if (!(e.target as Element).closest('.windbox')) {
    if (!wind.hidden && e.target === canvas) preventLaunch = true
    windMenu(false)
  }
})
for (const kind of ['', ...Object.keys(families)]) {
  const b = document.createElement('button')
  b.textContent = kind ? families[kind as Kind][1] : 'Todos'
  b.dataset.group = kind
  b.onclick = () => filter(kind ? (kind as Kind) : undefined)
  get('.filters').append(b)
}
for (const dialog of [library, info]) {
  dialog.querySelector('button.close')!.addEventListener('click', () => dialog.close())
  dialog.onclick = (e) => {
    const rect = dialog.getBoundingClientRect()
    if (
      e.target === dialog &&
      (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)
    )
      dialog.close()
  }
}
get('#details').onclick = openInfo
get('#browse').onclick = openLibrary
get('#day').onclick = () => light(true)
get('#night').onclick = () => light(false)
get('#sound').onclick = sound
get<HTMLInputElement>('#volume').oninput = (e) =>
  game?.audio.setVolume(Number((e.target as HTMLInputElement).value) / 100)
get('#expand').hidden = !document.fullscreenEnabled
get('#expand').onclick = fullscreen
document.onfullscreenchange = () => {
  const b = get('#expand')
  b.classList.toggle('full', !!document.fullscreenElement)
  b.title = document.fullscreenElement ? 'Salir de pantalla completa (F)' : 'Pantalla completa (F)'
  b.setAttribute('aria-label', b.title)
}
get('#previous').onclick = () => move(-count)
get('#next').onclick = () => move(count)
launch.onclick = fire
let preventLaunch = false
canvas.onpointerdown = () => {
  preventLaunch = false
}
canvas.onclick = (e) => {
  if (!preventLaunch) game?.launch(e.clientX / innerWidth, e.clientY / innerHeight)
}
let x0 = 0
rack.ontouchstart = (e) => (x0 = e.touches[0].clientX)
rack.ontouchend = (e) => {
  const delta = x0 - e.changedTouches[0].clientX
  if (Math.abs(delta) > 42) move(Math.sign(delta) * count)
}
document.addEventListener('pointerdown', () => {
  keyboard = false
})
window.onkeydown = (e) => {
  if (e.code === 'Tab') keyboard = true
  if (library.open || info.open || e.ctrlKey || e.metaKey || e.altKey) return
  if (e.key === 'Escape') {
    if (!wind.hidden) {
      windMenu(false)
      get('#wind').focus()
    } else game?.stop()
    return
  }
  if (e.target instanceof HTMLInputElement || e.repeat) return
  if (e.code === 'Space') {
    if (keyboard && e.target instanceof HTMLButtonElement) return
    e.preventDefault()
    fire()
  } else if (e.key === 'ArrowRight') select(selected + 1)
  else if (e.key === 'ArrowLeft') select(selected - 1)
  else if (e.key === 'c' || e.key === 'C') openLibrary()
  else if (e.key === 'i' || e.key === 'I') openInfo()
  else if (e.key === 'm' || e.key === 'M') sound()
  else if (e.key === 'f' && document.fullscreenEnabled) void fullscreen()
  else if (/^[1-8]$/.test(e.key) && Number(e.key) <= count) select(start + Number(e.key) - 1)
}
fitRack()
select(0)
window.addEventListener('resize', fitRack)
simulator(canvas, catalog[0], setBusy)
  .then((sim) => {
    game = sim
    if (selected !== 0) game.choose(catalog[selected])
    if (get('#day').getAttribute('aria-pressed') === 'true') game.setDay(true)
    updateWind()
    launch.disabled = false
    get('#loading').hidden = true
  })
  .catch((error) => {
    console.error(error)
    $('#loading', 'No se ha podido abrir la escena. Comprueba que WebGL 2 esté disponible y recarga la página.')
  })

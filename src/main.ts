import '@fontsource/barlow-condensed/latin-800-italic.css'
import '@fontsource-variable/manrope'
import './style.css'
import './grains/lab.css'
import {
  FlaskConical,
  Eraser,
  Undo2,
  Trash2,
  ChartLine,
  Pause,
  Play,
  StepForward,
  Video,
  Orbit,
  Focus,
  Telescope,
  Footprints,
  Scan,
  CircleDot,
  Move,
  Rocket,
  createIcons,
  createElement,
  ArrowUpRight,
  AudioLines,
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
  Box,
  Heart,
  Package,
  Search,
  SlidersHorizontal,
  Columns2,
  Image,
  ZoomIn,
  ZoomOut,
  Expand,
  Shrink,
  Rotate3d,
  Minus,
  RotateCcw,
  Plus,
  Check,
  X,
  Square,
} from 'lucide'
import { showroom, illustration, paint } from './showroom'
import { installEditor } from './editor'
import { renderProductIcon } from './products'
import { catalog as products, familyName, newIds } from './catalog'
import { assetURL } from './assets'
import { capture } from './record'
import type { Pattern } from './batch'
import { rocketLimit } from './rocketPlan'
import type { View } from './camera'
import { simulator } from './simulator'
import { AirPath, nearRadius } from './acoustics/propagation'

const get = <E extends HTMLElement = HTMLElement>(selector: string) => document.querySelector<E>(selector)!
const button = (selector: string) => get<HTMLButtonElement>(selector)
const $ = (selector: string, text: string | number) => (get(selector).textContent = String(text))
const canvas = get<HTMLCanvasElement>('#scene')
const launch = button('#launch')
const rack = get('.rack')
const info = get<HTMLDialogElement>('#info')
const library = get<HTMLDialogElement>('#library')
const wind = get('#breeze')
const cameras = get('#cameras')
const hint = get('#hint')
const aim = get('#aim')
const stick = get('#stick')
let view: View = 'home'
let dismiss: number | undefined
let stopCapture: (() => void) | undefined
let demo = false,
  saveLater: number | undefined
function message(text: string, delay = 3200) {
  clearTimeout(dismiss)
  hint.hidden = !text
  hint.textContent = text
  if (delay) dismiss = window.setTimeout(() => (hint.hidden = true), delay)
}
function cameraMenu(show: boolean) {
  cameras.hidden = !show
  get('#camera').setAttribute('aria-expanded', String(show))
}
function viewChanged(next: View) {
  view = next
  if (next === 'ignite') {
    quantity = 1
    placing = false
  }
  refreshBatch()
  const manual = view === 'ignite'
  get('#lookout').hidden = view !== 'overlook'
  const names = {
    overlook: 'Mirador',
    home: 'Calle',
    walk: 'Libre',
    follow: 'Seguimiento',
    orbit: 'Órbita',
    ignite: 'Mechero',
  }
  $('#viewname', names[view])
  press(get('#ignite'), manual)
  canvas.classList.toggle('closeup', manual)
  aim.hidden = !manual
  stick.hidden = view !== 'walk'
  for (const el of document.querySelectorAll<HTMLElement>('[data-view]')) press(el, el.dataset.view === view)
  if (manual)
    message(
      catalog[selected].kind === 'sparkler'
        ? 'Mantén pulsado sobre la varilla central hasta que prenda.'
        : 'Mantén pulsado sobre la punta de la mecha hasta que prenda.',
      0,
    )
  else if (view === 'walk')
    message(
      matchMedia('(pointer:coarse)').matches
        ? 'Arrastra para mirar y usa el mando para caminar.'
        : 'WASD para caminar · Q / E para bajar y subir · R para volver',
    )
  else message('')
}
function change(view: View) {
  if (view === 'ignite' && paused) playback(false)
  game?.mode(view)
  cameraMenu(false)
}
const setback = get<HTMLInputElement>('#setback')
function moveTripod() {
  game?.rig.setOverlook(setback.valueAsNumber)
  $('#setback-value', setback.value + ' m')
}
setback.oninput = moveTripod
get('#camera').onclick = () => cameraMenu(!!cameras.hidden)
for (const el of document.querySelectorAll<HTMLElement>('[data-view]'))
  el.onclick = () => {
    if (el.dataset.view === 'overlook') {
      game?.mode('overlook')
      moveTripod()
    } else change(el.dataset.view as View)
  }
get('#ignite').onclick = () => change(view === 'ignite' ? 'home' : 'ignite')
const record = get('#record')
record.hidden = !('MediaRecorder' in window && 'captureStream' in canvas)
function finished(saved: boolean) {
  demo = false
  clearTimeout(saveLater)
  game?.record(false)
  stopCapture = undefined
  demoButton.disabled = false
  get('#recstop').hidden = true
  $('#record span', 'Grabar vídeo')
  message(saved ? 'Grabación terminada' : 'Este navegador no ha podido guardar el vídeo.')
}
record.onclick = () => {
  cameraMenu(false)
  if (!game) return
  if (stopCapture) {
    stopCapture()
    return
  }
  try {
    stopCapture = capture(canvas, game.audio, catalog[selected].id, finished)
    demoButton.disabled = true
    game.record(true)
    get('#recstop').hidden = false
    $('#record span', 'Guardar vídeo')
  } catch {
    finished(false)
  }
}
get('#recstop').onclick = () => stopCapture?.()
const demoButton = button('#demo')
demoButton.hidden = record.hidden
demoButton.onclick = () => {
  if (!game || stopCapture) return
  game.stop()
  if (view !== 'overlook') change('follow')
  record.click()
  if (stopCapture) {
    demo = true
    game.launch()
  }
}

const speed = get<HTMLInputElement>('#velocity')
// Keep a live workshop slot without modifying the source catalogue.
const catalog = products.slice()
let n = catalog.length
let designImage = ''
let keyboard = false
let selected = 0,
  start = 0,
  count = 0,
  busy = false,
  direction = 0
let game: Awaited<ReturnType<typeof simulator>> | undefined
createIcons({
  icons: {
    FlaskConical,
    Eraser,
    Undo2,
    Trash2,
    ChartLine,
    Pause,
    Play,
    StepForward,
    Video,
    Orbit,
    Focus,
    Telescope,
    Footprints,
    Scan,
    CircleDot,
    Move,
    Rocket,
    ArrowUpRight,
    AudioLines,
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
    Box,
    Heart,
    Package,
    Search,
    SlidersHorizontal,
    Columns2,
    Image,
    ZoomIn,
    ZoomOut,
    Expand,
    Shrink,
    Rotate3d,
    Minus,
    RotateCcw,
    Plus,
    Check,
    X,
    Square,
  },
})
const press = (el: Element, yes: boolean) => el.setAttribute('aria-pressed', String(yes))
const pause = button('#pause'),
  advance = button('#advance'),
  rate = button('#rate')
let paused = false,
  speedIndex = 0
const speeds = [1, 0.5, 0.25, 0.1]
function playback(hold: boolean, step = false) {
  if (!game) return
  const changed = paused !== hold
  paused = hold
  const speed = speeds[speedIndex]
  game.transport(speed, paused, step)
  press(pause, paused)
  pause.replaceChildren(createElement(paused ? Play : Pause))
  const action = paused ? 'Reanudar' : 'Pausar'
  pause.title = action + ' (P)'
  pause.setAttribute('aria-label', action)
  advance.hidden = !paused
  rate.textContent = speed.toLocaleString('es-ES') + '×'
  rate.classList.toggle('slow', speed !== 1)
  rate.setAttribute('aria-label', 'Velocidad de simulación ' + rate.textContent)
  if (changed) {
    if (paused)
      message(
        view === 'ignite'
          ? 'Pausa · Usa la rueda para acercarte a la mecha'
          : 'Pausa · Arrastra para mirar o pulsa O para orbitar',
        2350,
      )
    else if (view === 'ignite' && !busy) viewChanged(view)
    else message('')
  }
}
pause.onclick = () => playback(!paused)
advance.onclick = () => playback(true, true)
rate.onclick = () => {
  speedIndex = (speedIndex + 1) % speeds.length
  playback(paused)
}
const wrap = (idx: number) => (idx + n) % n
const img = (i: number) => (i === products.length ? designImage : assetURL('icons/' + catalog[i].id + '.webp'))

function card(i: number, shortcut = 0) {
  const b = document.createElement('button')
  b.type = 'button'
  b.className = 'card'
  b.dataset.id = catalog[i].id
  b.title = catalog[i].name + ' · ' + familyName(catalog[i])
  if (shortcut) {
    const number = document.createElement('small')
    number.setAttribute('aria-hidden', 'true')
    number.textContent = String(shortcut)
    b.append(number)
  }
  const image = document.createElement('img')
  image.alt = ''
  image.draggable = false
  image.src = illustration(catalog[i], img(i))
  paint(b, catalog[i])
  const name = document.createElement('span')
  name.textContent = catalog[i].name
  b.append(image, name)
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
let quantity = 1,
  layout: Pattern = 'throw'
let placing = false
const placeRockets = button('#place-rockets')
const interval = get<HTMLSelectElement>('#rocket-interval')
const tools = get('#batch-tools')
const layouts = document.querySelectorAll<HTMLButtonElement>('[data-layout]')
function refreshBatch() {
  const { kind } = catalog[selected],
    chain = kind === 'chain'
  const rocket = kind === 'rocket'
  tools.hidden = busy || view === 'ignite' || (!rocket && !chain && kind !== 'cracker')
  if (tools.hidden) return
  get('#rocket-tools').hidden = !rocket
  if (rocket) {
    quantity = game?.plan.count || 1
    press(placeRockets, placing)
    placeRockets.textContent = placing ? 'Listo' : 'Colocar'
    get('#rocket-timing').hidden = quantity < 2
    get('#clear-rockets').hidden = !game?.plan.count
  }
  $('#quantity', quantity + ' ' + (rocket ? 'cohete' : chain ? 'traca' : 'petardo') + (quantity > 1 ? 's' : ''))
  button('#minus-pack').disabled = quantity === 1
  button('#plus-pack').disabled = quantity >= (rocket ? rocketLimit : chain ? 3 : 8)
  get('#layouts').hidden = chain || rocket
  for (const el of layouts) press(el, layout === el.dataset.layout)
}
function arrange(n: number, next = layout) {
  if (!game || tools.hidden || game.lab.active || !Number.isInteger(n)) return
  quantity = Math.min(
    catalog[selected].kind === 'chain' ? 3 : catalog[selected].kind === 'rocket' ? rocketLimit : 8,
    Math.max(1, n),
  )
  layout = next
  game.arrange(quantity, next)
  refreshBatch()
}
interval.onchange = () => {
  if (game) game.plan.interval = Number(interval.value)
  if (!keyboard) interval.blur()
}
placeRockets.onclick = () => {
  if (!game || busy) return
  placing = !placing
  if (placing) {
    game.editRockets()
    message(
      game.plan.count
        ? 'Pulsa en el asfalto para añadir cohetes en orden. Puedes elegir otro modelo.'
        : 'Pulsa en el asfalto para colocar el primer cohete y vuelve a pulsar para añadir más.',
      5800,
    )
  } else message('')
  refreshBatch()
}
button('#clear-rockets').onclick = () => {
  placing = false
  game?.editRockets(true)
  message('')
  refreshBatch()
}
button('#minus-pack').onclick = () => arrange(quantity - 1)
button('#plus-pack').onclick = () => arrange(quantity + 1)
for (const el of layouts) el.onclick = () => arrange(quantity, el.dataset.layout as Pattern)
function select(index: number) {
  const keepPlan = !busy && placing && catalog[wrap(index)].kind === 'rocket'
  if (!keepPlan) placing = false
  quantity = 1
  layout = 'throw'
  selected = wrap(index)
  const p = catalog[selected]
  gallery.updateActive()
  $('#family', familyName(p))
  $('#current', p.name)
  if (wrap(selected - start) >= count) {
    if (newIds.has(p.id)) {
      const first = products.findIndex((q) => newIds.has(q.id) && q.kind === p.kind)
      const length = products.filter((q) => newIds.has(q.id) && q.kind === p.kind).length
      start = first + Math.min(Math.floor((selected - first) / count) * count, Math.max(0, length - count))
    } else start = selected === wrap(start - 1) ? selected : wrap(selected - count + 1)
    drawRack()
  }
  for (const el of rack.children) press(el, (el as HTMLElement).dataset.id === p.id)
  game?.choose(p, keepPlan)
  if (keepPlan) message('Pulsa en el asfalto para añadir ' + p.name + ' al grupo.')
  if (p.id.startsWith('revelacion-')) light(true)
  if (game && view === 'home' && ['cracker', 'chain', 'smoke', 'fountain'].includes(p.kind)) change('follow')
  refreshBatch()
  if (document.activeElement instanceof HTMLElement && !keyboard) document.activeElement.blur()
}

function move(delta: number) {
  start = wrap(start + delta)
  drawRack()
}
const gallery = showroom({
  items: catalog,
  current: () => selected,
  pick: select,
  image: img,
  suspend: (on) => {
    if (on) {
      game?.rig.keys.clear()
      game?.ignition.press(false)
      drag = undefined
      canvas.classList.remove('looking')
    }
    game?.inspect(on)
  },
})
const openLibrary = gallery.libraryOpen,
  openInfo = gallery.infoOpen
function setBusy(next: boolean) {
  busy = next
  if (busy) placing = false
  refreshBatch()
  if (busy && paused) playback(false)
  aim.hidden = busy || view !== 'ignite'
  if (busy) message('')
  else if (demo) {
    clearTimeout(saveLater)
    const finishDemo = () => {
      if (!demo || busy) return
      if (game?.reportsPending) saveLater = window.setTimeout(finishDemo, 150)
      else saveLater = window.setTimeout(() => stopCapture?.(), catalog[selected].kind === 'rocket' ? 3200 : 1550)
    }
    finishDemo()
  }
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
  refreshEar()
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
const listening = get('#acoustics')
const temperature = get<HTMLInputElement>('#air-temp')
const delayFactor = get<HTMLInputElement>('#delay-factor')
const delayOptions = document.querySelectorAll<HTMLButtonElement>('[data-delay]')
const savedDelay = 'afterflare.distance-delay.v1'
const fallbackAir = new AirPath()
try {
  const prior = Number(localStorage.getItem(savedDelay))
  if (prior >= 1 && prior <= 4) delayFactor.value = String(prior)
} catch {
  /* Local files may lack persistent storage. */
}
function earsMenu(show: boolean) {
  listening.hidden = !show
  get('#listen').setAttribute('aria-expanded', String(show))
  if (show) game?.showDistance(true)
}
function refreshEar() {
  const air = game?.audio.air ?? fallbackAir
  air.temperature = Number(temperature.value)
  air.multiplier = delayFactor.valueAsNumber
  game?.showDistance(true)
  const factor = String(air.multiplier).replace('.', ',') + '×'
  $('#thermometer', air.temperature + ' °C')
  $('#sound-speed', Math.round(air.speed) + ' m/s')
  $('#delay-value', factor)
  $('#delay-badge', factor)
  delayFactor.setAttribute('aria-valuetext', factor + ' a partir de ' + nearRadius + ' metros')
  $('#delay-example', Math.round(1000 * air.stretched(100 / air.speed)) + ' ms')
  for (const option of delayOptions) press(option, Number(option.dataset.delay) === air.multiplier)
}
delayFactor.oninput = () => {
  refreshEar()
  try {
    localStorage.setItem(savedDelay, delayFactor.value)
  } catch {
    /* Keep it for this session. */
  }
}
for (const option of delayOptions)
  option.onclick = () => {
    delayFactor.value = option.dataset.delay!
    delayFactor.dispatchEvent(new Event('input'))
  }
refreshEar()
temperature.oninput = refreshEar
button('#listen').onclick = () => earsMenu(!!listening.hidden)
speed.oninput = updateWind
get('#wind').onclick = () => windMenu(!!wind.hidden)
document.addEventListener('pointerdown', (e) => {
  if (!(e.target as Element).closest('.earbox')) {
    if (!listening.hidden && e.target === canvas) preventLaunch = true
    earsMenu(false)
  }
  if (!(e.target as Element).closest('.cambox')) {
    if (!cameras.hidden && e.target === canvas) preventLaunch = true
    cameraMenu(false)
  }
  if (!(e.target as Element).closest('.windbox')) {
    if (!wind.hidden && e.target === canvas) preventLaunch = true
    windMenu(false)
  }
})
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
let previousDay = false
function enterLab() {
  if (!game || game.lab.active) return
  cameraMenu(false)
  windMenu(false)
  placing = false
  previousDay = get('#day').getAttribute('aria-pressed') === 'true'
  if (paused) playback(false)
  game.grains(true)
  light(true)
}
function leaveLab() {
  game?.grains(false)
  light(previousDay)
  if (location.hash === '#polvos') history.replaceState(null, '', location.pathname + location.search)
}
button('#grains-open').onclick = enterLab
button('#grain-exit').onclick = leaveLab
get('#ultra').onclick = () => {
  if (!game) return
  game.resolution(!game.ultra)
  press(get('#ultra'), game.ultra)
  cameraMenu(false)
  message(game.ultra ? 'Resolución ultra · U para volver a automática' : 'Resolución automática')
}
function openScene() {
  if (!game || document.querySelector('dialog[open]')) return
  const hash = location.hash
  if (hash === '#polvos') {
    enterLab()
    return
  }
  if (game.lab.active) leaveLab()
  if (['#catalogo', '#nuevos', '#cohetes', '#baterias'].includes(hash)) {
    openLibrary()
    if (hash === '#catalogo') button('#shelf-all').click()
    else {
      button('#shelf-new').click()
      button('[data-premiere=""]').click()
    }
    if (hash === '#cohetes') button('[data-premiere="rocket"]').click()
    if (hash === '#baterias') button('[data-premiere="cake"]').click()
    return
  }
  const index = catalog.findIndex((p) => p.id === (hash === '#humo' ? 'xxl-azul' : hash.slice(1)))
  if (index < 0) return
  select(index)
  const ground = ['chain', 'smoke', 'cracker', 'fountain', 'spinner'].includes(catalog[index].kind)
  if (ground) light(true)
  const query = new URLSearchParams(location.search)
  if (query.has('mirador')) {
    setback.value = query.get('mirador') || '185'
    moveTripod()
    change('overlook')
  } else change('follow')
  if (catalog[selected].kind === 'rocket' && query.has('intervalo')) {
    const gap = Number(query.get('intervalo'))
    if (Array.from(interval.options).some((o) => Number(o.value) === gap)) {
      interval.value = String(gap)
      game.plan.interval = gap
    }
  }
  const mode = query.get('modo')
  if (mode || query.has('cantidad'))
    arrange(Number(query.get('cantidad') || 1), mode === 'monton' ? 'pile' : mode === 'fila' ? 'row' : 'throw')
}
window.addEventListener('hashchange', openScene)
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
let drag: { x: number; y: number; id: number; looking: boolean } | undefined
function point(e: PointerEvent) {
  game?.ignition.aim(e.clientX / innerWidth, e.clientY / innerHeight)
}
canvas.onpointerdown = (e) => {
  if (drag || !e.isPrimary) return
  preventLaunch = false
  if (!wind.hidden || !cameras.hidden || !listening.hidden) return
  canvas.setPointerCapture(e.pointerId)
  drag = { x: e.clientX, y: e.clientY, id: e.pointerId, looking: false }
  if (view === 'ignite' && !busy) {
    if (paused) playback(false)
    point(e)
    game?.ignition.press(true)
  }
}
canvas.onpointermove = (e) => {
  if (view === 'ignite' && !busy) point(e)
  if (!drag || drag.id !== e.pointerId || view === 'ignite') return
  const dx = e.clientX - drag.x,
    dy = e.clientY - drag.y
  if (!drag.looking && Math.hypot(dx, dy) < 5) return
  drag.looking = true
  canvas.classList.add('looking')
  game?.rig.look(dx, dy, innerHeight)
  drag.x = e.clientX
  drag.y = e.clientY
}
canvas.oncontextmenu = (e) => e.preventDefault()
canvas.onpointerup = (e) => {
  if (!drag || e.pointerId !== drag.id) return
  if (!preventLaunch && !drag.looking && view !== 'ignite' && !busy) {
    if (
      game &&
      catalog[selected].kind === 'rocket' &&
      (placing || (game.plan.count && (e.button === 2 || e.shiftKey)))
    ) {
      if (e.button === 2 && placing && quantity > 1) arrange(quantity - 1)
      else if (game.plan.count >= rocketLimit)
        message('Ya hay ' + rocketLimit + ' cohetes. Pulsa − para retirar el último.')
      else if (!game.putRocket(e.clientX / innerWidth, e.clientY / innerHeight))
        message('Elige un punto libre en el asfalto.')
      else {
        placing = true
        refreshBatch()
        message(
          game.plan.count === 1
            ? 'Pulsa para colocar otro. Puedes cambiar de modelo en el catálogo.'
            : 'Elige el intervalo y pulsa Espacio para lanzar.',
          2700,
        )
      }
    } else if (e.button === 2 || e.shiftKey) {
      game?.place(e.clientX / innerWidth, e.clientY / innerHeight)
      message(
        quantity > 1
          ? 'Grupo colocado · Espacio para encender'
          : 'Pieza colocada · L para encender con el mechero',
      )
    } else if (e.button === 0) game?.launch(e.clientX / innerWidth, e.clientY / innerHeight)
  }
  drag = undefined
  game?.ignition.press(false)
  canvas.classList.remove('looking')
}
canvas.onlostpointercapture = canvas.onpointercancel = () => {
  drag = undefined
  game?.ignition.press(false)
  canvas.classList.remove('looking')
}
const walking = ['KeyW', 'KeyS', 'KeyA', 'KeyD']
function moveStick(e: PointerEvent) {
  const box = stick.getBoundingClientRect()
  const x = e.clientX - box.x - box.width / 2,
    y = e.clientY - box.y - box.height / 2
  const state = [y < -9, y > 9, x < -9, x > 9]
  walking.forEach((code, i) => game?.step(code, state[i]))
  get('#stick svg').style.transform =
    'translate(' + Math.min(18, Math.max(-18, x)) + 'px,' + Math.min(18, Math.max(-18, y)) + 'px)'
}
stick.onpointerdown = (e) => {
  stick.setPointerCapture(e.pointerId)
  moveStick(e)
}
stick.onpointermove = (e) => {
  if (stick.hasPointerCapture(e.pointerId)) moveStick(e)
}
stick.onlostpointercapture = () => {
  walking.forEach((code) => game?.step(code, false))
  get('#stick svg').style.transform = ''
}
window.onkeyup = (e) => game?.step(e.code, false)
let x0 = 0
rack.ontouchstart = (e) => (x0 = e.touches[0].clientX)
rack.ontouchend = (e) => {
  const delta = x0 - e.changedTouches[0].clientX
  if (Math.abs(delta) > 42) move(Math.sign(delta) * count)
}
// Let a cold audio device start on the first interaction, including
// opening the camera menu, before the recorder requests its first block.
function beginAudio() {
  if (!game) return
  game.audio.start()
  window.removeEventListener('pointerdown', beginAudio, true)
  window.removeEventListener('keydown', beginAudio, true)
}
window.addEventListener('pointerdown', beginAudio, true)
window.addEventListener('keydown', beginAudio, true)
document.addEventListener('pointerdown', () => {
  keyboard = false
})
window.onkeydown = (e) => {
  if (!listening.hidden) {
    if (e.key === 'Escape') {
      earsMenu(false)
      button('#listen').focus()
      return
    }
  }
  if (
    e.target instanceof HTMLInputElement &&
    (e.target === temperature || e.target === setback || e.target === delayFactor) &&
    ['Space', 'KeyJ', 'KeyR', 'KeyO', 'KeyT', 'KeyG', ...walking].includes(e.code)
  )
    e.target.blur()
  if (e.code === 'Tab') keyboard = true
  if (e.target === interval && document.activeElement === interval) {
    if (e.code === 'Escape') interval.blur()
    return
  }
  if (document.querySelector('dialog[open]') || e.ctrlKey || e.metaKey || e.altKey) return
  if (e.code === 'KeyU' && !e.repeat) {
    button('#ultra').click()
    return
  }
  if (game?.lab.active && !['KeyP', 'KeyV', 'KeyH', 'Period', 'KeyM', 'KeyF'].includes(e.code)) {
    if (e.repeat) return
    if (e.key === 'Escape' && document.body.classList.contains('clean')) document.body.classList.remove('clean')
    else if (e.key === 'Escape' && !wind.hidden) windMenu(false)
    else if (e.key === 'Escape' || e.code === 'KeyB') leaveLab()
    else if (e.code === 'KeyL') game.lab.select(3)
    else if (e.code === 'KeyX') game.lab.select(-1)
    else if (/^[123]$/.test(e.key)) game.lab.select(Number(e.key) - 1)
    else if (e.code === 'Space' && !(keyboard && e.target instanceof HTMLButtonElement)) {
      e.preventDefault()
      game.lab.test()
    }
    return
  }
  if (!tools.hidden && ['+', '=', '-'].includes(e.key) && !(e.target instanceof HTMLInputElement)) {
    e.preventDefault()
    if (!e.repeat) arrange(quantity + (e.key === '-' ? -1 : 1))
    return
  }
  if (e.code === 'KeyB' && !e.repeat) {
    enterLab()
    return
  }
  if (e.key === 'Escape') {
    if (document.body.classList.contains('clean')) document.body.classList.remove('clean')
    else if (!cameras.hidden) cameraMenu(false)
    else if (placing) placeRockets.click()
    else if (view === 'ignite' && !busy) change('home')
    else if (!wind.hidden) {
      windMenu(false)
      get('#wind').focus()
    } else game?.stop()
    return
  }
  if ((e.target instanceof HTMLInputElement && document.activeElement === e.target) || e.repeat) return
  if ([...walking, 'KeyQ', 'KeyE', 'ShiftLeft', 'ShiftRight'].includes(e.code)) {
    game?.step(e.code, true)
  } else if (e.code === 'KeyR') change('home')
  else if (e.code === 'KeyL') change(view === 'ignite' ? 'home' : 'ignite')
  else if (e.code === 'KeyT') change('follow')
  else if (e.code === 'KeyO') change('orbit')
  else if (e.code === 'KeyG') change('overlook')
  else if (e.code === 'KeyJ') button('#instrument-switch').click()
  else if (e.code === 'KeyP') pause.click()
  else if (e.code === 'KeyV') rate.click()
  else if (e.code === 'Period') playback(true, true)
  else if (e.code === 'KeyH') document.body.classList.toggle('clean')
  else if (e.code === 'Space') {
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
installEditor((p) => {
  const slot = products.length
  catalog[slot] = p
  n = catalog.length
  try {
    designImage = renderProductIcon(p, 240)
  } catch {
    designImage = assetURL('icons/color-show.webp')
  }
  start = slot
  drawRack()
  select(slot)
  if (view !== 'home') change('home')
  message('Diseño listo · Espacio para lanzar')
})
fitRack()
select(0)
window.addEventListener('resize', fitRack)
simulator(canvas, catalog[0], setBusy, viewChanged, (p) => aim.style.setProperty('--heat', p * 100 + '%'))
  .then((sim) => {
    game = sim
    if (selected !== 0) game.choose(catalog[selected])
    if (get('#day').getAttribute('aria-pressed') === 'true') game.setDay(true)
    updateWind()
    launch.disabled = false
    button('#grains-open').disabled = false
    get('#loading').hidden = true
    if (library.open || info.open) game.inspect(true)
    else openScene()
    if (new URLSearchParams(location.search).has('mediciones') && get('#instruments').hidden)
      button('#instrument-switch').click()
    press(get('#ultra'), game.ultra)
  })
  .catch((error) => {
    console.error(error)
    $('#loading', 'No se ha podido abrir la escena. Comprueba que WebGL 2 esté disponible y recarga la página.')
  })

import { RocketGroup } from './rocketGroup'
import { RocketPlan, rocketLimit } from './rocketPlan'
import { Batch, type Pattern } from './batch'
import { crackerSize } from './products/crackers'
import { chainSize } from './products/tracas'
import { GrainLab } from './grains/lab'
import { centre } from './grains/surface'
import { readyCanvas, software } from './world/device'
import { Instruments } from './instruments'
import { Smoke } from './fluid/volume'
import * as T from 'three'
import { Fireworks } from './fx'
import { Emitters } from './products/anchors'
import { createProduct, disposeProduct, shotPorts, poseChain } from './products'
import { isAerial, type Product, type Kind } from './catalog'
import { StreetAudio } from './audio'
import { DisplayClock } from './acoustics/display'
import { Wavefronts } from './acoustics/propagation'
import { makeStreet } from './street'

import { CameraRig, type View } from './camera'
import { Ash } from './world/ash'
import { Flame } from './world/flame'
import { makeCombustion, fuseTip } from './world/combustion'
import { lens } from './world/lens'
import { Ignition } from './ignition'

const sizes: Record<Kind, number> = {
  rocket: 1.04,
  cracker: 0.31,
  cake: 0.73,
  roman: 0.95,
  smoke: 0.43,
  fountain: 0.51,
  chain: 2.8,
  spinner: 0.34,
  sparkler: 0.88,
}
const clamp = T.MathUtils.clamp
const noise = () => Math.random() - 0.5

export async function simulator(
  canvas: HTMLCanvasElement,
  first: Product,
  stateChanged: (busy: boolean) => void,
  viewChanged: (view: View) => void,
  meter: (heat: number) => void,
) {
  await readyCanvas(canvas)
  const telemetry = new Instruments()
  const scene = new T.Scene()
  const renderer = new T.WebGLRenderer({ canvas, powerPreference: 'high-performance' })
  let slow = software(renderer)
  const rig = new CameraRig((view) => {
    if (preview && !paused && view !== 'home') stop()
    viewChanged(view)
  })
  const camera = rig.eye
  const street = await makeStreet(scene, renderer)
  const audio = new StreetAudio()
  audio.setListener(camera)
  const display = new DisplayClock()
  audio.onPresentation = () => display.sample()
  const impacts = new Wavefronts()
  const glow = new T.PointLight(0xffbd44, 0, 120)
  let volume = renderer.extensions.has('EXT_color_buffer_float') ? new Smoke(renderer, street.sun) : undefined
  let render = lens(renderer, scene, camera, glow, volume, street.sun)
  const ash = new Ash(
    scene,
    (at, level) => audio.play('paper', at, level * 0.48),
    (at, energy) => fireworks.wisp(at, energy),
  )
  const flame = new Flame(scene)
  const paperFlame = new Flame(scene)
  const ignition: Ignition = new Ignition(audio, camera, meter, (h, dt) =>
    lab.active ? lab.contact(h, dt) : material.touch(h, dt),
  )
  scene.add(glow)
  let preview = true,
    placed = false,
    day = false,
    shake = 0,
    clock = 0,
    last = performance.now(),
    dirty = true
  let product = first,
    pending = false,
    elapsed = 0,
    busy = false,
    life = 0,
    spent = false
  let fuse = 0,
    fromHand = false,
    flightClock = -1,
    ashBank = 0,
    tail = 0,
    recording = false
  let prop = createProduct(product)
  let sites = new Emitters(prop)
  let material = makeCombustion(prop, product.kind, product.shots)
  const model = new T.Group()
  model.rotation.order = 'YXZ'
  model.add(prop)
  scene.add(model)
  const anchor = new T.Vector3(0, 0, first.kind === 'rocket' ? -5.3 : -24),
    fireAt = new T.Vector3(),
    wind = new T.Vector3()
  audio.air.wind = wind
  audio.onSource = (p, event) => telemetry.source(p, event)
  audio.onReport = (distance, seconds, kind) => {
    if (kind !== 'boom' && kind !== 'bang') telemetry.sound(distance, seconds, kind)
  }
  const tip = new T.Vector3(),
    tipAxis = new T.Vector3(),
    look = new T.Vector3()
  let windX = 0,
    windZ = 0
  const fireworks = new Fireworks(scene, (event, at, level, wrap, tag, id = product.id) => {
    if (preview) return
    if (event === 'boom' || event === 'bang') {
      // A distant flash cannot jolt the camera until its wave arrives.
      // Keep tracking the physical crossing even with the speakers muted.
      impacts.emit(event, at, level, 0, id, tag ?? 0)
      const ground = event === 'bang',
        chain = product.kind === 'chain'
      const small = chain && ['traca-bambi', 'traca-chinos', 'traca-pajaro'].includes(product.id)
      const scale = small
        ? 0.32
        : chain
          ? 0.55
          : product.id === 'chen-chins'
            ? 0.31
            : product.kind === 'cracker'
              ? 0.64
              : 1
      if (ground && at.y < 0.24) ash.mark(at, chain ? 0.039 + 0.124 * level : 0.48 * level * Math.sqrt(scale))
      ash.emit(
        at,
        ground ? (chain ? 9 : Math.round(92 * level)) : product.kind === 'rocket' ? 95 : 12,
        wrap ?? product.wrap,
        ground ? Math.min(1, level) : 0.59,
        undefined,
        scale,
      )
    }
    if (event === 'launch' && product.kind !== 'rocket') ash.emit(at, 5, product.wrap, 0.36)
    audio.play(event, at, level, 0, id, tag)
  })

  const batch = new Batch(scene, fireworks, audio)
  const plan = new RocketPlan()
  const rockets = new RocketGroup(scene, fireworks, audio, (at, heat, n, item) => {
    ash.emit(at, n, item.wrap, 0.047 + 0.067 * Math.min(1, heat), heat)
    if (heat > 0.31) fireworks.wisp(at, Math.min(1, heat * 0.76))
  })
  let amount = 1,
    pattern: Pattern = 'throw'
  function arrange(n: number, next: Pattern) {
    if (busy || lab.active) return
    if (product.kind === 'rocket') {
      if (rig.view === 'ignite') return
      plan.resize(clamp(n, 1, rocketLimit), product, anchor)
      amount = plan.count || 1
      stop()
      return
    }
    if (!['chain', 'cracker'].includes(product.kind)) return
    amount = clamp(n, 1, product.kind === 'chain' ? 3 : 8)
    if (pattern !== next && next === 'throw') placed = false
    pattern = next
    if (rig.view === 'ignite') mode('follow')
    stop()
    if (rig.view === 'home') mode('follow')
  }
  fireworks.onPort = (index, site) => {
    if (product.kind === 'chain') return
    material.port(index)
    if (site) fireAt.copy(site)
  }
  fireworks.rodSite = (pin, u, out) => sites.rod(pin, u, out)
  fireworks.rodFront = (pin) => material.rods[pin + 2]?.position ?? 0
  const peel = (at: T.Vector3, heat: number, amount: number) => {
    ash.emit(
      at,
      amount,
      product.id === 'imperial' ? '#e59828' : product.wrap,
      0.047 + 0.067 * Math.min(1, heat),
      heat,
    )
    if (heat > 0.31) fireworks.wisp(at, Math.min(1, heat * 0.76))
  }
  volume?.prepare()
  fireworks.volume = volume
  const lab: GrainLab = new GrainLab(
    scene,
    camera,
    canvas,
    audio,
    fireworks,
    glow,
    ignition,
    [flame, paperFlame],
    () => {
      audio.stop()
      impacts.clear()
      fireworks.clear()
      ash.clear()
      flame.off()
      paperFlame.off()
      ignition.reset()
      glow.intensity = 0
      volume?.clear()
      volume?.begin(centre, 'grains')
    },
  )
  function grains(on: boolean) {
    if (on === lab.active) return
    stop()
    mode('home')
    lab.show(on)
    if (on) {
      batch.hide()
      rockets.hide()
      plan.project(camera, false)
      street.contactCount.value = 0
      model.visible = false
      street.radius.value = 0
    } else {
      rest()
      rig.update(1, anchor, product.kind, distant(), fireworks, -1, 0)
    }
    dirty = true
  }
  let ultra = new URLSearchParams(location.search).has('ultra')
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    camera.aspect = w / h
    // Keep an entire crown inside narrow screens and limit the cost on HiDPI.
    renderer.setPixelRatio(
      Math.min(
        window.devicePixelRatio,
        2,
        Math.sqrt((ultra ? 8294400 : slow ? (paused ? 1050000 : 216000) : 3850000) / (w * h)),
      ),
    )
    renderer.setSize(w, h, false)
    dirty = true
  }
  const distant = () => isAerial(product)
  const defaultZ = () => (distant() && product.kind !== 'rocket' ? -24 : -5.3)
  function rest(fresh = false) {
    const kind = product.kind,
      height =
        kind === 'chain'
          ? chainSize(product.id)
          : kind === 'cracker'
            ? crackerSize(product.id)
            : kind === 'sparkler'
              ? (({ 'all-stars': 0.61, sunset: 1.06, 'max-gold': 1.42 } as Record<string, number>)[product.id] ??
                sizes.sparkler)
              : sizes[kind]
    rig.footprint =
      kind === 'chain'
        ? clamp(0.147 + height * 0.37 + Math.min(0.266, 0.56 * height) * (amount - 1), 0.304, 1.65)
        : kind === 'cracker'
          ? clamp(
              height * (pattern === 'row' ? 2.78 + 0.59 * amount : 3.26 + 0.26 * amount) +
                (pattern === 'throw' ? 0.28 : 0),
              0.55,
              2.1,
            )
          : 1
    if (kind === 'chain') anchor.x = clamp(anchor.x, -5.27, 5.27)
    if (kind === 'cracker') anchor.x = clamp(anchor.x, -5.88, 5.88)
    const x = anchor.x
    model.scale.setScalar(height)
    model.rotation.set(0, kind === 'cake' ? -0.41 : 0, 0)
    if (kind === 'chain') model.rotation.z = Math.PI * 0.5
    if (kind === 'cracker') model.rotation.z = -Math.PI * 0.5
    if (kind === 'spinner' || kind === 'chain') model.rotation.x = -Math.PI * 0.5
    model.position.set(0, 0, 0)
    telemetry.reset()
    material.reset()
    if (kind === 'chain') poseChain(prop, [], fresh)
    const bounds = new T.Box3().setFromObject(model, true)
    const center = bounds.getCenter(new T.Vector3())
    model.position.set(x - center.x, -bounds.min.y, anchor.z - center.z)
    // The box is for resting on the ground only. Neither its centre nor
    // its highest point corresponds to an opening on asymmetrical props.
    sites.world(fireAt)
    fireworks.rotorOutlets.splice(
      0,
      fireworks.rotorOutlets.length,
      ...sites.jets.map((q) => q.clone().multiplyScalar(height)),
    )
    if (kind === 'chain') fireAt.copy(anchor)
    model.visible = !preview
    spent = false
    model.traverse((o) => {
      o.castShadow = false
      o.layers.enable(3)
    })
    street.contact.value.copy(anchor)
    street.radius.value = preview
      ? 0
      : height * (kind === 'chain' ? 0 : product.id === 'amazon' ? 0.22 : kind === 'cake' ? 1.13 : 0.51)
    batch.hide()
    rig.salvo = plan.count
    if (plan.count && kind === 'rocket' && !preview) {
      rockets.prepare(plan.entries)
      model.visible = false
      street.radius.value = 0
      fireAt.copy(rockets.firstOrigin)
    } else rockets.hide()
    if (amount > 1 && !preview && (kind === 'chain' || kind === 'cracker')) {
      batch.prepare(product, amount, pattern, anchor)
      model.visible = false
      street.radius.value = 0
    }
    dirty = true
  }
  function getTip(progress: number) {
    return fuseTip(prop, progress, tip, product.kind === 'rocket' ? tipAxis : undefined) || tip.copy(fireAt)
  }
  function stop() {
    preview = false
    audio.stop()
    impacts.clear()
    fireworks.clear()
    volume?.clear()
    ash.clear()
    flame.off()
    paperFlame.off()
    ignition.reset()
    busy = pending = false
    shake = glow.intensity = tail = 0
    flightClock = -1
    stateChanged(false)
    if (rig.view === 'ignite' && fromHand) mode('follow')
    fromHand = false
    rest()
  }
  function mode(view: View) {
    if (view === 'ignite') {
      plan.clear()
      amount = 1
      stop()
      rig.inspect(getTip(0), product.kind)
    } else {
      ignition.reset()
      rig.set(view, anchor)
      if (view === 'home' && !busy && !spent && !preview && !placed && !plan.count) {
        anchor.set(0, 0, defaultZ())
        rest()
      }
    }
    dirty = true
  }
  function choose(next: Product, keepPlan = false) {
    if (!keepPlan || next.kind !== 'rocket') plan.clear()
    amount = plan.count || 1
    pattern = 'throw'
    placed = false
    stop()
    if (product !== next) {
      product = next
      model.remove(prop)
      material.dispose()
      disposeProduct(prop)
      prop = createProduct(product)
      sites = new Emitters(prop)
      model.add(prop)
      material = makeCombustion(prop, product.kind, product.shots)
    }
    if (!keepPlan) {
      if (rig.view === 'walk') anchor.copy(rig.placement(distant(), 0.5, 0.5, product.kind === 'rocket'))
      else anchor.set(0, 0, defaultZ())
    }
    rest()
    if (rig.view === 'ignite') rig.inspect(getTip(0), product.kind)
    else if (rig.view !== 'walk') rig.set(rig.view, anchor)
  }
  function setDay(next: boolean) {
    day = next
    if (preview) stop()
    dirty = true
  }
  function breeze(kmh: number, dir: number) {
    const a = (dir * Math.PI) / 180
    windX = (kmh / 3.6) * Math.cos(a)
    windZ = (kmh / 3.6) * Math.sin(a)
    dirty = true
  }
  function editRockets(clear = false) {
    if (busy || lab.active || product.kind !== 'rocket') return
    if (clear) {
      plan.clear()
      amount = 1
      placed = false
      if (rig.view === 'walk') anchor.copy(rig.placement(true, 0.5, 0.5, true))
      else anchor.set(0, 0, defaultZ())
    }
    stop()
  }
  function putRocket(u: number, v: number) {
    if (busy || product.kind !== 'rocket' || rig.view === 'ignite' || lab.active) return false
    const site = rig.onRoad(u, v)
    if (!site || !plan.add(product, site)) return false
    amount = plan.count
    placed = true
    stop()
    return true
  }
  function place(u: number, v: number) {
    if (busy || rig.view === 'ignite') return
    const site = rig.placement(false, u, v)
    stop()
    anchor.copy(site)
    placed = true
    rest(true)
  }
  function launch(u?: number, v?: number, byHand = false) {
    if (busy) return
    if (preview) stop()
    tail = 0
    if (rig.view === 'ignite') {
      ignition.reset()
      if (!byHand) mode('follow')
    }
    paperFlame.off()
    fromHand = byHand

    fuse = 0

    if (plan.count && product.kind === 'rocket' && !byHand) {
      if (spent || !rockets.visible) rest()
      audio.start()
      telemetry.reset()
      fireworks.clear()
      impacts.clear()
      volume?.clear()
      volume?.begin(plan.center, 'rocket')
      rockets.launch(plan.interval)
      flightClock = -1
      life = 0
      pending = spent = false
      busy = true
      stateChanged(true)
      return
    }
    if (u !== undefined && v !== undefined) {
      placed = false
      anchor.copy(rig.placement(distant(), u, v, product.kind === 'rocket'))
      if (rig.view === 'home' && distant()) anchor.x = clamp(anchor.x, -5.7, 5.7)
    }
    if (
      !placed &&
      !byHand &&
      rig.view === 'home' &&
      (amount === 1 || (pattern === 'throw' && product.kind === 'cracker'))
    ) {
      if (u === undefined) anchor.set(0, 0, defaultZ())
      anchor.x = clamp(anchor.x + noise() * (distant() ? 0.45 : 0.17), -6.4, 6.4)
      anchor.z = clamp(anchor.z + noise() * 0.21, -54, 42)
    }
    const throwing =
      rig.view !== 'overlook' && product.kind === 'cracker' && !byHand && !placed && pattern === 'throw'
    audio.start()
    if (!byHand && (amount > 1 || throwing)) {
      telemetry.reset()
      fireworks.clear()
      volume?.clear()
      volume?.begin(anchor, product.kind)
      const style = product.kind === 'chain' ? 'row' : placed && pattern === 'throw' ? 'pile' : pattern
      if (!batch.visible || spent || throwing || u !== undefined) batch.prepare(product, amount, style, anchor)
      batch.launch(camera, !placed && rig.view !== 'overlook')
      model.visible = false
      street.radius.value = 0
      busy = true
      pending = spent = false
      flightClock = -1
      stateChanged(true)
      return
    }
    if (!byHand) rest(!placed)
    else telemetry.reset()
    material.light(byHand)
    volume?.begin(getTip(0), 'wick')
    flightClock = -1
    ashBank = 0
    pending = busy = true
    stateChanged(true)
    elapsed = 0
    wickPulse = 0
  }

  let wickPulse = 0
  function tickLaunch(dt: number) {
    elapsed += dt
    const kind = product.kind
    if (pending) {
      fuse = material.consume(dt, wind.length())
      const fraction = fuse
      if (fromHand && rig.view === 'ignite' && fraction > 0.68) mode('follow')
      const point = getTip(fraction)
      const rocket = kind === 'rocket'
      const hot = (rocket ? 0.21 : 0.39) + material.wick.flux * (rocket ? 0.54 : 0.69)
      // Feed the moving tip and its actual thermal flux to the same audio
      // source throughout the burn. Short pauses in the display are harmless.
      const skull = product.id === 'silba-skull' && fraction > 0.59
      if (skull) fireworks.skull(sites.world(fireAt), dt, 0.6 + 0.4 * material.wick.flux)
      wickPulse -= dt
      if (wickPulse <= 0 && !material.wick.end) {
        audio.play('fuse', point, 0.38 + 0.55 * material.wick.flux, 0, product.id)
        if (skull) audio.play('whistle', fireAt, 0.69 + 0.26 * hot, 0, product.id)
        wickPulse = 0.048
      }
      flame.burn(point, rocket ? 0.008 + 0.012 * hot : 0.026 + hot * 0.012, dt, wind, hot * 1.12)
      fireworks.smoulder(
        point,
        dt,
        hot * (rocket ? 0.72 : rig.view === 'ignite' ? 0.68 : 1),
        true,
        rocket ? tipAxis : undefined,
      )
      glow.color.setHex(0xffac31)
      glow.position.copy(point).y += 0.021
      glow.intensity = (rocket ? 0.008 : 0.044) * flame.brightness
      if (Math.random() < dt * 12) ash.emit(point, 1, product.wrap, 0.014, undefined, rocket ? 0.31 : 0.64)
      if (material.wick.end) {
        audio.release('fuse')
        if (skull) audio.release('whistle')
        material.activate()
        pending = false
        glow.intensity = 0
        flame.off()
        if (kind === 'cracker' || kind === 'rocket' || kind === 'spinner') {
          model.visible = false
          street.radius.value = 0
        }
        if (!['chain', 'cracker', 'rocket'].includes(kind))
          ash.mark(anchor, kind === 'cake' ? 0.85 : kind === 'sparkler' ? 0.13 : 0.355)
        if (kind !== 'chain') sites.world(fireAt)
        volume?.begin(fireAt, kind, sites.wallRadius(fireAt))
        fireworks.fire(product, fireAt, shotPorts(prop, kind))
        life = fireworks.duration
        elapsed = flightClock = 0
      }
    } else {
      const source = kind === 'spinner' ? fireworks.exhaust : kind === 'sparkler' ? fireworks.emitter : fireAt
      const landed = kind === 'spinner' && !fireworks.inFlight && elapsed > dt
      const linked = kind === 'chain' && fireworks.chain.some((unit) => !unit.spent)
      if ((kind === 'chain' ? !linked : elapsed >= life) || landed) {
        busy = false
        spent = true
        if (kind === 'spinner') {
          ash.emit(source, 62, product.wrap, 0.43)
          anchor.copy(source).setY(0)
          street.contact.value.copy(anchor)
          street.radius.value = 0.188
          ash.mark(anchor, 0.135)
          fireAt.copy(source)
        }
        flame.off()
        if (model.visible && kind !== 'chain' && kind !== 'fountain') {
          if (kind === 'sparkler' || kind === 'spinner') fireAt.copy(source)
          tail = 1.98
          ash.emit(fireAt, 11, product.wrap, 0.075)
        }
        stateChanged(false)
      }
    }
  }

  // Inspection advances the world clock independently of the observer.
  let paused = false,
    rate = 1,
    ticks = 0
  function transport(speed: number, hold: boolean, step = false) {
    impacts.clock(performance.now() / 1000, hold ? 0 : speed)
    rate = speed
    const refresh = paused !== hold
    paused = hold
    if (refresh && slow && !recording) resize()
    ticks = step ? ticks + 1 : 0
    audio.transport(speed, hold)
    dirty = true
  }
  let inspecting = false
  function inspect(on: boolean) {
    inspecting = on
    if (!recording) impacts.clock(performance.now() / 1000, paused || on ? 0 : rate)
    if (!recording) audio.transport(rate, paused || on)
    dirty = true
  }
  function showDistance(force = false) {
    if (!telemetry.watching) return
    const airborne = fireworks.inFlight && !preview && !lab.active && !pending && busy
    const live = airborne
      ? rockets.visible
        ? rockets.leadPosition
        : product.kind === 'spinner'
          ? fireworks.exhaust
          : fireworks.emitter
      : undefined
    telemetry.listen(camera.position, audio.air, live, lab.active ? centre : fireAt, force)
  }
  function submitted(now: number) {
    display.tick(now)
    const sentAt = performance.now() / 1000
    audio.present()
    showDistance()
    if (!impacts.active) return
    impacts.advance(
      sentAt,
      paused ? 0 : rate,
      audio.air,
      camera.position,
      (s, _, travel, ear) => {
        const metres = Math.hypot(s.position.x - ear.x, s.position.y - ear.y, s.position.z - ear.z)
        const kick = s.event === 'bang' ? 0.006 / (1 + metres / 7) : 0.002 / (1 + metres / 55)
        shake = Math.max(shake, s.intensity * kick)
        telemetry.sound(metres, travel, s.event)
      },
      0,
      (s, remaining) => {
        if (telemetry.watching) telemetry.inTransit(s.event, remaining * rate)
      },
    )
  }
  function frame(now: number) {
    requestAnimationFrame(frame)
    if (lost) return
    if (inspecting && !recording) {
      last = now
      return
    }
    const realDt = Math.min(slow ? 0.16 : 0.09, Math.max(0, (now - last) / 1000))
    const dt = paused ? (ticks > 0 ? 1 / 60 : 0) : realDt * rate
    if (ticks > 0) ticks--
    last = now
    const shifting = Math.abs(street.daytime.value - Number(day)) > 0.0005
    if (lab.active) {
      if (
        !dirty &&
        !audio.inTransit &&
        !impacts.active &&
        !lab.changed &&
        !shifting &&
        !fireworks.active &&
        !volume?.active &&
        !ash.active &&
        !recording
      )
        return
      clock += dt
      const gust = 1 + 0.09 * Math.sin(clock * 1.7) + 0.035 * Math.sin(clock * 3.1)
      wind.set(windX * gust, 0, windZ * gust)
      street.daytime.value = shifting
        ? T.MathUtils.lerp(street.daytime.value, Number(day), 1 - Math.exp(-realDt * 9))
        : Number(day)
      const moving = lab.moving
      lab.update(dt, wind, street.daytime.value)
      if (dt > 0) {
        fireworks.setView(camera.getWorldDirection(look), camera.quaternion)
        fireworks.update(dt, wind, day)
        ash.update(dt, wind, day)
      }
      if (dt > 0) volume?.update(dt, wind)
      street.update(camera.position)
      street.shadow(lab.root, street.daytime.value, moving || shifting || lab.moving || dirty)
      render(street.daytime.value, lab.mode === 3 ? ignition.layer : undefined)
      submitted(now)
      dirty = false
      return
    }
    if (!dirty && !dt && !recording && !shifting && !rig.moving) return
    const tracking = rig.view === 'follow' && flightClock >= 0 && flightClock < life + (distant() ? 5 : 1.5)
    if (
      !dirty &&
      !busy &&
      !audio.inTransit &&
      !impacts.active &&
      !fireworks.active &&
      !volume?.active &&
      !(model.visible && material.active) &&
      !ash.active &&
      !rig.moving &&
      !recording &&
      rig.view !== 'ignite' &&
      !shifting &&
      !tracking &&
      tail <= 0 &&
      shake < 0.0001
    )
      return
    dirty = false
    if (dt > 0) {
      clock += dt
      const gust = 1 + 0.09 * Math.sin(clock * 1.7) + 0.035 * Math.sin(clock * 3.1)
      wind.set(windX * gust, 0, windZ * gust)
      if (flightClock >= 0) flightClock += dt
      const measuring = busy
      if (busy && rockets.visible) {
        rockets.step(dt, wind)
        if (rockets.launched && flightClock < 0) flightClock = 0
      } else if (busy && batch.visible) batch.step(dt, wind)
      else if (busy) tickLaunch(dt)
      if (tail > 0) {
        tail -= dt
        fireworks.smoulder(fireAt, dt, tail * 0.45, false)
      }
      fireworks.setView(camera.getWorldDirection(look), camera.quaternion)
      // The opening crown is the real particle system. Let it settle quietly
      // and leave a fresh article ready for the first input.
      if (!preview || clock > 0.83) fireworks.update(dt, wind, day)
      if (rockets.visible && busy) {
        rockets.sync()
        life = fireworks.duration
        if (!rockets.active) {
          spent = true
          busy = false
          stateChanged(false)
        }
      }
      if (batch.visible) {
        batch.sync()
        if (busy && !batch.active) {
          spent = true
          busy = false
          stateChanged(false)
        }
      }
      if (preview && clock > 3.64) {
        preview = false
        rest()
      }
      if (product.kind === 'chain' && !pending && fireworks.chain.length && model.visible) {
        poseChain(prop, fireworks.chain)
        material.links(fireworks.chain)
      }
      if (busy && !pending && !batch.visible && !rockets.visible) {
        const kind = product.kind
        if (['spinner', 'fountain', 'sparkler'].includes(kind) && fireworks.progress < 1) {
          const source = kind === 'sparkler' ? fireworks.emitter : kind === 'spinner' ? fireworks.exhaust : fireAt
          ashBank += dt * (kind === 'sparkler' ? 17 : 11)
          const n = Math.floor(ashBank)
          ashBank -= n
          if (n)
            ash.emit(
              source,
              n,
              product.id === 'imperial' ? '#e59828' : product.wrap,
              kind === 'fountain' ? 0.39 : 0.13,
            )
          flame.burn(source, kind === 'fountain' ? 0.18 : 0.047, dt, wind, 0.72)
        } else flame.off()
        if (kind === 'spinner' || kind === 'rocket') {
          model.visible = fireworks.inFlight || kind === 'spinner'
          if (model.visible) {
            model.quaternion.copy(fireworks.emitterRotation)
            model.position
              .copy(sites.pivot)
              .multiply(model.scale)
              .negate()
              .applyQuaternion(model.quaternion)
              .add(fireworks.emitter)
          }
        }
      }
      if (!pending && product.kind !== 'chain' && model.visible && (busy || material.active)) {
        const energy = product.kind === 'rocket' ? fireworks.motorOutput : Number(busy && fireworks.progress < 1)
        material.step(dt, wind, energy, peel)
        if (material.peak > 0.45 && Math.random() < dt * 11) fireworks.wisp(material.flameAt, 0.62)
        const power = material.flameIntensity
        if (power > 0.02 && camera.position.distanceToSquared(material.flameAt) < 180) {
          paperFlame.burn(material.flameAt, 0.033 + 0.073 * power, dt, wind, 0.74 * power)
        } else paperFlame.off()
      } else paperFlame.off()
      if (measuring) {
        if (rockets.visible) telemetry.sampleGroup(dt, rockets.reports, rockets.count, !busy, rockets.launched)
        else if (batch.visible) telemetry.sampleGroup(dt, batch.reports, batch.count * product.shots, !busy)
        else telemetry.sample(dt, product, pending, fireworks, material, !busy)
      }
      ash.update(dt, wind, day)
      if (!pending) {
        glow.color.copy(fireworks.flashColor)
        // Scale the actual light by the luminous radius of the event. A small
        // spinner crossing rooftop height must not illuminate an entire street.
        glow.intensity = fireworks.flash * (5.1 + 3095 * T.MathUtils.smoothstep(fireworks.flashRadius, 2.9, 11.4))
        glow.position.copy(fireworks.flashPosition)
        glow.position.z += 0.18
        if (model.visible && material.peak > 0.48 && fireworks.flash < 0.003) {
          glow.position.copy(material.flameAt)
          glow.color.setHex(0xff9f40)
          glow.intensity = 0.096 * material.peak
        }
      }
      shake *= Math.exp(-dt * 15)
    }
    street.daytime.value = shifting
      ? T.MathUtils.lerp(street.daytime.value, Number(day), 1 - Math.exp(-realDt * 9))
      : Number(day)
    rig.update(realDt, anchor, product.kind, distant(), fireworks, flightClock, paused ? 0 : shake)
    street.update(camera.position)
    if (rig.view === 'ignite' && !busy) ignition.day(street.daytime.value)
    if (rig.view === 'ignite' && !busy && dt > 0 && ignition.tick(dt, getTip(0), wind, glow))
      launch(undefined, undefined, true)
    if (dt > 0) volume?.update(dt, wind)
    plan.project(camera, !busy && !spent && rockets.visible && !recording)
    street.contactCount.value = (rockets.visible ? rockets : batch).contacts(
      street.capsules.value,
      street.ends.value,
    )
    street.shadow(
      rockets.visible ? rockets.root : batch.visible ? batch.root : model,
      street.daytime.value,
      batch.visible ||
        busy ||
        material.active ||
        shifting ||
        tail > 0 ||
        (product.kind === 'chain' && fireworks.active),
      rockets.visible ? plan.center : product.kind === 'chain' || batch.visible ? anchor : undefined,
      rockets.visible ? plan.shadowExtent : undefined,
    )
    const macro = rig.view === 'ignite'
    const focus = macro ? -getTip(pending ? fuse : 0).applyMatrix4(camera.matrixWorldInverse).z : 0
    render(street.daytime.value, macro && !busy ? ignition.layer : undefined, focus)
    submitted(now)
  }
  let lost = renderer.getContext().isContextLost()
  resize()
  rest()
  fireworks.fire(product, fireAt)
  fireworks.update(fireworks.previewTime, wind, false)
  rig.update(1, anchor, product.kind, distant(), fireworks, -1, 0)
  requestAnimationFrame(frame)
  window.addEventListener('resize', resize)
  window.addEventListener('blur', () => {
    rig.keys.clear()
    ignition.press(false)
  })
  document.addEventListener('visibilitychange', () => {
    audio.visibility(document.hidden)
    last = performance.now()
    impacts.clock(last / 1000, document.hidden || paused || (inspecting && !recording) ? 0 : rate)
  })
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault()
      rig.wheel(e.deltaY)
    },
    { passive: false },
  )
  const notice = document.querySelector<HTMLElement>('#loading')
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault()
    lost = true
    audio.visibility(true)
    if (notice) {
      notice.hidden = false
      notice.textContent = 'Recuperando la escena 3D…'
    }
  })
  canvas.addEventListener('webglcontextrestored', () => {
    slow = software(renderer)
    resize()
    street.restore()
    volume = renderer.extensions.has('EXT_color_buffer_float') ? new Smoke(renderer, street.sun) : undefined
    fireworks.volume = volume
    render = lens(renderer, scene, camera, glow, volume, street.sun)
    if (lab.active) {
      model.visible = false
      lab.show(true)
    } else stop()
    last = performance.now()
    audio.visibility(document.hidden)
    lost = false
    dirty = true
    if (notice) notice.hidden = true
  })
  function step(code: string, down: boolean) {
    if (down) {
      if (rig.view !== 'walk') mode('walk')
      rig.keys.add(code)
    } else rig.keys.delete(code)
  }
  return {
    lab,
    arrange,
    plan,
    editRockets,
    putRocket,
    grains,
    inspect,
    transport,
    choose,
    place,
    launch,
    stop,
    breeze,
    setDay,
    audio,
    showDistance,
    mode,
    step,
    ignition,
    rig,
    get reportsPending() {
      return impacts.active
    },
    get ultra() {
      return ultra
    },
    resolution(on: boolean) {
      ultra = on
      resize()
    },
    record: (on: boolean) => {
      recording = on
      if (inspecting) audio.transport(rate, paused || !on)
    },
  }
}

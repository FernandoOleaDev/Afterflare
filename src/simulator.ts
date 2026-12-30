import * as T from 'three'
import { Fireworks } from './fx'
import { createProduct, disposeProduct } from './products'
import { isAerial, type Product, type Kind } from './catalog'
import { StreetAudio } from './audio'
import { makeStreet } from './street'

const sizes: Record<Kind, number> = {
  rocket: 1.04,
  cracker: 0.31,
  cake: 0.73,
  roman: 0.95,
  smoke: 0.43,
  fountain: 0.51,
  chain: 1.42,
  spinner: 0.34,
  sparkler: 0.88,
}
const clamp = T.MathUtils.clamp
const noise = () => Math.random() - 0.5

export async function simulator(canvas: HTMLCanvasElement, first: Product, stateChanged: (busy: boolean) => void) {
  const scene = new T.Scene()
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  const camera = new T.PerspectiveCamera(56, 1, 0.04, 140)
  camera.position.set(0, 1.65, 0)
  const street = await makeStreet(scene)
  const audio = new StreetAudio()
  const key = new T.DirectionalLight('#ffdfad', 1.8)
  key.position.set(4, 6, 3)
  const sky = new T.HemisphereLight('#cfdeff', '#ad7c60', 1.25)
  const glow = new T.PointLight(0xffbd44, 0, 2)
  scene.add(key, sky, glow)

  let preview = true,
    day = false,
    shake = 0,
    clock = 0,
    last = performance.now()
  let horizon = 0.61,
    zoom = 1,
    zoomTarget = 1,
    dirty = true
  let product = first,
    pending = false,
    elapsed = 0,
    busy = false,
    life = 0,
    flight = 0
  let prop = createProduct(product)
  const model = new T.Group()
  model.rotation.order = 'YXZ'
  model.add(prop)
  scene.add(model)
  const anchor = new T.Vector3(),
    fireAt = new T.Vector3(),
    wind = new T.Vector3()
  let windX = 0,
    windZ = 0
  const fireworks = new Fireworks(scene, (event, at, level) => {
    if (preview) return
    if (event === 'boom' || event === 'bang') shake = Math.max(shake, level * (event === 'bang' ? 0.006 : 0.002))
    audio.play(event, at, level)
  })

  // Small incandescent particles around the virtual fuse before the main effect.
  const fuseGroup = new T.Group()
  const positions = new Float32Array(26 * 3)
  const sparks = new T.BufferGeometry()
  sparks.setAttribute('position', new T.BufferAttribute(positions, 3))
  const sparkLayer = new T.Points(
    sparks,
    new T.PointsMaterial({
      color: 0xffbb4b,
      size: 0.014,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  )
  sparkLayer.frustumCulled = false
  fuseGroup.add(sparkLayer)
  const bead = new T.Mesh(new T.SphereGeometry(0.021, 10, 10), new T.MeshBasicMaterial({ color: 0xfffcd3 }))
  fuseGroup.add(bead)
  scene.add(fuseGroup)
  fuseGroup.visible = false

  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    camera.aspect = w / h
    // Keep an entire crown inside narrow screens and limit the cost on HiDPI.
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2, Math.sqrt(3300000 / (w * h))))
    renderer.setSize(w, h, false)
    dirty = true
  }
  const distant = () => isAerial(product)
  function rest(x = 0, z = 0) {
    const kind = product.kind,
      height = sizes[kind]
    anchor.set(x, 0, z || (distant() ? -24 : -5.3))
    model.scale.setScalar(height)
    model.rotation.set(0, kind === 'cake' ? -0.41 : 0, 0)
    if (kind === 'chain' || kind === 'cracker') model.rotation.z = -Math.PI * 0.5
    if (kind === 'spinner') model.rotation.x = -Math.PI * 0.5
    model.position.set(0, 0, 0)
    const bounds = new T.Box3().setFromObject(model, true)
    const center = bounds.getCenter(new T.Vector3())
    model.position.set(x - center.x, -bounds.min.y, anchor.z - center.z)
    const emitHeight =
      kind === 'rocket'
        ? 0.28
        : kind === 'cracker' || kind === 'chain' || kind === 'spinner'
          ? 0.052
          : bounds.max.y - bounds.min.y
    fireAt.set(x, emitHeight, anchor.z)
    if (kind === 'fountain') fireAt.y *= 0.905
    if (kind === 'smoke') fireAt.y *= 0.88
    model.visible = !preview
    street.contact.value.copy(anchor)
    street.radius.value = preview ? 0 : height * (kind === 'cake' ? 1.13 : 0.66)
    dirty = true
  }
  function stop() {
    preview = false
    audio.stop()
    fireworks.clear()
    busy = pending = fuseGroup.visible = false
    shake = 0
    glow.intensity = 0
    stateChanged(false)
    rest()
  }
  function choose(next: Product) {
    stop()
    if (product !== next) {
      product = next
      model.remove(prop)
      disposeProduct(prop)
      prop = createProduct(product)
      model.add(prop)
    }
    zoomTarget = 1
    rest()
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
  function launch(u = 0.5, v = 0.63) {
    if (busy) return
    if (preview) stop()
    audio.start()
    const aerial = distant()
    const z = aerial ? -24 : -clamp((1.65 * zoom) / (1.06342 * Math.max(0.2, v - 0.32)), 4.9, 7.4)
    const mobileLimit = clamp(10.5 * (camera.aspect - 0.67), 1.25, 5.8)
    const limit = aerial ? mobileLimit : Math.min(2.55, (-z * camera.aspect * 0.36) / zoom)
    const x = clamp(((u - 0.5) * camera.aspect * -z * 1.06342) / zoom, -limit, limit)
    rest(x, z)
    flight = product.kind === 'cracker' ? 0.85 : 0
    pending = busy = true
    stateChanged(true)
    elapsed = 0
    life = product.kind === 'rocket' ? 2.35 : product.kind === 'cracker' ? 1.3 : product.duration + 0.32
    audio.play('fuse', fireAt, 0.8)
  }

  function tickLaunch(dt: number) {
    elapsed += dt
    if (pending) {
      const a = elapsed / (flight || 0.41)
      if (flight) {
        const pct = Math.min(a, 1)
        const height = Math.max(0, 1.14 + 1.6 * pct - 5 * pct * pct) + Math.max(0, 0.12 - 10.6 * (pct - 0.77) ** 2)
        const rotation = -Math.PI * (0.5 + 2 * Math.max(0, 1 - pct / 0.66))
        model.rotation.z = rotation
        model.position.set(
          T.MathUtils.lerp(0.46, anchor.x, pct) + 0.145 * Math.sin(rotation),
          0.064 + height - 0.145 * Math.cos(rotation),
          T.MathUtils.lerp(-0.68, anchor.z, pct),
        )
        if (elapsed - dt < flight * 0.66 && elapsed >= flight * 0.66) audio.play('tap', model.position, 0.8)
        if (elapsed - dt < flight * 0.88 && elapsed >= flight * 0.88) audio.play('tap', model.position, 0.32)
        street.contact.value.set(model.position.x, 0, model.position.z)
        street.radius.value = 0.24 / (1 + height * 4)
      }
      fuseGroup.visible = true
      fuseGroup.position.copy(fireAt)
      if (flight)
        fuseGroup.position
          .copy(model.position)
          .add(new T.Vector3(0.29 * Math.sin(-model.rotation.z), 0.29 * Math.cos(model.rotation.z), 0))
      if (product.kind === 'chain') fuseGroup.position.x -= 0.7
      for (let i = 0; i < positions.length; i += 3) {
        const d = Math.random() ** 2 * (distant() ? 0.26 : 0.092)
        positions[i] = noise() * d * 2
        positions[i + 1] = Math.random() * d
        positions[i + 2] = noise() * d
      }
      sparks.attributes.position.needsUpdate = true
      glow.position.copy(fuseGroup.position)
      glow.intensity = 0.12 + Math.random() * 0.22
      if (a >= 1) {
        pending = fuseGroup.visible = false
        glow.intensity = 0
        if (['rocket', 'cracker', 'spinner', 'chain'].includes(product.kind)) {
          model.visible = false
          street.radius.value = 0
        }
        fireworks.fire(product, fireAt)
        elapsed = 0
      }
    } else if (elapsed >= life) {
      busy = false
      stateChanged(false)
      rest()
    }
  }

  function frame(now: number) {
    requestAnimationFrame(frame)
    const dt = Math.min(0.09, Math.max(0, (now - last) / 1000))
    last = now
    const targetH = distant() ? 0.606 : 0.317
    const moving =
      Math.abs(horizon - targetH) > 0.0001 ||
      Math.abs(zoom - zoomTarget) > 0.0001 ||
      Math.abs(street.daytime.value - Number(day)) > 0.001
    if (!dirty && !busy && (preview || !fireworks.active) && !moving && shake < 0.0001) return
    dirty = false
    clock += dt
    const gust = 1 + 0.09 * Math.sin(clock * 1.7) + 0.035 * Math.sin(clock * 3.1)
    wind.set(windX * gust, 0, windZ * gust)
    if (busy) tickLaunch(dt)
    if (!preview) fireworks.update(dt, wind, day)
    if (busy && !pending && (product.kind === 'spinner' || product.kind === 'rocket')) {
      model.visible = fireworks.inFlight
      if (model.visible) {
        model.position.copy(fireworks.emitter)
        if (product.kind === 'rocket') {
          model.rotation.z = fireworks.emitterAngle
          model.position.y -= 0.28
        } else {
          model.rotation.y = fireworks.emitterAngle
          model.position.x += 0.17 * Math.sin(model.rotation.y)
          model.position.z += 0.17 * Math.cos(model.rotation.y)
        }
      }
    }
    if (!pending) {
      glow.color.copy(fireworks.flashColor)
      glow.intensity = fireworks.flash * 1.65
      glow.position.copy(fireworks.flashPosition)
      glow.position.z += 0.18
    } else glow.color.setHex(0xffbd44)
    const k = 1 - Math.exp(-dt * 9)
    horizon += (targetH - horizon) * k
    zoom += (zoomTarget - zoom) * k
    street.daytime.value += (Number(day) - street.daytime.value) * k
    key.intensity = 1.8 + street.daytime.value * 1.25
    sky.intensity = 1.28 + street.daytime.value * 0.55
    const factor = distant() ? Math.min(1, camera.aspect / 0.77) : 1
    camera.zoom = zoom * factor
    camera.updateProjectionMatrix()
    shake *= Math.exp(-dt * 15)
    street.shift.value = shake * noise()
    street.horizon.value = horizon + (camera.zoom - 1) * (distant() ? 0.24 : -0.16) + shake * noise()
    camera.projectionMatrix.elements[8] = street.shift.value * 2
    camera.projectionMatrix.elements[9] = street.horizon.value * 2 - 1
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    street.aspect.value = camera.aspect
    street.zoom.value = camera.zoom
    street.illumination.value = fireworks.flash
    street.light.value.copy(fireworks.flashPosition)
    street.tint.value.copy(fireworks.flashColor)
    renderer.render(scene, camera)
  }
  resize()
  rest()
  fireworks.fire(product, fireAt)
  fireworks.update(1.93, wind, false)
  requestAnimationFrame(frame)
  window.addEventListener('resize', resize)
  document.addEventListener('visibilitychange', () => {
    audio.visibility(document.hidden)
    last = performance.now()
  })
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault()
      zoomTarget = clamp(zoomTarget - e.deltaY * 0.0008, 1, distant() ? 1.37 : 1.48)
    },
    { passive: false },
  )
  canvas.addEventListener('webglcontextrestored', () => {
    dirty = true
  })
  return { choose, launch, stop, breeze, setDay, audio }
}

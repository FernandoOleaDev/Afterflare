// Dev-server integration. Run in the browser so that Vite resolves the real
// TypeScript modules and the actual procedural models can use canvas.
export async function origins(page) {
  const result = await page.evaluate(async () => (await import('/scripts/origins.mjs')).checkOrigins())
  console.log('Geometry / smoke origins', result)
  return result
}

export async function checkOrigins() {
  const [
    { Group, Matrix4, Scene, Vector3 },
    { createProduct, disposeProduct, shotPorts, poseChain },
    { Emitters },
    { catalog },
    { makeCombustion, fuseTip },
    { Fireworks },
  ] = await Promise.all([
    import('three'),
    import('/src/products.ts'),
    import('/src/products/anchors.ts'),
    import('/src/catalog.ts'),
    import('/src/world/combustion.ts'),
    import('/src/fx.ts'),
  ])
  const samples = [],
    outlets = []
  const fx = new Fireworks(new Scene(), () => {})
  fx.volume = {
    inject(x, y, z) {
      samples.push(new Vector3(x, y, z))
      return true
    },
  }
  fx.onPort = (index, point) => outlets.push({ index, point: point.clone() })
  const result = { products: catalog.length, poses: 0, terminals: 0, injections: 0, ports: 0, rods: 0 }
  let label = ''
  const assertOrigin = (condition, message) => {
    if (!condition) throw new Error(label + ' · ' + message)
  }
  const near = (point, expected, what, tolerance = 0.000002) => {
    const d = point?.distanceTo(expected)
    assertOrigin(
      d <= tolerance,
      what + ' distance ' + d + ' (actual ' + point?.toArray() + ' expected ' + expected.toArray() + ')',
    )
  }
  const at = (mesh) => mesh.getWorldPosition(new Vector3())
  const match = (point, reason) => {
    assertOrigin(samples.length, reason + ' emitted no smoke')
    for (const sample of samples) near(sample, point, reason)
    result.injections += samples.length
    samples.length = 0
  }

  // Read two adjacent cross-sections directly from the tessellated wire,
  // interpolating along its material coordinate rather than recreating the
  // centreline formula. Ignore the duplicate vertex at the UV seam.
  function centreline(mesh, slot, front) {
    const g = mesh.geometry
    const { radialSegments: n, heightSegments: rows } = g.parameters
    const section = (row) => {
      const centre = new Vector3()
      for (let j = 0; j < n; j++)
        centre.add(new Vector3().fromBufferAttribute(g.attributes.position, row * (n + 1) + j))
      return centre.divideScalar(n)
    }
    const coord = (row) => g.attributes.afSurface.getW(row * (n + 1)) - 4 - 2 * slot
    let row = 1
    while (row < rows && coord(row) < front) row++
    const weight = (front - coord(row - 1)) / (coord(row) - coord(row - 1))
    assertOrigin(weight >= -0.00001 && weight <= 1.00001, 'invalid wire coordinate')
    return mesh.localToWorld(section(row - 1).lerp(section(row), weight))
  }
  function checkPose(product, prop, model, material, sites, rotated) {
    const { kind, id } = product
    label = id + (rotated ? ' / rotated' : ' / upright')
    fx.clear()
    material.reset()
    samples.length = outlets.length = 0
    const scale = rotated ? 0.437 : 1.123
    model.scale.setScalar(scale)
    model.position.set(rotated ? -2.136 : 1.47, 0.38, rotated ? -11.76 : -5.22)
    model.rotation.set(...(rotated ? [0.43, -1.23, 0.67] : [0, 0, 0]), 'YXZ')
    if (kind === 'chain') poseChain(prop, [])
    model.updateMatrixWorld(true)
    const wind = rotated ? new Vector3(3.2, 0, -1.83) : new Vector3()
    const dt = 1 / 60
    const step = () => {
      samples.length = 0
      fx.update(dt, wind, !rotated)
    }
    let terminal, rims
    prop.traverse((o) => {
      if (o.userData.terminal) terminal = o
      if (o.userData.ports) rims = o
    })
    if (kind !== 'sparkler') {
      assertOrigin(terminal, 'no physical terminal')
      material.light(false)
      for (const target of [0, 0.38, 0.76]) {
        for (let i = 0; i < 600 && material.wick.position < target; i++) material.consume(dt, wind.length())
        const u = material.wick.position
        assertOrigin(u >= target && u < 1 && terminal.visible, 'wick failed to move')
        const tip = fuseTip(prop, u, new Vector3())
        near(tip, at(terminal), 'terminal')
        fx.smoulder(tip, dt, 0.8, true)
        match(at(terminal), 'wick smoke')
        result.terminals++
      }
      fx.clear()
    }
    const primary = sites.world(new Vector3())
    if (kind === 'rocket') {
      near(fuseTip(prop, 1, new Vector3()), primary, 'terminal at nozzle')
      prop.traverse((o) => {
        if (o.userData.transport) assertOrigin(!o.visible, 'transport cover still on')
      })
    }
    const ports = shotPorts(prop, kind)
    const single = id === 'amazon'
    const rimmed = single || ['smoke', 'fountain', 'roman', 'rocket'].includes(kind)
    if (kind !== 'chain') {
      assertOrigin(sites.primary, 'missing anchor')
      near(primary, at(sites.primary), 'world anchor')
    }
    if (rimmed) {
      const wall = sites.primary.parent
      const end = ((kind === 'rocket' ? -1 : 1) * wall.geometry.parameters.height) / 2
      near(primary, wall.localToWorld(new Vector3(0, end, 0)), 'centre of cylinder rim')
    }
    const portAt = (index) => {
      const transform = new Matrix4()
      rims.getMatrixAt(kind === 'chain' ? rims.count - 1 - index : index, transform)
      // Interior shoulder of the rolled lip, below its irregular crown.
      const y = kind === 'cake' ? rims.geometry.parameters.points.at(-2).y : 0
      return rims.localToWorld(new Vector3(0, y, 0).applyMatrix4(transform))
    }
    if (kind === 'cake' || kind === 'chain') {
      assertOrigin(ports.length === product.shots, 'wrong number of ports')
      ports.forEach((point, index) => near(point, single ? primary : portAt(index), 'instance ' + index))
      result.ports += ports.length
    }
    fx.rotorOutlets.splice(
      0,
      fx.rotorOutlets.length,
      ...sites.jets.map((jet) => jet.clone().multiplyScalar(scale)),
    )
    fx.rodFront = (pin) => material.rods[pin + 2].position
    fx.rodSite = (pin, u, out) => sites.rod(pin, u, out)
    material.activate()
    // Compress the score for the multi-mouth batteries so every outlet
    // fires before any of the moving shells reaches its apex.
    const battery = kind === 'cake' && !single
    fx.fire(battery ? { ...product, duration: 0.18 } : product, primary, ports)
    if (kind === 'sparkler') {
      const wires = sites.rods
      assertOrigin(wires.length === 5, 'missing rods')
      const hits = new Set()
      // Exercise the splayed ends as well as the straight portions.
      const fractions = [0.952, 0.164, 0.44, 0.62, 0.986]
      material.rods.forEach((rod, i) => {
        rod.position = fractions[i]
      })
      const centres = wires.map((mesh, i) => centreline(mesh, i, fractions[i]))
      // The sampled wires have a rough, asymmetric circumference.
      for (let i = 0; i < 5; i++)
        near(sites.rod(i - 2, fractions[i], new Vector3()), centres[i], 'wire centre ' + i, 0.0015 * scale)
      for (let i = 0; i < 420 && hits.size < 5; i++) {
        step()
        for (const sample of samples) {
          const rod = centres.findIndex((p) => p.distanceTo(sample) < 0.0015 * scale)
          assertOrigin(rod !== -1, 'smoke between rods')
          hits.add(rod)
          result.injections++
        }
      }
      assertOrigin(hits.size === 5, 'not all rods emitted smoke')
      result.rods += hits.size
    } else if (battery) {
      const seen = new Set()
      for (let frame = 0; frame < 14 && seen.size < ports.length; frame++) {
        outlets.length = 0
        step()
        for (const { index, point } of outlets) {
          const expected = portAt(index)
          near(point, expected, 'battery report ' + index)
          assertOrigin(
            samples.some((sample) => sample.distanceTo(expected) < 0.000002),
            'battery cloud missing ' + index,
          )
          seen.add(index)
          result.injections++
        }
      }
      assertOrigin(seen.size === ports.length, 'missing battery mouths')
    } else if (kind === 'chain') {
      for (let i = 0; i < 240 && !outlets.length; i++) step()
      assertOrigin(outlets.length, 'no moving chain report')
      poseChain(prop, fx.chain)
      for (const { index, point } of outlets) {
        near(point, portAt(index), 'moving chain centre')
        assertOrigin(
          samples.some((p) => p.distanceTo(point) < 0.000002),
          'chain cloud missing',
        )
        result.injections++
      }
    } else if (kind === 'spinner' || kind === 'rocket') {
      let moving = 0
      for (let i = 0; i < 12; i++) {
        step()
        model.quaternion.copy(fx.emitterRotation)
        model.position
          .copy(sites.pivot)
          .multiply(model.scale)
          .negate()
          .applyQuaternion(model.quaternion)
          .add(fx.emitter)
        const centre = at(sites.primary)
        near(centre, fx.emitter, 'body pivot')
        if (kind === 'spinner') {
          assertOrigin(samples.length === 2, 'two moving edges expected')
          samples.forEach((point, j) => near(point, at(prop.getObjectByName('af:edge' + j)), 'moving outlet ' + j))
          near(fx.exhaust, samples[0], 'exhaust')
        } else if (i === 0) {
          near(samples[0], primary, 'initial launch')
          assertOrigin(
            samples.every((p) => p.distanceTo(primary) < 0.000002 || p.distanceTo(centre) < 0.000002),
            'detached launch cloud',
          )
        } else for (const point of samples) near(point, centre, 'moving jet')
        result.injections += samples.length
        if (i > 0) moving += samples.length
      }
      assertOrigin(moving, 'no smoke in flight')
    } else {
      const repeated = kind === 'smoke' || kind === 'fountain'
      for (let i = 0; i < (repeated ? 8 : 1); i++) {
        step()
        if (kind === 'cake' || kind === 'roman') {
          const expected = ports[0] ?? primary
          assertOrigin(outlets[0]?.index === 0, 'missing initial port')
          near(outlets[0].point, expected, 'first report')
          // A separate projectile may also leave a trail in this step.
          near(samples[0], expected, 'first puff')
          result.injections++
        } else match(at(sites.primary), 'stationary source')
      }
    }
    result.poses++
  }
  const random = Math.random
  try {
    // All checks are synchronous. Repeat the same stochastic emission
    // stream regardless of gameplay state and restore the page RNG.
    for (const product of catalog) {
      const prop = createProduct(product)
      const sites = new Emitters(prop)
      const model = new Group()
      model.add(prop)
      const material = makeCombustion(prop, product.kind, product.shots)
      try {
        for (const rotated of [false, true]) {
          let state = rotated ? 74 : 109
          Math.random = () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296
          checkPose(product, prop, model, material, sites, rotated)
        }
      } finally {
        Math.random = random
        material.dispose()
        disposeProduct(prop)
      }
    }
  } finally {
    fx.clear()
  }
  return result
}

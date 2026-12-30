// Exercise the actual models, wicks and jobs without a rendering clock.
import { Batch } from '../src/batch.ts'
import { Fireworks } from '../src/fx.ts'
import { catalog } from '../src/catalog.ts'
import { Box3, Scene, PerspectiveCamera, Vector3 } from 'three'
export function checkBatch() {
  const scene = new Scene(),
    camera = new PerspectiveCamera(),
    wind = new Vector3(0.84, 0, 0)
  const shots = [],
    results = []
  const fx = new Fireworks(scene, (event, at) => {
    if (event === 'bang') shots.push(at.clone())
  })
  fx.volume = {
    inject() {
      return true
    },
  }
  const batch = new Batch(scene, fx, { play() {}, release() {} })
  const original = Math.random
  let state = 117
  try {
    Math.random = () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296
    for (const [id, n, method] of [
      ['chen-chins', 8, 'throw'],
      ['bola-atomica', 6, 'pile'],
      ['terminators', 6, 'row'],
      ['traca-chinos', 3, 'row'],
      ['luz-500', 2, 'row'],
    ]) {
      const check = (ok, message) => {
        if (!ok) throw Error(id + ' / ' + message)
      }
      const p = catalog.find((c) => c.id === id)
      fx.clear()
      shots.length = 0
      const base = new Vector3(-2, 0, -5.5)
      camera.position.set(0, 1.5, -1)
      camera.lookAt(base)
      batch.prepare(p, n, method, base)
      const bounds = new Box3().setFromObject(batch.root, true)
      const center = bounds.getCenter(new Vector3())
      check(center.distanceTo(base) < 0.36, 'misplaced ' + center.toArray())
      if (p.kind === 'chain') {
        let edge = -Infinity
        for (const node of batch.root.children) {
          const box = new Box3().setFromObject(node, true)
          check(box.min.z > edge + 0.04, 'overlap')
          edge = box.max.z
        }
      }
      batch.launch(camera)
      for (let j = 0; j < 430 && batch.active; j++) {
        const dt = [1 / 30, 0.086, 1 / 60][j % 3]
        batch.step(dt, wind)
        fx.update(dt, wind, true)
        batch.sync()
      }
      check(batch.reports === shots.length, 'instruments')
      check(!batch.active && shots.length === n * p.shots, 'shots ' + shots.length + ' / ' + n * p.shots)
      check(
        shots.every((pt) => pt.distanceTo(base) < 3.5 && pt.y >= -0.01),
        'lost source ' + shots.find((pt) => !(pt.distanceTo(base) < 3.5 && pt.y >= -0.01))?.toArray(),
      )
      check(
        shots.some((pt) => pt.distanceTo(shots[0]) > 0.05),
        'single origin',
      )
      results.push([id, shots.length])
    }
  } finally {
    fx.clear()
    batch.hide()
    Math.random = original
  }
  return results
}

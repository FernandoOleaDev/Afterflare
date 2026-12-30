import * as T from 'three'
import type { Product } from '../catalog'
import { crackerIdentity } from './crackers'
import { createProduct } from '../products'
import { add, slab } from './packageParts'
import {
  word,
  oval,
  gradient,
  rect,
  poly,
  print,
  sheet,
  seed,
  narrow,
  slab as serif,
  cream,
  black,
  gold,
  sparks,
} from './printwork'
import { foil } from './foil'

function plate(p: Product, face: boolean) {
  const g = sheet(1024, face ? 988 : 254)
  const rng = seed(p.id)
  const chen = p.id === 'chen-chins',
    mega = p.id === 'mega-folloneros',
    atomic = p.id === 'bola-atomica'
  const title = p.name.toUpperCase()
  if (chen) {
    rect(g, gradient(g, ['#efeadd', '#969481', '#efeccc']))
    // Engraved ridge lines and a little yellow pagoda.
    for (let layer = 0; layer < 9; layer++) {
      g.fillStyle = layer % 2 ? '#38382c77' : '#f9f8ee'
      for (let i = 0; i < 53; i++) {
        g.beginPath()
        for (let x = 0; x < 1040; x += 8) {
          const y =
            95 * layer +
            i * 4 +
            52 * Math.sin(x * 0.012 + layer) +
            Math.sin(x * 0.026 + i * 0.05) * 40 +
            rng() * 11
          g.lineTo(x, y)
        }
        g.strokeStyle = i % 4 ? '#221f1c99' : '#fcf9f1'
        g.lineWidth = 1.6
        g.stroke()
      }
    }
    g.save()
    g.translate(775, face ? 511 : 446)
    poly(g, black, -161, -83, 0, -314, 171, -83, 114, -80, 114, 110, -114, 110, -114, -83)
    poly(g, '#f1cb2c', -140, -95, 0, -285, 140, -95)
    rect(g, '#fce523', -101, -84, 202, 182)
    oval(g, black, 0, 2, 69)
    oval(g, cream, 0, 2, 56)
    oval(g, black, 14, 2, 34)
    g.restore()
    for (const [j, label] of ['100', 'CHEN', 'CHINS'].entries())
      word(g, label, 359, 280 + j * 223, 544, 189, '#fff', ['#23191a', '#cf211e', '#d93819'], -0.12, narrow, 0.1)
  } else if (mega) {
    rect(g, gradient(g, ['#e9860e', '#f6a223', '#a5381b']))
    for (let j = 0; j < 90; j++) word(g, 'M', rng() * 1024, rng() * 1024, 83, 94, '#ffb24e', [], -0.3)
    if (face)
      for (let k = 0; k < 8; k++) {
        const x = 45 + k * 132,
          y = 710 + rng() * 195
        g.save()
        g.translate(x, y)
        g.rotate(-0.8 + rng() * 1.8)
        poly(g, black, -72, -66, 72, -66, 115, -99, 115, 98, 72, 65, -72, 65, -109, 102, -109, -101)
        rect(g, cream, -65, -56, 130, 110)
        for (const sign of [-1, 1]) {
          oval(g, black, sign * 26, -20, 17, 26)
          oval(g, cream, sign * 26 + 6, -27, 8, 11)
        }
        oval(g, black, 0, 23, 31, 15)
        g.restore()
      }
    if (face) {
      word(g, 'MEGA', 399, 226, 536, 177, cream, ['#512014', black, black], -0.12, narrow)
      word(g, 'FOLLONEROS', 502, 433, 922, 175, cream, ['#512014', black, black], -0.12, narrow)
      word(g, '25 UNIDADES', 700, 595, 432, 66, '#e54024', [black, black], -0.11)
    } else word(g, 'MEGAFOLLONEROS', 500, 518, 927, 505, cream, [black, black])
  } else if (atomic) {
    rect(g, gradient(g, ['#241224', '#791822', '#1e1321']))
    sparks(g, rng, 196, 530, 391, '#ff851b')
    sparks(g, rng, 939, 490, 297, '#ffc451')
    word(g, title, 464, 533, 768, 338, gold, ['#240611', black], 0, serif)
    word(g, '3', 923, 214, 78, 213, cream, [black])
  } else {
    rect(g, gradient(g, ['#ad8bbe', '#f4e3ef', '#846c92']))
    // Ribbed chrome mechanical plates, lens, rivets and reflections.
    if (face)
      for (const x of [190, 734]) {
        const steel = gradient(g, ['#0d1323', '#d6e5e9', '#454353', '#070918', '#fff', '#282734'], 0, 640, 150)
        for (let i = 0; i < 14; i++) {
          rect(g, steel, x - 166 + i * 26, 60 + rng() * 180, 25, 718)
          oval(g, black, x - 152 + i * 26, 163 + rng() * 96, 8)
        }
        for (const [r, c] of [
          [121, black],
          [114, steel],
          [87, black],
          [63, '#7c1610'],
          [48, '#ec3926'],
          [30, '#ff9516'],
        ] as const)
          oval(g, c, x, 255, r)
        oval(g, cream, x - 18, 230, 18, 14)
      }
    word(
      g,
      'TERMINATORS',
      500,
      face ? 545 : 500,
      930,
      face ? 128 : 517,
      '#d7c8bf',
      ['#ffefdc', '#ce301d'],
      face ? -0.065 : 0,
      narrow,
      0.11,
    )
    if (face) word(g, '10 TRONADORES', 617, 725, 515, 43, '#441f45', [cream])
  }
  for (let k = 0; k < 9000; k++)
    rect(g, k % 2 ? '#1e120c13' : '#ffffff21', rng() * 1000, rng() * 1000, 1.3 + rng() * 2, rng() * 5)
  return new T.MeshStandardMaterial({ map: print(g), roughness: 0.52 })
}

export function crackerPack(set: T.Group, p: Product) {
  const info = crackerIdentity[p.id]
  if (!info) return false
  if (p.id === 'bola-atomica') {
    const foilFinish = new T.MeshStandardMaterial({
      color: '#e4e6eb',
      vertexColors: true,
      metalness: 0.61,
      roughness: 0.36,
      flatShading: true,
    })
    for (let j = 0; j < 3; j++) {
      const ball = add(set, foil(true), foilFinish, (j - 1) * 0.321, 0.192 + (j % 2) * 0.095, 0)
      ball.scale.setScalar(0.478)
      ball.rotation.z = (j - 1) * 0.28
    }
    const wrap = new T.MeshPhysicalMaterial({
      color: '#ebf5ff',
      roughness: 0.19,
      clearcoat: 0.97,
      transparent: true,
      opacity: 0.168,
      depthWrite: false,
    })
    const bag = add(set, new T.SphereGeometry(1, 80, 54), wrap, 0, 0.24, 0)
    const pos = bag.geometry.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const fold = Math.sin(pos.getX(i) * 71 + pos.getY(i) * 5) * 0.045
      for (let j = 0; j < 3; j++) {
        const v = pos.getComponent(i, j)
        pos.setComponent(i, j, Math.sign(v) * Math.abs(v) ** 0.31 * (1 + fold))
      }
    }
    bag.geometry.computeVertexNormals()
    bag.scale.set(0.51, 0.28, 0.181)
    slab(set, 1, 0.364, 0.099, info.base, 0, 0.593, 0)
    add(set, new T.PlaneGeometry(1, 0.36), plate(p, true), 0, 0.593, 0.05)
    return true
  }
  const chen = p.id === 'chen-chins'
  const depth = chen ? 0.92 : p.id === 'terminators' ? 0.54 : 0.849
  const height = chen ? 0.247 : 0.194
  const color = info.base
  slab(set, 0.993, height - 0.02, depth - 0.008, color, 0, height * 0.5, 0, 0.007)
  slab(set, 1, 0.028, depth, color, 0, height - 0.014, 0, 0.0036)
  add(set, new T.PlaneGeometry(0.995, depth - 0.002), plate(p, true), 0, height + 0.00035, 0).rotation.x =
    -Math.PI * 0.5
  const label = plate(p, false)
  add(set, new T.PlaneGeometry(0.99, height - 0.024), label, 0, height * 0.5, depth * 0.5 - 0.0034)
  for (const dir of [-1, 1])
    add(set, new T.PlaneGeometry(depth - 0.011, height - 0.029), label, dir * 0.497, height * 0.5, 0).rotation.y =
      (dir * Math.PI) / 2
  for (let i = 0; i < (chen ? 2 : 1); i++) {
    const loose = createProduct(i ? { ...p, wrap: '#158454' } : p, true)
    loose.scale.setScalar(chen ? 0.594 : 0.71)
    loose.rotation.z = -Math.PI * 0.5
    loose.rotation.y = 0.064 + i * 0.089
    const box = new T.Box3().setFromObject(loose, true)
    const centre = box.getCenter(new T.Vector3())
    loose.position.set(-centre.x - 0.028 + i * 0.056, -box.min.y, depth * 0.5 + 0.146 + i * 0.129 - centre.z)
    set.add(loose)
  }
  return true
}

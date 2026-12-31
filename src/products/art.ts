import { seriesWrapper } from './skyPrint'
import { fountainPlate, wandPlate, rocketPlate, kraftPlate, bee as beePlate } from './plates'
import { cakePlate } from './landmarks'
import { Color } from 'three'
import type { Product } from '../catalog'
import { identity } from './identity'
import {
  type Pen,
  type Rand,
  sheet,
  print,
  seed,
  mix,
  rect,
  poly,
  oval,
  word,
  sparks,
  bolt,
  palm,
  gradient,
  reverse,
  tooth,
  weatherRock,
  black,
  cream,
  gold,
  slab,
  script,
  narrow,
} from './printwork'

const tau = Math.PI * 2
const vertical = -Math.PI / 2

export function accent(product: Product) {
  const { h, s } = new Color(product.wrap).getHSL({ h: 0, s: 0, l: 0 })
  return (
    identity[product.id]?.accent ??
    (s < 0.1 ? '#ff4f32' : h < 0.19 && h > 0.045 ? '#ff3941' : h > 0.5 && h < 0.8 ? '#4bf4ff' : '#ffcc31')
  )
}

// The unwrapped article can be made from different stock than the carton.
export function stock(p: Product) {
  const special: Record<string, string> = {
    'mega-folloneros': '#ab7951',
    'bola-atomica': '#d7dcde',
    terminators: '#d49e4f',
    nitro: '#d6b283',
    storm: '#279bd1',
    apocalypse: '#ee5f53',
    'color-show': '#c9227d',
    thunder: '#1a3778',
    roncador: '#201b31',
    'trueno-rojo': '#c11628',
    volador: '#26417a',
    carcajada: '#b31716',
    'xxl-rosa': '#e20069',
    'xxl-rojo': '#e62c3c',
    'xxl-amarillo': '#ffdd03',
    'xxl-naranja': '#ec7626',
    'xxl-blanco': '#dad8df',
    'xxl-violeta': '#9b389b',
    'xxl-azul': '#008bd0',
    'xxl-verde': '#64b73a',
    'xxl-negro': '#6d7172',
  }
  return special[p.id] ?? identity[p.id]?.base ?? p.wrap
}

function star(g: Pen, x: number, y: number, r: number, c: string, count = 5) {
  const points = []
  for (let i = 0; i < 2 * count; i++) {
    const a = (i * Math.PI) / count
    const radius = i % 2 ? r * 0.41 : r
    points.push(x + radius * Math.sin(a), y - radius * Math.cos(a))
  }
  poly(g, c, ...points)
}

function band(p: Pen, color: string, width = 24) {
  rect(p, color, 0, 0, 1000, width)
  rect(p, color, 0, 1000 - width, 1000, width)
}

function inkCloud(g: Pen, p: Product, rand: Rand) {
  const color = stock(p)
  rect(g, gradient(g, ['#261923', '#130f17', '#29202e']))
  // A ragged underprint joins the billows without a regular silhouette.
  const contour = []
  for (let i = 0; i < 240; i++) {
    const a = (i / 240) * tau
    const radius = 1 + 0.047 * Math.sin(9 * a) + 0.026 * Math.cos(23 * a) + 0.044 * rand()
    contour.push(500 + 155 * radius * Math.cos(a), 452 + 306 * radius * Math.sin(a))
  }
  poly(g, color, ...contour)
  for (let i = 0; i < 890; i++) {
    const a = tau * rand()
    const r = Math.sqrt(rand())
    const x = 500 + Math.cos(a) * r * (143 + 8 * Math.sin(a * 7))
    const y = 463 + Math.sin(a) * r * (315 + 14 * Math.cos(a * 11))
    const v = 8 + rand() * 28
    g.globalAlpha = 0.25 + 0.68 * rand()
    oval(g, mix(color, i % 7 ? black : cream, 0.042 * rand()), x, y, v * 0.46, v)
  }
  g.globalAlpha = 1
  const halo = g.createRadialGradient(510, 450, 0, 510, 450, 173)
  halo.addColorStop(0, color)
  halo.addColorStop(1, color + '00')
  rect(g, halo, 300, 130, 400, 700)
  const bright = p.id === 'xxl-blanco' || p.id === 'xxl-amarillo'
  word(g, 'BOTE DE HUMO', 500, 385, 242, 73, '#fffaef', bright ? ['#554338'] : [], 0, narrow)
  word(g, 'XXL', 500, 544, 142, 147, '#221422')
  word(g, p.name.split(' ').pop()!.toUpperCase(), 500, 685, 76, 26, bright ? black : cream)
  rect(g, '#ae2537', 233, 502, 69, 67)
  word(g, 'AF', 267, 535, 42, 37, cream)
  word(g, 'AFTERFLARE', 267, 597, 80, 16, cream)
  band(g, color, 43)
}

function cracker(g: Pen, p: Product, rand: Rand) {
  if (kraftPlate(g, p, rand)) return
  if (p.id === 'chen-chins') {
    rect(g, p.wrap)
    for (let row = 0; row < 8; row++)
      for (let j = 0; j < 4; j++) {
        const x = 125 + j * 250,
          y = 65 + row * 125 + (j % 2 ? 34 : 0)
        for (let k = 0; k < 6; k++) {
          const angle = (Math.PI * k) / 3
          oval(g, cream, x + Math.cos(angle) * 39, y + Math.sin(angle) * 19, 21, 10, angle * 0.13)
        }
        oval(g, '#ffb326', x, y, 13, 6)
      }
    return
  }
  if (['mega-folloneros', 'terminators', 'bola-atomica'].includes(p.id)) {
    rect(g, stock(p))
    for (let j = 0; j < 6200; j++) {
      g.globalAlpha = rand() * 0.16
      rect(g, rand() < 0.5 ? '#302216' : cream, rand() * 1000, rand() * 1000, 1.2 + rand() * 1.7, rand() * 29)
    }
    g.globalAlpha = 1
    return
  }
  const base = stock(p)
  const ink = p.id === 'nitro' ? '#412d20' : p.id === 'storm' ? '#102446' : '#42191a'
  rect(g, base)
  for (let i = 0; i < 270; i++) {
    g.globalAlpha = 0.015 + rand() * 0.05
    rect(g, i % 2 ? cream : ink, rand() * 1000, rand() * 1000, rand() * 2.2, rand() * 100)
  }
  g.globalAlpha = 1
  for (const x of [335, 658]) rect(g, ink, x, 64, 3, 865)
  for (const y of [63, 928]) rect(g, ink, 335, y, 326, 3)
  word(
    g,
    p.label.toUpperCase(),
    469,
    501,
    712,
    p.id === 'apocalypse' ? 90 : 111,
    ink,
    [],
    vertical,
    p.id === 'nitro' ? slab : narrow,
  )
  word(g, 'A F T E R F L A R E', 558, 500, 630, 24, ink, [], vertical)
  word(g, 'SERIE  •  ' + p.name.toUpperCase(), 606, 500, 500, 19, ink, [], vertical)
  for (let x = 0; x < 3; x++) star(g, 378, 349 + 145 * x, 27, ink, 8)
  for (let x = 0; x < 10; x++) rect(g, ink, 703 + 10 * x, 99, (x % 3) + 2, 265 + (x % 2) * 141)
  reverse(g, p.label, false)
}

function treasury(g: Pen, rand: Rand) {
  const sun = '#ffdeb5',
    earth = '#ba7753',
    shade = '#643729',
    dark = '#311b1e'
  rect(g, gradient(g, ['#006593', '#20a4ca', '#a8e7e7', '#ffedcf'], 0, 550))
  // Broken escarpment behind the façade. Each stratum follows the one below.
  for (let i = 0; i < 53; i++) {
    const x = i * 20 - 18
    const y = 287 + Math.abs(515 - x) * 0.45 + Math.sin(x / 72) * 31 + rand() * 44
    rect(g, gradient(g, [sun, earth, shade], y, y + 390), x, y, 39, 1000 - y)
    for (let j = 0; j < 20; j++) {
      const b = y + j * 13 + rand() * 6
      const end = x + 24 + rand() * 18
      poly(g, [shade, earth, sun, dark][j % 4], x, b, end, b - 6, end - 9, b, x + 2, b + rand() * 11)
    }
  }
  // Sunlit lintels with a dentil frieze, stepped mouldings and a cast shadow.
  function lintel(x: number, y: number, w: number, h: number) {
    rect(g, '#321724ad', x + 13, y + 11, w, h)
    rect(g, gradient(g, [sun, earth, shade, sun, earth], y, y + h), x, y, w, h)
    rect(g, sun, x - 2, y, w + 4, h * 0.13)
    for (let j = 5; j < w - 7; j += 12) rect(g, shade, x + j, y + h * 0.32, 5, h * 0.42)
  }
  function pillar(x: number, base: number, h: number, w: number) {
    const y = base - h,
      r = w * 0.5
    const sand = g.createLinearGradient(x - r, 0, x + r, 0)
    ;[earth, sun, '#ffca97', earth, shade, dark].forEach((ink, i) => sand.addColorStop(i / 5, ink))
    rect(g, '#27121cb5', x - r + 19, y, w + 9, h)
    poly(g, sand, x - r * 0.87, y, x + r * 0.87, y, x + r, base, x - r, base)
    for (let i = 1; i < 8; i++)
      rect(g, i % 2 ? '#feddab61' : '#69232a45', x - r + (i * w) / 8, y + 24, 1.8, h - 43)
    rect(g, sand, x - r - 6, base - 19, w + 12, 19)
    rect(g, sun, x - r - 4, base - 22, w + 8, 5)
    rect(g, shade, x - r - 4, y, w + 8, 26)
    poly(g, sand, x - r - 15, y, x + r + 15, y, x + r - 3, y + 22, x - r + 3, y + 22)
    for (const a of [-1, 1]) {
      oval(g, earth, x + a * r, y + 7, 10)
      oval(g, sun, x + a * r - 3, y + 5, 7)
      oval(g, shade, x + a * r - 2, y + 5, 4)
    }
    rect(g, sun, x - r - 13, y - 5, w + 26, 6)
  }
  function opening(x: number, y: number, w: number, h: number, c: string) {
    rect(g, earth, x - w / 2 - 14, y - 10, w + 28, h + 10)
    rect(g, sun, x - w / 2 - 12, y, w + 16, h)
    rect(g, shade, x - w / 2, y, w, h)
    rect(g, c, x - w / 2 + 5, y, w - 12, h - 5)
    lintel(x - w * 0.5 - 17, y - 14, w + 34, 16)
    poly(g, earth, x - w * 0.5 - 20, y - 14, x, y - 37, x + w * 0.5 + 22, y - 14)
    poly(g, dark, x - w * 0.5 - 4, y - 17, x, y - 28, x + w * 0.5 + 4, y - 17)
  }
  const recess = gradient(g, [shade, earth, '#c38c6d', shade, dark], 0, 0, 1000)
  rect(g, recess, 38, 507, 924, 445)
  rect(g, dark, 160, 452, 680, 208)
  for (const x of [185, 815]) {
    rect(g, recess, x - 115, 477, 230, 174)
    opening(x, 530, 61, 106, shade)
    for (const offset of [-80, 80]) pillar(x + offset, 651, 170, 39)
    lintel(x - 117, 445, 234, 37)
    const tip = x < 500 ? x + 110 : x - 110
    poly(g, shade, x - 122, 445, tip, 368, x + 122, 445)
    poly(g, sun, x - 128, 445, tip, 357, x + 128, 445, x + 91, 441, tip, 379, x - 91, 441)
  }
  // Round central shrine, crowned by a stone urn.
  rect(g, recess, 388, 437, 224, 210)
  opening(500, 509, 53, 115, shade)
  for (const x of [392, 447, 553, 608]) pillar(x, 643, 191, 32)
  lintel(354, 414, 292, 40)
  poly(g, earth, 350, 413, 500, 351, 652, 413)
  poly(g, sun, 350, 413, 500, 351, 458, 413)
  poly(g, shade, 652, 413, 500, 351, 552, 413)
  oval(g, earth, 500, 340, 23, 24)
  rect(g, sun, 475, 315, 50, 8)
  for (const x of [138, 862]) opening(x, 803, 59, 114, shade)
  opening(500, 781, 117, 166, '#150f16')
  for (const x of [65, 210, 356, 644, 790, 935]) pillar(x, 952, 227, 49)
  lintel(32, 676, 936, 49)
  lintel(24, 649, 952, 27)
  poly(g, shade, 160, 685, 500, 597, 840, 685)
  poly(g, earth, 224, 681, 500, 612, 783, 681)
  poly(g, sun, 148, 680, 500, 592, 852, 680, 815, 678, 500, 607, 185, 678)
  for (let i = 0; i < 5; i++) rect(g, i % 2 ? earth : sun, 0, 951 + i * 10, 1000, 10)
  // Low raking sunlight across the weathered sandstone.
  rect(g, gradient(g, ['#ffe8c14f', '#ffb85c17', '#4a11268a'], 0, 0, 1000), 0, 454, 1000, 500)
  for (let i = 0; i < 2700; i++) {
    const x = rand() * 1000,
      y = 517 + rand() * 483
    oval(g, i % 3 ? '#51283058' : '#ffeaba75', x, y, rand() * 7 + 1, rand() * 2.2 + 1, -0.22)
  }
  weatherRock(g, rand, 0.24, 1, 0.073)
  // A fan of glimmering coloured trails over the monument.
  const inks = ['#ffbb36', '#ffeb86', '#7ec95b', '#00ae85']
  for (let i = 0; i < 57; i++) {
    const a = ((i + rand() * 0.5) * tau) / 57,
      r = 266 + rand() * 245
    const dx = Math.cos(a),
      dy = Math.sin(a)
    const x = 492 + dx * r,
      y = 190 + dy * r * 0.83
    const k = 3 + rand() * 5
    poly(g, inks[i % 4], 492, 190, x + dy * k, y - dx * k, x - dy * k, y + dx * k)
    oval(g, inks[i % 4], x, y, k)
    oval(g, cream, x - 2, y - 2, k * 0.5)
    if (i % 6 === 0) sparks(g, rand, x, y, 53, '#ffae22', 9)
  }
  word(g, 'BATERÍA', 309, 65, 283, 41, cream, [black], -0.038, slab)
  word(
    g,
    'PETRA',
    500,
    184,
    706,
    128,
    gradient(g, ['#ffdcac', '#855134'], -59, 66),
    [cream, black],
    -0.039,
    undefined,
    0.03,
  )
}

function battery(g: Pen, p: Product, rand: Rand) {
  if (cakePlate(g, p, rand)) return
  const { id } = p
  if (id === 'petra') {
    treasury(g, rand)
  } else if (id === 'bogota') {
    rect(g, '#f1d52b')
    const inks = ['#268eac', '#074974', '#f15337', '#fff0b0']
    for (let i = 0; i < 28; i++) {
      const a = i * 0.064,
        r = 850 + rand() * 800
      poly(
        g,
        inks[i % 4],
        81,
        998,
        81 + r * Math.sin(a),
        998 - r * Math.cos(a),
        81 + r * Math.sin(a + 0.059),
        998 - r * Math.cos(a + 0.059),
      )
    }
    for (let i = 0; i < 42; i++) oval(g, inks[i % 4], rand() * 1000, rand() * 1e3, 8 + 27 * rand())
    oval(g, '#f1d52b', 445, 298, 404, 217, -0.1)
    word(g, 'BATERÍA', 464, 158, 208, 57, black, [cream], -0.083)
    word(g, 'BOGOTÁ', 499, 388, 795, 255, '#fff7e2', ['#bd3c37', black, black], -0.105, narrow, 0.09)
  } else if (id === 'jamaica') {
    rect(g, gradient(g, ['#fa5125', '#ff8a36', '#f45e1d']))
    for (let i = 0; i < 3600; i++) {
      const x = rand() * 1000,
        y = rand() * 1000
      oval(g, i % 3 ? '#8f312329' : '#ffe6a95c', x, y, 1 + rand() * 6)
    }
    oval(g, '#ffca4b', 470, 462, 220)
    palm(g, 185, 304, 1.52, 0.04, '#57332b')
    palm(g, 737, 298, 2.1, 0.38, '#142027')
    rect(g, '#141424', 0, 910, 1000, 90)
    for (let i = 0; i < 17; i++)
      poly(g, i % 2 ? '#f0a22e' : '#c74226', i * 68, 936, i * 68 + 32, 971, i * 68 + 62, 936)
    word(g, 'Jamaica', 493, 658, 841, 252, '#21152c', [gold, '#a22135'], -0.096, script)
    word(g, 'B A T E R Í A', 561, 853, 318, 37, black)
  } else {
    rect(g, gradient(g, ['#0d162d', '#1b498e', '#0f1935']))
    sparks(g, rand, 209, 309, 379, '#9bceff')
    sparks(g, rand, 735, 627, 420, '#accaff')
    word(g, 'LLUVIA DE', 503, 365, 393, 71, cream, [black])
    word(g, 'PLATA', 500, 599, 755, 211, '#d7eaff', [cream, black], 0, slab)
  }
  rect(g, black, 0, 985, 1000, 15)
}

function eruption(g: Pen, rand: Rand) {
  rect(g, gradient(g, ['#90d4e4', '#d0f7df', '#a4dfda']))
  g.save()
  g.translate(500, 0)
  g.scale(0.332, 1)
  g.translate(-500, 0)
  const sky = g.createRadialGradient(500, 320, 0, 500, 362, 585)
  sky.addColorStop(0, '#ffe85c')
  sky.addColorStop(0.64, '#ffb25a')
  sky.addColorStop(1, '#e66242')
  oval(g, sky, 500, 483, 613, 405)
  for (let i = 0; i < 38; i++) {
    const a = rand() * 4 - 2,
      r = 120 + rand() * 395,
      x = 500 + r * Math.sin(a),
      y = 383 - r * 0.71 * Math.cos(a)
    poly(g, '#893b96', 498, 430, x - 3, y, x + 5, y + 5)
    if (i % 3 === 0) star(g, x, y, 9 + rand() * 16, '#753187')
  }
  for (const s of [-1, 1]) {
    g.save()
    g.translate(500 + 439 * s, 229)
    g.scale(-s, 1)
    palm(g, 0, 0, 1.58, 0.5, '#33601a')
    palm(g, 4, -18, 1.54, 0.46, '#85ae1a')
    g.restore()
  }
  // Rim-lit billows recede into the orange sky.
  for (let i = 0; i < 76; i++) {
    const y = 70 + rand() * 187,
      t = (260 - y) / 200,
      x = 500 + t * 92 + (rand() - 0.5) * (125 + 212 * t),
      r = 15 + rand() * 43
    const light = g.createRadialGradient(x + 3, y + r * 0.49, r * 0.07, x, y, r)
    light.addColorStop(0, '#ffe84f')
    light.addColorStop(0.48, '#ec6731')
    light.addColorStop(0.91, i % 3 ? '#853742' : '#69394f')
    light.addColorStop(1, '#b4545020')
    oval(g, light, x, y, r)
  }
  sparks(g, rand, 501, 220, 209, '#ff7844', 68)
  for (let i = 0; i < 60; i++) {
    const x = 246 + rand() * 513,
      y = 56 + rand() * 195,
      r = rand() * 6
    oval(g, i % 2 ? '#4c2933' : '#ec4622', x, y, r, r * 0.79, x)
    oval(g, '#ffed98', x, y + 3, r * 0.88, 2, x)
  }

  // The ridges widen towards the base. Cold basalt in the gullies catches
  // light from a set of independently meandering rivulets above it.
  function ridge(t: number, n: number) {
    return 500 + n * (79 + t * (200 + t * 180)) + 22 * Math.sin(13 * t + n * 3) * t
  }
  poly(g, '#4e493e', 26, 666, 314, 415, 421, 232, 579, 232, 686, 415, 974, 666)
  const wall = ['#ede099', '#5d6562', '#989065', '#404144', '#898770', '#686450', '#d8b274']
  for (let i = -19; i <= 19; i++) {
    const n = i / 19
    const tint = wall[Math.floor(rand() * wall.length)]
    let x = ridge(0, n),
      previousY = 227
    for (let j = 1; j <= 16; j++) {
      const t = j / 16,
        y = 227 + t * 430 + rand() * 16 - 8,
        end = ridge(t, n) + rand() * 29 - 15
      const w = 8 + t * 26
      poly(g, tint, x - w, previousY - 5, x + w, previousY - 5, end + w, y, end - w, y)
      poly(
        g,
        rand() > 0.58 ? '#fbf2bb60' : '#331e3177',
        x - w,
        previousY - 7,
        end,
        y - 8,
        end + w,
        y + 8,
        end - w,
        y,
      )
      x = end
      previousY = y
    }
  }
  const fire = gradient(g, ['#ffdb3d', '#f65514', '#b12b1b'], 205, 511)
  oval(g, fire, 500, 250, 87, 39)
  for (let i = -5; i <= 5; i++) {
    const n = (i + rand() * 0.75 - 0.375) / 5,
      end = i === 1 ? 16 : 3 + rand() * 13
    g.beginPath()
    g.moveTo(ridge(0, n), 227)
    for (let j = 1; j < end; j++) {
      const t = j / 16
      g.lineTo(ridge(t, n) + rand() * 15 - 7.5, 227 + t * 430)
    }
    g.lineJoin = g.lineCap = 'round'
    const w = rand() * 0.84 + 0.34
    for (const [color, width] of [
      ['#47173188', 35],
      ['#bc2917', 25],
      [fire, 19],
      ['#ffa620', 11],
      ['#ffea73', 3],
    ] as const) {
      g.strokeStyle = color
      g.lineWidth = width * w
      g.stroke()
    }
  }
  oval(g, '#ffd547', 500, 230, 90, 16)
  oval(g, '#f35718', 500, 227, 75, 10)
  oval(g, '#ffff94', 500, 226, 64, 7)
  weatherRock(g, rand, 0.04, 0.68, 0.045)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 33; i++) {
      const x = 500 + s * (263 + rand() * 362),
        y = 430 + rand() * 267
      const tilt = (0.33 + rand() * 1.25) * s
      oval(g, ['#124d32', '#347d26', '#77af22'][i % 3], x, y, 104, 23, tilt)
      oval(g, '#a8cd4c', x, y, 87, 3, tilt)
    }
  }

  // A continuous woodgrain sign wraps onto the side faces.
  g.beginPath()
  g.moveTo(-245, 554)
  g.quadraticCurveTo(524, 705, 1248, 526)
  g.lineTo(1248, 846)
  g.quadraticCurveTo(568, 1000, -245, 847)
  g.closePath()
  g.fillStyle = gradient(g, ['#d67924', '#843216', '#b05c22'], 560, 925)
  g.fill()
  g.lineWidth = 12
  g.strokeStyle = '#692817'
  g.stroke()
  g.clip()
  for (let i = 0; i < 28; i++) {
    const y = 526 + rand() * 320
    g.beginPath()
    g.moveTo(-245, y)
    g.quadraticCurveTo(487, y + 140 + rand() * 91, 1250, y - 33)
    g.strokeStyle = i % 3 ? '#56261070' : '#fbb85258'
    g.lineWidth = 1 + rand() * 5
    g.stroke()
  }
  for (const s of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      const x = 500 + s * (315 + j * 116),
        y = 749 + (j % 2 ? 54 : -37)
      for (let i = 0; i < 5; i++) {
        const a = (i * tau) / 5 + 0.3 * j
        oval(g, ['#ffca44', '#6fbce9', '#e66173'][j], x + 29 * Math.cos(a), y + 29 * Math.sin(a), 35, 18, a)
        oval(g, '#fff6b8', x + 21 * Math.cos(a), y + 21 * Math.sin(a), 22, 5, a)
      }
      oval(g, '#ed692d', x, y, 13)
    }
  }
  word(g, 'KILAUEA', 500, 765, 462, 103, '#623d90', ['#421815', '#421815', cream, cream], -0.026, narrow, 0.053)
  g.restore()
}

function fountain(g: Pen, p: Product, rand: Rand) {
  if (fountainPlate(g, p, rand)) return
  if (p.id === 'kilauea') {
    eruption(g, rand)
  } else if (p.id === 'yellowstone') {
    rect(
      g,
      gradient(g, ['#2d2429', '#793b28', '#d5581c', '#ed9c1f', '#2b7059', '#ab4f26', '#2d211b'], 0, 1000, 159),
    )
    for (let i = 0; i < 23; i++) {
      const a = rand() * tau
      const x = 500 + Math.sin(a) * 134,
        y = 522 + Math.cos(a) * 429
      poly(g, ['#2463ad', '#17856c', '#252345'][i % 3], 501, 511, x, y, x + 6, y + 3)
      oval(g, black, x, y, 4, 8)
    }
    word(g, 'YELLOWSTONE', 500, 570, 365, 173, '#2d6292', [cream, black, '#cc5e36'], -0.035, narrow, 0.1)
    word(g, 'FUENTE', 500, 849, 103, 54, cream, [black])
  } else {
    rect(g, gradient(g, ['#ffdb12', '#e65a18', '#ffca06']))
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * 1000
      poly(g, i % 2 ? '#ff8b12' : '#fdcc26', a, 0, a + 119, 0, a + 272, 1000, a + 127, 1000)
    }
    word(g, 'IMPERIAL', 500, 489, 796, 136, '#201615', [], vertical, narrow, 0.038)
    band(g, '#fdc91c', 18)
  }
}

function rocket(g: Pen, p: Product, rand: Rand) {
  if (rocketPlate(g, p, rand)) return
  const id = p.id
  const base = stock(p)
  const detail = accent(p)
  const electric = id === 'thunder' || id === 'roncador' || id === 'trueno-rojo'
  rect(g, gradient(g, [mix(base, black, 0.55), base, mix(base, black, 0.66)]))
  if (electric) {
    for (let j = 0; j < 7; j++)
      bolt(g, rand, 288 + rand() * 415, rand() * 470, rand() * 865, (rand() - 0.5) * 0.81)
    const color = id === 'roncador' ? gold : id === 'thunder' ? '#1a3b6b' : cream
    if (id === 'roncador') {
      const fill = g.createLinearGradient(-395, 0, 395, 0)
      fill.addColorStop(0, '#e98242')
      fill.addColorStop(0.43, '#ffb13c')
      fill.addColorStop(1, '#ffda48')
      word(g, 'VOLADOR', 441, 512, 770, 85, fill, [cream, black], vertical, narrow, 0.145)
      word(g, 'RONCADOR', 544, 499, 844, 91, fill, [cream, black], vertical, narrow, 0.145)
    } else
      word(
        g,
        id === 'trueno-rojo' ? 'FLASH ROJO' : p.label.toUpperCase(),
        500,
        500,
        828,
        156,
        color,
        [black, cream],
        vertical,
        narrow,
        0.12,
      )
  } else if (id === 'color-show') {
    rect(g, gradient(g, ['#88236a', '#b82983', '#dc389a', '#ee4392']))
    for (let i = 0; i < 5; i++) {
      const y = 12 + i * 48
      rect(g, '#3708305e', 0, y, 1000, 8)
      rect(g, '#50032233', 0, y + 8, 1000, 12)
      rect(g, '#ffbde137', 0, y + 34, 1000, 4)
    }
    const palette = ['#213985', '#2b9fbb', '#91bb24', '#ffd740', '#fa782e', '#bb1f61']
    for (const [x, y] of [
      [420, 355],
      [559, 779],
    ]) {
      for (let j = 0; j < 21; j++) {
        const a = (tau * j) / 21
        for (let k = 1; k < 5; k++)
          oval(
            g,
            palette[(j * 5 + k) % palette.length],
            x + Math.cos(a) * k * 17,
            y + Math.sin(a) * k * 42,
            2 + k,
            4 + k * 3,
          )
      }
    }
    // word() rotates the canvas and scales the text in glyph coordinates.
    const paint = g.createLinearGradient(-177, 0, 177, 0)
    palette.forEach((v, i) => paint.addColorStop(i / (palette.length - 1), v))
    word(g, 'Color', 451, 568, 515, 93, paint, [cream, black], vertical, script, 0.08)
    word(g, 'Show', 544, 578, 491, 96, paint, [cream, black], vertical, script, 0.08)
    word(g, 'AFTERFLARE', 493, 141, 127, 33, cream, [black], 0, narrow)
    star(g, 493, 91, 17, '#ffd847')
  } else if (id === 'volador' || id === 'carcajada') {
    const rainbow = ['#e42835', '#f79419', '#f7da2d', '#41ac86', '#137ddd', '#882675']
    for (let i = 0; i < 6; i++) {
      poly(
        g,
        id === 'volador' ? rainbow[i] : i % 2 ? '#c62226' : '#a31822',
        0,
        i * 205,
        1000,
        i * 205 - 191,
        1000,
        i * 205 + 15,
        0,
        i * 205 + 206,
      )
    }
    word(g, p.label.toUpperCase(), 500, 490, 807, 145, cream, [black], vertical, narrow, 0.08)
  } else {
    const tone = p.colors[0] ?? detail
    for (let i = 0; i < 2; i++) sparks(g, rand, 394 + 235 * i, 220 + 551 * i, 208, i ? tone : detail)
    for (let i = 0; i < 94; i++) star(g, rand() * 1000, rand() * 1000, 2 + rand() * 10, i % 3 ? cream : gold)
    word(g, p.label.toUpperCase(), 504, 490, 775, 137, cream, [black], vertical, slab)
  }
  band(g, id === 'thunder' ? '#bbbec4' : detail, 15)
}

function candle(g: Pen, p: Product, rand: Rand) {
  if (wandPlate(g, p, rand)) return
  if (p.id === 'amazon') {
    rect(g, gradient(g, ['#123467', '#1c82c5', '#196ab8']))
    for (const x of [287, 678])
      for (let i = 0; i < 4; i++) {
        const y = 83 + 137 * i
        oval(g, '#e13624', x, y, 41, 57, -0.2)
        oval(g, '#f3bf37', x + 4, y + 11, 25, 44, -0.13)
        oval(g, '#10878a', x + 7, y + 21, 20, 36, -0.1)
        oval(g, cream, x - 3, y - 31, 10)
        oval(g, black, x - 3, y - 31, 5)
      }
    rect(g, '#f0eee3', 0, 607, 1000, 393)
    word(g, 'AMAZON', 486, 297, 490, 126, '#dc3130', [cream, black], vertical, narrow)
    for (let i = 0; i < 9; i++) rect(g, black, 229 + 49 * i, 682, rand() * 2 + 1, 158 + rand() * 106)
    word(g, 'AFTERFLARE', 758, 801, 231, 25, black, [], vertical)
  } else if (p.id === 'rafaga') {
    rect(g, gradient(g, ['#100d12', '#33131a', '#a82524', '#c32625']))
    sparks(g, rand, 421, 171, 161, gold)
    rect(g, '#e8c92f', 0, 813, 1000, 178)
    for (let i = -1; i < 14; i++) poly(g, black, i * 89, 813, i * 89 + 39, 813, i * 89 + 79, 991, i * 89 + 40, 991)
    word(g, 'RÁFAGA 480', 508, 435, 671, 165, cream, [black, '#ae2223'], vertical, narrow, 0.12)
  } else if (p.id === 'candela') {
    rect(g, '#121319')
    rect(g, cream, 0, 0, 1000, 246)
    word(g, 'CANDELA', 500, 801, 307, 142, '#e33164', [cream], vertical, narrow)
    word(g, '30', 500, 576, 96, 156, '#ee3227', [cream], vertical, narrow)
    word(g, 'BOLAS', 500, 379, 207, 147, '#32aade', [cream], vertical, narrow)
    word(g, 'AFTERFLARE', 500, 119, 164, 45, black, [], vertical, narrow)
  } else {
    const spark = p.kind === 'sparkler'
    rect(g, gradient(g, spark ? ['#ffe55d', '#eea017', '#fff58f', '#db860c'] : ['#4a189b', '#ae2377', '#09ab95']))
    for (let i = 0; i < 97; i++) star(g, rand() * 1000, rand() * 1000, rand() * 23, spark ? '#99602a' : cream)
    word(g, p.label.toUpperCase(), 500, 485, 792, 164, spark ? '#a45617' : cream, [black, cream], vertical, narrow)
    band(g, spark ? '#8f4926' : black, 28)
  }
}

export function wrapper(product: Product, detailed = false) {
  if (product.id.startsWith('af-')) return seriesWrapper(product, detailed)
  const { kind, id } = product
  const random = seed(id)
  const flat = kind === 'chain' || (kind === 'cake' && id !== 'amazon')
  const verticalTube = kind === 'roman' || id === 'amazon'
  const g = sheet(
    detailed ? (flat ? 1280 : verticalTube ? 768 : 1536) : flat ? 768 : 640,
    detailed ? (verticalTube ? 1536 : 1024) : verticalTube ? 896 : 578,
  )
  if (kind === 'smoke') inkCloud(g, product, random)
  else if (kind === 'cracker') cracker(g, product, random)
  else if (id === 'amazon' || kind === 'roman' || kind === 'sparkler') candle(g, product, random)
  else if (kind === 'cake') battery(g, product, random)
  else if (kind === 'fountain') fountain(g, product, random)
  else if (kind === 'rocket') rocket(g, product, random)
  else if (kind === 'chain') {
    rect(g, gradient(g, ['#173150', '#5596d1', '#ffe780', '#c45728']))
    sparks(g, random, 197, 345, 356, gold)
    for (let i = 0; i < 66; i++) rect(g, black, i * 17, 714 - random() * 135, 19, 474)
    word(g, 'TRACA', 500, 417, 778, 311, '#94bf3a', [cream, black], -0.055, slab)
    word(g, 'V A L E N C I A N A', 500, 780, 650, 95, cream)
  } else if (id === 'abejas') beePlate(g)
  else if (id === 'ojos-locos') {
    rect(g, '#ffd705')
    oval(g, '#04a8de', 500, 500, 411)
    oval(g, '#db0972', 500, 500, 338)
  } else {
    const bee = id === 'abejitas'
    rect(g, bee ? '#ebb320' : '#273793')
    for (let i = 0; i < 6; i++) rect(g, bee ? black : '#28d2a8', 0, i * 180, 1000, 64)
    word(g, product.label.toUpperCase(), 510, 520, 835, 172, cream, [black], vertical, narrow)
  }
  if (!flat && kind !== 'cracker' && id !== 'ojos-locos') reverse(g, product.label)
  tooth(g, random, detailed)
  return print(g)
}

export function wingPrint(product: Product) {
  const g = sheet(640)
  if (product.id === 'abejas') {
    beePlate(g, true)
    tooth(g, seed(product.id), true)
    return print(g)
  }
  const bee = product.id === 'abejitas'
  rect(g, bee ? '#f6bc24' : '#24154f')
  if (bee) {
    for (let i = 0; i < 9; i++) {
      const a = i * 0.2 - 0.75
      const x = 337 + 628 * Math.cos(a),
        y = 511 + 599 * Math.sin(a)
      poly(g, '#451e19', 111, 485, x, y, x + 6, y + 13)
      poly(g, '#fff3af', 111, 485, x, y, x + 2, y + 4)
    }
    for (let i = 0; i < 5; i++) {
      oval(g, '#392521', 819, 136 + 176 * i, 95, 49, 0.028)
      oval(g, '#f75c29', 825, 132 + 176 * i, 59, 25, 0.03)
    }
    poly(g, '#37221c', 0, 0, 418, 0, 122, 517, 419, 1000, 0, 1000)
  } else {
    oval(g, '#09c4d2', 30, 500, 923, 443)
    oval(g, '#152054', 30, 500, 896, 416)
    for (let i = 0; i < 9; i++)
      oval(g, '#fb409e', 581 + Math.cos(i * 0.79) * 209, 502 + Math.sin(i * 0.79) * 284, 35)
    oval(g, '#0fc990', 562, 474, 157, 126, -0.35)
    oval(g, '#ffd437', 562, 474, 242, 39, -0.35)
    oval(g, '#b8ffe6', 542, 426, 43, 19, -0.35)
  }
  tooth(g, seed(product.id), true)
  return print(g)
}

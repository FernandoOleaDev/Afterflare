import { showProgram } from '../shows'
import type { Product } from '../catalog'
import type { SkyEffect } from '../effects'
import {
  cream,
  gradient,
  mix,
  narrow,
  oval,
  poly,
  print,
  rect,
  reverse,
  seed,
  sheet,
  slab,
  sparks,
  tooth,
  word,
  type Pen,
  type Rand,
} from './printwork'

const night = '#0c0b20'
const tau = 2 * Math.PI

// Original vector emblems engraved into the fictional Afterflare series.
// The same die appears on the sleeve, display card and show's side panel.
function die(type: SkyEffect) {
  const shape = new Path2D()
  const loop = (x = 0, y = 0, r = 86, h = r, a = 0) => {
    shape.moveTo(x + r * Math.cos(a), y + r * Math.sin(a))
    shape.ellipse(x, y, r, h, a, 0, tau)
  }
  function spokes(n: number, d: string, offset = 0) {
    const path = new Path2D(d)
    for (let i = 0; i < n; i++) {
      const a = offset + (i * tau) / n
      shape.addPath(path, { a: Math.cos(a), b: Math.sin(a), c: -Math.sin(a), d: Math.cos(a) })
    }
  }
  switch (type) {
    case 'saturn':
      loop(0, 0, 62)
      loop(0, 0, 113, 23, -0.38)
      break
    case 'double-ring':
      loop()
      loop(0, 0, 48)
      break
    case 'atom':
      for (let i = 0; i < 3; i++) loop(0, 0, 97, 32, (i * Math.PI) / 3)
      loop(0, 0, 6)
      break
    case 'spiral':
      for (let i = 0; i <= 120; i++) {
        const a = (i / 120) * tau * 2.7
        const r = (i / 120) * 92
        shape.lineTo(r * Math.cos(a), r * Math.sin(a))
      }
      break
    case 'star':
      spokes(5, 'M0 -94 22 -30 89 -29')
      break
    case 'butterfly':
      return new Path2D(
        'M0 26 C-22 -105 -141 -90 -64 0 C-128 36 -46 120 0 26 C46 120 128 36 64 0 C141 -90 22 -105 0 26 M0 4 Q0 -42 25 -63 M0 4 Q0 -42 -25 -63',
      )
    case 'smile':
      loop()
      loop(-29, -25, 4, 10)
      loop(29, -25, 4, 10)
      shape.addPath(new Path2D('M-51 17 Q0 84 51 17'))
      break
    case 'cube':
      spokes(3, 'M0 0 L0 -94 81 -47 81 47', Math.PI)
      break
    case 'heart':
      return new Path2D('M0 82 C-193 -53 -21 -120 0 -45 C21 -120 193 -53 0 82 Z')
    case 'flower':
      spokes(6, 'M0 -20 C-88 -97 88 -97 0 -20')
      loop(0, 0, 12)
      break
    case 'jellyfish':
      shape.addPath(new Path2D('M-77 -10 C-66 -111 66 -111 77 -10 Z'))
      for (let i = -2; i <= 2; i++) {
        const x = i * 27
        shape.moveTo(x, -9)
        shape.bezierCurveTo(x - 25, 32, x + 31, 44, x, 82 - Math.abs(i) * 10)
      }
      break
    case 'crossette':
      spokes(4, 'M0 -14 L0 -69 M-21 -69 H21 M0 -90 V-48', Math.PI / 4)
      break
    case 'leaves':
      return new Path2D('M-51 60 Q-104 -37 70 -76 Q70 103 -51 60 L-70 81 L37 -40 M-4 4 L-6 -23 M-27 31 L10 33')
    case 'fish':
      return new Path2D('M-87 5 Q-16 -84 82 47 L82 -47 Q-16 84 -87 5 Z M-49 4 l4 0')
    case 'bees':
      loop(0, 18, 44, 58)
      loop(-49, -41, 38, 21, 0.42)
      loop(49, -41, 38, 21, -0.42)
      shape.addPath(new Path2D('M-42 2 H42 M-42 32 H42 M0 78 V92'))
      break
    case 'ghost':
      return new Path2D('M-65 76 V-11 C-67 -105 67 -105 65 -11 V76 L28 48 0 76 -28 48 Z M-23 -22 V-4 M23 -22 V-4')
    case 'horsetail':
    case 'waterfall':
    case 'palm':
    case 'willow':
    case 'kamuro': {
      const k = type === 'palm' ? 2 : type === 'kamuro' ? 5 : 3
      for (let j = -k; j <= k; j++) {
        const t = j / k
        const x = 89 * t
        if (type === 'waterfall') {
          shape.moveTo(x, -77)
          shape.lineTo(x, 56 + 25 * Math.cos(x))
        } else if (type === 'horsetail') {
          shape.moveTo(16 * t - 60, -73)
          shape.quadraticCurveTo(53 + t * 31, -35, 31 + 57 * t, 84)
        } else {
          shape.moveTo(0, -29)
          shape.quadraticCurveTo(
            x * 0.76,
            -178 + Math.abs(x),
            x,
            type === 'palm' && j ? -5 : 81 - Math.abs(x) * 0.39,
          )
        }
      }
      break
    }
    case 'pistil':
      loop(0, 0, 27)
      spokes(16, 'M0 -54 V-90')
      break
    case 'snow':
      spokes(6, 'M0 0 V-93 M-21 -64 L0 -48 21 -64')
      break
    case 'spider':
      spokes(8, 'M0 0 Q33 -63 0 -94 M0 -62 L44 -44')
      break
    case 'peony':
      spokes(12, 'M0 -24 L0 -52 M0 -84 L0 -88')
      break
    case 'strobe':
      spokes(7, 'M0 -32 Q0 -53 -17 -61 Q0 -61 0 -90 Q0 -61 17 -61 Q0 -53 0 -32')
      break
    case 'brocade':
      spokes(10, 'M0 0 Q-50 -86 0 -84 Q50 -86 0 0')
      break
    case 'dahlia':
      spokes(9, 'M0 -12 Q-31 -53 0 -90 Q31 -53 0 -12')
      break
    case 'crackle':
      spokes(7, 'M0 -9 L-14 -42 7 -55 -8 -96')
      break
    case 'bouquet':
      spokes(3, 'M0 0 L0 -77 M-18 -62 Q0 -79 18 -62 M-28 -82 Q0 -99 28 -82', Math.PI / 6)
      break
    case 'chrysanthemum':
      spokes(17, 'M0 -12 Q24 -81 0 -92')
      break
    case 'twin':
      loop(-33, -30, 54)
      loop(33, 30, 54)
      break
  }
  return shape
}

function emblem(g: Pen, type: SkyEffect, x: number, y: number, r: number, c: string) {
  g.save()
  g.translate(x, y)
  g.scale(r / 100, r / 100)
  const shape = die(type)
  g.lineJoin = g.lineCap = 'round'
  for (const [w, color] of [
    [15, night],
    [11, c],
    [4, cream],
  ] as const) {
    g.strokeStyle = color
    g.lineWidth = w
    g.stroke(shape)
  }
  g.restore()
}

// Continuous background ribbons separate each edition at thumbnail scale.
function sky(g: Pen, p: Product, rand: Rand) {
  const [a, b] = p.colors
  rect(g, gradient(g, [night, mix(p.wrap, night, 0.35), mix(a, night, 0.75), night], 20, 770, 250))
  const phase = rand() * 6.28,
    turn = 1.6 + rand() * 5
  g.save()
  g.globalCompositeOperation = 'screen'
  for (let i = 0; i < 36; i++) {
    const t = i / 35
    g.beginPath()
    for (let j = 0; j <= 60; j++) {
      const u = j / 60
      g.lineTo(
        u * 1000,
        460 + 151 * Math.cos(turn * u + phase + 1.7 * t) + 313 * (t - 0.5) + 88 * Math.sin(10 * u + 1.36 * t),
      )
    }
    g.strokeStyle = i % 3 ? a : b
    g.lineWidth = i % 8 ? 1.8 : 5
    g.globalAlpha = i % 8 ? 0.36 : 0.68
    g.stroke()
  }
  for (let i = 0; i < 173; i++) {
    const x = rand() * 1000,
      y = rand() * 965,
      k = rand() ** 4 * 4
    g.globalAlpha = 0.25 + 0.67 * rand()
    if (k > 3.7)
      poly(
        g,
        cream,
        x - 8,
        y,
        x - 2,
        y - 2,
        x,
        y - 18,
        x + 2,
        y - 2,
        x + 8,
        y,
        x + 2,
        y + 2,
        x,
        y + 18,
        x - 2,
        y + 2,
      )
    else oval(g, cream, x, y, k + 0.37)
  }
  g.restore()
}

function foil(g: Pen, y: number, h: number) {
  rect(
    g,
    gradient(g, ['#916135', '#ebaa55', '#fffcd7', '#ce9868', '#fffcd7', '#edb574'], 0, 83, 1000),
    0,
    y,
    1000,
    h,
  )
}
function ink(g: Pen, p: Product) {
  const accent = p.colors[1]
  return gradient(g, [cream, '#fff', accent])
}
const title = (p: Product) => p.label.toLocaleUpperCase('es')
function rocket(g: Pen, p: Product, rand: Rand) {
  const [a, b] = p.colors
  sky(g, p, rand)
  sparks(g, rand, 267, 543, 245, b, 41)
  sparks(g, rand, 768, 214, 220, a, 37)
  const tint = mix(a, night, 0.89)
  oval(g, tint, 500, 355, 149, 218)
  g.save()
  g.translate(500, 355)
  g.scale(0.69, 1)
  emblem(g, p.effect!, 0, 0, 187, a)
  g.restore()
  word(g, 'A F T E R F L A R E', 500, 86, 234, 32, cream)
  word(g, title(p), 500, 693, Math.min(354, 61 * title(p).length), 145, ink(g, p), [night, night], 0, narrow, 0.08)
  word(g, 'COLECCIÓN   •   DIGITAL', 500, 880, 230, 31, b)
  for (const y of [8, 955]) foil(g, y, 26)
  for (const y of [43, 938]) foil(g, y, 5)
  reverse(g, p.label)
}

// The inks on these posters follow the actual order and position of the
// simulated lights. The side panel is a miniature score of the whole show.
function poster(g: Pen, p: Product, rand: Rand) {
  const program = showProgram(p)!
  const [a, b] = p.colors
  sky(g, p, rand)
  g.save()
  const tints = new Map<SkyEffect, string>()
  for (const s of program.shots) {
    const c = p.colors[s.color]
    if (!tints.has(s.effect)) tints.set(s.effect, c)
    const x = 500 + s.lane * 451,
      y = 465 - s.tier * 307
    g.beginPath()
    g.moveTo(500, 960)
    g.quadraticCurveTo(500 + (x - 500) * 0.45, 615, x, y)
    g.strokeStyle = c + 'ac'
    g.lineWidth = 2.3
    g.stroke()
    oval(g, cream, x, y, rand() * 4 + 2)
  }
  g.scale(1, 1.52)
  const dies = [...tints.keys()]
  for (const i of [-1, 1, 0]) {
    const effect = dies[i === 0 ? 0 : i === 1 ? dies.length - 1 : Math.floor(dies.length / 2)]
    const c = tints.get(effect)!
    const x = 500 + i * 314,
      y = i ? 265 : 173
    sparks(g, rand, x, y, i ? 188 : 227, c, 45)
    oval(g, night + 'dd', x, y, i ? 81 : 121)
    emblem(g, effect, x, y, i ? 72 : 111, c)
  }
  g.restore()
  // Solid underprint keeps the lettering legible against a busy sky.
  const text = p.name.toLocaleUpperCase('es')
  const h = Math.max(138, Math.min(206, 2210 / text.length))
  const w = Math.min(863, 101 * text.length)
  const slant = rand() > 0.5 ? 0.12 : 0
  const font = slant ? narrow : slab
  const angle = slant ? -0.046 : 0
  word(g, text, 504, 677, w, h, night, [night, a, night], angle, font, slant)
  word(g, text, 500, 655, w, h, ink(g, p), [night], angle, font, slant)
  rect(g, night, 0, 825, 1000, 175)
  foil(g, 825, 9)
  foil(g, 956, 22)
  word(g, 'A F T E R F L A R E', 192, 892, 274, 42, cream)
  word(g, program.formation.toLocaleUpperCase('es'), 553, 894, 306, 47, b)
  rect(g, a, 763, 846, 197, 97)
  word(g, p.shots + ' TIROS', 861, 893, 162, 48, night)
  for (const y of [10, 42]) foil(g, y, y === 10 ? 22 : 5)
}

function score(g: Pen, p: Product) {
  const show = showProgram(p)!
  const [a] = p.colors
  const panel = mix(night, p.wrap, 0.12)
  rect(g, panel)
  for (const y of [10, 42, 825, 956]) foil(g, y, y === 42 ? 5 : 12)
  word(g, title(p), 500, 172, 799, 126, cream)
  word(g, show.formation.toLocaleUpperCase('es'), 500, 318, 679, 57, a)
  for (let i = 0; i < 5; i++) rect(g, '#ffffff3c', 92, 417 + i * 71, 815, 1.7)
  const end = show.shots[show.shots.length - 1].at
  for (const shot of show.shots) {
    const x = 93 + (814 * shot.at) / end,
      y = 557 - shot.lane * 141
    const radius = 7 + shot.size * 8
    oval(g, panel, x, y, radius + 4)
    oval(g, p.colors[shot.color], x, y, radius)
  }
  word(g, 'A F T E R F L A R E', 290, 889, 384, 47, cream)
  word(g, p.shots + ' TIROS', 776, 889, 239, 58, a)
}

export function seriesWrapper(p: Product, detailed: boolean) {
  const rand = seed('show:' + p.id)
  if (p.kind === 'rocket') {
    const g = sheet(detailed ? 1536 : 768, detailed ? 1024 : 512)
    rocket(g, p, rand)
    tooth(g, rand, detailed)
    return print(g)
  }
  const g = sheet(detailed ? 1920 : 1152, detailed ? 896 : 576)
  g.save()
  g.scale(2 / 3, 1)
  poster(g, p, rand)
  tooth(g, rand, detailed)
  g.restore()
  g.translate(2000 / 3, 0)
  g.scale(1 / 3, 1)
  score(g, p)
  tooth(g, rand, detailed)
  return print(g)
}

export function rocketCard(p: Product, front: boolean) {
  const g = front ? sheet(1536, 480) : sheet(640, 1408)
  const rand = seed('card:' + p.id)
  const [a, b] = p.colors
  sky(g, p, rand)
  if (front) {
    g.save()
    g.scale(1, 3.2)
    oval(g, night, 151, 154, 124)
    emblem(g, p.effect!, 151, 154, 105, a)
    g.restore()
    word(g, 'A F T E R F L A R E', 604, 176, 333, 78, b, [night])
    word(
      g,
      p.name.toLocaleUpperCase('es'),
      609,
      536,
      Math.min(666, 109 * p.name.length),
      292,
      cream,
      [night, night],
      0,
      narrow,
      0.05,
    )
    for (const y of [17, 948]) foil(g, y, 37)
  } else {
    for (let i = 0; i < 3; i++) {
      const c = p.colors[i % p.colors.length]
      const x = 210 + i * 290
      rect(g, c + '44', x - 115, 201, 230, 757)
      rect(g, c, x - 115, 201, 7, 757)
      rect(g, c, x + 108, 201, 7, 757)
    }
    word(g, 'A F T E R F L A R E', 499, 976, 460, 17, cream)
  }
  tooth(g, rand, true)
  return print(g)
}

export function cakeSeal(p: Product) {
  const g = sheet(928, 704)
  const rand = seed(p.id + 'seal')
  const program = showProgram(p)!
  sky(g, p, rand)
  for (const y of [66, 91, 873, 897]) foil(g, y, 12)
  rect(g, night + 'c7', 0, 300, 1000, 390)
  word(g, title(p), 500, 439, 758, 157, cream, [night], 0, narrow)
  word(g, 'A F T E R F L A R E', 500, 595, 372, 47, p.colors[0])
  const stamps = program.effects.slice(0, 6)
  stamps.forEach((effect, i) =>
    emblem(g, effect, 500 + (i - (stamps.length - 1) / 2) * 136, 776, 46, p.colors[i % p.colors.length]),
  )
  tooth(g, rand, true)
  return print(g)
}

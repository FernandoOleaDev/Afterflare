import type { Product } from '../catalog'
import {
  type Pen,
  type Rand,
  rect,
  poly,
  oval,
  word,
  gradient,
  mix,
  sparks,
  cream,
  black,
  gold,
  slab,
  narrow,
  script,
  weatherRock,
} from './printwork'

const tau = Math.PI * 2

// Offset-printed rays, with the origin and halftone varied per label.
function rays(g: Pen, x: number, y: number, n: number, tones: string[], curl = 0) {
  g.save()
  g.translate(x, y)
  for (let i = 0; i < n; i++) {
    g.rotate(tau / n)
    g.fillStyle = tones[i % tones.length]
    g.beginPath()
    g.moveTo(0, 0)
    g.quadraticCurveTo(600, curl, 1560, -800 / n)
    g.lineTo(1560, 1300 / n)
    g.quadraticCurveTo(550, curl * 0.6, 0, 0)
    g.fill()
  }
  g.restore()
}

function stone(g: Pen, r: Rand) {
  const ash = '#262327',
    ivory = '#ffefd2'
  rect(g, gradient(g, ['#79d4ed', '#cee9ed', '#278db7'], 0, 440))
  rays(g, 532, 681, 41, ['#bf6d8599', '#f6a58b99', '#88338377'])
  for (let i = 0; i < 140; i++) oval(g, cream, r() * 1000, r() * 320, 1 + r() * 4)
  // The colonnade is drawn twice with different perspective shears.
  for (const end of [false, true]) {
    g.save()
    g.transform(end ? 0.44 : 1, end ? 0.116 : -0.137, 0, 1, end ? 658 : 0, end ? 413 : 503)
    const n = end ? 7 : 12
    rect(g, ash, -10, 0, 677, 498)
    for (let i = 0; i < n; i++) {
      const x = 6 + (650 * i) / n,
        w = (650 / n) * 0.72
      const top = r() * 11
      for (let j = 0; j < 10; j++) {
        const d = (j + 0.5) / 10
        rect(
          g,
          mix(end ? '#7b695d' : '#3e3a34', ivory, (end ? 0.84 : 0.68) * (1 - d) ** 2),
          x + (j * w) / 10,
          top,
          w / 10 + 1,
          331 - top,
        )
      }
      for (let j = 0; j < 6; j++) rect(g, '#1d171947', x, 25 + j * 54 + r() * 18, w, 2)
      rect(g, '#bfb29f', x - w * 0.1, -14, w * 1.2, 21)
      rect(g, ivory, x - w * 0.1, -10, w * 1.2, 6)
    }
    for (let j = 0; j < 3; j++) {
      rect(g, j === 1 ? '#796853' : ivory, -5, -25 - 18 * j, 673, 11)
      rect(g, j === 1 ? '#a6998a' : '#544b43', -5, 332 + 15 * j, 673, 10)
    }
    for (let i = 0; i < n * 2; i++) rect(g, ash, (i * 650) / (n * 2), -46, 8, 19)
    g.restore()
  }
  for (let i = 0; i < 840; i++) {
    const x = r() * 1060 - 30,
      y = 746 + r() * 293,
      w = r() * 59 + 4
    poly(g, mix(ash, ivory, r() ** 2), x, y, x + w, y - 11, x + w * 0.85, y + 4 + r() * 26, x + 3, y + 22)
  }
  weatherRock(g, r, 0.32, 1, 0.057)
  word(g, 'ACRÓPOLIS', 493, 201, 840, 139, black, [black, cream], -0.026, slab)
  for (let j = 0; j < 7; j++) {
    const x = 265 + j * 78
    rect(g, black, x - 6, 304, 58, 50)
    for (let k = 0; k < 4; k++) rect(g, ivory, x + k * 11, 306, 6, 44)
    rect(g, ivory, x - 10, 295, 65, 10)
  }
}

function pyramid(g: Pen, r: Rand) {
  rect(g, gradient(g, ['#3d92bf', '#dbeff6', '#fff0da', '#d49142'], 0, 856))
  rays(g, 510, 266, 48, ['#98599850', '#d3647855', '#eca9695f'])
  for (let i = 0; i < 2; i++) {
    const x = i ? 815 : 221,
      y = i ? 299 : 473
    poly(g, '#97602f', x - 650, 993, x, y, x + 606, 993)
    poly(g, '#543322', x - 111, 976, x, y, x + 606, 993)
    for (let j = 0; j < 66; j++) {
      const t = (j + 1) / 66,
        h = y + t * (993 - y)
      rect(g, mix('#896246', '#efc17d', r() * 0.73), x - t * 650, h, 537 * t, 6)
      rect(g, mix('#342118', '#cea263', r() * 0.3), x - t * 111, h, 709 * t, 7)
      for (let k = 0; k < 14 * t; k++) rect(g, '#18101c6e', x + (r() - 0.53) * 1060 * t, h, 4, 9)
    }
  }
  poly(g, '#9b6239', -39, 954, 34, 746, 163, 562, 302, 617, 454, 776, 944, 916, 987, 1000, 0, 1000)
  poly(g, '#d7a455', 23, 880, 81, 758, 174, 743, 183, 1000, 0, 1000)
  for (let i = 0; i < 28; i++)
    rect(g, mix('#3c291f', '#cc995d', r() * 0.75), 153 + r() * 82, 714 + 10 * i, 264 + i * 15, 6 + r() * 10)
  poly(g, '#906136', 108, 506, 152, 421, 278, 430, 330, 507, 292, 596, 367, 697, 254, 765, 71, 692, 116, 598)
  poly(g, '#d9aa67', 137, 504, 178, 478, 267, 499, 253, 611, 203, 657, 143, 601)
  poly(g, '#573a29', 110, 508, 156, 433, 264, 430, 289, 505, 164, 481)
  for (const x of [154, 216]) oval(g, '#442e23', x, 528, 22, 10)
  poly(g, '#965d34', 195, 511, 164, 575, 208, 580)
  rect(g, '#693e25', 178, 597, 46, 6)
  weatherRock(g, r, 0.32, 1, 0.049)
  word(g, 'GIZA', 438, 217, 571, 166, '#eed699', [cream, black], -0.038, slab)
  poly(g, black, 751, 300, 839, 99, 931, 300)
  for (let j = 0; j < 4; j++) rect(g, '#e1ba7d', 776 + j * 15, 269 - j * 36, 127 - j * 31, 19)
}

function palace(g: Pen, r: Rand) {
  rect(g, gradient(g, ['#f2c938', '#5cc6e5', '#d8e6e3', '#e9d095'], 51, 758, 410))
  rays(g, 358, 219, 24, ['#5a972ec2', '#8cca42aa', '#17b18caa', '#fadd44b0'], 390)
  const dark = '#342831',
    creamstone = '#fae3c3'
  for (let i = 0; i < 3; i++) {
    const y = 790 + 80 * i
    rect(g, mix('#5f4030', '#171719', i * 0.36), 0, y, 1000, 100)
    for (let j = 0; j < 66; j++) rect(g, '#fecd8b', r() * 1000, y + r() * 55, r() * 23, 1 + r() * 6)
  }
  const dome = (x: number, y: number, k: number) => {
    g.save()
    g.translate(x, y)
    g.scale(k, k)
    rect(g, dark, -2, -162, 4, 63)
    oval(g, '#c6975f', 0, -119, 8)
    g.fillStyle = gradient(g, ['#604024', creamstone, '#f4efdc', '#938068'], -90, -67, 205)
    g.beginPath()
    g.moveTo(-90, 0)
    g.bezierCurveTo(-136, -82, -36, -60, 0, -117)
    g.bezierCurveTo(26, -79, 139, -56, 90, 0)
    g.fill()
    for (let j = 0; j < 7; j++) rect(g, j % 2 ? '#73604c' : creamstone, -95, -3 + j * 5, 190, 5)
    g.restore()
  }
  const arch = (x: number, y: number, width: number, h: number) => {
    rect(g, dark, x - width * 0.5, y, width, h)
    oval(g, dark, x, y, width * 0.5, width * 0.58)
    poly(g, dark, x - width * 0.46, y - width * 0.35, x, y - width * 0.83, x + width * 0.46, y - width * 0.35)
  }
  for (const i of [1, -1]) {
    for (const k of [0.61, 1]) {
      const x = 501 + i * 411 * k,
        y = 822 - k * 421
      rect(g, '#957d61', x - 21 * k, y, 42 * k, 455 * k)
      rect(g, '#f7d8ac', x - 11 * k, y, 17 * k, 422 * k)
      for (let j = 0; j < 4; j++) rect(g, dark, x - 28 * k, y + j * 105 * k, 56 * k, 12 * k)
      dome(x, y - 6, 0.27 * k)
    }
    dome(500 + i * 168, 563, 0.59)
  }
  dome(500, 524, 1.27)
  rect(g, '#b39870', 266, 577, 468, 242)
  for (let j = 0; j < 10; j++) {
    const x = 277 + j * 45
    rect(g, creamstone, x - 8, 577, 8, 242)
    for (let k = 0; k < 3; k++) arch(x + 10, 616 + 66 * k, 21, 32)
  }
  rect(g, creamstone, 397, 529, 206, 287)
  rect(g, '#846f54', 416, 546, 168, 250)
  arch(501, 666, 118, 128)
  for (let j = 0; j < 4; j++) rect(g, j % 2 ? dark : '#dcb48e', 43, 821 + 16 * j, 904, 12)
  weatherRock(g, r, 0.37, 1, 0.043)
  word(g, 'Taj Mahal', 604, 217, 658, 109, '#1a3825', [black, cream], -0.04, script)
}

function skyline(g: Pen, r: Rand) {
  rect(g, gradient(g, ['#ffb069', '#e46f58', '#835094']))
  for (let i = 0; i < 320; i++) {
    const x = (i % 32) * 34,
      y = Math.floor(i / 32) * 39
    for (let k = 0; k < 5; k++) oval(g, '#fffae650', x + 9 * Math.sin(k * 1.26), y + 9 * Math.cos(k * 1.26), 5, 7)
  }
  rays(g, 622, 516, 14, ['#fbb72b', '#f4be30'])
  oval(g, '#ffc540', 622, 516, 151)
  for (let i = 0; i < 43; i++) {
    const x = i * 25,
      h = 50 + (1 - Math.sin(i * 0.082)) * (66 + r() * 700)
    rect(g, '#673889', x, 1000 - h, 31, h)
    rect(g, '#41205e', x + 3, 1000 - h + 6, 10, h)
    for (let k = 0; k < 5; k++) rect(g, '#ed9a76', x + 5, 1018 - h + 30 * k, 5, 8)
  }
  rect(g, '#ffb32f', 210, 148, 699, 219)
  word(g, 'MANILA', 561, 255, 623, 123, '#d57437', [cream, black], -0.026, narrow)
}

function retro(g: Pen, p: Product, r: Rand) {
  const joy = p.id === 'joy'
  const rainbow = joy
    ? ['#963463', '#d84796', '#5e2a82', '#ffe23d', '#284ba4', '#0fbfc4']
    : ['#e94170', '#fc8b41', '#fece65', '#fff49d', '#68d0bd', '#1ca5d9']
  rect(g, gradient(g, rainbow, 31, 904, 187))
  if (joy)
    for (let i = 0; i < 24; i++) {
      const x = r() * 1050,
        y = r() * 1000
      g.save()
      g.translate(x, y)
      g.rotate(r() * tau)
      if (i % 2) poly(g, '#28134440', 0, 0, 78, 33, 117, 129)
      else for (let j = 0; j < 5; j++) rect(g, black, 0, j * 15, 94, 5)
      g.restore()
    }
  for (let i = 0; i < 186; i++) oval(g, i % 2 ? cream : '#f4d0f0', r() * 1000, r() * 1000, 1 + r() * 4)
  oval(g, black, 501, 515, joy ? 371 : 314, 375)
  const ink = gradient(g, [...rainbow].reverse(), 153, -241, 449)
  word(
    g,
    p.name.toUpperCase(),
    517,
    451,
    joy ? 560 : 853,
    joy ? 331 : 248,
    ink,
    [black, cream],
    -0.057,
    narrow,
    0.083,
  )
  word(g, 'BATERÍA', 528, 738, 356, 72, cream, [], -0.077, script)
}

export function cakePlate(g: Pen, p: Product, r: Rand) {
  const id = p.id
  if (id === 'acropolis') stone(g, r)
  else if (id === 'giza') pyramid(g, r)
  else if (id === 'taj-mahal') palace(g, r)
  else if (id === 'manila') skyline(g, r)
  else if (id === 'joy' || id === 'fantasy') retro(g, p, r)
  else if (id === 'formentera') {
    rect(g, gradient(g, ['#a0e3fa', '#e8cae4', '#92ebe7']))
    rays(g, 511, 764, 24, ['#87257593', '#1a80a8aa'])
    rect(g, '#08a5adbf', 0, 702, 1000, 301)
    for (let i = 0; i < 87; i++) rect(g, '#88f2df7a', r() * 1000, 711 + r() * 298, 6 + r() * 147, 1 + r() * 4)
    for (let i = 0; i < 8; i++) {
      const x = i > 3 ? 818 : 121,
        y = 241 + (i % 4) * 107
      for (let j = 0; j < 6; j++)
        oval(g, i % 2 ? '#cb1f8d' : '#f0fff2', x + 42 * Math.sin(j), y + 39 * Math.cos(j), 36, 23, j)
      oval(g, gold, x, y, 18)
    }
    word(g, 'FORMENTERA', 490, 455, 865, 124, '#dd58ae', [black, '#6d1d60', cream], -0.079, narrow)
  } else if (id === 'misiles') {
    rect(g, gradient(g, ['#712418', '#db4b1f', '#ffca21', '#ae3522']))
    rays(g, 450, 528, 76, ['#ffec447c', '#7b1b0977', '#cd4d1685'], 41)
    sparks(g, r, 555, 526, 560, gold)
    for (let j = 0; j < 3; j++) {
      g.save()
      g.translate(93 + j * 314, 517)
      g.rotate(0.66)
      rect(g, black, 0, -240, 46, 440)
      rect(g, '#bac9cc', 8, -230, 21, 431)
      poly(g, '#e8311a', -16, -199, 22, -396, 64, -199)
      g.restore()
    }
    word(g, '81', 545, 479, 471, 291, '#e42721', [black, cream, gold], -0.038, narrow)
    rect(g, black, 0, 665, 1000, 166)
    word(g, 'SILBIDOS', 510, 742, 756, 98, cream, [black], -0.041, narrow, 0.11)
  } else if (id.startsWith('revelacion-')) {
    const blue = id === 'revelacion-azul'
    for (let i = 0; i < 2; i++) {
      const pink = blue === !!i
      rect(g, pink ? '#ef6e97' : '#159ec9', 0, i * 500, 1000, 500)
      for (let j = 0; j < 38; j++)
        word(g, j % 2 ? '?' : pink ? '♀' : '♂', r() * 1000, i * 500 + r() * 478, 91, 127, '#ffffff27')
      word(g, pink ? '♀' : '♂', i ? 805 : 170, i ? 854 : 133, 223, 174, pink ? '#b3326d' : '#14548f')
    }
    word(g, 'REVELACIÓN', 504, 378, 860, 105, cream, ['#662949'], 0, narrow)
    word(g, 'DE', 505, 497, 218, 77, cream, ['#662949'])
    word(g, 'SEXO', 495, 665, 817, 215, cream, ['#662949'], 0, narrow)
  } else return false
  if (id !== 'joy' && id !== 'fantasy' && id !== 'misiles' && !id.startsWith('revelacion-'))
    word(g, 'B A T E R Í A', 494, 71, 263, 33, cream, [black])
  rect(g, '#191620e3', 693, 905, 285, 70)
  word(g, p.shots + ' DISPAROS', 833, 940, 214, 36, cream)
  rect(g, black, 0, 985, 1000, 16)
  return true
}

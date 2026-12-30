import type { Product } from '../catalog'
import {
  type Pen,
  type Rand,
  rect,
  poly,
  oval,
  word,
  sparks,
  palm,
  gradient,
  weatherRock,
  cream,
  black,
  gold,
  narrow,
  slab,
  mix,
} from './printwork'

const vertical = -Math.PI / 2
const rainbow = ['#9e378e', '#375bcc', '#23a2cf', '#00ab6e', '#fddb2b', '#fa6d2d', '#d92334']

function paintDrops(g: Pen, x: number, y: number, r: number) {
  g.save()
  g.translate(x, y)
  for (let i = -4; i <= 4; i++) {
    g.save()
    g.rotate(i * 0.28)
    const size = i % 2 ? r * 0.62 : r
    const c = ['#d82d66', '#fec731', '#ed5b61', '#99f9e4'][(i + 4) % 4]
    oval(g, black, 0, -size * 0.57, size * 0.093, size * 0.45)
    oval(g, c, 0, -size * 0.57, size * 0.073, size * 0.41)
    oval(g, c, 0, -size * 1.14, size * 0.047)
    g.restore()
  }
  g.restore()
}

function stripe(g: Pen, y: number, color: string, label: string) {
  rect(g, color, 0, y, 1000, 111)
  word(g, label, 500, y + 55, 136, 51, cream, [black], 0, narrow)
}

export function fountainPlate(g: Pen, p: Product, r: Rand) {
  const id = p.id
  if (id === 'discobolo') {
    rect(g, '#e3dac6')
    for (const [x, y, t] of [
      [378, 333, '#647e4a'],
      [647, 437, '#be4d2c'],
      [444, 718, '#98504d'],
    ] as const) {
      for (let j = 12; j > 0; j--) oval(g, j % 2 ? '#f4f0e2' : t, x, y, j * 9, j * 21)
    }
    word(g, 'DISCÓBOLO', 507, 444, 746, 87, '#e45a27', [cream, '#391b51'], vertical, narrow)
    stripe(g, 897, '#5d3483', 'FUENTE')
  } else if (id === 'atlantis') {
    rect(g, '#254a71')
    for (let j = 0; j < 68; j++) {
      g.lineWidth = 2
      g.strokeStyle = '#6eb6ba'
      g.beginPath()
      for (let i = 0; i < 111; i++) g.lineTo(j * 16 + 8 * Math.sin(i * 0.47 + j * 0.33), 10 * i)
      g.stroke()
    }
    rect(g, '#fff9e6', 354, 54, 292, 887)
    for (let j = 0; j < 35; j++) {
      g.strokeStyle = '#77bec4'
      g.lineWidth = 3.1
      g.beginPath()
      for (let i = 0; i < 86; i++) g.lineTo(370 + 3 * i, 220 + j * 17 + 7 * Math.sin(i * 0.44))
      g.stroke()
    }
    word(g, 'ATLANTIS', 500, 141, 235, 70, '#174778', [], 0, narrow)
    word(g, 'FUENTE', 500, 882, 116, 43, '#174778')
  } else if (id === 'kilimanjaro') {
    rect(g, gradient(g, ['#856ac4', '#9280d7', '#72cacc', '#fa8b4e', '#566849']))
    for (let i = 0; i < 96; i++) oval(g, cream, 350 + 300 * r(), r() * 437, 0.6 + r() * 3)
    poly(g, '#422b70', 210, 472, 416, 288, 546, 220, 608, 309, 759, 509)
    poly(g, '#6fabea', 312, 448, 469, 292, 536, 239, 549, 463)
    poly(
      g,
      cream,
      381,
      319,
      451,
      259,
      546,
      215,
      580,
      271,
      639,
      326,
      570,
      295,
      555,
      329,
      501,
      292,
      444,
      321,
      462,
      290,
    )
    for (let j = 0; j < 3; j++) palm(g, 371 + 127 * j, 621 + j * 9, 0.537, j * 0.38 - 0.2, '#262038')
    poly(g, '#7c3a63', 263, 436, 724, 357, 767, 552, 211, 630)
    word(g, 'KILIMANJARO', 498, 495, 377, 115, '#b888e4', ['#f6a15f', cream], -0.21, narrow)
    rect(g, '#e8e1de', 0, 756, 1000, 226)
    for (let i = 0; i < 18; i++) rect(g, '#716667', 346, 784 + i * 8, 230 + r() * 70, 1.8)
    word(g, 'AFTERFLARE', 497, 742, 87, 27, cream)
    rect(g, black, 0, 981, 1000, 19)
  } else if (id === 'moai') {
    rect(g, gradient(g, ['#157fcd', '#61cfcd', '#feb955', '#67af5a']))
    for (let i = 0; i < 9; i++) palm(g, 233 + r() * 497, 24 + r() * 826, 0.23, r() - 0.5, '#1933457e')
    poly(g, '#96613b', 506, 946, 531, 765, 516, 276, 528, 117, 662, 69, 829, 163, 877, 966)
    poly(g, '#daad61', 541, 120, 639, 64, 661, 226, 576, 356, 625, 468, 638, 737, 576, 829, 587, 937, 541, 907)
    poly(g, '#452819', 584, 162, 658, 169, 612, 258, 628, 556, 595, 585, 596, 761, 562, 651, 567, 282)
    poly(g, '#281911', 541, 249, 563, 176, 603, 171, 577, 273)
    poly(g, '#fcd37d', 579, 260, 598, 172, 627, 497, 579, 514)
    poly(g, black, 578, 611, 634, 596, 625, 622, 582, 631)
    weatherRock(g, r, 0.125, 1, 0.058)
    word(g, 'MOÁI', 466, 509, 648, 82, '#e1832f', [cream, black], vertical, narrow)
  } else if (id === 'etna' || id === 'krakatoa') {
    const red = id === 'etna'
    rect(
      g,
      gradient(
        g,
        red ? ['#172244', '#ae2d23', '#f27a28', '#3a1821'] : ['#422222', '#9b4626', '#e85526', '#24151c'],
      ),
    )
    for (let j = 0; j < 66; j++) {
      const a = r() * Math.PI
      const x = 525 + Math.cos(a) * 207
      poly(
        g,
        j % 3 ? '#ffc14080' : '#c53c2b',
        571,
        611,
        x - 7,
        535 - 425 * Math.sin(a),
        x + 6,
        511 - 429 * Math.sin(a),
      )
    }
    if (!red) for (let j = 0; j < 7; j++) palm(g, 284 + 424 * r(), 132 + 663 * r(), 0.49, r() - 0.5, '#150d19')
    poly(g, '#3b1b20', 239, 851, 558, 557, 629, 575, 757, 916)
    word(
      g,
      red ? 'ETNA' : 'KRAKATOA',
      504,
      417,
      red ? 461 : 717,
      red ? 117 : 98,
      red ? '#47273a' : '#0a7976',
      [black, cream],
      vertical,
      narrow,
    )
    stripe(g, 897, red ? '#faf2df' : '#238b92', 'FUENTE')
    if (red) rect(g, '#bed74b', 0, 0, 1000, 42)
  } else if (id === 'vesubio' || id === 'teide') {
    const green = id === 'vesubio'
    rect(
      g,
      gradient(
        g,
        green ? ['#387d43', '#80b54a', '#f7db33', '#146142'] : ['#253e82', '#373b80', '#2141a4'],
        0,
        81,
        1015,
      ),
    )
    for (let j = 0; j < 98; j++) oval(g, j % 2 ? '#e26f5879' : '#ffe6ac93', r() * 1000, r() * 940, 2 + r() * 8)
    if (green) {
      paintDrops(g, 426, 835, 209)
      paintDrops(g, 607, 832, 151)
      word(g, 'VESUBIO', 503, 489, 283, 117, cream, [black, '#392b20'], 0, narrow)
    } else {
      paintDrops(g, 494, 745, 347)
      word(g, 'TEIDE', 501, 768, 203, 109, '#d72946', [black, cream], 0, narrow)
    }
    stripe(g, 897, green ? '#33612b' : '#f8cb41', 'FUENTE')
  } else return false
  return true
}

export function rainbowBand(g: Pen, x: number, y: number, width: number, amp: number, step: number) {
  for (let j = 0; j < rainbow.length; j++) {
    g.beginPath()
    g.moveTo(x, y + j * step)
    g.bezierCurveTo(
      x + 0.31 * width,
      y + amp + j * step,
      x + 0.57 * width,
      y - amp + j * step,
      x + width,
      y + j * step,
    )
    g.lineWidth = step + 1
    g.strokeStyle = rainbow[j]
    g.stroke()
  }
}

export function rocketPlate(g: Pen, p: Product, r: Rand) {
  const id = p.id
  if (id === 'unicorn') {
    rect(g, '#087bc1')
    g.save()
    g.translate(500, 500)
    g.rotate(vertical)
    rainbowBand(g, -523, -147, 1046, 356, 39)
    for (let j = 0; j < 7; j++)
      word(g, 'UNICORN'[j], -349 + j * 117, 0, 109, 141, rainbow[j], [cream, black], 0, narrow, 0.053)
    g.restore()
    rect(g, '#172a74', 0, 981, 1000, 19)
  } else if (id === 'space-x') {
    rect(g, '#1c1e39')
    for (let j = 0; j < 230; j++) oval(g, j % 2 ? '#67c4e3' : '#f8d597', 1000 * r(), 1000 * r(), r() * 5)
    for (let j = 0; j < 6; j++) {
      const base = 314 + 60 * j
      poly(g, '#53b7f1', base, 0, base + 22, 0, base + 222, 975, base + 215, 975)
    }
    rect(g, '#101427ed', 341, 121, 318, 725)
    word(g, 'SPACE', 498, 279, 215, 96, '#eac56c', [], 0, narrow)
    word(g, 'X', 500, 549, 125, 287, '#f6d278', [], 0, slab)
    for (const y of [65, 911]) rect(g, '#efc173', 0, y, 1000, 7)
  } else if (id === 'bomba-triple' || id === 'falcon') {
    const brown = id === 'falcon'
    rect(g, brown ? '#ac8446' : '#906548')
    for (let j = 0; j < 450; j++)
      rect(g, j % 2 ? '#f4e3a924' : '#5f352324', r() * 1000, r() * 1000, 1.4 + r() * 3, 2 + r() * 8)
    const y = brown ? 181 : 711
    rect(g, '#ebe5d7', 0, y, 1000, 212)
    const ink = brown ? '#342930' : '#973840'
    word(g, brown ? 'FALCON' : 'ASTONDOA', 497, y + 51, 264, 43, ink, [], 0, slab)
    for (let j = 0; j < 10; j++) rect(g, ink, 368, y + 92 + j * 9, 161 + r() * 96, 2)
  } else return false
  return true
}

export function wandPlate(g: Pen, p: Product, r: Rand) {
  const id = p.id
  if (id === 'max-gold' || id === 'all-stars' || id === 'sunset') {
    rect(g, p.wrap)
    g.save()
    g.translate(500, 500)
    g.rotate(vertical)
    g.scale(1, 0.24)
    g.translate(-500, -500)
    sparkBox(g, id, r)
    g.restore()
  } else if (id === 'mini-color') {
    rect(g, '#991923')
    for (let j = 0; j < 19; j++) sparks(g, r, 367 + 266 * r(), r() * 720, 64, rainbow[j % 7], 9)
    rect(g, '#d3d4c9', 0, 792, 1000, 208)
    word(g, '20 BOLAS', 495, 463, 481, 83, cream, [black], vertical, narrow)
  } else if (id === 'mini-trueno') {
    rect(g, '#efefed')
    for (let j = 0; j < 12; j++)
      poly(g, '#91277c', 0, j * 68, 1000, j * 68 + 123, 1000, j * 68 + 151, 0, j * 68 + 28)
    rect(g, '#f9f2ee', 378, 64, 227, 805)
    word(g, 'MINI TRUENO', 495, 428, 616, 119, '#822473', [], vertical, narrow)
  } else if (id === 'candela-trueno') {
    rect(g, gradient(g, ['#1f2132', '#234562', '#2388ae', '#ac1b2f']))
    rect(g, '#ece8e2', 0, 719, 1000, 262)
    word(g, 'LUZ Y TRUENO', 501, 365, 589, 187, gold, [cream, black], vertical, narrow)
    for (let k = 0; k < 8; k++) rect(g, black, 207, 743 + k * 24, 355 + r() * 131, 4)
  } else return false
  return true
}

export function sparkBox(g: Pen, id: string, r: Rand) {
  const maxi = id === 'max-gold',
    warm = id === 'sunset'
  const inks = maxi
    ? ['#102550', '#214577', '#102448']
    : warm
      ? ['#e42828', '#fff537', '#ffca26']
      : ['#9d5328', '#ffcb50', '#fff9bd', '#cc8631']
  rect(g, gradient(g, inks, 0, 61, 1000))
  for (let i = 0; i < 18; i++) sparks(g, r, r() * 1000, r() * 1000, 13 + r() * 89, warm ? '#ef2937' : gold, 9)
  if (!warm)
    word(
      g,
      maxi ? 'SÚPER ESTRELLITAS MAXI' : 'BENGALAS DE ESTRELLAS',
      504,
      491,
      877,
      maxi ? 397 : 344,
      maxi ? cream : gold,
      [cream, black],
      0,
      narrow,
      0.04,
    )
  else {
    word(g, 'SÚPER BENGALAS', 479, 322, 794, 226, '#ea2537', [black, cream])
    word(g, '3 COLORES', 533, 666, 603, 255, '#288842', [black, cream])
  }
}

export function kraftPlate(g: Pen, p: Product, r: Rand) {
  const id = p.id
  const skull = id === 'silba-skull'
  if (!skull && !['ragnarok', 'nagasaki', 'demolition'].includes(id)) return false
  rect(g, p.wrap)
  if (skull) {
    rect(g, gradient(g, ['#171211', '#61422b', '#211711', '#332016']))
    for (let j = 0; j < 75; j++) rect(g, '#ebc77724', r() * 1000, r() * 1000, 1 + r() * 6, 1 + r() * 18)
    word(g, 'SILBA SKULL', 500, 499, 844, 116, black, ['#e7d098'], vertical, slab)
    rect(g, '#a11f2a', 0, 0, 1000, 46)
    rect(g, '#a11f2a', 0, 936, 1000, 68)
  } else {
    const ink = id === 'ragnarok' ? '#514c49' : '#512c21'
    for (const x of [459, 841]) {
      word(g, p.label.toUpperCase(), x, 490, 781, 109, ink, [], vertical, narrow)
      for (let i = 0; i < 11; i++) rect(g, ink, x + 93 + 9 * i, 119, 2, 453 + r() * 319)
      oval(g, ink, x - 122, 496, 45, 95)
      word(g, 'AF', x - 122, 493, 91, 36, p.wrap, [], vertical, narrow)
    }
  }
  return true
}

export function bee(g: Pen, wing = false) {
  rect(g, wing ? '#ffe327' : '#f9d625')
  if (wing) {
    for (let j = 0; j < 7; j++) {
      const x = 117 + j * 153
      poly(g, '#d7a31271', x, 214, x + 20, 211, x + 51, 777, x + 27, 775)
    }
  } else {
    for (let j = 0; j < 4; j++) rect(g, black, 0, 91 + 146 * j, 1000, 46)
    word(g, 'ABEJAS', 500, 346, 485, 135, gold, [cream, black], vertical, narrow)
    rect(g, '#fbedd6', 0, 715, 1000, 237)
    for (let j = 0; j < 9; j++) rect(g, black, 337, 735 + j * 22, 288, 5)
  }
}

// Individual lithographic labels for the cartons, separate from the paper
// wrapped around each prop. Coordinates cover the unwrapped front panel.
export function cartonPlate(g: Pen, p: Product, w: number, h: number, r: Rand, small: boolean) {
  const id = p.id
  if (
    ![
      'traca-30',
      'traca-50',
      'unicorn',
      'falcon',
      'silba-skull',
      'nagasaki',
      'ragnarok',
      'demolition',
      'abejas',
      'max-gold',
      'all-stars',
      'sunset',
    ].includes(id)
  )
    return false
  g.save()
  g.scale(w / 1000, h / 1000)
  if (p.kind === 'sparkler') sparkBox(g, id, r)
  else if (p.kind === 'chain') {
    const red = id === 'traca-50'
    rect(g, gradient(g, ['#261123', '#ba2824', '#ffcb43', '#127389', '#371e35'], 0, 535, 947))
    for (let j = 0; j < 3; j++) sparks(g, r, j === 0 ? 153 : 900, 168 + 345 * j, 338, gold)
    for (let j = 0; j < 41; j++) rect(g, '#171223', j * 26, 693 + r() * 151, 28, 291)
    poly(g, '#1b1519', 187, 158, 434, 59, 847, 131, 771, 876, 183, 833)
    poly(g, red ? '#c62229' : '#c25521', 227, 197, 641, 133, 765, 775, 192, 857)
    word(
      g,
      'TRACA VALENCIANA',
      496,
      484,
      741,
      317,
      red ? '#ea1629' : '#f29416',
      [black, cream],
      -0.027,
      narrow,
      0.053,
    )
    word(g, id.slice(6), 865, 644, 83, 197, cream, [black])
  } else if (id === 'unicorn') {
    rect(g, '#ea6b22')
    rainbowBand(g, 0, 423, 1000, 601, 47)
    for (let j = 0; j < 7; j++)
      word(g, 'UNICORN'[j], 133 + 116 * j, 375, 106, 223, rainbow[j], [cream, black], 0, narrow, 0.096)
    word(g, 'VOLADORES DE COLOR', 715, 872, 422, 51, black, [cream])
  } else if (id === 'falcon') {
    rect(g, gradient(g, ['#151733', '#994739', '#210e16']))
    sparks(g, r, 628, 212, 427, gold)
    oval(g, black, 522, 372, 222, 247, 0.4)
    poly(g, '#ac7930', 389, 401, 244, 319, 406, 239, 578, 286, 419, 322)
    oval(g, '#eee0a2', 448, 284, 25, 17, 0.4)
    word(g, 'FALCON', 510, 663, 813, 218, gold, [cream, black], -0.052, narrow, 0.12)
  } else if (id === 'abejas') {
    rect(g, gradient(g, ['#b50725', '#f62520', '#b10523']))
    for (let j = 0; j < 10; j++) oval(g, j % 2 ? '#ee4325' : '#ffd437', 500, 489, 321 - 30 * j, 367 - 31 * j)
    sparks(g, r, 566, 478, 484, gold)
    rect(g, black, 0, 767, 1000, 121)
    for (const [x, y] of [
      [121, 172],
      [895, 661],
    ]) {
      oval(g, '#d4f7f9', x - 24, y - 73, 38, 77, -0.5)
      oval(g, '#d4f7f9', x + 18, y - 71, 35, 63, 0.7)
      oval(g, black, x, y, 76, 59)
      for (let j = -1; j < 2; j++) oval(g, gold, x + j * 32, y, 9, j ? 53 : 58)
    }
    word(
      g,
      'ABEJAS',
      499,
      431,
      704,
      246,
      gradient(g, ['#fffdea', '#ffeb17', '#ee481b'], -61, 89),
      [cream, black, '#143352'],
      0,
      narrow,
    )
    word(g, '12', 887, 171, 89, 101, cream, [black])
  } else if (id === 'silba-skull') {
    rect(g, '#181619')
    for (let i = 0; i < 1900; i++)
      rect(g, i % 2 ? '#ffcd5f5e' : '#f7e2a04e', r() * 1000, r() * 1000, 1 + r() * 3, 1 + r() * 9)
    g.save()
    g.translate(225, 492)
    g.scale(small ? 0.63 : 1, 1)
    g.rotate(-0.07)
    const ink = gradient(g, ['#e7b044', '#fbf7d8', '#a47a39'], -317, 371, 92)
    oval(g, ink, -15, -74, 173, 315)
    poly(g, ink, -115, -71, 143, -64, 192, 281, 37, 342, -79, 246)
    for (const x of [-65, 82]) oval(g, black, x, -84, 58, 87, -0.47)
    poly(g, black, 18, -2, -1, 96, 55, 73)
    for (let j = 0; j < 6; j++) {
      rect(g, black, 13 + j * 25, 135, 5, 121)
      rect(g, black, 12 + j * 25, 181, 30, 8)
    }
    g.restore()
    word(g, 'SILBA', 692, 291, 389, 226, black, ['#ffde84'], 0, slab)
    word(g, 'SKULL', 672, 591, 481, 231, black, ['#ffde84'], 0, slab)
    word(g, '10 TRUENOS', 698, 834, 297, 67, gold)
  } else {
    const north = id === 'ragnarok',
      hot = id === 'demolition'
    rect(
      g,
      gradient(
        g,
        north
          ? ['#3d3f40', '#1a1b1b', '#332f2c']
          : hot
            ? ['#f5a735', '#be3821', '#4a090e']
            : ['#421a16', '#241929', '#230c12'],
      ),
    )
    const c = north ? '#8f9090' : hot ? '#e24122' : '#f7ad1e'
    for (let j = 0; j < 380; j++) {
      const x = r() * 1000,
        y = r() < 0.5 ? r() * 245 : 987 - r() * 175
      poly(g, mix(c, black, r()), x, y, x + r() * 14, y + 35, x + r() * 57, y - r() * 167)
    }
    if (north) {
      poly(g, c, 834, 791, 945, 181, 955, 177, 867, 864)
      poly(g, c, 875, 291, 965, 412, 991, 712, 857, 534)
    }
    word(
      g,
      p.label.toUpperCase(),
      north ? 415 : 511,
      466,
      north ? 716 : 828,
      296,
      c,
      [black, north ? '#615f57' : '#7b261c'],
      0,
      north || !hot ? slab : narrow,
      0.044,
    )
    word(g, '5 TRUENOS', 499, 767, 205, 64, cream)
  }
  g.restore()
  return true
}

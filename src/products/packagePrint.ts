import { rocketCard } from './skyPrint'
import { CanvasTexture, Color, SRGBColorSpace } from 'three'
import { families, type Product } from '../catalog'
import { identity } from './identity'
import { cartonPlate } from './plates'

type Pen = CanvasRenderingContext2D
export type Panel = 'front' | 'back' | 'spine' | 'leaf' | 'board'
const tau = Math.PI * 2
const { sin, cos } = Math
const black = '#101021',
  cream = '#fff0c8'
function mix(a: string, b: string, f: number) {
  return '#' + new Color(a).lerp(new Color(b), f).getHexString()
}
function randomFor(key: string) {
  let s = 295731
  for (const c of key) s = Math.imul(s ^ c.charCodeAt(0), 16777619)
  return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296
}
function star(g: Pen, x: number, y: number, r: number, color: string, n = 5) {
  g.beginPath()
  for (let i = 0; i < 2 * n; i++) {
    const a = (i * Math.PI) / n,
      t = i % 2 ? r * 0.438 : r
    g.lineTo(x + t * sin(a), y - t * cos(a))
  }
  g.closePath()
  g.fillStyle = color
  g.fill()
}
function band(g: Pen, x: number, y: number, w: number, h: number, text: string, color: string) {
  g.fillStyle = color
  g.font = '800 44px Arial, sans-serif'
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.save()
  g.translate(x, y)
  g.scale(Math.min(w / g.measureText(text).width, h / 31), h / 31)
  g.fillText(text, 0, 1.5)
  g.restore()
}
function glow(g: Pen, x: number, y: number, r: number, color: string) {
  const grad = g.createRadialGradient(x, y, 0, x, y, r)
  grad.addColorStop(0, color)
  grad.addColorStop(1, color + '00')
  g.fillStyle = grad
  g.fillRect(x - r, y - r, 2 * r, 2 * r)
}

// Every graphic on the cartons is painted into a local sheet, including the
// wood, lettering, relief rivets, clouds and city silhouettes.
function timber(g: Pen, w: number, h: number, rand: () => number) {
  const planks = 13
  for (let i = 0; i < planks; i++) {
    const left = (i * w) / planks
    g.fillStyle = mix('#58080b', '#db191b', rand())
    g.fillRect(left, 0, w / planks + 1, h)
    for (let j = 0; j < 175; j++) {
      const x = left + (rand() * w) / planks
      const y = rand() * h
      g.fillStyle = j % 3 ? '#39040739' : '#e6653829'
      g.fillRect(x, y, (rand() + 0.41) * 1.6, (rand() - 0.54) * h * 0.9)
    }
    g.fillStyle = '#280807'
    g.fillRect(left, 0, 2.4, h)
    g.fillStyle = '#f17c6366'
    g.fillRect(left + 3, 0, 1.9, h)
  }
  const shade = g.createLinearGradient(0, 0, w, h)
  shade.addColorStop(0, '#0000006e')
  shade.addColorStop(0.64, '#00000000')
  shade.addColorStop(1, '#ff760052')
  g.fillStyle = shade
  g.fillRect(0, 0, w, h)
  // The pile and the trailing line are ink on the lid, in the same UV chart as the letters.
  if (w / h > 2.6) return
  g.strokeStyle = '#170f0b'
  g.lineWidth = h * 0.011
  g.beginPath()
  g.moveTo(w * 0.37, h * 0.94)
  g.bezierCurveTo(w * 0.48, h * 0.81, w * 0.61, h * 0.97, w * 0.805, h * 0.83)
  g.stroke()
  g.fillStyle = '#241d17'
  g.beginPath()
  g.ellipse(w * 0.267, h * 0.994, w * 0.273, h * 0.184, 0, 0, tau)
  g.fill()
  const grains = ['#130d0a', '#201b1a', '#373031', '#272627', '#3d322c', '#584636', '#7d6855']
  for (let i = 0; i < 3050; i++) {
    const u = rand()
    const x = (0.015 + u * 0.536) * w
    const cap =
      (0.152 + 0.075 * sin(u * 3.5) + 0.043 * sin(8 * u)) * Math.pow(Math.max(0, 1 - ((u - 0.5) * 2) ** 2), 0.53)
    const y = h * (1.008 - cap * (0.17 + 0.85 * rand()))
    const r = (0.0013 + rand() ** 1.8 * 0.0095) * h
    g.fillStyle = grains[Math.floor(rand() * grains.length)]
    g.beginPath()
    g.ellipse(x, y, r * 1.29, r, rand() * 3, 0, tau)
    g.fill()
    g.fillStyle = i % 6 ? '#b8a693' : '#ffecd3'
    g.fillRect(x - r * 0.57, y - r * 0.69, r * (0.31 + rand() * 0.77), r * (0.11 + rand() * 0.26))
  }
  g.save()
  g.globalCompositeOperation = 'screen'
  glow(g, w * 0.82, h * 0.83, h * 0.31, '#ff6a09')
  for (let i = 0; i < 98; i++) {
    const a = rand() * tau,
      d = rand() ** 2 * 0.37 * h
    g.strokeStyle = i % 3 ? '#ffcd57' : '#fe7722'
    g.lineWidth = rand() * 2.2
    g.beginPath()
    g.moveTo(w * 0.82, h * 0.83)
    g.lineTo(w * 0.82 + cos(a) * d * 1.73, h * 0.83 + sin(a) * d * 0.4)
    g.stroke()
  }
  for (let j = 0; j < 68; j++) {
    const x = w * (0.73 + 0.18 * rand()),
      y = h * (0.79 + 0.085 * rand())
    glow(g, x, y, h * (0.006 + rand() * 0.044), j % 5 ? '#884513' : '#fcaa0b')
  }
  glow(g, w * 0.82, h * 0.83, h * 0.071, '#fffff0')
  g.restore()
}

function bolts(g: Pen, w: number, h: number, ink: string, rand: () => number) {
  g.save()
  g.globalCompositeOperation = 'screen'
  for (let j = 0; j < 5; j++) {
    const x = w * rand()
    g.globalAlpha = 0.21
    for (let k = 0; k < 16; k++) glow(g, x + (rand() - 0.5) * h, h * rand(), h * (0.2 + 0.67 * rand()), ink)
    g.globalAlpha = 1
    const fork = (x: number, y: number, len: number, dx: number, level: number) => {
      let px = x,
        py = y
      const branch = Math.floor(3 + rand() * 7)
      g.beginPath()
      g.moveTo(px, py)
      for (let i = 0; i < 14; i++) {
        px += len * (dx + rand() - 0.5) * 0.136
        py += len * (0.042 + 0.051 * rand())
        g.lineTo(px, py)
        if (level > 0 && i === branch) {
          g.stroke()
          fork(px, py, len * 0.46, rand() > 0.5 ? 0.79 : -0.79, level - 1)
          g.beginPath()
          g.moveTo(px, py)
        }
      }
      g.stroke()
    }
    g.lineWidth = rand() * 2.26 + 1.14
    g.shadowBlur = 14
    g.shadowColor = ink
    g.strokeStyle = '#e2f5ff'
    fork(x, 0, h, (rand() - 0.5) * 1.4, 2)
  }
  g.restore()
}

function city(g: Pen, w: number, h: number, rand: () => number, warm: boolean) {
  if (warm) {
    for (let i = 0; i < 20; i++) glow(g, w * rand(), h * 0.82, h * rand(), '#f15523')
  } else {
    for (let i = 0; i < 7; i++) {
      g.fillStyle = i % 2 ? '#ffba19' : '#a72419'
      g.beginPath()
      g.moveTo(0, h * (i - 1) * 0.123)
      g.lineTo(w * 0.64, h)
      g.lineTo(0, h * i * 0.123)
      g.fill()
    }
  }
  for (let i = 0; i < 2; i++) {
    const tint = warm ? ['#a03323', '#231627'] : ['#584029', '#382918']
    g.fillStyle = tint[i]
    for (let x = 0; x < w;) {
      const size = h * (0.018 + rand() * 0.094)
      const row = h * (0.69 + 0.24 * rand() + i * 0.091)
      g.fillRect(x, row, size, h - row)
      g.fillRect(x + size * 0.23, row - 3, size * 0.61, 4)
      g.fillStyle = warm ? '#ef734b' : '#e8c67b'
      for (let y = row + 4; y < h; y += 10) if (rand() > 0.51) g.fillRect(x + size * 0.3, y, 4, 3)
      g.fillStyle = tint[i]
      x += size
    }
  }
  if (!warm) {
    // Paired crenellated towers frame the skyline.
    for (const x of [w - 0.51 * h, w - 0.28 * h]) {
      g.fillStyle = '#a27244'
      g.fillRect(x, 0.35 * h, 0.22 * h, 0.65 * h)
      g.fillStyle = '#5e402b'
      g.fillRect(x, 0.33 * h, 0.23 * h, 0.08 * h)
      for (let j = 0; j < 4; j++) g.fillRect(x + h * 0.062 * j, h * 0.271, h * 0.042, h * 0.073)
      for (let j = 0; j < 3; j++) g.fillRect(x + h * 0.058 * (j + 0.64), h * 0.49, h * 0.023, h * 0.122)
    }
  }
}

function title(
  g: Pen,
  x: number,
  y: number,
  w: number,
  h: number,
  words: string,
  ink: string,
  edge: string,
  rivets = false,
) {
  const name = words.toLocaleUpperCase('es')
  g.save()
  g.translate(x, y)
  g.font = '900 180px "Arial Black", Arial, sans-serif'
  const metrics = g.measureText(name)
  const size = metrics.actualBoundingBoxAscent || 130
  g.transform(w / metrics.width, 0, rivets ? 0 : (-0.106 * h) / size, h / size, 0, 0)
  g.textAlign = 'center'
  g.textBaseline = 'alphabetic'
  g.lineJoin = 'round'
  g.lineWidth = rivets ? 9 : 19
  g.strokeStyle = black
  g.strokeText(name, 2, size * 0.5 + 7)
  g.strokeStyle = edge
  g.lineWidth = rivets ? 1.8 : 12
  g.strokeText(name, 0, size * 0.5)
  const gradient = g.createLinearGradient(0, -size * 0.55, 0, size * 0.5)
  gradient.addColorStop(0, mix(ink, '#ffffff', rivets ? 0.13 : 0.54))
  gradient.addColorStop(0.44, ink)
  gradient.addColorStop(rivets ? 0.64 : 0.47, mix(ink, '#17101c', rivets ? 0.27 : 0.48))
  gradient.addColorStop(1, ink)
  g.fillStyle = gradient
  g.fillText(name, 0, size * 0.5)
  if (rivets) {
    // Vary the printed patina continuously over the lettering. The font mask
    // keeps the fine pitting inside the five letters and off the woodcut.
    const stamp = document.createElement('canvas')
    stamp.width = Math.ceil(metrics.width) + 4
    stamp.height = Math.ceil(size) + 8
    const brush = stamp.getContext('2d')!
    brush.font = g.font
    brush.fillStyle = ink
    brush.fillText(name, 2, size + 2)
    brush.globalCompositeOperation = 'source-atop'
    const random = randomFor('oxide')
    for (let i = 0; i < 8100; i++) {
      const x = random() * stamp.width,
        y = random() * stamp.height
      brush.fillStyle = ['#31120e74', '#4b241744', '#ffe0b97e', '#f2dbc251', '#29191681'][i % 5]
      const a = random() ** 7
      brush.fillRect(x, y, random() * 2 + 5 * a, 1 + random() + 6 * a)
    }
    g.globalAlpha = 0.72
    g.drawImage(stamp, -metrics.width * 0.5 - 2, -size * 0.5 - 2)
    g.globalAlpha = 1
    let u = -metrics.width * 0.5
    for (const c of name) {
      const cw = g.measureText(c).width
      for (const sign of [-1, 1]) {
        const px = u + cw * 0.44
        const py = sign * size * 0.397
        for (const [a, b, r, col] of [
          [1, 1, 7.7, '#322623'],
          [0, 0, 5, '#625248'],
          [-1, -1, 1.8, '#d7c6a9'],
        ] as const) {
          g.beginPath()
          g.arc(px + a, py + b, r, 0, tau)
          g.fillStyle = col
          g.fill()
        }
      }
      u += cw
    }
  }
  g.restore()
}

function reverse(g: Pen, p: Product, w: number, h: number, base: string, accent: string) {
  const item = identity[p.id]
  g.fillStyle = mix(base, black, 0.76)
  g.fillRect(0, 0, w, h)
  g.fillStyle = cream
  g.fillRect(0.048 * w, 0.152 * h, 0.904 * w, 0.707 * h)
  g.fillStyle = accent
  g.fillRect(0.048 * w, 0.136 * h, 0.905 * w, 0.035 * h)
  const ratio = w / h
  const heading = p.name.toLocaleUpperCase('es')
  band(g, w * 0.37, h * 0.32, w * 0.56, h * 0.12, heading, black)
  band(
    g,
    w * 0.37,
    h * 0.51,
    w * 0.54,
    h * 0.067,
    (item?.format || families[p.kind][0]).toLocaleUpperCase('es'),
    black,
  )
  band(g, w * 0.37, h * 0.691, w * 0.54, h * 0.047, 'COLECCIÓN VIRTUAL   •   AFTERFLARE', black)
  const rand = randomFor(p.id)
  g.fillStyle = black
  for (let x = w * 0.699; x < w * 0.909;) {
    const thickness = (1 + Math.floor(rand() * 3)) * w * 0.00165
    g.fillRect(x, 0.299 * h, thickness, h * 0.282)
    x += thickness + (0.0016 + rand() * 0.00214) * w
  }
  band(g, w * 0.805, h * 0.685, 0.181 * w, 0.048 * h, 'AF  /  ' + p.id.slice(0, 8).toUpperCase(), black)
  if (ratio > 1.3) band(g, w * 0.5, h * 0.926, w * 0.71, h * 0.039, p.description, cream)
}

// Abstract marks distinguish the flight families. No retail mascots.
function specials(g: Pen, w: number, h: number, id: string) {
  g.save()
  if (id === 'abejitas') {
    g.fillStyle = '#be1f19'
    g.fillRect(0, 0, w, h)
    g.fillStyle = '#f9b218'
    g.fillRect(0, h * 0.81, w, h * 0.16)
    g.lineWidth = w * 0.004
    g.strokeStyle = '#fcba3242'
    const r = w * 0.053
    for (let i = 0; i < 16; i++)
      for (let j = 0; j < 7; j++) {
        g.beginPath()
        for (let k = 0; k <= 6; k++)
          g.lineTo(
            r * (1.5 * i + cos((k * Math.PI) / 3)),
            h * 0.81 - r * (1.74 * j + sin((k * Math.PI) / 3) + (i % 2) * 0.87),
          )
        g.stroke()
      }
    for (let i = 0; i < 6; i++) star(g, w * (0.078 + 0.163 * i), h * 0.89, h * 0.048, black, 6)
    title(g, w * 0.5, h * 0.31, w * 0.846, h * 0.184, 'Abejitas', cream, black)
    title(g, w * 0.264, h * 0.614, w * 0.267, h * 0.212, '12', '#ffce21', black)
    g.translate(w * 0.661, h * 0.6)
    g.rotate(-0.16)
    for (const sign of [-1, 1]) {
      g.beginPath()
      g.ellipse(0, sign * h * 0.076, h * 0.128, h * 0.053, sign * 0.46, 0, tau)
      g.fillStyle = '#b8e4eb'
      g.fill()
    }
    g.beginPath()
    g.ellipse(0, 0, h * 0.198, h * 0.084, 0, 0, tau)
    g.fillStyle = '#ffcb34'
    g.fill()
    g.clip()
    g.fillStyle = black
    for (let k = -2; k < 3; k++) g.fillRect(h * (k * 0.081 - 0.021), -h * 0.13, h * 0.041, h * 0.26)
  } else if (id === 'ojos-locos') {
    for (let i = -6; i < 22; i++) {
      g.fillStyle = i % 2 ? '#235497' : '#337bbd'
      g.beginPath()
      g.moveTo(i * w * 0.07, 0)
      g.lineTo((i + 1) * w * 0.07, 0)
      g.lineTo((i - 3) * w * 0.07, h)
      g.lineTo((i - 4) * w * 0.07, h)
      g.fill()
    }
    g.fillStyle = '#e12272'
    g.fillRect(0, h * 0.838, w, 0.162 * h)
    title(g, w * 0.5, h * 0.513, w * 0.648, h * 0.38, 'Ojos Locos', cream, black)
    for (const s of [-1, 1]) {
      let r = h * 0.244
      for (const hue of ['#ffc82b', '#27d4dc', '#ee2287', black, '#fff']) {
        g.beginPath()
        g.arc((0.5 + 0.383 * s) * w, h * 0.49, r, 0, tau)
        g.fillStyle = hue
        g.fill()
        r *= 0.72
      }
    }
  } else {
    title(g, w * 0.49, h * 0.395, w * 0.61, h * 0.24, '2 Ovnis', '#ffda32', black)
    g.translate(w * 0.535, h * 0.69)
    g.rotate(-0.12)
    for (let j = 0; j < 3; j++) {
      g.fillStyle = ['#a2e2f6', '#b79841', '#fadb33'][j]
      g.beginPath()
      g.ellipse(0, 0, h * (0.18 + 0.16 * j), h * (0.14 - 0.043 * j), 0, 0, tau)
      g.fill()
    }
    for (let i = 0; i < 8; i++) star(g, h * (i - 3.5) * 0.084, 0, h * 0.023, black)
  }
  g.restore()
}

// Artwork is rebuilt from the silhouettes and palette of each Spanish
// presentation. The folded packets and the rolled strings have different UVs.
function chains(g: Pen, p: Product, w: number, h: number, face: Panel, rand: () => number) {
  const id = p.id
  g.save()
  const banding = (colors: string[]) => {
    const f = g.createLinearGradient(0, 0, w, h * 0.3)
    colors.forEach((v, i) => f.addColorStop(i / (colors.length - 1), v))
    g.fillStyle = f
    g.fillRect(0, 0, w, h)
  }
  if (id.startsWith('luz-')) {
    const num = id.slice(4)
    const grey = id === 'luz-500' && face !== 'spine'
    const round = face === 'board'
    banding(grey ? ['#676069', '#968583', '#6b6364'] : ['#250f15', '#943124', '#4c1920', '#2b0d13'])
    if (!grey) {
      // A sunset over the pleats of a band of red paper.
      const total = round ? 14 : 33
      const pitch = w / total
      g.save()
      g.transform(1, 0, round ? 0.26 : -0.18, 1, 0, 0)
      for (let i = -6; i < total + 6; i++) {
        const x = i * pitch
        const stripe = g.createLinearGradient(x, 0, x + pitch, 0)
        ;['#170f11', '#721e24', '#df5242', '#bf1d1b', '#551015', '#23191b'].forEach((c, j) =>
          stripe.addColorStop(j / 5, c),
        )
        g.fillStyle = stripe
        g.fillRect(x, 0, pitch + 0.6, h)
      }
      g.restore()
      const v = g.createLinearGradient(0, 0, 0, h)
      v.addColorStop(0, '#1b080ac2')
      v.addColorStop(0.5, '#47151c30')
      v.addColorStop(1, '#29111bc5')
      g.fillStyle = v
      g.fillRect(0, 0, w, h)
      g.save()
      g.globalCompositeOperation = 'screen'
      glow(g, 0.5 * w, 0.45 * h, 0.45 * w, '#bc3d04')
      glow(g, 0.47 * w, 0.47 * h, 0.33 * w, '#ffb109')
      for (let i = 0; i < 177; i++) {
        const a = tau * rand(),
          length = (0.09 + rand() ** 1.7 * 0.4) * w
        const x = 0.5 * w + length * sin(a),
          y = 0.48 * h + length * cos(a)
        g.beginPath()
        g.moveTo(0.5 * w, 0.48 * h)
        g.lineTo(x, y)
        g.lineWidth = rand() ** 3 * h * 0.018 + 0.45
        g.strokeStyle = i % 3 ? '#ffc12678' : '#fff06da3'
        g.stroke()
        if (i % 8 === 0) star(g, x, y, h * 0.022, '#fff38d', 4)
      }
      g.restore()
    } else {
      for (let i = 0; i < 6500; i++) {
        g.fillStyle = i % 3 ? '#4c281d69' : '#ffedd250'
        g.fillRect(rand() * w, rand() * h, rand() * 2.2, rand() * 4)
      }
    }
    const ratio = w / h
    const width = round ? 0.82 : grey && ratio > 5 ? 0.62 : 0.87
    title(
      g,
      w * 0.5,
      h * (round ? 0.414 : 0.324),
      w * width,
      h * (round ? 0.119 : grey ? 0.343 : 0.291),
      'Traca Noches de Luz',
      '#ecd38e',
      '#21151b',
    )
    title(
      g,
      w * 0.5,
      h * (round ? 0.607 : 0.73),
      w * (round ? 0.57 : grey && ratio > 5 ? 0.22 : 0.42),
      h * (round ? 0.18 : 0.315),
      num,
      '#fb261a',
      '#1d0d0e',
    )
    if (!round && !grey) band(g, w * 0.5, h * 0.936, w * 0.46, h * 0.037, 'A F T E R F L A R E', cream)
    if (round) {
      g.strokeStyle = '#ffe9b680'
      g.lineWidth = h * 0.005
      g.beginPath()
      g.arc(w * 0.5, h * 0.5, h * 0.48, 0, tau)
      g.stroke()
      star(g, w * 0.5, h * 0.198, h * 0.065, '#fff9ce', 8)
    }
  } else if (id === 'traca-bambi') {
    banding(['#2b8ea7', '#85aa58', '#edc837', '#f77723', '#ae1d2c'])
    for (let i = 0; i < 24; i++) {
      g.fillStyle = i % 2 ? '#fee36b26' : '#a32c1e19'
      g.fillRect((w * i) / 24, 0, w / 24, h)
    }
    // A ribbon of little tipped cylinders and glints, below the name.
    g.save()
    g.translate(w * 0.08, h * 0.81)
    g.rotate(-0.27)
    for (let i = 0; i < 10; i++) {
      const x = w * 0.069 * i
      g.fillStyle = '#752b31'
      g.fillRect(x, -h * 0.12, w * 0.066, h * 0.36)
      g.fillStyle = i % 2 ? '#ffe637' : '#3e66b8'
      g.fillRect(x, -h * 0.12, w * 0.066, h * 0.16)
      g.fillStyle = '#fff9bb'
      g.fillRect(x + w * 0.017, -h * 0.12, w * 0.009, h * 0.13)
      star(g, x, -h * 0.15, h * (i % 3 ? 0.04 : 0.078), cream, 7)
    }
    g.restore()
    title(g, w * 0.5, h * 0.335, w * 0.83, h * 0.199, 'Traca Bambi', '#db1d22', '#221528')
    band(g, w * 0.49, h * 0.083, w * 0.34, h * 0.052, 'A F T E R F L A R E', cream)
  } else {
    const bird = id === 'traca-pajaro'
    banding(bird ? ['#dfb538', '#d55521', '#651b26'] : ['#14163d', '#27399d', '#d92332'])
    for (let i = 0; i < 33; i++) {
      const a = (i / 33) * tau
      g.fillStyle = i % 3 ? '#11132444' : '#fbe4495c'
      g.beginPath()
      g.moveTo(0.73 * w, 0.47 * h)
      g.lineTo(0.73 * w + w * sin(a), 0.47 * h + h * cos(a))
      g.lineTo(0.73 * w + w * sin(a + 0.067), 0.47 * h + h * cos(a + 0.067))
      g.fill()
    }
    for (let i = 0; i < 26; i++) {
      const x = rand() * w,
        y = rand() * h
      const r = h * (0.017 + rand() ** 2 * 0.098)
      star(g, x, y, r, '#ffb017', 9)
      star(g, x, y, r * 0.58, '#fff4c2')
    }
    if (bird) {
      // Folded foil bird against the flash.
      g.save()
      g.scale(w, h)
      const wing = (c: string, ...v: number[]) => {
        g.fillStyle = c
        g.beginPath()
        for (let i = 0; i < v.length; i += 2) g.lineTo(v[i], v[i + 1])
        g.closePath()
        g.fill()
      }
      wing('#291c28', 0.1, 0.38, 0.03, 0.065, 0.46, 0.165, 0.58, 0.128, 0.952, 0.301, 0.51, 0.28, 0.327, 0.4)
      wing('#e0b42b', 0.127, 0.37, 0.056, 0.091, 0.456, 0.189, 0.298, 0.36)
      wing('#fff3bc', 0.09, 0.129, 0.302, 0.35, 0.459, 0.19)
      wing('#818c93', 0.27, 0.314, 0.59, 0.145, 0.892, 0.28, 0.519, 0.24)
      wing('#e6f4fb', 0.59, 0.145, 0.89, 0.28, 0.563, 0.216)
      wing('#35232d', 0.338, 0.28, 0.58, 0.213, 0.534, 0.247)
      g.restore()
      title(g, w * 0.48, h * 0.444, w * 0.54, h * 0.109, 'Traca', cream, black)
      title(g, w * 0.5, h * 0.637, w * 0.85, h * 0.18, 'Pájaro', '#f25132', black)
      title(g, w * 0.46, h * 0.804, w * 0.42, h * 0.072, '40 truenos', cream, black)
    } else {
      for (let i = 0; i < 3; i++) {
        g.save()
        g.translate(w * (0.42 + 0.156 * i), h * 0.927)
        g.rotate(0.22 * i - 0.263)
        g.fillStyle = ['#ffd627', '#64b045', '#e83929'][i]
        g.fillRect(0, -0.309 * h, w * 0.121, h * 0.33)
        g.fillStyle = '#fff6d2'
        g.fillRect(w * 0.026, -0.307 * h, w * 0.018, h * 0.273)
        star(g, 0.065 * w, -h * 0.322, h * 0.062, '#fff4b6')
        g.restore()
      }
      title(g, w * 0.48, h * 0.247, w * 0.763, h * 0.152, 'Traca 20', '#ffdb1e', black)
      title(g, w * 0.506, h * 0.46, w * 0.831, h * 0.203, 'Chinos', '#ffe43b', black)
    }
    g.fillStyle = '#b8c344'
    g.fillRect(0, 0.881 * h, w, h * 0.12)
    band(g, w * 0.45, h * 0.937, w * 0.65, h * 0.051, 'TRACA   •   AFTERFLARE', '#241a2d')
    g.lineWidth = 0.043 * h
    g.strokeStyle = '#fff9e6'
    g.strokeRect(0, 0, w, h)
  }
  g.restore()
}

export function printPanel(p: Product, face: Panel, ratio: number) {
  if (p.id.startsWith('af-') && (face === 'front' || face === 'board')) return rocketCard(p, face === 'front')
  const canvas = document.createElement('canvas')
  const vertical = ratio < 0.73
  const aspect = vertical ? 1 / ratio : ratio
  const limit =
    face === 'front' || (p.id === 'nitro' && face === 'spine')
      ? 1740
      : face === 'spine' || face === 'leaf'
        ? 780
        : 1220
  const w = Math.min(limit, Math.round(limit * aspect)),
    h = Math.round(w / aspect)
  canvas.width = vertical ? h : w
  canvas.height = vertical ? w : h
  const g = canvas.getContext('2d')!
  if (vertical) {
    g.translate(0, w)
    g.rotate(-Math.PI / 2)
  }
  const rand = randomFor(p.id + '-' + face)
  const id = p.id,
    ref = identity[id]
  const base = ref?.base || p.wrap
  const accent = ref?.accent || '#ffc23b'
  const words =
    p.id === 'volador'
      ? 'Rocket surtido'
      : p.id === 'carcajada'
        ? 'Rocket’s Pack'
        : p.id === 'ojos-locos'
          ? 'Ojos Locos'
          : p.label
  const code = (ref?.format || families[p.kind][0]).toLocaleUpperCase('es')
  const back = face === 'back'
  const wood = id === 'nitro'
  const side = face === 'spine' || face === 'leaf'
  const plain = face === 'board'
  const gradient = g.createLinearGradient(0, 0, w * 0.19, h)
  gradient.addColorStop(0, mix(base, black, 0.52))
  gradient.addColorStop(0.4, base)
  gradient.addColorStop(1, mix(base, black, 0.85))
  g.fillStyle = gradient
  g.fillRect(0, 0, w, h)
  if (back) reverse(g, p, w, h, base, accent)
  else if (cartonPlate(g, p, w, h, rand, side)) {
    /* Artwork is already on this plate. */
  } else if (p.kind === 'chain' && id !== 'traca' && id !== 'traca-corta') chains(g, p, w, h, face, rand)
  else {
    if (wood) timber(g, w, h, rand)
    else if (['storm', 'roncador', 'thunder', 'trueno-rojo'].includes(id)) {
      const tint = id === 'roncador' ? '#37175f' : id === 'trueno-rojo' ? '#671527' : '#0a2853'
      g.fillStyle = id === 'roncador' ? black : tint
      g.fillRect(0, 0, w, h)
      bolts(g, w, h, tint, rand)
    } else if (p.kind === 'chain' || id === 'apocalypse') {
      city(g, w, h, rand, id === 'apocalypse')
    } else {
      const gold = id === 'estrellas'
      if (id === 'color-show') {
        const spectrum = g.createLinearGradient(0, 0, 0, h)
        for (const [i, tone] of [
          '#173772',
          '#295da1',
          '#1fabbb',
          '#a7dc67',
          '#f5e358',
          '#ef9435',
          '#b52828',
        ].entries())
          spectrum.addColorStop(i / 6, tone)
        g.fillStyle = spectrum
        g.fillRect(0, 0, w, h)
      }
      const inks = gold ? ['#fcc900', '#ffef73', '#ffa811'] : p.colors
      g.save()
      g.globalCompositeOperation = 'screen'
      g.globalAlpha = 0.23
      for (let i = 0; i < 18; i++)
        glow(g, w * rand(), h * rand(), h * (0.52 + rand()), mix(inks[i % inks.length], black, 0.975))
      g.globalAlpha = 0.7
      for (let i = 0; i < 146; i++)
        star(g, w * rand(), h * rand(), h * (0.002 + rand() ** 5 * 0.09), i % 4 ? cream : accent, i % 2 ? 4 : 5)
      g.restore()
    }
    if (!plain) {
      const red = id === 'apocalypse'
      const ink =
        id === 'estrellas'
          ? '#392622'
          : id === 'color-show'
            ? '#144d98'
            : wood
              ? '#aaa097'
              : id === 'traca'
                ? '#7ecd35'
                : id === 'storm'
                  ? '#235492'
                  : red
                    ? '#18111a'
                    : accent
      const edge = wood ? '#ccb7a4' : cream
      const long = aspect > 4
      const name =
        p.kind === 'chain'
          ? id === 'traca-corta'
            ? 'Traca valenciana 10'
            : 'Traca valenciana'
          : id === 'estrellas'
            ? 'Bengalas de estrellas'
            : words
      if (wood && face === 'spine') {
        title(g, w * 0.328, h * 0.498, w * 0.606, h * 0.56, '10 Cartuchos', '#ef3024', '#2c100f')
        title(g, w * 0.814, h * 0.49, w * 0.31, h * 0.624, 'Nitro', '#ab9b88', '#ded2bd', true)
      } else if (p.kind === 'spinner' && !side) {
        specials(g, w, h, id)
      } else if (id === 'roncador' && !side) {
        title(g, w * 0.49, h * 0.415, w * 0.76, h * 0.21, name, '#f66022', cream)
        title(g, w * 0.49, h * 0.673, w * 0.8, h * 0.21, name, '#ffca19', cream)
      } else if (id === 'trueno-rojo' && !side) {
        title(g, w * 0.49, h * 0.34, w * 0.65, h * 0.22, 'Flash', black, cream)
        title(g, w * 0.49, h * 0.619, w * 0.55, h * 0.22, 'Rojo', black, cream)
      } else {
        title(
          g,
          w * 0.5,
          h * (side ? 0.5 : wood ? 0.396 : 0.456),
          w * (side ? 0.67 : wood ? 0.924 : long ? 0.71 : 0.823),
          h * (side ? 0.54 : wood ? 0.532 : long ? 0.41 : 0.359),
          name,
          ink,
          edge,
          wood,
        )
      }
      if (!side && !wood) {
        band(g, w * 0.819, h * 0.088, w * 0.24, h * 0.055, code, cream)
        band(g, w * 0.189, h * 0.086, w * 0.25, h * 0.04, 'A F T E R F L A R E', cream)
      }
    }
  }
  // Paper fibres, dry ink and rubbed-off areas are deterministic per face.
  for (let i = 0; i < Math.floor(w * h * 0.008); i++) {
    const x = rand() * w,
      y = rand() * h
    g.fillStyle = i % 3 ? '#f3dbb3' : '#36221a'
    g.globalAlpha = (0.11 + 0.54 * Math.exp(-0.056 * Math.min(x, y, h - y, w - x))) * rand()
    g.fillRect(x, y, 0.4 + rand() * 2, 0.31 + rand() * 2.84)
  }
  g.globalAlpha = 0.36
  g.strokeStyle = '#c69168'
  g.lineWidth = 2
  g.strokeRect(0, 0, w, h)
  const map = new CanvasTexture(canvas)
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 8
  return map
}

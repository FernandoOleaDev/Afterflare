import { CanvasTexture, Color, SRGBColorSpace } from 'three'

export type Pen = CanvasRenderingContext2D
export type Rand = () => number
type Ink = string | CanvasGradient
export const black = '#171422'
export const cream = '#fff6db'
export const gold = '#ffcb53'
const tau = Math.PI * 2

export function sheet(w: number, h = w) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const p = c.getContext('2d')!
  p.scale(w / 1000, h / 1000)
  return p
}

export function print(p: Pen) {
  const texture = new CanvasTexture(p.canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

export function seed(id: string) {
  let n = 17
  for (const letter of id) n = Math.imul(n ^ letter.charCodeAt(0), 16777619)
  return () => {
    n = (Math.imul(n, 1664525) + 1013904223) | 0
    return (n >>> 0) / 4294967296
  }
}

export function mix(a: string, b: string, ratio: number) {
  return '#' + new Color(a).lerp(new Color(b), ratio).getHexString()
}

export function rect(p: Pen, c: Ink, x = 0, y = 0, w = 1000, h = 1000) {
  p.fillStyle = c
  p.fillRect(x, y, w, h)
}

export function poly(p: Pen, c: Ink, ...points: number[]) {
  p.fillStyle = c
  p.beginPath()
  for (let i = 0; i < points.length; i += 2) p.lineTo(points[i], points[i + 1])
  p.closePath()
  p.fill()
}

export function oval(p: Pen, c: Ink, x: number, y: number, r: number, h = r, angle = 0) {
  p.fillStyle = c
  p.beginPath()
  p.ellipse(x, y, r, h, angle, 0, tau)
  p.fill()
}

export function gradient(p: Pen, colors: string[], y = 0, end = 1000, x = 0) {
  const g = p.createLinearGradient(0, y, x, end)
  colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c))
  return g
}

// Lettering is fit to the printed plate, independently of the installed font.
// Border colours are ordered from outside to inside.
export function word(
  p: Pen,
  name: string,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: Ink,
  borders: string[] = [],
  angle = 0,
  style = '900 160px "Arial Black", Arial, sans-serif',
  slant = 0,
) {
  p.save()
  p.translate(x, y)
  p.rotate(angle)
  p.font = style
  p.textAlign = 'center'
  p.lineJoin = 'round'
  const metrics = p.measureText(name)
  const height = metrics.actualBoundingBoxAscent || 116
  p.transform(w / Math.max(1, metrics.width), 0, (-slant * h) / height, h / height, 0, 0)
  borders.forEach((ink, i) => {
    p.strokeStyle = ink
    p.lineWidth = 11 * (borders.length - i)
    p.strokeText(name, 0, height * 0.5)
  })
  p.fillStyle = fill
  p.fillText(name, 0, height * 0.5)
  p.restore()
}

export const slab = 'bold 160px Georgia, serif'
export const script = 'italic bold 160px Georgia, serif'
export const narrow = 'bold 160px "Arial Narrow", Arial, sans-serif'

export function sparks(p: Pen, rand: Rand, x: number, y: number, r: number, c: string, count = 61) {
  p.save()
  p.translate(x, y)
  p.globalCompositeOperation = 'screen'
  const g = p.createRadialGradient(0, 0, 0, 0, 0, r * 0.56)
  g.addColorStop(0, '#fff')
  g.addColorStop(0.23, c)
  g.addColorStop(1, '#000')
  rect(p, g, -r, -r, r * 2, r * 2)
  for (let i = 0; i < count; i++) {
    p.rotate(rand() * tau)
    const length = r * (0.3 + 0.74 * rand()),
      w = r * (0.001 + rand() * 0.014)
    poly(p, i % 4 ? c : cream, 0, 0, length, -w, length, w)
    oval(p, cream, length, 0, 2 * w)
  }
  p.restore()
}

export function bolt(p: Pen, rand: Rand, x: number, y: number, length: number, angle: number) {
  p.save()
  p.translate(x, y)
  p.rotate(angle)
  p.shadowColor = '#69bcff'
  p.shadowBlur = 6
  p.lineJoin = 'round'
  p.beginPath()
  p.moveTo(0, 0)
  let a = 0
  for (let i = 1; i <= 29; i++) {
    a += (rand() - 0.49) * 18
    const v = (i * length) / 29
    p.lineTo(a, v)
    if (i % 7 === 2) {
      p.lineTo(a + 18, v + 14)
      p.lineTo(a + 20, v + 27)
      p.lineTo(a + 42, v + 50)
      p.moveTo(a, v)
    }
  }
  for (const [w, c] of [
    [6, '#72b7ff'],
    [2, '#eeffff'],
  ] as const) {
    p.lineWidth = w
    p.strokeStyle = c
    p.stroke()
  }
  p.restore()
}

export function palm(p: Pen, x: number, y: number, k: number, tilt: number, c: string) {
  p.save()
  p.translate(x, y)
  p.scale(k, k)
  p.rotate(tilt)
  poly(p, c, -10, 0, 10, 0, 42, 165, 102, 360, 61, 360, 20, 163)
  for (let j = 0; j < 9; j++) {
    p.save()
    p.rotate(j * 0.698)
    p.scale(j % 2 ? 0.72 : 1, 1)
    poly(p, c, 0, 0, 64, -39, 117, -34, 163, -3, 112, -25, 63, -29)
    for (let i = 1; i < 23; i++) {
      const n = i / 24,
        a = n * 156,
        b = 121 * (n * n - n),
        width = 26 * Math.sin(n * Math.PI)
      poly(p, c, a, b, a + 11, b - 3, a + 22, b + width + 4, a + 8, b + width * 0.52)
      poly(p, c, a, b, a + 9, b, a + 17, b - width, a + 3, b - 9)
    }
    p.restore()
  }
  p.restore()
}

// Registration strip, offset overprint and interrupted ink on the reverse.
// The game uses an original imprint, without certification or instruction copy.
export function reverse(p: Pen, label: string, dark = true) {
  const c = dark ? cream : black
  p.save()
  p.translate(111, 500)
  p.rotate(-Math.PI / 2)
  p.globalAlpha = 0.78
  word(p, label.toUpperCase(), 0, -46, 375, 23, c)
  word(p, 'A F T E R F L A R E    •    E D I C I Ó N   D I G I T A L', 0, 3, 595, 18, c)
  for (let j = 0; j < 4; j++) rect(p, c, -318, 31 + j * 6, 636 - (j % 2) * 111, 1.3)
  for (let j = 0; j < 4; j++) rect(p, ['#e43240', '#f2c221', '#1589a4', '#312b30'][j], 334, -31 + j * 14, 18, 14)
  p.restore()
}

export function tooth(p: Pen, rand: Rand, detailed: boolean) {
  p.save()
  for (let i = 0; i < (detailed ? 5100 : 880); i++) {
    const x = rand() * 1000,
      y = rand() * 1000
    const edge = Math.max(0, 1 - Math.min(y, 1000 - y) * 0.06)
    p.globalAlpha = (0.16 + 0.63 * edge) * rand()
    rect(p, i % 3 ? '#ffeecc' : '#271d1a', x, y, 0.45 + 1.4 * rand(), 0.6 + rand() * 2.2)
  }
  for (let i = 0; i < (detailed ? 78 : 13); i++) {
    const x = rand() * 1000,
      y = rand() * 1000
    p.globalAlpha = 0.03 + rand() * 0.1
    p.strokeStyle = i % 4 ? cream : '#30132b'
    p.lineWidth = 0.25 + rand()
    p.beginPath()
    p.moveTo(x, y)
    p.quadraticCurveTo(x + rand() * 6, y + rand() * 25, x + (rand() - 0.5) * 35, y + rand() * 84)
    p.stroke()
  }
  p.restore()
}

// Erode the painted rock strata, without disturbing type or the label edge.
// Red/green in the noise field displace contours, blue modulates pigmentation.
export function weatherRock(g: Pen, rand: Rand, top: number, bottom: number, relief: number) {
  const { width, height } = g.canvas
  const y = Math.floor(height * top),
    h = Math.ceil(height * bottom) - y
  const grain = sheet(128)
  const tint = grain.createImageData(128, 128)
  for (let i = 0; i < tint.data.length; i++) tint.data[i] = i % 4 === 3 ? 255 : rand() * 255
  grain.putImageData(tint, 0, 0)
  const field = sheet(width, h)
  const pattern = field.createPattern(grain.canvas, 'repeat')!
  for (const [scale, amount] of [
    [22, 1],
    [57, 0.41],
    [114, 0.31],
    [275, 0.24],
    [720, 0.17],
  ]) {
    field.globalAlpha = amount
    pattern.setTransform(new DOMMatrix().scale(1000 / scale, 1650 / scale))
    field.fillStyle = pattern
    field.fillRect(0, 0, 1000, 1000)
  }
  const noise = field.getImageData(0, 0, width, h).data
  const source = g.getImageData(0, y, width, h).data
  const result = g.createImageData(width, h)
  const dx = (relief * width) / 1000,
    dy = (relief * height) / 1000
  for (let row = 0; row < h; row++) {
    const shade = 0.0028 * Math.min(1, (row * 6) / h, ((h - row) * 9) / h)
    for (let col = 0, i = row * width * 4; col < width; col++, i += 4) {
      const px = Math.max(0, Math.min(width - 1, col + Math.round((noise[i] - 127) * dx)))
      const py = Math.max(0, Math.min(h - 1, row + Math.round((noise[i + 1] - 127) * dy)))
      const j = (py * width + px) * 4
      const value = 1 + (noise[i + 2] - 127) * shade
      for (let k = 0; k < 3; k++) result.data[i + k] = source[j + k] * value
      result.data[i + 3] = 255
    }
  }
  g.putImageData(result, 0, y)
}

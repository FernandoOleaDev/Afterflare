import { CanvasTexture, Color, SRGBColorSpace } from 'three'
import type { Product } from '../catalog'

type Pen = CanvasRenderingContext2D
const ink = '#100d22'
const foil = '#ffde78'
const tau = Math.PI * 2

function paper(width = 768, height = width) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const pen = canvas.getContext('2d')!
  pen.scale(width / 1000, height / 1000)
  return pen
}

function print(pen: Pen) {
  const map = new CanvasTexture(pen.canvas)
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 4
  return map
}

// Vary the printed sparks, but keep the exact same artwork in the selector and in the world.
function seed(id: string) {
  let n = 17
  for (const letter of id) n = Math.imul(n ^ letter.charCodeAt(0), 16777619)
  return () => {
    n = (Math.imul(n, 1664525) + 1013904223) | 0
    return (n >>> 0) / 4294967296
  }
}

function mix(a: string, b: string, ratio: number) {
  return '#' + new Color(a).lerp(new Color(b), ratio).getHexString()
}

export function accent(product: Product) {
  const { h, s } = new Color(product.wrap).getHSL({ h: 0, s: 0, l: 0 })
  return s < 0.1 ? '#ff4f32' : h < 0.19 && h > 0.045 ? '#ff3941' : h > 0.5 && h < 0.8 ? '#4bf4ff' : '#ffcc31'
}

function polygon(pen: Pen, color: string, pts: number[]) {
  pen.fillStyle = color
  pen.beginPath()
  for (let i = 0; i < pts.length; i += 2) pen.lineTo(pts[i]!, pts[i + 1]!)
  pen.closePath()
  pen.fill()
}

function spray(pen: Pen, x: number, y: number, r: number, color: string, random: () => number) {
  pen.save()
  pen.translate(x, y)
  pen.globalCompositeOperation = 'screen'
  const halo = pen.createRadialGradient(0, 0, 0, 0, 0, r)
  halo.addColorStop(0, '#fff')
  halo.addColorStop(0.13, color)
  halo.addColorStop(1, '#000')
  pen.fillStyle = halo
  pen.fillRect(-r, -r, 2 * r, 2 * r)
  for (let i = 0; i < 50; i++) {
    pen.rotate(random() * tau)
    const length = r * (0.25 + random())
    const width = r * (0.005 + 0.023 * random())
    polygon(pen, i % 4 ? color : '#fff', [0, 0, length, -width, length, width])
    pen.fillStyle = '#fff'
    pen.beginPath()
    pen.arc(length, 0, width * 1.3, 0, tau)
    pen.fill()
  }
  pen.restore()
}

// Fit each word to its own bounding box before drawing the offset shadow, key line and foil.
function title(pen: Pen, text: string, x: number, y: number, w: number, h: number, angle: number, color: string) {
  pen.save()
  pen.translate(x, y)
  pen.rotate(angle)
  pen.font = '900 160px "Arial Black", "Arial", sans-serif'
  pen.textAlign = 'center'
  pen.lineJoin = 'round'
  const name = text.toUpperCase()
  const metrics = pen.measureText(name)
  const height = metrics.actualBoundingBoxAscent || 116
  pen.transform(w / metrics.width, 0, (-0.13 * h) / height, h / height, 0, 0)
  const chrome = pen.createLinearGradient(0, -height / 2, 0, height / 2)
  chrome.addColorStop(0, '#fffef9')
  chrome.addColorStop(0.46, '#fff8cb')
  chrome.addColorStop(0.49, color)
  chrome.addColorStop(1, mix(color, '#ffe894', 0.4))
  pen.strokeStyle = ink
  pen.lineWidth = 34
  pen.strokeText(name, 0, height / 2 + 11)
  pen.strokeStyle = '#fff'
  pen.lineWidth = 19
  pen.strokeText(name, 0, height / 2)
  pen.strokeStyle = ink
  pen.lineWidth = 13
  pen.strokeText(name, 0, height / 2)
  pen.fillStyle = chrome
  pen.fillText(name, 0, height / 2)
  pen.restore()
}

export function wrapper(product: Product, detailed = false) {
  const { kind, id, label, wrap } = product
  const random = seed(id)
  const color = accent(product)
  const cone = kind === 'fountain'
  const box = kind === 'cake' || kind === 'chain'
  const pen = detailed ? paper(1280, box ? 960 : 1280) : paper(768, box ? 576 : 768)
  const bg = pen.createLinearGradient(0, 20, 250, 950)
  bg.addColorStop(0, mix(wrap, '#fff', 0.13))
  bg.addColorStop(0.3, wrap)
  bg.addColorStop(0.68, mix(wrap, ink, 0.72))
  bg.addColorStop(1, wrap)
  pen.fillStyle = bg
  pen.fillRect(0, 0, 1000, 1000)

  const centerY = cone ? 322 : 530
  pen.save()
  pen.translate(500, centerY)
  for (let i = 0; i < 29; i++) {
    pen.rotate(tau / 29)
    pen.globalAlpha = 0.08 + random() * 0.37
    polygon(pen, i % 3 ? ink : color, [0, 0, -96, 950, 56, 950])
  }
  pen.restore()
  // Offset diagonal slashes wrap around the sides of each carton.
  for (const offset of [-189, 611]) {
    polygon(pen, ink, [offset, 1000, offset + 330, 0, offset + 463, 0, offset + 180, 1000])
    polygon(pen, color, [offset + 2, 1000, offset + 334, 0, offset + 364, 0, offset + 43, 1000])
    polygon(pen, '#fff', [offset + 54, 1000, offset + 380, 0, offset + 389, 0, offset + 66, 1000])
  }
  if (kind === 'smoke') {
    for (let i = 0; i < 28; i++) {
      const x = 340 + random() * 300
      const y = 110 + random() * 750
      const r = 30 + random() * 100
      const puff = pen.createRadialGradient(x, y, 0, x, y, r)
      puff.addColorStop(0, i % 2 ? wrap : product.colors[0] || color)
      puff.addColorStop(1, 'transparent')
      pen.fillStyle = puff
      pen.fillRect(x - r, y - r, r * 2, r * 2)
    }
  } else {
    spray(pen, box ? 175 : 632, box ? 300 : 732, box ? 346 : 184, color, random)
    spray(pen, box ? 814 : 390, 288, box ? 310 : 143, product.colors[0] || foil, random)
    if (cone) spray(pen, 500, 377, 205, foil, random)
  }
  for (let i = 0; i < 137; i++) {
    const x = 1000 * random()
    const y = 1000 * random()
    const r = 3 + random() * 16
    polygon(pen, i % 3 ? '#fff' : foil, [x, y - r, x + r * 0.3, y, x, y + r, x - r * 0.3, y])
  }
  for (const edge of [0, 958]) {
    pen.fillStyle = ink
    pen.fillRect(0, edge, 1000, 42)
    pen.fillStyle = color
    pen.fillRect(0, edge + 8, 1000, 26)
    pen.fillStyle = foil
    pen.fillRect(0, edge + 24, 1000, 4)
  }
  if (box || cone || kind === 'smoke') {
    const lines = label.trim().split(/\s+/)
    const height = box
      ? lines.length > 1
        ? 219
        : 335
      : lines.length > 1
        ? 128
        : Math.min(181, 1420 / label.length)
    const size = box ? 774 : 288
    const base = cone ? 680 : 523
    const step = height * 1.24
    lines.forEach((word, i) => {
      const y = base + (i - (lines.length - 1) / 2) * step
      title(pen, word, 500, y, size, height, box ? -0.114 : -0.055, i % 2 ? foil : color)
    })
  } else {
    const long = label.length >= 8
    title(pen, label, 502, 499, long ? 788 : 734, long ? 139 : 176, -Math.PI / 2, color)
  }
  if (detailed) {
    // Offset ink texture and flecks of exposed stock. Keep the centre of
    // the label intact for recognition from the street.
    pen.save()
    if (!box) {
      pen.translate(305, 500)
      pen.rotate(-Math.PI / 2)
      pen.fillStyle = ink
      pen.globalAlpha = 0.76
      pen.fillRect(-191, -12, 382, 24)
      pen.globalAlpha = 0.85
      pen.fillStyle = '#eee4ce'
      pen.font = '700 14px Arial,sans-serif'
      pen.textAlign = 'center'
      pen.fillText('A F T E R F L A R E    •    ' + product.label.toUpperCase(), 0, 5, 346)
      pen.resetTransform()
      pen.scale(pen.canvas.width / 1000, pen.canvas.height / 1000)
    }
    for (let i = 0; i < 6300; i++) {
      const x = random() * 1000,
        y = random() * 1000
      const end = Math.min(1, Math.min(y, 1000 - y) * 0.065)
      pen.globalAlpha = (0.16 + 0.75 * (1 - end)) * (0.15 + 0.81 * random())
      pen.fillStyle = i % 4 ? '#ffe9c9' : '#342218'
      pen.fillRect(x, y, 0.21 + random() * 1.75, 0.28 + random() * (2.45 - end))
    }
    // Shallow burnishing lines caused by bending the paper.
    for (let j = 0; j < 57; j++) {
      const x = random() * 1000,
        y = random() * 1000
      const d = (random() - 0.5) * 67,
        h = random() * 55
      pen.globalAlpha = random() * 0.18
      pen.strokeStyle = j % 3 ? '#fff5ed' : '#392015'
      pen.lineWidth = 0.2 + random() * 1.3
      pen.beginPath()
      pen.moveTo(x, y)
      pen.quadraticCurveTo(x + d * 0.48, y + h * 0.52, x + d, y + h)
      pen.stroke()
    }
    pen.restore()
  }
  return print(pen)
}

export function wingPrint(product: Product) {
  const pen = paper(384, 384)
  const color = accent(product)
  pen.fillStyle = ink
  pen.fillRect(0, 0, 1000, 1000)
  polygon(pen, product.wrap, [0, 412, 918, 0, 806, 324, 961, 691, 554, 931, 0, 645])
  polygon(pen, color, [0, 470, 901, 0, 567, 333, 948, 176, 800, 303])
  polygon(pen, color, [0, 565, 977, 650, 774, 735, 879, 974])
  polygon(pen, '#fff', [0, 474, 738, 320, 922, 385, 434, 386])
  for (let i = 0; i < 5; i++) {
    pen.fillStyle = i % 2 ? ink : '#fff'
    pen.beginPath()
    pen.arc(643, 511, 155 - 33 * i, 0, tau)
    pen.fill()
  }
  return print(pen)
}

import * as T from 'three'

const V = T.Vector3,
  C = T.Color
type Vec = T.Vector3
const tau = Math.PI * 2
const up = new V(0, 1, 0)
const right = new V(1, 0, 0)
const radial = (a: number) => new V(Math.cos(a), 0, Math.sin(a))
const variation = (c: T.Color, k: number) => c.clone().multiplyScalar(k)

export const treeBeds = [
  { x: -7.55, palms: [-42, -14, 16, 44], oranges: [-28, 1, 30] },
  { x: 7.55, palms: [-27, 3, 33], oranges: [-42, -12, 18] },
]

// One static buffer per surface. Positions, normals and occlusion stay in world space.
class Surface {
  xyz: number[] = []
  rgb: number[] = []
  normals: number[] = []
  uv: number[] = []
  index: number[] = []
  vertex(p: Vec, n: Vec, c: T.Color, u = 0, v = 0) {
    this.xyz.push(p.x, p.y, p.z)
    this.normals.push(n.x, n.y, n.z)
    this.rgb.push(c.r, c.g, c.b)
    this.uv.push(u, v)
    return this.xyz.length / 3 - 1
  }
  quad(a: number, b: number, c: number, d: number) {
    this.index.push(a, b, d, b, c, d)
  }
  triangle(a: Vec, b: Vec, c: Vec, tint: T.Color) {
    const normal = new V().crossVectors(b.clone().sub(a), c.clone().sub(a)).normalize()
    this.index.push(
      this.vertex(a, normal, tint, 0, 0),
      this.vertex(b, normal, tint, 0.35, 0.48),
      this.vertex(c, normal, tint, 0.25, 1),
    )
  }
  // Trajectory is piecewise linear; each point carries a radius.
  branch(centers: Vec[], radii: number[], tint: T.Color, sides: number, barkScale = 1) {
    const tangent = new V().subVectors(centers[1], centers[0]).normalize()
    const cross = new V().crossVectors(tangent, Math.abs(tangent.y) > 0.85 ? right : up).normalize()
    let v = 0
    for (let i = 0; i < centers.length; i++) {
      const p = centers[i]
      if (i > 0) v += p.distanceTo(centers[i - 1]) / barkScale
      const axis = new V()
        .subVectors(centers[Math.min(i + 1, centers.length - 1)], centers[Math.max(i - 1, 0)])
        .normalize()
      const other = new V().crossVectors(axis, cross).normalize()
      cross.crossVectors(other, axis).normalize()
      const shade = variation(tint, i === 0 ? 0.68 : i === centers.length - 1 ? 0.82 : 1)
      for (let j = 0; j <= sides; j++) {
        const a = (tau * j) / sides
        const norm = cross.clone().multiplyScalar(Math.cos(a)).addScaledVector(other, Math.sin(a))
        const vertex = this.vertex(p.clone().addScaledVector(norm, radii[i]), norm, shade, j / sides, v)
        if (i > 0 && j > 0) this.quad(vertex - sides - 2, vertex - sides - 1, vertex, vertex - 1)
      }
    }
  }
  add(group: T.Group, name: string, map: T.Texture, cutout = false) {
    const g = new T.BufferGeometry()
    for (const [key, values] of Object.entries({
      position: this.xyz,
      normal: this.normals,
      color: this.rgb,
      uv: this.uv,
    }))
      g.setAttribute(key, new T.Float32BufferAttribute(values, key === 'uv' ? 2 : 3))
    g.setIndex(this.index)
    if (cutout) map.wrapS = map.wrapT = T.ClampToEdgeWrapping
    const material = new T.MeshLambertMaterial({
      vertexColors: true,
      map,
      side: T.DoubleSide,
      alphaTest: cutout ? 0.39 : 0,
    })
    const mesh = new T.Mesh(g, material)
    mesh.name = name
    mesh.castShadow = mesh.receiveShadow = true
    group.add(mesh)
  }
}

function paint(w: number, h: number, draw: (pen: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  draw(canvas.getContext('2d')!)
  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.anisotropy = 4
  return tex
}

type Rand = (min?: number, max?: number) => number
function grey(light: number) {
  return 'hsl(47 8% ' + light + '%)'
}

// Paint the individual leaves and their veins into a small reusable opacity mask.
// UV coordinates follow the curved, folding sections of each frond.
function feather(rand: Rand) {
  return paint(512, 1024, (ctx) => {
    ctx.fillStyle = '#ffed94'
    ctx.beginPath()
    ctx.moveTo(244, 1024)
    ctx.lineTo(256, 0)
    ctx.lineTo(268, 1024)
    ctx.fill()
    for (const side of [-1, 1]) {
      for (let i = 0; i < 76; i++) {
        const t = (i + rand(-0.21, 0.21)) / 76
        const y = 935 - t * 881
        const length = rand(0.76, 1.05) * Math.pow(Math.sin(Math.PI * (0.03 + 0.965 * t)), 0.55)
        const width = length * side * 233
        const endX = 256 + width
        const endY = Math.max(2, y - rand(69, 143) * length * (0.6 + t))
        const middleX = 256 + width * 0.52
        const middleY = (endY + y) / 2 + rand(-26, 18)
        const half = rand(7, 18) * (0.42 + 0.64 * length)
        const l = rand(52, 87)
        const gradient = ctx.createLinearGradient(256, y, endX, endY)
        gradient.addColorStop(0, grey(l * 0.78))
        gradient.addColorStop(0.6, grey(l))
        gradient.addColorStop(1, grey(l + 9))
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.moveTo(256, y - 3)
        ctx.quadraticCurveTo(middleX, middleY - half, endX, endY)
        ctx.quadraticCurveTo(middleX, middleY + half, 256, y + 4)
        ctx.fill()
        ctx.strokeStyle = grey(l + 15)
        ctx.lineWidth = 1.6
        ctx.beginPath()
        ctx.moveTo(256, y)
        ctx.quadraticCurveTo(middleX, middleY, endX, endY)
        ctx.stroke()
      }
    }
  })
}
function orangeSprig(rand: Rand) {
  return paint(512, 512, (ctx) => {
    ctx.lineWidth = 3
    ctx.strokeStyle = '#d5bc8e'
    for (let row = 0; row < 5; row++) {
      const offset = (row - 2) * 92
      const x = 256 + offset
      const y = 69 + Math.abs(offset) * 0.62 + rand(-15, 22)
      ctx.beginPath()
      ctx.moveTo(255, 482)
      ctx.quadraticCurveTo(249 + offset * 0.84, 305, x, y)
      ctx.stroke()
      for (let i = 1; i < 13; i++) {
        const t = i / 13
        const baseX = 256 + offset * (1.68 * t - 0.68 * t * t)
        const baseY = 482 + (y - 482) * t
        const a = offset * 0.002 + (i % 2 === 0 ? 1 : -1) * rand(0.55, 1.65)
        const scale = rand(0.74, 1.31)
        const l = rand(56, 86)
        ctx.save()
        ctx.translate(baseX, baseY)
        ctx.rotate(a)
        ctx.scale(scale, scale)
        const grad = ctx.createLinearGradient(-18, 1, 17, -4)
        grad.addColorStop(0, grey(l * 0.75))
        grad.addColorStop(0.4, grey(l + 9))
        grad.addColorStop(0.58, grey(l - 11))
        grad.addColorStop(1, grey(l))
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.bezierCurveTo(-20, -14, -22, -48, 3, -78)
        ctx.bezierCurveTo(13, -63, 31, -31, 0, 0)
        ctx.fill()
        ctx.strokeStyle = grey(l + 14)
        ctx.lineWidth = 0.97
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.quadraticCurveTo(-1, -30, 3, -74)
        ctx.stroke()
        ctx.restore()
      }
    }
  })
}
function bark(rand: Rand, palm: boolean) {
  return paint(512, 512, (ctx) => {
    ctx.fillStyle = '#c9c4b9'
    ctx.fillRect(0, 0, 512, 512)
    for (let i = 0; i < 3100; i++) {
      const x = rand(0, 512),
        y = rand(0, 512)
      const width = rand(1, 7)
      ctx.fillStyle = grey(rand(38, 89))
      ctx.globalAlpha = rand(0.16, 0.57)
      ctx.fillRect(x, y, width, rand(6, 102))
    }
    ctx.globalAlpha = 1
    if (palm) {
      for (let i = -1; i <= 12; i++) {
        const y = (512 * i) / 12
        for (let j = -1; j < 11; j++) {
          const x = (j + (i % 2) * 0.5) * 51.2
          const shade = ctx.createLinearGradient(x, y - 20, x, y + 18)
          shade.addColorStop(0, grey(rand(73, 95)))
          shade.addColorStop(0.72, grey(rand(52, 78)))
          shade.addColorStop(1, grey(24))
          ctx.fillStyle = shade
          ctx.beginPath()
          ctx.moveTo(x - 3, y)
          ctx.lineTo(x + 12, y - 19)
          ctx.lineTo(x + 43, y - 17)
          ctx.lineTo(x + 54, y - 2)
          ctx.lineTo(x + 29, y + 26)
          ctx.lineTo(x + 20, y + 23)
          ctx.fill()
        }
      }
    }
    for (let i = 0; i < 21000; i++) {
      ctx.fillStyle = grey(rand(10, 99))
      ctx.globalAlpha = rand(0.1, 0.6)
      ctx.fillRect(rand(0, 512), rand(0, 512), rand(1, 3), rand(1, 6))
    }
  })
}

export function makeGarden(scene: T.Scene): void {
  const group = new T.Group()
  group.name = 'Palmeras, naranjos y alcorques'
  scene.add(group)
  let seed = 94201
  const rand: Rand = (min = 0, max = 1) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return min + ((max - min) * seed) / 4294967296
  }
  const palms = new Surface(),
    leaflets = new Surface(),
    wood = new Surface(),
    foliage = new Surface(),
    grass = new Surface()
  const fruit: Vec[] = []
  const foliageColors = [0x476036, 0x597b36, 0x74953f, 0x90a24f, 0x425f2a, 0x6b8d3c, 0x506931].map((v) => new C(v))
  const leafColor = () => foliageColors[Math.floor(rand(0, foliageColors.length))]
  const fruitwood = new C(0x776451)
  function palm(base: Vec) {
    const h = rand(6.7, 7.8)
    const root = rand(0.157, 0.195)
    const tilt = radial(rand(0, tau)).multiplyScalar(rand(0.14, 0.41))
    const path: Vec[] = [],
      radii: number[] = []
    for (let i = 0; i <= 37; i++) {
      const t = i / 37
      path.push(
        base
          .clone()
          .addScaledVector(up, h * t)
          .addScaledVector(tilt, t * t),
      )
      radii.push(root * (1 + 0.79 * Math.exp(-32 * t) + 0.64 * t ** 19) * rand(0.97, 1.035))
    }
    const crown = path[37]
    palms.branch(path, radii, new C(0xb69b77), 15, 1.05)
    // Cut leaf bases wrapping around the crown in a spiral.
    for (let i = 0; i < 78; i++) {
      const u = i / 78
      const axis = radial(i * 2.39996)
      const lateral = new V(-axis.z, 0, axis.x)
      const start = crown
        .clone()
        .addScaledVector(axis, 0.2)
        .addScaledVector(up, u * 0.54 - 0.53)
      const left = start.clone().addScaledVector(lateral, -0.087)
      const right = start.clone().addScaledVector(lateral, 0.087)
      const tip = start.clone().addScaledVector(axis, rand(0.09, 0.23)).addScaledVector(up, rand(-0.035, 0.13))
      const top = start.clone().addScaledVector(up, 0.17)
      const tint = new C(0xa87239).multiplyScalar(rand(0.55, 1.06))
      palms.triangle(tip, left, right, variation(tint, 0.52))
      palms.triangle(top, left, tip, tint)
      palms.triangle(top, tip, right, variation(tint, 0.78))
    }
    // Pruning scars interrupt the outline and texture repeat at eye level.
    for (let i = 0; i < 530; i++) {
      const t = (i + 1) / 586
      const step = t * 37
      const index = Math.floor(step)
      const point = path[index].clone().lerp(path[index + 1], step - index)
      const radius = T.MathUtils.lerp(radii[index], radii[index + 1], step - index)
      const a = i * 2.39996 + h + 0.13 * Math.sin(i * 3.712)
      const direction = radial(a)
      const lateral = new V(-direction.z, 0, direction.x)
      const p = point.addScaledVector(direction, radius - 0.022)
      const l = p
        .clone()
        .addScaledVector(lateral, -0.068)
        .addScaledVector(up, 0.031 * Math.sin(i * 2.101))
      const r = p
        .clone()
        .addScaledVector(lateral, 0.068)
        .addScaledVector(up, 0.036 * Math.cos(i * 1.641))
      const tip = p
        .clone()
        .addScaledVector(direction, 0.029 + 0.009 * Math.sin(i * 17))
        .addScaledVector(up, 0.021)
      const top = p.clone().addScaledVector(up, 0.126 + 0.037 * Math.sin(i * 2.713))
      const tint = new C(0x9e886e).multiplyScalar(0.97 + 0.27 * Math.sin(i * 21))
      palms.triangle(tip, l, r, variation(tint, 0.78))
      palms.triangle(top, l, tip, tint)
      palms.triangle(top, tip, r, variation(tint, 0.86))
    }
    const rotation = rand(0, tau)
    const extent = rand(0.9, 1.09)
    for (let i = 0; i < 36; i++) {
      const t = (i + rand(0, 0.8)) / 36
      const angle = rotation + i * 2.39996
      const radialAxis = radial(angle)
      const side = new V(-radialAxis.z, 0, radialAxis.x)
      const startPitch = 0.12 + 1.43 * t + rand(-0.17, 0.18)
      const curve = 1.72 - 0.92 * t + rand(-0.22, 0.26)
      const lean = rand(-0.13, 0.14)
      const roll = rand(-0.74, 0.74)
      const length = rand(2.84, 3.54) * extent * (1 - Math.max(0, 0.24 - t) * 1.78)
      const position = crown.clone().addScaledVector(up, t * 0.16 - 0.045)
      const color = new C(t < 0.09 ? 0xae9747 : t < 0.63 ? 0x62802b : 0x9ca645).multiplyScalar(rand(0.77, 1.19))
      const width = rand(0.37, 0.53)
      for (let j = 0; j <= 13; j++) {
        const u = j / 13
        const pitch = startPitch - curve * u
        const tangent = radialAxis
          .clone()
          .multiplyScalar(Math.cos(pitch))
          .addScaledVector(up, Math.sin(pitch))
          .addScaledVector(side, lean * u)
          .normalize()
        if (j > 0) position.addScaledVector(tangent, length / 13)
        const across = side.clone().applyAxisAngle(tangent, roll * u)
        const normal = new V().crossVectors(across, tangent).normalize()
        const shade = variation(color, 0.5 + 0.61 * u)
        for (let k = -1; k <= 1; k++) {
          const p = position
            .clone()
            .addScaledVector(across, width * k)
            .addScaledVector(normal, -Math.abs(k) * (0.06 + 0.16 * u))
          const n = normal
            .clone()
            .addScaledVector(across, k * 0.58)
            .normalize()
          const idx = leaflets.vertex(p, n, shade, (k + 1) / 2, u)
          if (j > 0 && k > -1) leaflets.quad(idx - 4, idx - 3, idx, idx - 1)
        }
      }
    }
  }

  function orange(base: Vec) {
    const trunk = base
      .clone()
      .addScaledVector(up, rand(1.46, 1.74))
      .addScaledVector(radial(rand(0, tau)), 0.11)
    const bend = base.clone().lerp(trunk, 0.43).addScaledVector(right, rand(-0.07, 0.07))
    wood.branch(
      [base, base.clone().lerp(bend, 0.25), bend, trunk],
      [0.215, 0.145, 0.116, 0.107],
      fruitwood,
      13,
      0.81,
    )
    const center = trunk.clone().addScaledVector(up, 1.53)
    const r = rand(1.39, 1.7)
    const phase = rand(0, tau)
    for (let i = 0; i < 8; i++) {
      const direction = radial(phase + (i * tau) / 8 + rand(-0.17, 0.17))
      const main = trunk
        .clone()
        .addScaledVector(direction, r * rand(0.27, 0.57))
        .addScaledVector(up, rand(0.61, 1.13))
      const split = trunk
        .clone()
        .lerp(main, 0.52)
        .addScaledVector(direction, rand(0.08, 0.27))
        .addScaledVector(radial(i * 5.2), 0.17)
      const fork = trunk
        .clone()
        .addScaledVector(up, -0.066 * (i % 3))
        .addScaledVector(direction, 0.038)
      wood.branch([fork, split, main], [0.072, 0.051, 0.035], fruitwood, 8, 0.69)
      for (let k = 0; k < 3; k++) {
        const a = phase + (i * tau) / 8 + rand(-0.36, 0.36)
        const level = [-0.61, 0.05, 0.79][k] + rand(-0.17, 0.16)
        const outward = radial(a)
        const end = center
          .clone()
          .addScaledVector(outward, r * rand(0.72, 0.93) * Math.sqrt(1 - level * level))
          .addScaledVector(up, level * 1.17)
        const joint = main
          .clone()
          .lerp(end, 0.7)
          .addScaledVector(radial(rand(0, tau)), 0.21)
        wood.branch([main, joint, end], [0.035, 0.023, 0.013], fruitwood, 6, 0.47)
        for (let j = 0; j < 4; j++) {
          const twig = end
            .clone()
            .addScaledVector(radial(rand(0, tau)), 0.32)
            .addScaledVector(up, rand(-0.21, 0.46))
          wood.branch([end, twig], [0.013, 0.003], fruitwood, 3, 0.37)
          if (rand() > 0.63) {
            const orange = twig.clone().addScaledVector(up, -0.11).addScaledVector(outward, 0.04)
            wood.branch([twig, orange], [0.003, 0.002], fruitwood, 3, 0.37)
            fruit.push(orange)
          }
          for (let m = 0; m < 11; m++) {
            const angle = rand(0, tau)
            const axis = radial(angle).addScaledVector(up, rand(-1.32, 1.2)).normalize()
            const pivot = twig.clone().addScaledVector(axis, rand(0.04, 0.31))
            const across = radial(angle + Math.PI / 2).applyAxisAngle(axis, rand(-1.3, 1.3))
            const normal = new V().crossVectors(across, axis).normalize()
            const facing = pivot.clone().sub(center).normalize()
            const n = normal.clone().multiplyScalar(0.45).addScaledVector(facing, 0.55).normalize()
            const size = rand(0.19, 0.35)
            const shade = 0.95 + 0.52 * facing.y + 0.25 * rand()
            const color = variation(leafColor(), shade)
            // Bent sprigs form overlapping leaf clusters, with a darker underside.
            for (let v = 0; v <= 2; v++)
              for (let u = 0; u <= 1; u++) {
                const p = pivot
                  .clone()
                  .addScaledVector(axis, (v - 1) * size)
                  .addScaledVector(across, (u * 2 - 1) * size)
                if (v === 2) p.y -= 0.11
                const idx = foliage.vertex(p, n, variation(color, 0.66 + 0.24 * v), u, v / 2)
                if (u && v) foliage.quad(idx - 3, idx - 2, idx, idx - 1)
              }
          }
        }
      }
    }
  }

  // Group the stone rims into one instanced draw. Foliage and soil stay above the pavement.
  const bedCount = treeBeds.reduce((n, row) => n + row.palms.length + row.oranges.length, 0)
  const beds = new T.InstancedMesh(
    new T.BoxGeometry(1, 1, 1),
    new T.MeshStandardMaterial({ roughness: 0.89 }),
    bedCount * 5,
  )
  let bedPart = 0
  function box(x: number, y: number, z: number, w: number, h: number, d: number, color: number) {
    beds.setMatrixAt(bedPart, new T.Matrix4().makeScale(w, h, d).setPosition(x, y, z))
    beds.setColorAt(bedPart++, new C(color))
  }
  function bed(x: number, z: number) {
    box(x, 0.15, z, 0.86, 0.019, 1.16, 0x503b27)
    for (const side of [-1, 1]) {
      box(x + side * 0.456, 0.176, z, 0.067, 0.08, 1.28, 0xe5dac6)
      box(x, 0.176, z + side * 0.605, 0.84, 0.08, 0.066, 0xf5ebd6)
    }
    for (let i = 0; i < 65; i++) {
      const a = rand(0, tau)
      const radialAxis = radial(a)
      const base = new V(x, 0.159, z).addScaledVector(radialAxis, rand(0.22, 0.38))
      const side = radial(a + 1.57)
      const tip = base
        .clone()
        .addScaledVector(up, rand(0.07, 0.22))
        .addScaledVector(radialAxis, rand(-0.034, 0.095))
      grass.triangle(
        base.clone().addScaledVector(side, -0.015),
        base.clone().addScaledVector(side, 0.015),
        tip,
        leafColor(),
      )
    }
    return new V(x, 0.15, z)
  }

  for (const row of treeBeds) {
    for (const z of row.palms) palm(bed(row.x, z))
    for (const z of row.oranges) orange(bed(row.x, z))
  }
  const palmBark = bark(rand, true),
    darkBark = bark(rand, false)
  beds.material.map = darkBark
  palms.add(group, 'Troncos y bases de las hojas', palmBark)
  wood.add(group, 'Ramas del naranjo', darkBark)
  leaflets.add(group, 'Palmas de dátil', feather(rand), true)
  foliage.add(group, 'Copa de naranjos', orangeSprig(rand), true)
  grass.add(group, 'Bordura', darkBark)
  beds.castShadow = beds.receiveShadow = true
  beds.name = 'Alcorques'
  group.add(beds)
  const oranges = new T.InstancedMesh(
    new T.IcosahedronGeometry(1, 1),
    new T.MeshStandardMaterial({ roughness: 0.63 }),
    fruit.length,
  )
  fruit.forEach((v, i) => {
    const r = rand(0.034, 0.051)
    oranges.setMatrixAt(i, new T.Matrix4().makeScale(r, r * 1.06, r).setPosition(v))
    oranges.setColorAt(i, new C(0xff820e).multiplyScalar(rand(0.6, 1.12)))
  })
  oranges.name = 'Naranjas'
  oranges.castShadow = oranges.receiveShadow = true
  group.add(oranges)

  // Folded, dry leaves settle near the kerb, under the tree they came from.
  // Leave the central launch area clear, including the close inspection view.
  const fallen = new Surface()
  const dyes = [0xeabb63, 0xcd8334, 0xa9a257, 0x80682b, 0xc0ad57].map((x) => new C(x))
  for (const row of treeBeds) {
    for (const z of row.oranges) {
      for (let i = 0; i < 163; i++) {
        const curb = i < 54
        const x = curb ? Math.sign(row.x) * (6.93 - rand() ** 2 * 0.72) : row.x + rand(-1.95, 1.99)
        const y = Math.abs(x) > 7 ? 0.143 : 0.003
        const middle = new V(x, y, z + rand(-1, 1) * rand(1.6, 4.7))
        if (Math.abs(Math.abs(x) - 7.136) < 0.194) continue
        const a = rand(0, tau),
          r = rand(0.024, 0.068)
        const tip = middle.clone().addScaledVector(radial(a), r).addScaledVector(up, rand(0.003, 0.018))
        const stalk = middle.clone().addScaledVector(radial(a), -r * 0.72)
        const edgeA = middle
          .clone()
          .addScaledVector(radial(a + 1.57), r * 0.39)
          .addScaledVector(up, 0.004)
        const edgeB = middle
          .clone()
          .addScaledVector(radial(a - 1.57), r * 0.38)
          .addScaledVector(up, 0.008)
        const dye = dyes[Math.floor(rand() * dyes.length)]
        fallen.triangle(stalk, edgeA, tip, dye)
        fallen.triangle(stalk, tip, edgeB, variation(dye, 0.79))
      }
    }
  }
  fallen.add(group, 'Hojas secas', palmBark)
}

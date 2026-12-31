import { cakeSeal } from './skyPrint'
import { crackerPack } from './crackerPack'
import * as T from 'three'
import { drums } from './drums'
import { createProduct } from '../products'
import type { Product } from '../catalog'
import { add, board, blister, carton, lid, slab, stringPack } from './packageParts'

const halfTurn = Math.PI * 0.5
const bounds = (g: T.Object3D) => new T.Box3().setFromObject(g, true)

/** A single item is already its retail presentation. The viewer can omit
 * the second tab for these. An unopened cake has a separate paper lid. */
export function hasPackage(p: Product) {
  return p.kind !== 'roman' && p.kind !== 'smoke' && !drums[p.id] && !['amazon', 'kilimanjaro'].includes(p.id)
}

// The merchandise uses display copies, independent of the simulator's
// transforms, collision bounds and ignition anchors. Copies share their
// immutable meshes, maps and materials within this one package.
function stock(p: Product, w: number, h: number, d: number, detailed = false) {
  const piece = createProduct(p, detailed)
  const box = bounds(piece)
  const size = box.getSize(new T.Vector3())
  const center = box.getCenter(new T.Vector3())
  const pivot = new T.Group()
  piece.position.set(-center.x, -box.min.y, -center.z)
  pivot.add(piece)
  pivot.scale.set(w / size.x, h / size.y, d / size.z)
  return pivot
}

function crackers(set: T.Group, p: Product) {
  if (crackerPack(set, p)) return
  if (['silba-skull', 'ragnarok', 'nagasaki', 'demolition'].includes(p.id)) {
    const dark = p.id === 'silba-skull'
    carton(set, p, 1, dark ? 0.67 : 0.291, dark ? 0.129 : 0.18)
    const sample = stock(p, dark ? 0.13 : 0.158, dark ? 0.695 : 0.894, dark ? 0.137 : 0.151, true)
    sample.rotation.set(0.029, -0.15, -halfTurn, 'YXZ')
    const box = bounds(sample)
    sample.position.set(-box.getCenter(new T.Vector3()).x, -box.min.y, 0.246)
    set.add(sample)
    return
  }
  const nitro = p.id === 'nitro'
  if (nitro) {
    const casework = new T.Group()
    carton(casework, p, 1, 0.557, 0.136)
    casework.rotation.x = -halfTurn
    casework.position.set(0, 0.0692, 0.2785)
    casework.traverse((obj) => {
      if (!(obj instanceof T.Mesh) || !obj.material.map) return
      const finish = obj.material as T.MeshStandardMaterial
      // The clear satin layer follows the printed paper, leaving the cut
      // edges and the kraft sample uncoated.
      const paper = finish.onBeforeCompile.bind(finish)
      finish.onBeforeCompile = (shader, renderer) => {
        paper(shader, renderer)
        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <lights_physical_fragment>',
          /* glsl */ `
           roughnessFactor=.16+.318*roughnessFactor;
           #include <lights_physical_fragment>
        `,
        )
      }
    })
    set.add(casework)
  } else carton(set, p, 1, 0.297, 0.124)
  const unit = stock(p, nitro ? 0.124 : 0.088, nitro ? 0.844 : 0.835, nitro ? 0.118 : 0.078, true)
  for (let i = 0; i < (nitro ? 1 : 2); i++) {
    const sample = unit.clone()
    sample.rotation.set(nitro ? -0.98 : 0, nitro ? -0.037 : i ? -0.051 : 0.033, -halfTurn, 'YXZ')
    const box = bounds(sample)
    sample.position.set(
      -box.getCenter(new T.Vector3()).x + (nitro ? 0.02 : i ? -0.012 : 0.061),
      -box.min.y,
      nitro ? 0.406 : 0.148 + i * 0.132,
    )
    set.add(sample)
  }
}

function batteries(set: T.Group, p: Product) {
  const closed = createProduct(p, false)
  const size = bounds(closed).getSize(new T.Vector3())
  set.add(closed)
  // Hide only the port insert. Keeping it in the graph allows disposeProduct
  // to release its instance buffers together with the rest of the retail model.
  closed.traverse((o) => {
    if (o.userData.ports) o.visible = false
  })
  if (p.id.startsWith('af-')) {
    lid(set, size.x * 1.005, size.z * 1.005, 0.975, p.wrap, cakeSeal(p))
    return
  }
  const night = p.id === 'misiles' || p.id.startsWith('revelacion-')
  lid(set, size.x * 1.005, size.z * 1.005, 0.974, night ? '#1f1b1f' : p.id === 'jamaica' ? '#362425' : '#bb4436')
  if (night) {
    const x = p.id === 'misiles' ? 9 : 5
    const diam = (Math.min(size.x, size.z) / x) * 0.31
    const discs = new T.InstancedMesh(
      new T.CircleGeometry(diam, 16).rotateX(-halfTurn),
      new T.MeshStandardMaterial({ color: x === 9 ? '#b0494f' : '#eec849', roughness: 0.64 }),
      x * x,
    )
    for (let j = 0; j < x * x; j++)
      discs.setMatrixAt(
        j,
        new T.Matrix4().makeTranslation(
          (((j % x) + 0.5) / x - 0.5) * size.x,
          0.984,
          ((Math.floor(j / x) + 0.5) / x - 0.5) * size.z,
        ),
      )
    set.add(discs)
  }
}

function sparklerSleeve(set: T.Group, p: Product) {
  const width = p.id === 'max-gold' ? 0.086 : p.id === 'all-stars' ? 0.216 : 0.177
  const sleeve = board(set, p, width, 1, 0.014, 'front', p.id === 'sunset' ? 'slot' : 'plain', true)
  sleeve.position.set(-0.043, 0.5, 0)
  for (let i = 0; i < (p.id === 'max-gold' ? 4 : 2); i++) {
    const x = width * 0.5 - 0.017 + 0.03 * i
    const metal = new T.MeshStandardMaterial({ color: '#98918a', roughness: 0.48, metalness: 0.64 })
    const coating = new T.CylinderGeometry(0.008, 0.0084, 0.567, 17, 121)
    const v = coating.attributes.position
    for (let k = 0; k < v.count; k++) {
      const jitter = Math.sin(v.getY(k) * 3557 + v.getZ(k) * 759 + v.getX(k) * 489)
      const r = 1 + 0.13 * jitter + 0.07 * Math.sin(v.getY(k) * 374)
      v.setXYZ(k, v.getX(k) * r, v.getY(k), v.getZ(k) * r)
    }
    coating.computeVertexNormals()
    const rod = new T.Group()
    add(rod, new T.CylinderGeometry(0.0025, 0.00255, 0.391, 14), metal, 0, 0.196, 0)
    add(rod, coating, '#586060', 0, 0.657, 0)
    rod.position.set(x, 0, 0)
    rod.rotation.z = i === 1 ? -0.033 : -0.019
    set.add(rod)
  }
  for (const s of [-1, 1]) {
    const y = s === 1 ? 0.99 : 0.01
    for (let i = 0; i < 3; i++)
      slab(set, width - 0.005, 0.00074, 0.0009, '#b67c1a', -0.043, y + i * 0.0023, 0.0073)
  }
}

// Match the visible assortment, not the number of effects in a launch.
function rockets(set: T.Group, p: Product) {
  const five = p.id === 'unicorn' || p.id === 'space-x'
  if (five || p.id === 'falcon' || p.id === 'bomba-triple') {
    const d = p.id === 'space-x' ? 0.098 : p.id === 'bomba-triple' ? 0.078 : 0.073
    const item = stock(p, d, 1, d)
    const rack = new T.Group()
    const colors = ['#edc52f', '#c52125', '#004fbc', '#088445', '#073b9a']
    for (let i = 0; i < (five ? 5 : 12); i++) {
      const copy = item.clone()
      const cols = five ? 3 : 4,
        row = Math.floor(i / cols)
      const x = (i % cols) - (cols - 1) / 2 + (five && row ? 0.5 : 0)
      copy.position.set(x * d * 0.43, 0.03 * row + Math.cos(i * 3) * 0.008, (five ? 0.5 - row : 1 - row) * d)
      copy.rotation.z = -x * d * 0.81
      copy.rotation.y = Math.sin(i * 3.48) * 0.2
      if (p.id === 'unicorn')
        copy.traverse((o) => {
          if (!(o instanceof T.Mesh) || o.position.y < 0.47 || o.userData.transport || o.userData.terminal) return
          if (o.geometry instanceof T.CylinderGeometry && o.geometry.parameters.radiusBottom > 0.1) {
            o.material = o.material.clone()
            if (!o.material.map) o.material.color.set(colors[i])
            else {
              const tint = new T.Color(colors[i])
              const m = o.material as T.MeshStandardMaterial
              m.customProgramCacheKey = () => 'unicorn-plate'
              m.onBeforeCompile = (shader) => {
                shader.uniforms.stockInk = { value: tint }
                shader.fragmentShader =
                  'uniform vec3 stockInk;\n' +
                  shader.fragmentShader.replace(
                    '#include <map_fragment>',
                    `
                #include <map_fragment>
                vec3 rgb=diffuseColor.rgb;
                float field=1.-smoothstep(.013,.029,length(rgb-vec3(.002,.188,.54)));
                diffuseColor.rgb=mix(rgb,stockInk,field);
               `,
                  )
              }
            }
          }
        })
      rack.add(copy)
    }
    set.add(rack)
    if (p.id === 'unicorn' || p.id === 'falcon') {
      const bird = p.id === 'falcon'
      const tag = board(
        set,
        p,
        bird ? 0.208 : 0.338,
        bird ? 0.257 : 0.196,
        0.003,
        'front',
        bird ? 'plain' : 'slot',
        true,
      )
      tag.position.set(0.051, 0.345, bird ? 0.136 : 0.098)
      tag.rotation.z = 0.162
    }
    return
  }
  const bag = p.id === 'trueno-rojo'
  const color = p.id === 'color-show',
    thunder = p.id === 'thunder'
  const boxed = !bag && !color && !thunder
  const diameter = boxed ? 0.057 : bag ? 0.077 : 0.085
  const columns = boxed ? 6 : 3
  const bundle = new T.Group()
  set.add(bundle)
  const item = stock(p, diameter, 0.978, diameter)
  for (let i = 0; i < columns * 2; i++) {
    const rocket = item.clone()
    const col = (i % columns) - (columns - 1) / 2
    const row = Math.floor(i / columns)
    const fan = bag ? 0 : boxed ? 0.41 : 0.7
    rocket.position.set(
      col * diameter * (1.19 - fan),
      0.016 * (i % 3) + row * 0.047,
      (0.5 - row) * diameter * 1.04,
    )
    rocket.rotation.z = -col * diameter * fan
    rocket.rotation.y = 0.126 * Math.cos(8 * i)
    if (color || p.id === 'volador')
      rocket.traverse((node) => {
        if (!(node instanceof T.Mesh)) return
        if (color && node.material.map && i % 3) {
          // Re-separate the coloured stock while leaving the white text intact.
          const m = node.material.clone() as T.MeshStandardMaterial
          const hue = new T.Color(i % 3 === 1 ? '#7355cf' : '#54c05a')
          m.customProgramCacheKey = () => 'sleeve-tint'
          m.onBeforeCompile = (shader) => {
            shader.uniforms.stockInk = { value: hue }
            shader.fragmentShader =
              'uniform vec3 stockInk;\n' +
              shader.fragmentShader.replace(
                '#include <map_fragment>',
                `
            #include <map_fragment>
            {
              vec3 source=diffuseColor.rgb;
              float inkMask=smoothstep(.02,.23,source.r-source.g);
              diffuseColor.rgb=mix(source,stockInk*(.39+source.r),inkMask);
            }
          `,
              )
          }
          node.material = m
        } else if (!color && node.geometry instanceof T.CylinderGeometry) {
          const { radiusTop, radiusBottom } = node.geometry.parameters
          if (radiusTop < 0.014 && radiusBottom > 0.1) {
            node.material = node.material.clone()
            node.material.color.set(['#f8bc21', '#ce2125', '#294497', '#288349', '#c91882', '#251e36'][i % 6])
          }
        }
      })
    bundle.add(rocket)
  }
  if (boxed) {
    const box = new T.Group()
    carton(box, p, 1, 0.19, 0.132)
    box.rotation.z = halfTurn
    box.position.set(-0.013, 0.5, 0)
    set.add(box)
    bundle.position.x = 0.21
  } else if (bag) {
    blister(set, 0, 0.496, 0, 0.343, 1.112, 0.105, true)
    const label = board(set, p, 0.321, 0.176, 0.0035, 'front')
    label.position.set(0, 0.728, 0.109)
    label.rotation.z = -0.022
  } else if (color) {
    const card = board(set, p, 0.364, 0.178, 0.006, 'front', 'plain', true)
    card.position.set(0.103, 0.078, 0.099)
    card.rotation.y = -0.095
  }
}

// The mixed assortment is displayed as tied stacks in front of its carton.
// Instancing keeps all the coloured sleeves and the reverse view inexpensive.
function assortment(set: T.Group, p: Product) {
  carton(set, p, 1, 0.364, 0.24)
  const tones = ['#982734', '#b22025', '#ffbe52', '#209668', '#8b2160', '#e0823e']
  const total = 72
  const tube = new T.CylinderGeometry(0.011, 0.011, 0.217, 14).rotateZ(-halfTurn)
  const wood = new T.CylinderGeometry(0.0025, 0.0025, 0.621, 8).rotateZ(-halfTurn)
  const end = new T.CylinderGeometry(0.0112, 0.0112, 0.032, 14).rotateZ(-halfTurn)
  const stripes = new T.MeshStandardMaterial({ roughness: 0.61 })
  const labels = new T.InstancedMesh(tube, stripes, total)
  const stems = new T.InstancedMesh(wood, new T.MeshStandardMaterial({ color: '#bb4338' }), total)
  const collars = new T.InstancedMesh(end, new T.MeshStandardMaterial({ color: '#debe8c' }), total)
  const count = 12
  for (let i = 0; i < total; i++) {
    const block = Math.floor(i / 24)
    const depth = i % count
    const front = 0.145 + 0.026 * depth + 0.003 * Math.sin(i * 4.3)
    const y = 0.013 + ((Math.floor(i / count) % 2) + block * 2) * 0.023
    const x = -0.44 + 0.034 * Math.cos(i) + block * 0.061
    const pose = new T.Matrix4().makeRotationY(0.031 * Math.sin(depth * 2.7))
    labels.setMatrixAt(i, pose.setPosition(x + 0.108, y, front))
    stems.setMatrixAt(i, pose.setPosition(x + 0.499, y, front - 0.009 * Math.sin(depth * 2.7)))
    collars.setMatrixAt(i, pose.setPosition(x + 0.181, y, front))
    labels.setColorAt(i, new T.Color(tones[(block * 2 + (i % 2)) % tones.length]))
  }
  set.add(stems, labels, collars)
}

function blisterCard(set: T.Group, p: Product) {
  const backing = board(set, p, 0.454, 1, 0.008, 'board', 'slot', true)
  backing.position.set(0, 0.5, -0.061)
  const print = board(set, p, 0.431, 0.135, 0.002, 'front')
  print.position.set(0, 0.865, -0.055)
  const item = stock(p, 0.108, 0.657, 0.106)
  for (let i = -1; i <= 1; i++) {
    const copy = item.clone()
    copy.position.set(i * 0.132, 0.079, 0)
    copy.rotation.y = i * 0.139
    set.add(copy)
  }
  blister(set, 0, 0.401, -0.057, 0.431, 0.754, 0.126)
  // The flange is heat-stamped into separate channels.
  const groove = new T.MeshStandardMaterial({
    color: '#e4f6ff',
    roughness: 0.28,
    opacity: 0.32,
    transparent: true,
    depthWrite: false,
  })
  for (const sign of [-1, 1]) {
    slab(set, 0.0025, 0.589, 0.003, groove, sign * 0.066, 0.421, 0.067, 0.001)
  }
}

function spinnerCase(set: T.Group, p: Product) {
  if (p.id === 'ojos-locos') {
    carton(set, p, 1, 0.303, 0.121)
    const disk = stock(p, 0.262, 0.256, 0.077)
    for (let i = -1; i <= 1; i++) {
      const copy = disk.clone()
      copy.rotation.set(-halfTurn, i * 0.32, 0, 'YXZ')
      const box = bounds(copy)
      const center = box.getCenter(new T.Vector3())
      copy.position.set(i * 0.311 - center.x, -box.min.y, 0.305 - center.z)
      set.add(copy)
    }
  } else if (p.id === 'abejas') {
    carton(set, p, 1, 0.541, 0.145)
    const toy = stock(p, 0.36, 0.19, 0.076, true)
    for (let i = 0; i < 3; i++) {
      const sample = toy.clone()
      sample.rotation.set(-1.07, i * 0.21 - 0.45, i * 0.23 - 0.3, 'YXZ')
      sample.position.set(0.325 * (i - 1), -bounds(sample).min.y, 0.35 + i * 0.028)
      set.add(sample)
    }
  } else if (p.id === 'abejitas') carton(set, p, 1, 0.829, 0.172)
  else carton(set, p, 1, 0.57, 0.204)
}

export function createPackage(p: Product): T.Group {
  const set = new T.Group()
  if (!hasPackage(p)) set.add(createProduct(p, true))
  else if (p.kind === 'cake') batteries(set, p)
  else if (p.kind === 'cracker') crackers(set, p)
  else if (p.kind === 'chain') stringPack(set, p)
  else if (p.kind === 'sparkler') sparklerSleeve(set, p)
  else if (p.kind === 'spinner') spinnerCase(set, p)
  else if (p.id === 'carcajada') assortment(set, p)
  else if (p.id === 'imperial') {
    const cone = stock(p, 0.559, 0.99, 0.559, true)
    cone.position.set(-0.214, 0, -0.179)
    const second = cone.clone()
    second.rotation.y = 0.21
    second.position.set(0.219, 0, 0.22)
    set.add(cone, second)
  } else if (
    [
      'color-show',
      'thunder',
      'roncador',
      'volador',
      'trueno-rojo',
      'unicorn',
      'falcon',
      'space-x',
      'bomba-triple',
    ].includes(p.id)
  )
    rockets(set, p)
  else blisterCard(set, p)
  const box = bounds(set),
    center = box.getCenter(new T.Vector3())
  const out = new T.Group()
  set.position.set(-center.x, -box.min.y, -center.z)
  out.add(set)
  out.scale.setScalar(1 / (box.max.y - box.min.y))
  out.name = 'Envase · ' + p.name
  return out
}

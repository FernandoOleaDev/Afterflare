import { Quaternion, Vector3 } from 'three'
import type { Ember } from '../fx'
import type { SkyEffect } from '../effects'
import type { Cue } from './display'
import type { RGB } from './render'

const turn = Math.PI * 2
const sin = Math.sin,
  cos = Math.cos
const noise = (amplitude: number) => amplitude * (Math.random() * 2 - 1)
const ivory: RGB = [1, 0.94, 0.79]
const silver: RGB = [0.83, 0.93, 1]

export type Break = {
  kind: 'crossette' | 'bouquet' | 'twin'
  plane: Quaternion
  scale: number
  tint: RGB
  accent: RGB
}
type Emit = (x: number, y: number, z: number, tint: RGB) => Ember

// Construct an initial velocity distribution, once, in the opening's local
// frame. Neither the camera nor any target position drives a star afterwards.
// The same recipes run on large solo rockets and much smaller fan shots.
export function scatter(
  effect: SkyEffect,
  cue: Cue,
  plane: Quaternion,
  phase: number,
  scale: number,
  solo: boolean,
  emit: Emit,
) {
  const primary = cue.tip ?? ivory,
    secondary = cue.inner ?? silver,
    accent = cue.flash ?? ivory
  const trail = cue.tail ?? primary
  const density = solo ? 1 : Math.min(0.75, 0.34 + scale * 0.22)
  const count = (n: number) => Math.round(n * density)
  const normal = new Vector3(0, 0, 1).applyQuaternion(plane)
  const dot = (x: number, y: number, z: number, tint: RGB) => {
    const s = emit(x + noise(0.009), y + noise(0.009), z + noise(0.018), tint)
    s.tail = tint
    s.trail = 0.115 + noise(0.029)
    return s
  }
  function ring(n: number, r: number, color: RGB, thickness = 1, angle = 0, depth = 0) {
    for (let i = 0; i < n; ++i) {
      const t = phase + (i * turn) / n
      const x = r * cos(t),
        y = r * thickness * sin(t)
      dot(x * cos(angle) - y * sin(angle), x * sin(angle) + y * cos(angle), depth * sin(t), color)
    }
  }
  function globe(n: number, r: number, tint: RGB, configure?: (s: Ember, i: number) => void) {
    for (let i = 0; i < n; ++i) {
      const angle = phase + i * 2.39996323 + noise(0.12)
      const u = (2 * i + 1) / n - 1
      const radius = r * (1 + noise(0.067))
      const q = Math.sqrt(1 - u * u) * radius
      const s = emit(q * cos(angle), q * sin(angle), u * radius, tint)
      s.trail = 0.23
      s.tail = tint
      s.drag += noise(0.09)
      s.life *= 1 + noise(0.15)
      configure?.(s, i)
    }
  }
  function line(n: number, x: number, y: number, dx: number, dy: number, tint: RGB, z = 0, dz = 0) {
    for (let i = 0; i < n; ++i) dot(x + (dx * i) / n, y + (dy * i) / n, z + (dz * i) / n, tint)
  }
  switch (effect) {
    case 'saturn':
      globe(count(125), 0.445, primary)
      ring(count(106), 1.08, secondary, 0.247, 0.345 + noise(0.075), 0.66)
      return
    case 'double-ring':
      ring(count(116), 1.02, primary)
      ring(count(76), 0.61, secondary)
      return
    case 'atom':
      for (let j = 0; j < 3; j++)
        ring(count(84), 1, [primary, secondary, accent][j], 0.33, (Math.PI * (j + 0.5)) / 3, 0.56)
      globe(count(24), 0.126, accent)
      return
    case 'spiral': {
      const n = count(90)
      const handedness = phase > Math.PI ? 1 : -1
      for (let i = 0; i < n; ++i) {
        const r = 0.11 + 0.94 * Math.sqrt(i / n)
        for (let arm = 0; arm < 2; arm++) {
          const a = phase + handedness * 6 * r + arm * Math.PI
          const s = dot(r * cos(a), r * sin(a), 0.13 * sin(3 * a), arm ? primary : secondary)
          s.axis = normal
          s.spin = -handedness * (1.9 - r)
          s.trail = 0.27
        }
      }
      return
    }
    case 'star': {
      for (let i = 0; i < 10; i++) {
        const a = Math.PI / 2 + (i * turn) / 10,
          b = a + turn / 10
        const r = i % 2 ? 0.436 : 1.03,
          p = i % 2 ? 1.03 : 0.436
        const x = cos(a) * r,
          y = sin(a) * r
        line(count(14), x, y, cos(b) * p - x, sin(b) * p - y, primary)
        if (i % 2 === 0) line(count(7), x * 0.14, y * 0.14, x * 0.41, y * 0.41, secondary)
      }
      return
    }
    case 'butterfly': {
      for (const side of [-1, 1]) {
        const n = count(86)
        for (let i = 0; i < n; i++) {
          const a = (i * turn) / n
          // The wings fold a little towards the observer, with smaller
          // lobes below and a pinch where the lobes meet at the waist.
          const q = sin(a)
          const r = 0.34 + 0.81 * Math.abs(q) + 0.23 * q
          const x = (1 + cos(a)) * r * 0.563
          dot(side * (x + 0.056), q * r * 0.725, x * 0.23, q > 0 ? primary : secondary)
        }
        line(count(7), 0, 0.27, side * 0.235, 0.38, accent)
      }
      line(count(17), 0, -0.41, 0, 0.72, accent)
      return
    }
    case 'smile': {
      ring(count(115), 1, primary)
      for (const side of [-1, 1]) {
        line(count(9), side * 0.334, 0.13, 0, 0.307, secondary)
      }
      const n = count(44)
      for (let i = 0; i <= n; ++i) {
        const a = 1.215 * ((i * 2) / n - 1)
        dot(0.654 * sin(a), 0.06 - 0.626 * cos(a), 0, secondary)
      }
      return
    }
    case 'flower': {
      const n = count(31)
      for (let j = 0; j < 6; j++) {
        const a = (turn * j) / 6
        for (let i = 0; i < n; ++i) {
          const t = (turn * i) / n
          const r = 0.59 + 0.42 * cos(t),
            b = 0.215 * sin(t)
          dot(r * cos(a) - b * sin(a), r * sin(a) + b * cos(a), 0.12 * cos(t), primary)
        }
      }
      globe(count(21), 0.144, secondary)
      return
    }
    case 'cube': {
      const pose = new Quaternion()
        .setFromAxisAngle(new Vector3(1, 0, 0), 0.39 + noise(0.048))
        .multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), 0.633 + noise(0.06)))
      const corner = (i: number) =>
        new Vector3(i & 1 ? 0.619 : -0.619, i & 2 ? 0.619 : -0.619, i & 4 ? 0.619 : -0.619).applyQuaternion(pose)
      for (let i = 0; i < 8; i++) {
        const p = corner(i)
        for (const bit of [1, 2, 4])
          if (!(i & bit)) {
            const d = corner(i | bit).sub(p)
            line(count(17), p.x, p.y, d.x, d.y, bit === 4 ? accent : i & 4 ? primary : secondary, p.z, d.z)
          }
      }
      return
    }
    case 'heart': {
      for (const r of [1, 0.51]) {
        const n = count(135 * r)
        for (let i = 0; i < n; i++) {
          const t = (turn * i) / n
          const a = t + 0.18 * sin(2 * t)
          const s = dot(
            r * sin(a) ** 3,
            (r * (13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a) + 2.6)) / 16,
            0,
            r === 1 ? primary : secondary,
          )
          if (r < 1) s.pulse = 'heart'
        }
      }
      return
    }
    case 'snow': {
      for (let j = 0; j < 6; j++) {
        const a = phase + (j * turn) / 6,
          x = cos(a),
          y = sin(a)
        line(count(19), x * 0.07, y * 0.07, x * 0.93, y * 0.93, primary)
        for (const r of [0.43, 0.69])
          for (const side of [-1, 1]) {
            const b = a + side * 0.898
            line(count(5), x * r, y * r, cos(b) * 0.283, sin(b) * 0.283, secondary)
          }
      }
      return
    }

    case 'jellyfish': {
      const n = count(112)
      for (let i = 0; i < n; ++i) {
        const a = (Math.PI * i) / n
        const r = i % 3 === 0 ? 0.69 : 0.86
        const s = dot(r * cos(a), 0.11 + r * 0.81 * sin(a), noise(0.12), primary)
        s.life += 0.62
      }
      const legs = count(15)
      const down = new Vector3(0, -1, 0).applyQuaternion(plane)
      const across = new Vector3(1, 0, 0).applyQuaternion(plane)
      for (let i = 0; i < legs; i++) {
        const u = (2 * i + 1) / legs - 1
        const s = emit(u * 1.49, 0.19 + noise(0.03), noise(0.09), secondary)
        s.tail = secondary
        s.life = 2.41 + noise(0.18)
        s.axis = down
        s.lateral = across
        s.motion = 'tentacle'
      }
      return
    }
    case 'horsetail':
    case 'waterfall': {
      const curtain = effect === 'waterfall'
      const down = new Vector3(0, -1, 0).applyQuaternion(plane)
      const n = count(curtain ? 81 : 117)
      const side = cos(phase) > 0 ? 1 : -1
      for (let i = 0; i < n; ++i) {
        const u = (2 * i + 1) / n - 1
        const x = curtain ? u * 1.29 : side * (0.32 + u * 0.383)
        const y = curtain ? 0.016 + noise(0.085) : -0.74 + noise(0.31)
        const s = emit(x, y, noise(curtain ? 0.092 : 0.31), i % 7 === 0 ? secondary : primary)
        s.life = (curtain ? 3.36 : 2.41) + noise(0.52)
        s.trail = curtain ? 0.9 : 1.27
        s.tail = trail
        s.wake = i % 3 === 0
        s.gravity *= 2.1
        s.drag = 0.84 + noise(0.135)
        // The curtain spreads transversely before its streams peel off.
        if (curtain) {
          s.motion = 'curtain'
          s.axis = down
          s.wake = false
        }
      }
      return
    }
    case 'crossette':
    case 'bouquet':
    case 'twin': {
      const n = effect === 'crossette' ? count(11) : effect === 'bouquet' ? 5 : 2
      for (let i = 0; i < n; ++i) {
        const twin = effect === 'twin'
        const angle = (i * turn) / n + (twin ? 0.35 + noise(0.12) : phase)
        const r = twin ? 1.04 : effect === 'crossette' ? 0.917 + noise(0.081) : 0.822
        const s = emit(r * cos(angle), r * sin(angle), noise(0.26), primary)
        s.life = twin ? 0.58 + i * 0.416 : 0.79 + noise(0.155)
        s.trail = 0.69
        s.tail = trail
        s.width *= 1.63
        s.glow *= 1.29
        s.wake = true
        s.split = true
        s.breakup = { kind: effect, plane, scale, tint: i % 2 === 0 ? secondary : primary, accent }
      }
      return
    }
    case 'leaves':
    case 'fish':
    case 'bees': {
      const leaves = effect === 'leaves',
        fish = effect === 'fish'
      globe(count(leaves ? 107 : fish ? 31 : 47), leaves ? 0.83 : 0.768, primary, (s, i) => {
        if (i % 3 === 0) s.color = secondary
        s.trail = leaves ? 0.107 : fish ? 0.471 : 0.318
        s.width *= leaves ? 1.05 : 1.31
        s.life = (leaves ? 3.24 : 2.29) + noise(0.49)
        s.tail = s.color
        s.motion = effect
        s.axis = normal
        s.gravity *= leaves ? 1.33 : 0.82
        s.blink = leaves
      })
      return
    }
    case 'ghost':
      globe(count(185), 1, primary, (s) => {
        s.trail = 0
        s.pulse = 'ghost'
        s.life = 2.33 + noise(0.193)
        s.fade = secondary
        s.drag *= 0.76
      })
      return
    case 'strobe':
      globe(count(176), 0.97, primary, (s, i) => {
        if (i % 3) s.color = accent
        s.pulse = 'strobe'
        s.trail = 0
        s.glow *= 1.32
        s.life = 2.42 + noise(0.46)
      })
      return
    case 'crackle':
      globe(count(87), 1, primary, (s, i) => {
        s.split = true
        s.whiteFlick = i % 4 !== 0
        s.life = 1.03 + noise(0.455)
        s.trail = 0.48
        s.tail = trail
      })
      return
    case 'kamuro':
    case 'willow':
    case 'brocade': {
      const willow = effect === 'willow',
        brocade = effect === 'brocade'
      globe(count(willow ? 68 : brocade ? 144 : 193), willow ? 0.99 : brocade ? 1.05 : 0.819, primary, (s, i) => {
        s.wake = willow || i % 3 === 1
        s.life = (willow ? 3.33 : brocade ? 2.45 : 3.58) + noise(0.476)
        s.trail = willow ? 2.04 : brocade ? 1.58 : 0.86
        s.tail = i % 5 === 0 ? secondary : trail
        s.fade = cue.fade
        s.width *= willow ? 1.44 : brocade ? 1.12 : 0.74
        if (brocade) {
          s.axis = normal
          s.spin = (i % 2 === 0 ? 1 : -1) * 1.38
        } else {
          s.blink = !willow
          s.gravity *= willow ? 2.51 : 1.99
          s.drag *= willow ? 0.814 : 1.09
          if (!willow && i % 5 === 0) s.pulse = 'strobe'
        }
      })
      return
    }
    case 'palm':
    case 'spider': {
      const palm = effect === 'palm'
      const n = palm ? 13 : 18
      for (let i = 0; i < n; i++) {
        const a = phase + (i * turn) / n + noise(0.105)
        const r = (palm ? 0.84 : 1.11) + noise(0.12)
        const s = emit(r * cos(a), palm ? 0.24 + r * sin(a) * 0.693 : r * sin(a), noise(0.62), primary)
        s.life = (palm ? 2.4 : 1.63) + noise(0.21)
        s.trail = palm ? 1.61 : 1.46
        s.tail = i % 3 === 2 ? secondary : trail
        s.width *= palm ? 2.04 : 1.75
        if (!palm) {
          s.intensity *= 1.36
          s.glow *= 1.29
        }
        s.wake = palm
        s.fork = palm
        s.drag *= palm ? 0.95 : 0.763
        s.gravity *= palm ? 2.33 : 0.74
      }
      return
    }
    case 'peony':
      globe(count(239), 1, primary, (s, i) => {
        s.trail = 0.048
        if (i % 6 === 1) s.color = secondary
        s.fade = cue.fade
      })
      return
    case 'pistil':
      globe(count(197), 1, primary, (s) => {
        s.trail = 0.26
      })
      globe(count(109), 0.422, secondary, (s) => {
        s.trail = 0.39
        s.blink = true
      })
      return
    case 'dahlia':
      globe(count(47), 1, primary, (s, i) => {
        s.width *= 2
        s.glow *= 1.61
        s.trail = 0.14
        s.tail = s.color = i % 2 ? primary : secondary
        s.fade = cue.fade
      })
      return
    case 'chrysanthemum':
      globe(count(229), 1, primary, (s, i) => {
        s.trail = 1.12
        s.tail = trail
        s.fade = cue.fade ?? secondary
        s.wake = i % 9 === 1
      })
      return
    default: {
      const unknown: never = effect
      throw new Error('Unknown effect: ' + unknown)
    }
  }
}

// A cooling star can separate into independently integrated children. Pairs
// of opposite daughter velocities preserve the carrier's mean velocity.
export function daughters({ kind, tint, accent }: Break, emit: Emit) {
  const phase = Math.random() * turn
  const cross = kind === 'crossette',
    twin = kind === 'twin'
  const n = cross ? 4 : twin ? 92 : 32
  const r = cross ? 0.29 : twin ? 0.548 : 0.342
  for (let i = 0; i < n; ++i) {
    const j = i >> 1
    const a = phase + (cross ? (j * Math.PI) / 2 : j * 2.39996323)
    const u = cross ? 0 : (2 * j + 1) / n
    const signed = i % 2 === 0 ? r : -r
    const side = Math.sqrt(1 - u * u) * signed
    const s = emit(side * cos(a), side * sin(a), u * signed, i % 7 === 5 ? accent : tint)
    s.trail = cross ? 0.86 : twin ? 0.874 : 0.394
    s.life = (cross ? 1.127 : twin ? 1.54 : 1.04) + noise(0.172)
    s.tail = cross ? tint : accent
    s.width *= cross ? 1.13 : 0.66
    s.glow *= cross ? 1.16 : 0.58
    if (cross) s.intensity *= 1.475
    s.blink = !cross && i % 4 === 0
  }
}

// Compute turning and lateral forces from each star's present velocity.
// These forces are evaluated in the fixed physics substeps alongside drag,
// gravity and gusts. No absolute positions or frame-based path samples.
export function steer(s: Ember, dt: number) {
  const axis = s.axis!
  let speed = s.spin * Math.exp(-s.age)
  const elapsed = Math.max(0, s.age - 0.32)
  switch (s.motion) {
    case 'tentacle':
    case 'curtain': {
      const sway = s.lateral
      if (s.age < (sway ? 0.38 : 0.47)) return
      if (s.trail < 1) {
        // A short impulse redirects the hot tip. Jellyfish light their
        // tentacles at the rim; the curtain has a continuous luminous
        // arc from the opening through its descent.
        const drop = s.gravity * (sway ? 5.2 + 1.24 * sin(s.seed) : 0.86)
        const carry = sway ? 0.32 : 0.53
        s.vx = s.vx * carry + axis.x * drop
        s.vy = s.vy * carry + axis.y * drop
        s.vz = s.vz * carry + axis.z * drop
        s.trail = sway ? 1.97 : 2.43
        if (sway) s.nextKnot = s.age
        s.wake = !!sway || sin(s.seed) > 0.56
      }
      const pull = dt * s.gravity * (sway ? 0.154 : 1.16 + 0.394 * sin(s.seed))
      s.vx += axis.x * pull
      s.vy += axis.y * pull
      s.vz += axis.z * pull
      if (sway) {
        const wave = dt * s.gravity * 8.46 * sin(s.age * 17 + s.seed)
        s.vx += sway.x * wave
        s.vy += sway.y * wave
        s.vz += sway.z * wave
      }
      return
    }
    case 'fish': {
      speed = sin(9 * elapsed + s.seed) * 7.88
      // An uneven push along the tangent keeps the wake in motion.
      const acceleration = 1 + dt * (0.774 + 0.536 * cos(s.seed + 13 * s.age))
      s.vx *= acceleration
      s.vy *= acceleration
      s.vz *= acceleration
      break
    }
    case 'bees': {
      const turnRate = 11 + (s.seed % 4)
      speed = (s.seed % 2 > 1 ? -1 : 1) * turnRate * Math.min(1, elapsed * 6)
      const thrust = 1 + dt * (0.967 + 0.232 * cos(s.seed + 6 * s.age))
      s.vx *= thrust
      s.vy *= thrust
      s.vz *= thrust
      break
    }
    case 'leaves': {
      const sway = dt * s.gravity * 1.72 * sin((5 + (s.seed % 3)) * s.age + s.seed)
      s.vx += sway * cos(s.seed)
      s.vz += sway * sin(s.seed)
      s.vy += dt * s.gravity * 0.673 * sin(s.age * 9 + s.seed)
      return
    }
  }
  // Rodrigues rotation of velocity without one Vector3 per star per frame.
  const a = speed * dt
  const c = cos(a),
    b = sin(a)
  const { vx, vy, vz } = s
  const dot = (1 - c) * (axis.x * vx + axis.y * vy + axis.z * vz)
  s.vx = c * vx + b * (axis.y * vz - axis.z * vy) + dot * axis.x
  s.vy = c * vy + b * (axis.z * vx - axis.x * vz) + dot * axis.y
  s.vz = c * vz + b * (axis.x * vy - axis.y * vx) + dot * axis.z
}

export function pulse(s: Ember) {
  switch (s.pulse) {
    case 'ghost': {
      const t = s.age + 0.031 * sin(s.seed)
      return Math.max(0, Math.min(1, (Math.abs(t - 0.63) - 0.115) * 13))
    }
    case 'heart':
      return 0.39 + 0.83 * Math.abs(cos(s.age * 5.1)) ** 4
    case 'strobe':
      return 0.015 + 1.91 * Math.max(0, cos(s.age * (19 + (s.seed % 13)) + s.seed)) ** 5
  }
  return 1
}

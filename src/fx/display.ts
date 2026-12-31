import { showShot } from '../shows'
import type { SkyEffect } from '../effects'
import type { Pattern, Product } from '../catalog'
import type { RGB } from './render'

const red: RGB = [1, 0.085, 0.16],
  green: RGB = [0.21, 1, 0.43],
  blue: RGB = [0.17, 0.43, 1],
  purple: RGB = [0.82, 0.21, 1]
const silver: RGB = [0.86, 0.932, 1],
  gold: RGB = [1, 0.653, 0.23],
  yellow: RGB = [1, 0.85, 0.15],
  white: RGB = [1, 0.99, 0.96]

// Artistic cues only. Each cue supplies the initial colours, type of
// branching and trail of the independently integrated luminous points.
// Launch motion and the instant of the opening come from Flight.
export interface Cue {
  effect?: SkyEffect
  pattern?: Pattern
  comet?: RGB
  tip?: RGB
  inner?: RGB
  flash?: RGB
  fade?: RGB
  fringe?: number
  tail?: RGB
  special?: 'cloud' | 'report' | 'whistle' | 'pearl' | 'rattle'
}

export function display(p: Product, index: number, phase: number, colors: RGB[]): Cue {
  const shot = showShot(p, index)
  const effect = shot?.effect ?? p.effect
  if (effect) {
    const first = shot?.color ?? 0
    const tone = (offset: number) => colors[(first + offset) % colors.length]
    if (p.id.startsWith('custom-')) {
      const color = (hex: string | undefined, fallback: RGB): RGB =>
        hex
          ? ([1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number])
          : fallback
      const tail = color(p.trailColor, tone(0))
      return {
        effect,
        pattern: p.pattern,
        tip: tone(0),
        inner: tone(1),
        flash: tone(2),
        tail,
        comet: tail,
        fade: color(p.fadeColor, tone(1)),
      }
    }
    const tail = shot
      ? ['kamuro', 'willow', 'snow', 'waterfall', 'brocade', 'horsetail'].includes(effect)
        ? tone(0)
        : index % 2
          ? silver
          : gold
      : tone(2)
    return {
      effect,
      pattern: p.pattern,
      tip: tone(0),
      inner: tone(1),
      flash: tone(1),
      tail,
      comet: shot ? tone(0) : tail,
      fade: shot ? tone(2) : tone(3),
    }
  }
  const alternate = index % 2 === 0,
    final = index >= p.shots - 4
  const assortment = Math.floor((phase / (Math.PI * 2)) * 5)
  switch (p.id) {
    case 'falcon':
      return { special: 'report', flash: silver, comet: gold }
    case 'bomba-triple':
      return { special: 'report', flash: gold, comet: white }
    case 'space-x':
      switch (assortment) {
        case 0:
          return { pattern: 'willow', comet: silver, tip: gold, fade: red, tail: gold }
        case 1:
          return { pattern: 'chrysanthemum', comet: red, tip: purple, fringe: 0.29, inner: green }
        case 2:
          return { pattern: 'ring', comet: green, tip: blue, tail: silver, fade: green }
        case 3:
          return { pattern: 'palm', comet: gold, tip: silver, tail: gold, inner: purple }
        default:
          return { pattern: 'peony', comet: blue, inner: red, fringe: 0.23 }
      }
    case 'unicorn':
      return { pattern: 'peony', tip: [red, green, yellow][assortment], inner: white, comet: gold }
    case 'misiles':
      return { special: alternate ? 'whistle' : 'report', comet: alternate ? silver : gold, flash: white }
    case 'joy':
      return { pattern: 'peony', comet: gold, tip: alternate ? red : green, fringe: 0.33 }
    case 'fantasy':
      return { special: 'rattle', comet: colors[index % colors.length] }
    case 'acropolis':
      return {
        pattern: index % 4 === 3 || final ? 'willow' : 'peony',
        tip: colors[index % colors.length],
        fringe: 0.2,
      }
    case 'giza':
      return {
        pattern: final ? 'strobe' : 'peony',
        tip: alternate ? red : blue,
        comet: red,
        inner: alternate ? white : gold,
        flash: alternate ? white : gold,
      }
    case 'manila': {
      const comet = [purple, red, silver][index % 3]
      if (final || index % 9 === 8) return { pattern: 'willow', tip: silver, tail: silver, fringe: 0.24, comet }
      return {
        pattern: index % 3 === 2 ? 'strobe' : 'peony',
        tip: alternate ? red : purple,
        inner: alternate ? green : red,
        flash: alternate ? green : red,
        comet,
      }
    }
    case 'taj-mahal': {
      const comet = alternate ? red : blue
      if (final) return { pattern: 'willow', comet, tip: silver, tail: silver }
      if (index % 5 >= 3) return { pattern: 'chrysanthemum', comet, tip: gold, fringe: 0.31 }
      return { pattern: 'peony', tip: red, inner: alternate ? green : red, flash: alternate ? green : red, comet }
    }
    case 'formentera': {
      const comet = alternate ? red : green
      if (final) return { pattern: 'willow', tip: silver, comet, tail: silver }
      if (index % 5 === 4) return { pattern: 'chrysanthemum', tip: gold, tail: gold, comet, inner: red }
      return {
        pattern: 'peony',
        tip: [red, green, purple][index % 3],
        inner: [white, red, green][index % 3],
        flash: white,
        comet,
      }
    }
    case 'revelacion-azul':
    case 'revelacion-rosa':
      return { special: 'cloud', comet: colors[0] }
    case 'mini-color':
      return { special: 'pearl', comet: colors[index % colors.length] }
    case 'mini-trueno':
      return { special: 'report', comet: white, flash: white }
    case 'candela-trueno':
      return { special: 'report', comet: alternate ? red : green, flash: alternate ? red : green }
    default:
      return {}
  }
}

// Normalized artistic variations for the fountains at their common moving
// outlet. The pulse envelope can overlap the change of colour or the whistle.
interface Spray {
  speed?: number
  width?: number
  pearls?: number
  flare?: number
  rain?: boolean
  glitter?: boolean
  whistle?: boolean
  crackling?: boolean
  bouquet?: number
  tail?: RGB
}
export function spray(id: string, u: number, time: number, phase: number): Spray {
  const pulse = 0.5 + 0.5 * Math.sin(phase + time * 5.22)
  switch (id) {
    case 'discobolo':
      return {
        width: 1.55,
        pearls: 0.18,
        crackling: u > 0.6,
        whistle: u > 0.27 && u < 0.72,
        speed: 0.83 + pulse * 0.26,
      }
    case 'kilimanjaro':
      return { speed: 1.24, width: 0.86, rain: true, glitter: true, pearls: 0.29 }
    case 'moai':
      return { speed: 0.58 + pulse * 0.45, width: 0.46, pearls: 0.33, flare: 0.64 + pulse * 0.73 }
    case 'etna':
      return { speed: 0.94, width: 1.21, rain: true, glitter: true, crackling: u > 0.74, tail: silver }
    case 'teide':
      return { pearls: 0.27, bouquet: 0.007, width: 0.89, speed: 1.05 }
    case 'vesubio':
      return { width: 0.82 + 0.66 * pulse, pearls: 0.26, whistle: pulse > 0.58, glitter: true }
    case 'atlantis':
      return { width: 1.31, pearls: 0.34, crackling: u > 0.72, bouquet: u > 0.73 ? 0.009 : 0, glitter: true }
    case 'krakatoa':
      return {
        width: 1.22,
        pearls: 0.29,
        tail: u > 0.49 ? gold : undefined,
        whistle: u > 0.24 && u < 0.55,
        bouquet: u < 0.51 ? 0.007 : 0,
        crackling: u > 0.71,
      }
    default:
      return {}
  }
}

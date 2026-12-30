import type { Product } from '../catalog'

const cm = 'https://petardoscm.com/producto/'
const mix = cm + 'traca-pack/'

// Retail numbers identify the commercial presentation. Long strings are
// represented by groups of paper sleeves, each with a separate simulated pose.
export const tracas: Product[] = [
  {
    id: 'traca-bambi',
    name: 'Traca Bambi',
    label: 'Bambi',
    kind: 'chain',
    pattern: 'crackle',
    wrap: '#b96550',
    colors: ['#ffd591', '#fff0bd'],
    power: 0.48,
    shots: 10,
    duration: 0.91,
    description:
      'La ristra corta del Traca Pack. El papel salta a pequeños tirones y deja una hilera de restos ligeros.',
    reference: mix,
  },
  {
    id: 'traca-chinos',
    name: 'Traca 20 Chinos',
    label: '20 Chinos',
    kind: 'chain',
    pattern: 'crackle',
    wrap: '#ad4837',
    colors: ['#ffce87', '#fff1d2'],
    power: 0.62,
    shots: 20,
    duration: 1.55,
    description:
      'Dos filas de papel rojizo apretadas contra una trenza clara. El repiqueteo avanza deprisa y desplaza la tira entera.',
    reference: mix,
  },
  {
    id: 'traca-pajaro',
    name: 'Traca Pájaro',
    label: 'Pájaro',
    kind: 'chain',
    pattern: 'crackle',
    wrap: '#a64939',
    colors: ['#ffc568', '#ffeed7'],
    power: 0.68,
    shots: 40,
    duration: 2.33,
    description:
      'Cuarenta envoltorios de papel granate se pliegan en dos hileras. Los fragmentos dan pequeños saltos entre las ráfagas.',
    reference: mix,
  },
  {
    id: 'traca-corta',
    name: 'Traca valenciana 10',
    label: 'Valenciana 10',
    kind: 'chain',
    pattern: 'crackle',
    wrap: '#ce9959',
    colors: ['#ffb03b', '#fffae7'],
    power: 0.83,
    shots: 11,
    duration: 2.42,
    description:
      'La variante corta se abre en zigzag. Cada pieza se mueve sobre el asfalto con más libertad antes del último golpe.',
    reference: cm + 'traca-valenciana-10-metros/',
  },
  {
    id: 'luz-500',
    name: 'Noches de Luz 500',
    label: 'Luz 500',
    kind: 'chain',
    pattern: 'crackle',
    wrap: '#be2923',
    colors: ['#ffd596', '#fffbec'],
    power: 0.72,
    shots: 48,
    duration: 2.85,
    description:
      'Una tira de papel rojo con destellos blancos y humo bajo. Las 500 detonaciones del nombre comercial se representan en 48 grupos.',
    reference: cm + 'traca-500-petardos-y-luz/',
  },
  {
    id: 'luz-1500',
    name: 'Noches de Luz 1500',
    label: 'Luz 1500',
    kind: 'chain',
    pattern: 'crackle',
    wrap: '#ad2421',
    colors: ['#ffac49', '#fff1d0'],
    power: 0.76,
    shots: 72,
    duration: 4.7,
    description:
      'Al desplegar la bobina granate queda una curva de papel muy tupida. El simulador agrupa los destellos en 72 secciones.',
    reference: cm + 'traca-1500-petardos-y-luz/',
  },
  {
    id: 'luz-5000',
    name: 'Noches de Luz 5000',
    label: 'Luz 5000',
    kind: 'chain',
    pattern: 'crackle',
    wrap: '#a43721',
    colors: ['#ffd881', '#fffcf0'],
    power: 0.82,
    shots: 104,
    duration: 6.95,
    description:
      'La bobina grande se extiende en una cinta roja ondulada. Sus 104 grupos simulados dejan nubes de humo que se juntan con el viento.',
    reference: cm + 'traca-5000-petardos-y-luz/',
  },
]

// Scene units after height normalization, shared across physics and rendering.
const sizes: Record<string, number> = {
  'traca-bambi': 0.24,
  'traca-chinos': 0.39,
  'traca-pajaro': 0.66,
  'traca-30': 3.59,
  'traca-50': 4.81,
  'traca-corta': 1.82,
  'luz-500': 1.22,
  'luz-1500': 1.78,
  'luz-5000': 2.42,
}
export const chainSize = (id: string) => sizes[id] ?? 2.8

// Controls of the virtual paper solver, never real product measurements.
// A compact strip carries tension along its seam. A loose garland permits
// much more independent sideways movement of each paper body.
export interface ChainStyle {
  layout: 'folds' | 'open' | 'pairs'
  curve: number
  body: number
  jacket: number
  coupling: number
  recoil: number
  ripple: number
  flecks: number
  flash: boolean
}

const valencia: ChainStyle = {
  layout: 'folds',
  curve: 0.07,
  body: 0.034,
  jacket: 0.00404,
  coupling: 1,
  recoil: 1,
  ripple: 1,
  flecks: 5,
  flash: false,
}
const paired: ChainStyle = {
  layout: 'pairs',
  curve: 0.026,
  body: 0.123,
  jacket: 0.018,
  coupling: 2.41,
  recoil: 0.42,
  ripple: 0.35,
  flecks: 3,
  flash: false,
}
const roll: ChainStyle = {
  ...paired,
  curve: 0.047,
  body: 0.063,
  jacket: 0.0068,
  coupling: 2.92,
  recoil: 0.49,
  ripple: 0.33,
  flecks: 3,
  flash: true,
}
const styles: Record<string, ChainStyle> = {
  'traca-corta': {
    ...valencia,
    layout: 'open',
    curve: 0.102,
    body: 0.049,
    jacket: 0.0057,
    coupling: 0.89,
    recoil: 0.82,
    ripple: 0.72,
  },
  'traca-30': { ...valencia, curve: 0.055, body: 0.025, jacket: 0.0032 },
  'traca-50': { ...valencia, curve: 0.049, body: 0.018, jacket: 0.0026 },
  'traca-chinos': paired,
  'traca-bambi': {
    ...paired,
    curve: 0.019,
    body: 0.148,
    jacket: 0.033,
    coupling: 2.04,
    recoil: 0.365,
    ripple: 0.42,
    flecks: 2,
  },
  'traca-pajaro': {
    ...paired,
    curve: 0.037,
    body: 0.084,
    jacket: 0.0096,
    coupling: 3.17,
    recoil: 0.44,
    ripple: 0.33,
  },
  'luz-500': roll,
  'luz-1500': { ...roll, curve: 0.073, body: 0.048, jacket: 0.0051, coupling: 2.61, recoil: 0.52, ripple: 0.36 },
  'luz-5000': {
    ...roll,
    curve: 0.089,
    body: 0.035,
    jacket: 0.0039,
    coupling: 2.47,
    recoil: 0.55,
    ripple: 0.39,
    flecks: 2,
  },
}
export const chainStyle = (id: string) => styles[id] ?? valencia

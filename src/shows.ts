import type { Product } from './catalog'
import type { SkyEffect } from './effects'

// These are show cues in the virtual theatre, never sampled animation tracks.
// The artist specifies timing, relative heading, tier and size. Flight handles
// the independent ascent, drift and opening of every light in the score.
export interface ShowShot {
  at: number
  effect: SkyEffect
  color: number
  lane: number
  tier: number
  depth: number
  size: number
}
interface Program {
  duration: number
  formation: string
  effects: SkyEffect[]
  shots: readonly ShowShot[]
}
export const shows: Product[] = []
const programs = new Map<string, Program>()
export const showProgram = (p: Product) => programs.get(p.id)
export const showShot = (p: Product, index: number) => showProgram(p)?.shots[index]

type Row = ShowShot[]
type Layout = 'level' | 'high' | 'low' | 'arch' | 'bowl' | 'W' | 'M' | 'stairs' | 'reverse'
function solo(at: number, effect: SkyEffect, color = 0, lane = 0, tier = 0.72, depth = 0, size = 1): Row {
  return [{ at, effect, color, lane, tier, depth, size }]
}

function pair(
  at: number,
  effect: SkyEffect,
  color: number,
  width = 0.66,
  tier = 0.54,
  delay = 0,
  other = effect,
  accent = color,
): Row {
  return [
    ...solo(at, effect, color, -width, tier, 0, 0.82),
    ...solo(at + delay, other, accent, width, tier, 0, 0.82),
  ]
}

// For a chord, each voice has its own effect. A sweep repeats a motif in
// travelling order, so a returning wave can have an independent direction,
// tempo and palette. Rows with alternating tiers open in two distinct beats.
function fan(
  at: number,
  effects: SkyEffect[],
  palette: number[],
  layout: Layout = 'arch',
  step = 0,
  width = 1,
  count = effects.length,
): Row {
  const size = count <= 3 ? 0.72 : count <= 5 ? 0.56 : 0.47
  return Array.from({ length: count }, (_, i) => {
    const u = i / (count - 1)
    const lane = 2 * u - 1
    const tier = {
      level: 0.54,
      high: 0.81,
      low: 0.16,
      arch: 0.96 - 0.8 * lane * lane,
      bowl: 0.13 + 0.79 * lane * lane,
      W: i % 2 ? 0.12 : 0.88,
      M: i % 2 ? 0.88 : 0.12,
      stairs: 0.08 + 0.84 * u,
      reverse: 0.92 - 0.84 * u,
    }[layout]
    return {
      at: at + i * Math.abs(step),
      effect: effects[i % effects.length],
      color: palette[i % palette.length],
      lane: lane * width * (step < 0 ? -1 : 1),
      tier,
      depth: 0,
      size,
    }
  })
}

function orbit(at: number, count: number, step: number, effects: SkyEffect[], colors: number[], turns = 1): Row {
  return Array.from({ length: count }, (_, i) => {
    const a = (turns * 2 * Math.PI * i) / count
    return {
      at: at + i * step,
      effect: effects[i % effects.length],
      color: colors[i % colors.length],
      lane: 0.87 * Math.sin(a),
      tier: 0.5 + 0.43 * Math.cos(a),
      depth: Math.cos(a),
      size: 0.58,
    }
  })
}

function show(
  slug: string,
  name: string,
  label: string,
  wrap: string,
  colors: string[],
  formation: string,
  description: string,
  ...rows: Row[]
) {
  const id = 'af-' + slug
  const shots = rows.flat().sort((a, b) => a.at - b.at)
  const effects = [...new Set(shots.map((s) => s.effect))]
  const duration = Math.ceil(shots[shots.length - 1].at + 0.55)
  programs.set(id, { duration, formation, effects, shots })
  shows.push({
    id,
    name,
    label,
    wrap,
    colors,
    trailColor: colors[0],
    description,
    kind: 'cake',
    shots: shots.length,
    duration,
    power: 1,
    pattern: 'multi',
    reference: '',
  })
}

const gold = '#ffb83d',
  silver = '#deedff',
  amber = '#ff7320',
  lemon = '#ffeb45',
  ruby = '#ff183b',
  rose = '#ff4fa5',
  lilac = '#c871ff',
  violet = '#914cff',
  sky = '#45baff',
  blue = '#3370ff',
  ice = '#64fff9',
  jade = '#46ff92',
  lime = '#a8ff42'

// The opening set introduces the contrast between travelling rows, chords,
// isolated figures, layered crowns and falling curtains.
show(
  'gran-via',
  'Gran Vía',
  'GRAN VÍA',
  '#991c42',
  [gold, ruby, blue, silver, jade],
  'Gran final en W',
  'Una estrella abre el paseo. Dos barridos de color dan paso a palmeras, coronas dobles y tres oleadas de oro y plata.',
  solo(0, 'star', 0),
  pair(2.1, 'dahlia', 1, 0.68, 0.58, 0, 'dahlia', 2),
  fan(4.3, ['crossette', 'pistil'], [1, 2, 4], 'level', 0.19, 1, 7),
  fan(6.7, ['strobe', 'peony'], [3, 1, 2], 'low', -0.16, 1, 7),
  fan(9.1, ['palm', 'chrysanthemum', 'palm'], [4, 0, 4], 'arch'),
  pair(11.45, 'twin', 2, 0.65, 0.61, 0, 'twin', 1),
  fan(13.7, ['brocade', 'strobe', 'brocade', 'strobe', 'brocade'], [0, 3], 'W'),
  fan(15.85, ['snow', 'kamuro', 'snow', 'kamuro', 'snow'], [3, 0], 'M'),
  fan(17.65, ['willow', 'crackle', 'palm', 'crackle', 'kamuro', 'crackle', 'willow'], [0, 3], 'W'),
)

show(
  'planetario',
  'Planetario',
  'ÓRBITAS',
  '#282063',
  [ice, violet, gold, rose, silver],
  'Órbita',
  'Saturno y dos anillos de distinto color. Una ronda de flores rodea el átomo central antes del cierre estelar.',
  solo(0, 'saturn'),
  pair(2.8, 'double-ring', 1, 0.74, 0.52, 0, 'double-ring', 3),
  orbit(5.5, 10, 0.3, ['peony', 'strobe'], [0, 4, 3]),
  solo(8.7, 'atom', 2, 0, 0.57),
  pair(11.4, 'spiral', 3, 0.68, 0.45, 0, 'spiral', 0),
  fan(14.1, ['star', 'saturn', 'star'], [4, 2, 4], 'arch'),
)

show(
  'azahar',
  'Azahar',
  'AZAHAR',
  '#12685b',
  [silver, jade, lemon, rose],
  'Jardín en V',
  'Flores blancas y mariposas sobre hojas verdes. Los pares se abren cada vez más hasta llenar el cielo de pétalos.',
  solo(0, 'flower'),
  pair(2.6, 'leaves', 1, 0.38, 0.27, 0.38),
  pair(4.9, 'butterfly', 2, 0.64, 0.52, 0.44, 'butterfly', 3),
  pair(7.5, 'bouquet', 1, 0.94, 0.66),
  solo(7.85, 'flower', 0, 0, 0.21, 0, 0.75),
  fan(10.6, ['dahlia', 'pistil', 'flower', 'pistil', 'dahlia'], [3, 2, 0, 2, 3], 'W'),
)

show(
  'marea-viva',
  'Marea viva',
  'MAREA',
  '#126490',
  [blue, ice, jade, silver],
  'Olas cruzadas',
  'Bancos de peces viajan en direcciones contrarias. Medusas turquesas descienden sobre una última ola de espuma.',
  fan(0, ['fish'], [0, 1, 2], 'stairs', 0.32, 1, 6),
  fan(2.7, ['fish', 'crossette'], [2, 1], 'stairs', -0.28, 1, 6),
  pair(5.7, 'jellyfish', 1, 0.68, 0.85, 0.5),
  solo(7.2, 'waterfall', 0, 0, 0.58),
  fan(10.25, ['jellyfish', 'snow', 'jellyfish', 'snow', 'jellyfish'], [1, 3], 'W'),
  fan(12.4, ['snow', 'fish'], [3, 1], 'low', 0.15, 1, 7),
)

show(
  'mascara',
  'Baile de máscaras',
  'MÁSCARA',
  '#b02478',
  [lemon, rose, lilac, ice],
  'Figuras en dúo',
  'Una sonrisa, dos corazones y un baile de mariposas. Las estrellas giran alrededor de la última sonrisa.',
  solo(0, 'smile'),
  pair(2.75, 'heart', 1, 0.72, 0.6, 0.28, 'heart', 2),
  solo(5.75, 'butterfly', 3, -0.36, 0.69),
  solo(7.2, 'butterfly', 1, 0.48, 0.39),
  orbit(9.8, 8, 0.34, ['star'], [0, 2, 3, 1]),
  solo(13.05, 'smile', 0),
)

show(
  'cremallera',
  'Cremallera',
  'ZIGZAG',
  '#b92726',
  [ruby, ice, lemon, jade],
  'Barrido en Z',
  'Tres líneas cada vez más rápidas cosen el cielo de lado a lado. Las últimas cruces se parten en cuatro.',
  fan(0, ['peony', 'dahlia'], [0, 1], 'low', 0.29, 1, 7),
  fan(2.45, ['strobe', 'pistil'], [2, 3], 'stairs', -0.21, 1, 7),
  fan(4.7, ['spider'], [0, 1, 2, 3], 'high', 0.14, 1, 7),
  fan(6.65, ['crossette'], [0, 1, 2, 3, 2, 1, 0], 'M', 0, 1, 7),
)

show(
  'nieve',
  'Primera nieve',
  'NIEVE',
  '#385997',
  [silver, ice, blue, lilac],
  'Cortina',
  'Destellos fríos y pausas largas. De una línea azul cae la primera nevada y dos cascadas cierran la escena.',
  pair(0, 'strobe', 1, 0.75, 0.72, 0.65),
  solo(3.2, 'ghost', 3, 0, 0.83),
  fan(6.6, ['snow'], [2, 0, 2], 'high', 0, 0.86, 3),
  fan(10.4, ['snow'], [0, 1], 'high', -0.23, 1, 5),
  pair(14.75, 'waterfall', 0, 0.58, 0.93),
)

show(
  'dorada',
  'Hora dorada',
  'OCASO',
  '#9c461d',
  [gold, amber, lemon, ruby, silver, blue],
  'Doble bóveda',
  'Dos barridos se cruzan bajo las coronas rojas y azules. Los sauces se solapan con los kamuros hasta formar un único manto de oro.',
  pair(0, 'pistil', 3, 0.65, 0.9, 0, 'pistil', 5),
  fan(1.76, ['palm'], [4, 0], 'low', 0.28, 1, 4),
  fan(1.76, ['palm'], [0, 4], 'low', -0.28, 1, 4),
  solo(4.6, 'chrysanthemum', 3, 0, 0.91),
  pair(5.2, 'brocade', 0, 0.94, 0.39),
  fan(7.5, ['kamuro', 'willow', 'kamuro'], [0], 'high'),
  pair(8.9, 'willow', 0, 0.52, 0.5),
  fan(10.3, ['willow', 'kamuro', 'willow'], [0], 'arch'),
  fan(11.7, ['kamuro', 'willow'], [0], 'W', 0, 1, 5),
  fan(13.1, ['willow', 'kamuro', 'willow'], [0], 'high'),
)

// Short studies leave room between the figures.
show(
  'origami',
  'Origami',
  'ORIGAMI',
  '#e3335a',
  [ruby, silver, lilac],
  'Pliegues',
  'Un cubo flota sobre tres flores de papel. Dos mariposas se separan antes de que el cielo vuelva a plegarse.',
  solo(0, 'cube', 1),
  fan(2.85, ['flower', 'flower', 'flower'], [0, 2, 0], 'bowl'),
  pair(5.5, 'butterfly', 0, 0.65, 0.52, 0, 'butterfly', 2),
  fan(8.35, ['leaves', 'cube', 'leaves'], [0, 1, 0]),
)

show(
  'eclipse',
  'Eclipse lunar',
  'ECLIPSE',
  '#1d1d39',
  [amber, ruby, silver],
  'Pulsos',
  'Un doble halo y dos lunas rojas pierden la luz por un instante. La corona regresa con un destello de plata.',
  solo(0, 'double-ring'),
  pair(2.7, 'ghost', 1),
  solo(5.3, 'ghost', 0),
  pair(8.3, 'pistil', 1, 0.84, 0.31),
  solo(8.6, 'saturn', 0, 0, 0.92),
  pair(10.95, 'strobe', 2, 0.68, 0.61),
)

show(
  'colmena',
  'Colmena',
  'COLMENA',
  '#c46418',
  [lemon, gold, lime],
  'Enjambre',
  'Dos flores amarillas dan paso a un enjambre. Las abejas se dispersan por debajo de un gran ramo verde.',
  pair(0, 'flower', 0),
  solo(2.25, 'bees', 1),
  fan(4.4, ['bees', 'bouquet', 'bees'], [0, 2, 0], 'arch'),
  pair(5, 'bees', 1, 0.44, 0.31, 0.3),
  solo(6.7, 'bouquet', 2),
)

show(
  'latido',
  'Latido',
  'LATIDO',
  '#d42941',
  [ruby, rose, gold],
  'Eco en V',
  'Un corazón. Dos golpes de luz. La respuesta llega desde el lado contrario y los dos corazones se encuentran.',
  solo(0, 'heart', 0, -0.5),
  solo(2, 'peony', 1, 0.56, 0.25),
  solo(2.52, 'strobe', 2, 0.82, 0.78),
  solo(4.85, 'heart', 1, 0.5),
  solo(6.85, 'peony', 0, -0.56, 0.25),
  solo(7.37, 'strobe', 2, -0.82, 0.78),
  pair(9.8, 'heart', 0, 0.58, 0.64, 0, 'heart', 1),
  solo(12.2, 'twin', 2),
)

// Rhythmic experiments. Crossing patterns change tier as the lanes exchange sides.
show(
  'contrapunto',
  'Contrapunto',
  'DÚO',
  '#452d88',
  [violet, ice, silver],
  'Cruce en X',
  'Dos voces de color intercambian alturas. Las puntas se dividen en cruces y se reúnen en una araña de plata.',
  ...[1, 0.65, 0.32, 0, -0.32, -0.65, -1].map((x, i) => [
    ...solo(i * 0.68, 'dahlia', 0, x, 0.48 - 0.42 * x, -0.4, 0.56),
    ...solo(i * 0.68 + 0.08, 'peony', 1, -x, 0.48 + 0.42 * x, 0.4, 0.56),
  ]),
  fan(6.2, ['crossette'], [0, 1], 'stairs', 0.14, 1, 5),
  fan(6.4, ['crossette'], [1, 0], 'stairs', -0.14, 1, 5),
  solo(8.85, 'spider', 2),
)

show(
  'escalera',
  'Escalera de luz',
  'ESCALERA',
  '#303d80',
  [blue, sky, ice, jade, lemon, gold, amber],
  'Peldaños',
  'Siete peldaños del azul al naranja. El descenso acelera hasta convertirse en una fila de peonías de siete colores.',
  fan(0, ['pistil'], [0, 1, 2, 3, 4, 5, 6], 'stairs', 0.64, 1, 7),
  fan(5.65, ['chrysanthemum'], [6, 5, 4, 3, 2, 1, 0], 'reverse', -0.46, 1, 7),
  fan(9.65, ['peony'], [0, 1, 2, 3, 4, 5, 6], 'level', 0, 1, 7),
)

show(
  'sismografo',
  'Sismógrafo',
  'SISMO',
  '#498025',
  [lime, silver, ruby],
  'Dientes de sierra',
  'Puntos verdes saltan entre dos alturas. Una sacudida blanca recorre el cielo y termina en un crujido rojo.',
  fan(0, ['strobe', 'palm'], [0], 'W', 0.44, 1, 9),
  fan(4.2, ['spider'], [1], 'M', -0.31, 1, 9),
  pair(7.65, 'crackle', 2, 0.92, 0.46),
  pair(8, 'crackle', 2, 0.46, 0.75),
  solo(8.5, 'crackle', 2),
)

show(
  'abanicos',
  'Cinco abanicos',
  'ABANICOS',
  '#941b27',
  [ruby, lemon, rose, gold, silver],
  'Abanico en W',
  'Cinco abanicos con una pausa entre colores. Los arcos se invierten y el último combina brocado y centelleos.',
  fan(0, ['palm'], [0], 'arch', 0, 1, 5),
  fan(2.9, ['dahlia'], [1], 'bowl', 0, 1, 5),
  fan(5.8, ['chrysanthemum'], [2], 'W', 0, 1, 5),
  fan(8.7, ['brocade'], [3], 'M', 0, 1, 5),
  fan(11.6, ['brocade', 'strobe'], [3, 4], 'W', 0, 1, 5),
)

show(
  'pendulo',
  'Péndulo',
  'PÉNDULO',
  '#184c77',
  [sky, amber, silver],
  'Vaivén',
  'Una luz azul oscila de lado a lado. El arco se estrecha hasta detenerse en el centro y vuelve a abrirse en oro.',
  ...[1, -0.93, 0.82, -0.69, 0.54, -0.4, 0.28, -0.15, 0].map((x, i) =>
    solo(
      i * 1.24 - i * i * 0.059,
      i === 8 ? 'atom' : i % 2 ? 'peony' : 'pistil',
      i === 8 ? 2 : 0,
      x,
      0.16 + 0.68 * x * x,
      0,
      0.72,
    ),
  ),
  pair(8.9, 'palm', 1, 0.47, 0.48),
  pair(9.45, 'horsetail', 1, 0.96, 0.88),
)

show(
  'torbellino',
  'Torbellino',
  'VÓRTICE',
  '#602d9e',
  [lilac, ice, jade, gold],
  'Doble giro',
  'Una espiral se abre en el centro. Dos vueltas de chispas cambian de sentido y una flor de oro detiene el giro.',
  solo(0, 'spiral'),
  orbit(2.8, 12, 0.24, ['strobe', 'peony'], [0, 1]),
  orbit(6.45, 12, 0.17, ['crossette', 'pistil'], [2, 1], -1),
  solo(9.7, 'flower', 3),
)

// Long-form shows. Their final rows overlap the falling lights of the previous movement.
show(
  'invernadero',
  'Invernadero',
  'JARDÍN',
  '#1c653e',
  [jade, rose, lilac, lemon, silver],
  'Capas',
  'Las hojas caen entre dalias y peonías. Las flores atraen mariposas y abejas justo antes de la lluvia.',
  fan(0, ['leaves'], [0], 'high', 0.33, 1, 5),
  pair(2.95, 'dahlia', 1, 0.7, 0.29, 0.37, 'peony', 2),
  solo(5.6, 'flower', 3),
  pair(7.95, 'butterfly', 2, 0.79, 0.64, 0, 'butterfly', 1),
  fan(10.3, ['bees', 'pistil'], [3, 0], 'arch', -0.35, 1, 5),
  fan(13.45, ['bouquet', 'flower', 'bouquet'], [2, 1, 2]),
  fan(16.7, ['waterfall', 'snow'], [0, 4], 'W', 0.16, 1, 5),
)

show(
  'medianoche',
  'Medianoche',
  'LAS DOCE',
  '#222354',
  [silver, gold, blue],
  'Doce pulsos',
  'Doce campanadas de luz recorren la esfera del reloj. Tras una pausa, las dos agujas se llenan de estrellas.',
  orbit(0, 12, 1.08, ['strobe', 'strobe', 'double-ring'], [0, 0, 1]),
  fan(14.55, ['star'], [2, 0, 1], 'stairs', 0.19, 1, 5),
  fan(14.75, ['star'], [2, 0, 1], 'stairs', -0.19, 1, 5),
  fan(17.2, ['kamuro', 'brocade', 'kamuro'], [1, 0, 1], 'high'),
)

show(
  'levante',
  'Viento de levante',
  'LEVANTE',
  '#16668c',
  [ice, blue, gold, silver],
  'Deriva lateral',
  'Ráfagas de hojas y colas de caballo avanzan desde el mismo lado. Entre las cortinas aparecen medusas azules.',
  fan(0, ['leaves'], [2, 0], 'level', -0.52, 1, 5),
  fan(3.9, ['horsetail'], [3, 2], 'high', -0.44, 1, 5),
  pair(8.1, 'jellyfish', 1, 0.75, 0.83, 0.61),
  fan(11.6, ['waterfall'], [1, 0], 'high', -0.32, 1, 5),
  fan(15.45, ['fish', 'snow'], [0, 3], 'low', -0.22, 1, 7),
  solo(16.35, 'willow', 2, 0, 0.95),
)

show(
  'geometria',
  'Geometría nocturna',
  'TRAZOS',
  '#75274d',
  [rose, ice, lemon, violet],
  'Galería',
  'Una colección de figuras con tiempo para ver cada trazo. Del cubo a las órbitas, de las órbitas a las estrellas.',
  solo(0, 'cube'),
  solo(2.8, 'atom', 1),
  pair(5.6, 'saturn', 2, 0.73, 0.6, 0.21, 'double-ring', 3),
  solo(8.9, 'spiral', 0),
  pair(11.9, 'flower', 1, 0.72, 0.63, 0, 'butterfly', 0),
  solo(15, 'heart', 3),
  fan(17.9, ['star', 'star', 'star'], [1, 2, 0], 'bowl'),
)

show(
  'tormenta',
  'Tormenta seca',
  'TRUENO',
  '#77281d',
  [amber, lemon, silver, ruby],
  'Crescendo',
  'Fuegos que se apagan y vuelven. Crece el ritmo entre arañas y cruces hasta una tormenta de chisporroteos.',
  solo(0, 'ghost', 3),
  pair(3.25, 'ghost', 0, 0.73, 0.44, 0.28),
  fan(6.85, ['spider'], [1, 0, 1], 'arch', 0.54, 1, 3),
  fan(9.85, ['twin'], [2, 3], 'level', -0.38, 1, 5),
  fan(12.7, ['crossette'], [0, 1], 'bowl', 0.23, 1, 5),
  fan(14.75, ['crackle'], [3, 2], 'W', -0.12, 1, 7),
  fan(16.05, ['crackle', 'spider'], [2, 1], 'M', 0, 1, 7),
)

show(
  'apoteosis',
  'Apoteosis',
  'APOTEOSIS',
  '#69183e',
  [gold, ruby, blue, jade, silver, lilac],
  'Cuatro actos',
  'Órbitas, flores, barridos de color y un gran final en cuatro alturas. Las coronas de oro quedan suspendidas sobre la plata.',
  solo(0, 'atom', 4),
  pair(2.85, 'saturn', 2, 0.72, 0.49, 0, 'saturn', 1),
  orbit(5.4, 10, 0.3, ['peony', 'strobe'], [0, 5, 4]),
  fan(10.1, ['dahlia', 'flower', 'dahlia'], [5, 3, 5]),
  fan(12.55, ['pistil', 'bouquet'], [1, 0], 'M', 0, 1, 5),
  pair(15.25, 'butterfly', 1, 0.71, 0.66, 0, 'butterfly', 2),
  fan(18.3, ['palm', 'spider'], [0, 3], 'stairs', 0.25, 1, 7),
  fan(20.8, ['crossette', 'twin'], [2, 1], 'stairs', -0.2, 1, 7),
  fan(23.05, ['strobe', 'peony'], [4, 5], 'level', 0.15, 1, 7),
  fan(26.4, ['brocade'], [0], 'arch', 0, 1, 5),
  fan(28.55, ['willow', 'horsetail'], [0, 4], 'W', 0, 1, 7),
  fan(30.8, ['kamuro'], [0], 'high', 0, 0.86, 3),
  fan(31.3, ['snow'], [4], 'low', 0, 1, 7),
)

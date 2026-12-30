import type { Identity } from './identity'
import type { Product } from '../catalog'

const photoRoot = 'https://petardoscm.com/wp-content/uploads/2023/05/'
const cm = 'https://petardoscm.com/producto/'
function box(title: string, slug: string, photo: string, amount: number, base: string, accent: string): Identity {
  return {
    title,
    source: cm + slug + '/',
    status: 'documented',
    format: (amount === 3 ? 'Bolsa' : 'Caja') + ' de ' + amount,
    photo: photoRoot + photo,
    base,
    accent,
  }
}
export const crackerIdentity: Record<string, Identity> = {
  'chen-chins': box('100 Chen Chins', '100-chen-chins', '048_CHEN_CHINS_100.jpg', 100, '#dcdac3', '#dc3024'),
  'mega-folloneros': box(
    '25 Mega Folloneros',
    '25-mega-folloneros',
    '052_MEGAFOLLONEROS_25.jpg',
    25,
    '#b65121',
    '#ffd242',
  ),
  terminators: box('10 Terminators', '10-terminators', '055_TERMINATORS_20.jpg', 10, '#c6afce', '#da4434'),
  'bola-atomica': box(
    '3 Bola Atómica',
    'mega-traca-250-picos',
    '049-Tres-Bola-Atomica-938x800.png',
    3,
    '#441324',
    '#ffc54a',
  ),
}
function profile(id: string, name: string, wrap: string, power: number, description: string): Product {
  return {
    id,
    name,
    label: name,
    kind: 'cracker',
    pattern: 'crackle',
    wrap,
    colors: ['#ffd17f', '#fffde8'],
    power,
    shots: 1,
    duration: 0.12,
    description,
    reference: crackerIdentity[id].source,
  }
}
export const crackers: Product[] = [
  profile(
    'chen-chins',
    'Chen Chins',
    '#cf3020',
    0.3,
    'Tubos de papel con rosetas blancas sobre rojo o verde. Golpe corto, chispas finas y un resto ligero de color.',
  ),
  profile(
    'mega-folloneros',
    'Mega Folloneros',
    '#a77748',
    0.62,
    'Papel kraft mate con pliegues en los dos extremos. Una nube baja deja pequeñas fibras tostadas sobre la calle.',
  ),
  profile(
    'terminators',
    'Terminators',
    '#d29644',
    0.95,
    'Envoltura ocre de cuello claro y cola de papel aplastada. El destello blanco deja una nube de contorno irregular.',
  ),
  profile(
    'bola-atomica',
    'Bola Atómica',
    '#babec4',
    0.76,
    'Esfera con pliegues plateados. Ruede o rebote, el destello conserva su última posición en la calzada.',
  ),
]
// Display sizes expressed in game coordinates. They include the fuse.
const lengths: Record<string, number> = {
  'chen-chins': 0.119,
  'mega-folloneros': 0.206,
  terminators: 0.265,
  'bola-atomica': 0.156,
  nitro: 0.239,
  'silba-skull': 0.211,
  nagasaki: 0.295,
  demolition: 0.277,
  ragnarok: 0.324,
  storm: 0.283,
  apocalypse: 0.32,
}
export const crackerSize = (id: string) => lengths[id] ?? 0.25

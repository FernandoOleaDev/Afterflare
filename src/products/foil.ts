import * as T from 'three'

// Pressed envelope, faceted creases and pinched collar.
export function foil(detailed: boolean) {
  const m = new T.SphereGeometry(0.328, detailed ? 104 : 48, detailed ? 75 : 33)
  const p = m.attributes.position
  const c = new T.BufferAttribute(new Float32Array(p.count * 3), 3)
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i)
    const a = Math.atan2(z, x)
    const flutes = Math.sin(23 * a + 7 * y) + 0.45 * Math.sin(19 * a - 5 * y)
    const fold = Math.abs(Math.sin(21 * x + 16 * y + 4 * Math.sin(8 * z))) ** 0.34
    const second = Math.abs(Math.cos(22 * z + 7 * y + Math.sin(7 * x) * 4))
    const r =
      1 + 0.025 * flutes + 0.066 * (fold - 0.8) + 0.051 * (second - 0.5) + 0.011 * Math.cos(83 * x + 96 * y)
    const t = T.MathUtils.smoothstep(y, 0.21, 0.328)
    p.setXYZ(i, x * r * (1 - 0.41 * t), y * r * 0.954 + 0.06 * t, z * r * (1 - 0.41 * t))
    const l = 0.63 + fold * 0.23 + 0.14 * second
    c.setXYZ(i, l * 0.99, l, l * 1.04)
  }
  m.setAttribute('color', c)
  m.computeVertexNormals()
  return m
}

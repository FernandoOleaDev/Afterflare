import { strict as assert } from 'node:assert'

// An old bookmark must listen from the real camera too. Exercise actual
// controls in the production player, without importing simulator state.
export async function checkListener(page, base, snap) {
  const u = new URL(base)
  u.searchParams.set('escucha', '600')
  u.searchParams.set('mediciones', '')
  u.hash = 'color-show'
  await page.goto(u.href)
  await page.waitForSelector('#launch:enabled', { timeout: 90000 })
  const press = (key) => page.keyboard.press(key)
  const read = async () =>
    page.evaluate(() => {
      const text = (sel) => document.querySelector(sel).textContent
      return {
        name: text('#ear-source'),
        metres: parseFloat(text('#ear-distance').replace(',', '.')),
        ms: parseFloat(text('#ear-delay')),
      }
    })
  await page.locator('#listen').click()
  await page.waitForFunction(() => parseFloat(document.querySelector('#ear-distance').textContent) < 5)
  await page.waitForTimeout(420)
  const slider = page.locator('#delay-factor')
  assert.equal(await slider.inputValue(), '2')
  const near = await read()
  await page.locator('[data-delay="4"]').click()
  assert.equal(await page.locator('#delay-example').textContent(), '1078 ms')
  assert.ok(Math.abs((await read()).ms - near.ms) < 2, 'near field stretched')
  await slider.fill('2.5')
  assert.equal(await page.locator('#delay-badge').textContent(), '2,5×')
  await page.reload()
  await page.waitForSelector('#launch:enabled', { timeout: 90000 })
  assert.equal(await slider.inputValue(), '2.5')
  await page.locator('#listen').click()
  await page.locator('[data-delay="2"]').click()
  await page.waitForTimeout(760)
  assert.equal(await page.locator('#delay-example').textContent(), '554 ms')
  assert.ok(near.metres < 5 && near.ms < 16)
  await page.locator('#scene').hover({ position: { x: 140, y: 205 } })
  await page.mouse.wheel(0, -340)
  await page.waitForTimeout(270)
  assert.ok(Math.abs((await read()).metres - near.metres) < 0.2, 'lens zoom moved the ear')
  await page.keyboard.down('s')
  await page.waitForTimeout(840)
  await page.keyboard.up('s')
  const back = await read()
  assert.ok(back.metres > near.metres + 1 && back.ms > near.ms + 2, 'walking away did not increase travel time')
  await press('r')
  await page.waitForTimeout(1000)
  const street = await read()
  assert.ok(street.metres > 4.5 && street.metres < 6 && street.ms >= 12 && street.ms < 19, 'home camera')
  await press('t')
  await page.waitForTimeout(940)
  await press('Space')
  await page.waitForFunction(() => document.querySelector('#ear-source').textContent === 'Mecha')
  const fuse = await read()
  await page.waitForFunction(
    () =>
      document.querySelector('#ear-source').textContent === 'En vuelo' &&
      parseFloat(document.querySelector('#ear-distance').textContent) > 15,
  )
  const flight = await read()
  await page.waitForFunction(() => document.querySelector('#instruments output').textContent.includes('Apertura'))
  const burst = await read()
  await page.waitForFunction(() => document.querySelector('#instruments h3').textContent === 'Altura de apertura')
  const height = parseFloat(await page.locator('#instruments strong').textContent())
  assert.ok(height > 60 && burst.ms > 300, 'large rocket opened too close')

  assert.ok(
    fuse.ms < 18 && flight.ms > fuse.ms && burst.ms > flight.ms && burst.ms < 730,
    'camera range during launch',
  )
  for (const s of [near, back, street, fuse, flight, burst])
    assert.ok(Math.abs(s.ms - ((s.metres + Math.max(0, s.metres - 10)) * 1000) / 343.2) < 4, JSON.stringify(s))
  await page.waitForTimeout(630)
  await snap('camera-audio')
  await page.locator('[data-delay="1"]').click()
  assert.ok((await read()).ms < burst.ms * 0.65, '1× restores natural propagation')
  await press('Escape')
  await press('Escape')
  await press('g')
  await page.locator('#camera').click()
  assert.ok(await page.locator('#setback').isVisible())
  await page.locator('#setback').fill('240')
  await press('Escape')
  await page.waitForTimeout(1000)
  await page.locator('#listen').click()
  await page.waitForFunction(() => parseFloat(document.querySelector('#ear-distance').textContent) > 235)
  const hill = await read()
  assert.ok(hill.ms > 680)
  await press('Space')
  await page.waitForFunction(() =>
    document.querySelector('#instruments output').textContent.includes('Onda en camino'),
  )
  const farFlash = await read()
  await page.waitForFunction(() => document.querySelector('#instruments output').textContent.includes('Apertura'))
  const farBurst = await read()
  assert.ok(farBurst.ms > 600 && Math.abs(farBurst.ms - farFlash.ms) < 4, 'stationary listener')
  assert.ok(Math.abs(farBurst.ms - (farBurst.metres * 1000) / 343.2) < 4)
  await snap('overlook')
  // Leave the meter open after switching cameras. The previous arrival
  // stays frozen in J while the meter follows the current lens.
  const stored = await page.locator('#instruments output').textContent()
  await press('t')
  await page.waitForTimeout(680)
  assert.ok((await read()).metres < 135)
  assert.equal(await page.locator('#instruments output').textContent(), stored)
  await press('Escape')
  await press('Escape')
  console.log('Camera distances', { near, back, street, fuse, flight, burst, height, hill, farBurst })
}

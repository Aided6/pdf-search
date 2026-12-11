import { expect, test } from 'vitest'
import { accentColors, defaultAccent, readAccent } from './accent'

test('uses readable foregrounds for very light, very dark and midtone accents', () => {
  expect(accentColors('#ffffff').foreground).toBe('#000')
  expect(accentColors('#000000').foreground).toBe('#fff')
  expect(accentColors('#777777').foreground).toBe('#000')
})

test('darkens bright accent text without changing the selected color', () => {
  expect(accentColors('#ffffff').ink).toMatch(/^#[0-6][0-9a-f]{5}$/)
  expect(accentColors('#214a38').ink).toBe('#214a38')
})

test('restores only valid stored colors', () => {
  expect(readAccent(() => '#AbCdEf')).toBe('#abcdef')
  expect(readAccent(() => 'white')).toBe(defaultAccent)
  expect(readAccent(() => null)).toBe(defaultAccent)
  expect(readAccent(() => { throw new Error('Storage unavailable') })).toBe(defaultAccent)
})

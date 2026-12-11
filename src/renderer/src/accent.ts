export const defaultAccent = '#216348'
export const accentStorageKey = 'ok-pdf-public-accent'

export function readAccent(read: () => string | null): string {
  try {
    const color = read()
    if (color && /^#[\da-f]{6}$/i.test(color)) return color.toLowerCase()
  } catch {
    // The picker remains usable when local storage is unavailable.
  }
  return defaultAccent
}

function luminance(rgb: number[]): number {
  const [red, green, blue] = rgb.map((channel) => {
    const value = channel / 255
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

// Keep accent text at 4.5:1 against the viewer, the darkest surface using it.
const maxInkLuminance = (luminance([220, 227, 214]) + 0.05) / 4.5 - 0.05

export function accentColors(color: string) {
  const rgb = [1, 3, 5].map((offset) => Number.parseInt(color.slice(offset, offset + 2), 16))
  const useDarkText = luminance(rgb) >= Math.sqrt(0.05 * 1.05) - 0.05
  let ink = rgb
  while (luminance(ink) > maxInkLuminance) {
    ink = ink.map((channel) => Math.floor(channel * 0.9))
  }
  return {
    foreground: useDarkText ? '#000' : '#fff',
    shade: useDarkText ? '#fff' : '#000',
    ink: `#${ink.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`
  }
}

import { useLayoutEffect, useState } from 'react'
import { accentColors, accentStorageKey, defaultAccent, readAccent } from './accent'

const presets = [
  ['Grøn', defaultAccent],
  ['Blå', '#245b96'],
  ['Turkis', '#217d73'],
  ['Petrol', '#155468'],
  ['Lilla', '#684a98'],
  ['Blomme', '#744667'],
  ['Bordeaux', '#823749'],
  ['Terrakotta', '#a24831'],
  ['Okker', '#956700'],
  ['Skifergrå', '#536575']
]

export function AccentPicker(): React.JSX.Element {
  const [color, setColor] = useState(() => readAccent(() => localStorage.getItem(accentStorageKey)))

  useLayoutEffect(() => {
    const { foreground, shade, ink } = accentColors(color)
    const style = document.documentElement.style
    const customized = color !== defaultAccent
    style.setProperty('--accent-fill', customized ? color : '')
    style.setProperty('--accent-foreground', customized ? foreground : '')
    style.setProperty('--accent-shade', customized ? shade : '')
    style.setProperty('--accent-ink', customized ? ink : '')
  }, [color])

  function chooseColor(next: string): void {
    setColor(next)
    try {
      localStorage.setItem(accentStorageKey, next)
    } catch {
      // The current selection still applies for this session.
    }
  }

  return (
    <div className="accent-picker">
      <label htmlFor="accent-preset">Temafarve</label>
      <select id="accent-preset" value={presets.some(([, value]) => value === color) ? color : 'custom'} onChange={(event) => chooseColor(event.target.value)}>
        {presets.map(([name, value]) => <option key={value} value={value}>{name}</option>)}
        <option value="custom" disabled>Brugerdefineret</option>
      </select>
      <input type="color" value={color} aria-label="Vælg selv en temafarve" title="Vælg selv en temafarve" onChange={(event) => chooseColor(event.target.value)} />
      <button type="button" className="secondary-button" disabled={color === defaultAccent} onClick={() => chooseColor(defaultAccent)}>Nulstil</button>
    </div>
  )
}

export default function Swatch({ color, selected, onClick, bag }) {
  const style = { '--swatch-color': color.hex }
  if (selected) style.outline = '1px solid var(--color-border-active)'
  if (selected) style.outlineOffset = '2px'
  if (!onClick) return <span className={`swatch${bag ? ' swatch--bag' : ''}`} style={style} title={color.name} />
  return (
    <button type="button" className={`swatch${bag ? ' swatch--bag' : ''}`} style={{ ...style, border: 0, padding: 0 }}
      aria-label={color.name} aria-pressed={!!selected} onClick={onClick} />
  )
}

export function SwatchDots({ colors, max = 3 }) {
  const shown = colors.slice(0, max)
  const more = colors.length - shown.length
  return (
    <span style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }}>
      {shown.map((c) => <span key={c.hex} className="swatch-dot" style={{ '--swatch-color': c.hex }} title={c.name} />)}
      {more > 0 && <span className="swatch-dot__more">+{more}</span>}
    </span>
  )
}

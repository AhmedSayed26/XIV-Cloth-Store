export function Chip({ active, children, onClick }) {
  return (
    <button type="button" className={`chip${active ? ' is-active' : ''}`} aria-pressed={!!active} onClick={onClick}>
      {children}
    </button>
  )
}

export function ChipGroup({ options, value, onChange }) {
  return (
    <div className="chip-group ">
      {options.map((o) => (
        <Chip key={o} active={value === o} onClick={() => onChange(value === o ? null : o)}>{o}</Chip>
      ))}
      <button type="button" className="chip" aria-pressed={false} onClick={() => onChange(null)}>Clear</button>
    </div>
  )
}

// Vertical stepper as drawn in the bag: [+] / value / [-] cells.
export default function Qty({ value, onChange }) {
  const cell = { background: 'transparent', cursor: 'pointer' }
  return (
    <div className="qty" role="group" aria-label="Quantity">
      <button type="button" className="qty__cell" style={cell} aria-label="Increase quantity" onClick={() => onChange(value + 1)}>+</button>
      <span className="qty__cell">{value}</span>
      <button type="button" className="qty__cell" style={cell} aria-label="Decrease quantity" onClick={() => onChange(value - 1)}>−</button>
    </div>
  )
}

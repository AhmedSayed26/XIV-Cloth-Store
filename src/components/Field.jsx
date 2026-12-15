import { ChevronDown } from './Icons.jsx'

export function Field({ label, name, as = 'input', options, ...rest }) {
  return (
    <label className="field">
      <span className="type-form-label" style={{ display: 'block' }}>{label}</span>
      {as === 'select' ? (
        <>
          <select className="field__control" name={name} {...rest}>
            {options.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
          <span className="field__chevron" style={{ top: 'auto', bottom: 14, transform: 'none' }}><ChevronDown /></span>
        </>
      ) : (
        <input className="field__control" name={name} placeholder={label} {...rest} />
      )}
    </label>
  )
}

export function FieldRow({ children }) {
  return <div className="field-row">{children}</div>
}

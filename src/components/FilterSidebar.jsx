import { useState } from 'react'
import { ChevronDown, ChevronUp } from './Icons.jsx'

function Section({ title, count, defaultOpen, children }) {
  const [open, setOpen] = useState(!!defaultOpen)
  return (
    <div className={`accordion__item${open ? ' is-open' : ''}`}>
      <button type="button" className="accordion__header" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span>{title} {count > 0 && <span className="accordion__count">({count})</span>}</span>
        {open ? <ChevronUp /> : <ChevronDown />}
      </button>
      <div className="accordion__panel">{children}</div>
    </div>
  )
}

function Option({ label, checked, onChange }) {
  return (
    <label className="type-filter-option" style={{ display: 'flex', alignItems: 'center', gap: 12, lineHeight: '30px', cursor: 'pointer' }}>
      <input type="checkbox" checked={checked} onChange={onChange} style={{ position: 'absolute', opacity: 0 }} />
      <span className="checkbox checkbox--filter" style={checked ? { background: 'var(--color-black)' } : undefined} />
      {label}
    </label>
  )
}

// filters = { types: string[], sizes: string[], colors: string[] }
export default function FilterSidebar({ filters, onToggle, options }) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const totalSelected = filters.types.length + filters.sizes.length + filters.colors.length

  return (
    <aside className={`accordion${drawerOpen ? ' is-drawer-open' : ''}`} aria-label="Filters">
      <button
        type="button"
        className="accordion__toggle type-filter-title"
        aria-expanded={drawerOpen}
        onClick={() => setDrawerOpen((o) => !o)}
      >
        <span>
          Filters{totalSelected > 0 && <span className="accordion__count"> ({totalSelected})</span>}
        </span>
        {drawerOpen ? <ChevronUp /> : <ChevronDown />}
      </button>
      <div className="accordion__body">
        <Section title="Category" count={filters.types.length} defaultOpen>
          {options.types.map((t) => (
            <Option key={t} label={t} checked={filters.types.includes(t)} onChange={() => onToggle('types', t)} />
          ))}
        </Section>
        <Section title="Size" count={filters.sizes.length}>
          {options.sizes.map((s) => (
            <Option key={s} label={s} checked={filters.sizes.includes(s)} onChange={() => onToggle('sizes', s)} />
          ))}
        </Section>
        <Section title="Colour" count={filters.colors.length}>
          {options.colors.map((c) => (
            <Option key={c.name} label={c.name} checked={filters.colors.includes(c.name)} onChange={() => onToggle('colors', c.name)} />
          ))}
        </Section>
      </div>
    </aside>
  )
}

export default function Tabs({ items, value, onChange }) {
  return (
    <div className="tabs" role="tablist">
      {items.map((t) => (
        <button key={t} type="button" role="tab" aria-selected={value === t}
          className={`tabs__item${value === t ? ' is-active' : ''}`}
          style={{ background: 'none', border: 0, padding: 0 }} onClick={() => onChange(t)}>
          {t}
        </button>
      ))}
    </div>
  )
}

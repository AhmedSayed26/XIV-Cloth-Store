export default function Steps({ items, active }) {
  return (
    <ol className="steps" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
      {items.map((label, i) => (
        <li key={label} className={`steps__item${i === active ? ' is-active' : ''}`} aria-current={i === active ? 'step' : undefined}>
          {label}
        </li>
      ))}
    </ol>
  )
}

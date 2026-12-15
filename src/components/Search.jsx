import { SearchIcon } from './Icons.jsx'

export default function Search({ value, onChange, placeholder = 'SEARCH' }) {
  return (
    <label className="search">
      <input
        className="search__placeholder"
        style={{ flex: 1, border: 0, background: 'transparent', outline: 'none', color: 'inherit' }}
        type="search"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search products"
      />
      <SearchIcon />
    </label>
  )
}

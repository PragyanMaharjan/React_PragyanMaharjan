import { Search, X } from 'lucide-react'

export default function SearchBar({ value, onChange }) {
  return (
    <label className="search-wrap">
      <Search size={19} className="search-icon" />
      <input
        type="search"
        placeholder="Search by name, email or company..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Search users"
      />
      {value && <button type="button" className="clear-search" onClick={() => onChange('')} aria-label="Clear search"><X size={17} /></button>}
    </label>
  )
}
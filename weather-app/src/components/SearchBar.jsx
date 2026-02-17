function SearchBar({ value, onChange, onSearch, loading }) {
  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      onSearch()
    }
  }

  return (
    <div className="search-bar">
      <input
        type="text"
        className="input"
        placeholder="Enter city or city, country (e.g. Lahore or Lahore, PK)"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button
        type="button"
        className="primary-button"
        onClick={onSearch}
        disabled={loading}
      >
        {loading ? 'Searching…' : 'Search'}
      </button>
    </div>
  )
}

export default SearchBar


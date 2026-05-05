import './SearchBar.css'

function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="search-container">
      <input
        type="text"
        className="search-input"
        placeholder="Search projects by title, description, or technology..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search projects"
      />
      <span className="search-icon">🔍</span>
    </div>
  )
}

export default SearchBar

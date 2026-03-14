import Shop from "./Shop"

function Search({search, setSearch}) {
    return (
    <div className="searchbar">
      <label htmlFor="search">What are you looking at?</label>
      <input
        type="text"
        id="search"
        placeholder="Search Coffee Here?"
        onChange={(e) => setSearch(e.target.value)}
        value={search}
      />
    </div>
    )
};

export default Search
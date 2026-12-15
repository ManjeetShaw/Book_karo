function SearchBar({ value, onChange }){
    return (
        <section className="search-box">
            <input type="text"  placeholder="Search events..."
            value={value}
            onChange={(e) => onChange(e.Change(e.target.value))}
            />
        </section>
    );
}

export default SearchBar;
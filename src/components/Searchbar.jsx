const SearchBar = ({ search, setSearch }) => {
  return <input className="bg-slate-800 border border-slate-600 rounded px-4 py-2 w-72" placeholder="Search Source..." value={search} onChange={e => setSearch(e.target.value)} />;
};

export default SearchBar;

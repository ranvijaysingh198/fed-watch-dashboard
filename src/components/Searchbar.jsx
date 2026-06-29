const SearchBar = ({ search, setSearch }) => {
  return (
    <input
      className="
w-80
rounded-xl
bg-slate-800
border
border-slate-700
px-4
py-3
outline-none
focus:border-blue-500
focus:ring-2
focus:ring-blue-500/30
transition
"
      placeholder="Search by Source..."
      value={search}
      onChange={e => setSearch(e.target.value)}
    />
  );
};

export default SearchBar;

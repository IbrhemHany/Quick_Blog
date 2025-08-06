"use client";
function Search_area({ searchTerm, onSearchChange }) {
  return (
    <div>
      <input
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        type="Search"
        placeholder="Search for blogs"
        className="search_area relative bg-white w-150 h-13 px-4 text-xl text-gray-500 border-1 focus:outline-none border-gray-300 rounded-[10px] shadow-2xl shadow-cyan-400"
      />
    </div>
  );
}

export default Search_area;

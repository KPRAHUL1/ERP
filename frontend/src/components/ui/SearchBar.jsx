import React from "react";
import { Search } from "lucide-react";

const SearchBar = ({ placeholder = "Search...", value, onChange, onSearch }) => {
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && onSearch) {
      onSearch(value);
    }
  };

  return (
    <div className="flex items-center w-full max-w-md border border-gray-300 rounded-2xl px-3 py-2 shadow-sm bg-white focus-within:ring-2 focus-within:ring-blue-500">
      <Search
        className="text-gray-400 cursor-pointer hover:text-blue-500 transition"
        size={20}
        onClick={() => onSearch?.(value)}
      />
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        className="flex-1 outline-none px-2 text-gray-700 bg-transparent placeholder-gray-400"
      />
    </div>
  );
};

export default SearchBar;

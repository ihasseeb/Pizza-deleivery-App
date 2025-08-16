// src/features/order/SearchOrder.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react"; // optional: lucide icons

function SearchOrder() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/order/${query}`);
    setQuery("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 bg-yellow-50 rounded-full px-4 py-2 shadow-sm border border-yellow-200 focus-within:border-yellow-400 transition-all duration-300 w-full sm:w-80"
    >
      <Search size={16} className="text-yellow-600" />
      <input
        placeholder="Search order #"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1 bg-transparent text-sm placeholder:text-stone-400 focus:outline-none"
      />
      <button
        type="submit"
        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-full text-sm font-medium transition-colors"
      >
        Go
      </button>
    </form>
  );
}

export default SearchOrder;

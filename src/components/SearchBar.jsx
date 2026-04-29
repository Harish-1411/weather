import { useState, useRef } from "react";

export default function SearchBar({ onSearch, loading }) {
   const [query, setQuery] = useState("");
  const debounceRef = useRef(null);

  // Debounced search: triggers 600ms after user stops typing
  const handleChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      if (val.trim().length > 2) onSearch(val.trim());
    }, 600);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (query.trim()) onSearch(query.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto mb-8">
      <div className="relative group">
        {/* Search Icon */}
        <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60 group-focus-within:text-white/90 transition-colors"
          fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8" strokeWidth="2"/>
          <path d="m21 21-4.35-4.35" strokeWidth="2" strokeLinecap="round"/>
        </svg>

        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder="Search any city…"
          className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/15 backdrop-blur-md
            border border-white/20 text-white placeholder-white/50
            focus:outline-none focus:ring-2 focus:ring-white/40 focus:bg-white/20
            transition-all duration-300 font-light tracking-wide text-sm"
        />

        {/* Loading spinner inside input */}
        {loading && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            <svg className="animate-spin w-5 h-5 text-white/70" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
            </svg>
          </div>
        )}
      </div>
    </form>
  );
}
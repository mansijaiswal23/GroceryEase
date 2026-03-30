import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, TrendingUp, Clock } from "lucide-react";

const suggestions = [
  "Organic bananas", "Fresh milk", "Eggs", "Bread", "Tomatoes",
  "Avocado", "Greek yogurt", "Orange juice"
];

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = query
    ? suggestions.filter(s => s.toLowerCase().includes(query.toLowerCase()))
    : suggestions;

  return (
    <div className="relative w-full">
      <div className="search-glass">
        <Search className="w-4 h-4 text-muted-foreground shrink-0" />
        <input
          ref={inputRef}
          value={query}
          onChange={e => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 200)}
          placeholder="Search for groceries, fruits, snacks..."
          className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground"
        />
      </div>

      <AnimatePresence>
        {focused && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute top-full left-0 right-0 mt-2 glass-card-elevated p-2 z-50"
          >
            <p className="text-xs text-muted-foreground px-3 py-1.5 flex items-center gap-1.5">
              {query ? <TrendingUp className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
              {query ? "Suggestions" : "Recent searches"}
            </p>
            {filtered.slice(0, 5).map(s => (
              <button
                key={s}
                className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-muted transition-colors"
                onClick={() => { setQuery(s); setFocused(false); }}
              >
                {s}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchBar;

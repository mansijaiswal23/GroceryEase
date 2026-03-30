import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { products, categories } from "@/data/mockData";
import ProductCard from "@/components/ProductCard";
import { useSearchParams } from "react-router-dom";

const sortOptions = [
  { label: "Popular", value: "popular" },
  { label: "Price: Low", value: "price-low" },
  { label: "Price: High", value: "price-high" },
  { label: "Rating", value: "rating" },
];

const Products = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || "all");
  const [sortBy, setSortBy] = useState("popular");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let list = selectedCategory === "all" ? products : products.filter(p => p.category === selectedCategory);
    switch (sortBy) {
      case "price-low": return [...list].sort((a, b) => a.price - b.price);
      case "price-high": return [...list].sort((a, b) => b.price - a.price);
      case "rating": return [...list].sort((a, b) => b.rating - a.rating);
      default: return list;
    }
  }, [selectedCategory, sortBy]);

  return (
    <div className="container py-6 pb-24 md:pb-8">
      <div className="flex items-center justify-between mb-4">
        <h1 className="font-display text-2xl font-bold flex items-center gap-2">
          {selectedCategory !== "all" && (
            <img
              src={categories.find(c => c.id === selectedCategory)?.icon}
              alt=""
              className="w-8 h-8 object-contain"
            />
          )}
          {selectedCategory === "all" ? "All Products" : categories.find(c => c.id === selectedCategory)?.name || "Products"}
        </h1>
        <button onClick={() => setShowFilters(!showFilters)} className="md:hidden p-2 rounded-xl hover:bg-muted transition-colors">
          <SlidersHorizontal className="w-5 h-5" />
        </button>
      </div>

      <div className="flex gap-6">
        {/* Sidebar filters */}
        <motion.aside
          className={`${showFilters ? "fixed inset-0 z-40 bg-background p-4" : "hidden"} md:block md:relative md:w-56 shrink-0 space-y-4`}
        >
          <div className="flex items-center justify-between md:hidden">
            <h2 className="font-display font-bold">Filters</h2>
            <button onClick={() => setShowFilters(false)}><X className="w-5 h-5" /></button>
          </div>

          <div className="glass-card p-4 space-y-2">
            <h3 className="font-semibold text-sm mb-2">Category</h3>
            <button
              onClick={() => setSelectedCategory("all")}
              className={`w-full text-left text-sm px-3 py-2 rounded-xl transition-colors ${selectedCategory === "all" ? "bg-primary/10 text-primary font-medium" : "hover:bg-muted"
                }`}
            >
              All Products
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`w-full text-left text-sm px-3 py-2 rounded-xl transition-colors flex items-center gap-2 ${selectedCategory === cat.id ? "bg-primary/10 text-primary font-medium" : "hover:bg-muted"
                  }`}
              >
                <img
                  src={cat.icon}
                  alt={cat.name}
                  className="w-5 h-5 object-contain shrink-0"
                />
                {cat.name}
              </button>
            ))}
          </div>

          <div className="glass-card p-4 space-y-2">
            <h3 className="font-semibold text-sm mb-2">Sort By</h3>
            {sortOptions.map(opt => (
              <button
                key={opt.value}
                onClick={() => setSortBy(opt.value)}
                className={`w-full text-left text-sm px-3 py-2 rounded-xl transition-colors ${sortBy === opt.value ? "bg-primary/10 text-primary font-medium" : "hover:bg-muted"
                  }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </motion.aside>

        {/* Product grid */}
        <div className="flex-1">
          {/* Mobile sort pills */}
          <div className="flex gap-2 mb-4 overflow-x-auto scrollbar-hide md:hidden">
            {sortOptions.map(opt => (
              <button
                key={opt.value}
                onClick={() => setSortBy(opt.value)}
                className={`shrink-0 text-xs px-3 py-1.5 rounded-full transition-colors ${sortBy === opt.value ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <span className="text-5xl">🔍</span>
              <p className="font-display font-bold text-lg mt-3">No products found</p>
              <p className="text-sm text-muted-foreground">Try a different category</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;

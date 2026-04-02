import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ChevronRight, Search, Menu, X } from "lucide-react";
import { grocerySubCategories, getGroceryBySubCategory } from "@/data/mockData";
import ProductCard from "@/components/ProductCard";

const GroceryKitchen = () => {
  const [activeSubCat, setActiveSubCat] = useState(grocerySubCategories[0].id);
  const [searchQuery, setSearchQuery] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false); // 👈 new state

  const activeMeta = grocerySubCategories.find(s => s.id === activeSubCat)!;
  const allProducts = getGroceryBySubCategory(activeSubCat);
  const filtered = searchQuery.trim()
    ? allProducts.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : allProducts;

  const handleSubCatSelect = (id: string) => {
    setActiveSubCat(id);
    setSearchQuery("");
    setDrawerOpen(false); // close drawer on selection
  };

  // Shared sidebar content — used in both desktop sidebar and mobile drawer
  const SidebarContent = () => (
    <div className="flex flex-col gap-0.5 py-3">
      {grocerySubCategories.map(sc => {
        const isActive = sc.id === activeSubCat;
        return (
          <button
            key={sc.id}
            onClick={() => handleSubCatSelect(sc.id)}
            className={`flex items-center gap-2.5 px-4 py-2.5 text-left transition-all relative
              ${isActive
                ? "bg-primary/8 text-foreground font-semibold"
                : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              }`}
          >
            {isActive && (
              <motion.div
                layoutId="sidebar-indicator"
                className="absolute left-0 top-1 bottom-1 w-0.5 rounded-r-full bg-primary"
              />
            )}
            <span
              className="w-8 h-8 rounded-lg flex items-center justify-center text-base shrink-0"
              style={{ background: isActive ? `${sc.color}18` : "transparent" }}
            >
              {sc.emoji}
            </span>
            <div className="min-w-0">
              <p className="text-xs leading-tight truncate">{sc.name}</p>
              <p className="text-[10px] text-muted-foreground/70">{sc.count} items</p>
            </div>
            {isActive && <ChevronRight className="w-3 h-3 ml-auto shrink-0 text-primary" />}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen pb-8">
      {/* ── Top bar ──────────────────────────────────────────── */}
      <div className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container flex items-center gap-3 py-3">
          <Link
            to="/"
            className="flex items-center justify-center w-9 h-9 rounded-xl bg-muted hover:bg-muted/80 transition-colors shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="flex-1">
            <h1 className="font-display font-bold text-base leading-tight">
              Grocery & Kitchen
            </h1>
            <p className="text-[10px] text-muted-foreground">
              {grocerySubCategories.reduce((a, s) => a + s.count, 0)}+ products across {grocerySubCategories.length} categories
            </p>
          </div>
          {/* Search */}
          <div className="relative hidden sm:flex items-center">
            <Search className="absolute left-3 w-3.5 h-3.5 text-muted-foreground" />
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search in Grocery…"
              className="pl-8 pr-4 py-1.5 text-sm rounded-xl bg-muted border-0 outline-none focus:ring-2 focus:ring-primary/30 w-48"
            />
          </div>
          
          {/* 👇 Mobile menu button — only visible on small screens */}
          <button
            onClick={() => setDrawerOpen(true)}
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-xl bg-muted hover:bg-muted/80 transition-colors shrink-0"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
        {/* Mobile search */}
        <div className="container pb-3 sm:hidden">
          <div className="relative flex items-center">
            <Search className="absolute left-3 w-3.5 h-3.5 text-muted-foreground" />
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search in Grocery…"
              className="pl-8 pr-4 py-2 text-sm rounded-xl bg-muted border-0 outline-none focus:ring-2 focus:ring-primary/30 w-full"
            />
          </div>
        </div>
      </div>

      {/* ── Mobile Drawer ─────────────────────────────────────── */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="md:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            />
            {/* Drawer panel */}
            <motion.div
              key="drawer"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="md:hidden fixed top-0 left-0 z-50 h-full w-64 bg-background border-r border-border/50 overflow-y-auto shadow-xl"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-border/40">
                <p className="font-semibold text-sm">Categories</p>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center justify-center w-8 h-8 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="flex">
        {/* ── Desktop Sidebar ──────────────────────────────────── */}
        <aside className="hidden md:flex flex-col w-52 shrink-0 sticky top-18.25 h-[calc(100vh-73px)] overflow-y-auto border-r border-border/40 bg-background/60">
          <SidebarContent />
        </aside>

        {/* ── Main content ─────────────────────────────────────── */}
        <main className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSubCat}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              {/* Sub-cat hero strip */}
              <div
                className="px-4 md:px-6 pt-5 pb-4 flex items-center gap-4 border-b border-border/30"
                style={{ background: `${activeMeta.bg}60` }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shrink-0 shadow-sm"
                  style={{ background: activeMeta.bg, border: `1.5px solid ${activeMeta.color}30` }}
                >
                  {activeMeta.emoji}
                </div>
                <div>
                  <h2 className="font-display font-bold text-xl leading-tight" style={{ color: activeMeta.color }}>
                    {activeMeta.name}
                  </h2>
                  <p className="text-sm text-muted-foreground">{activeMeta.description}</p>
                  <p className="text-xs text-muted-foreground/70 mt-0.5">{activeMeta.count} products available</p>
                </div>
              </div>

              {/* Products grid */}
              <div className="px-4 md:px-6 pt-5 pb-8">
                {filtered.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center gap-3">
                    <span className="text-5xl">🔍</span>
                    <p className="font-semibold text-lg">No products found</p>
                    <p className="text-sm text-muted-foreground">Try a different search term</p>
                    <button
                      onClick={() => setSearchQuery("")}
                      className="text-sm text-primary underline"
                    >
                      Clear search
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
                    {filtered.map((product, i) => (
                      <ProductCard key={product.id} product={product} index={i} />
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default GroceryKitchen;
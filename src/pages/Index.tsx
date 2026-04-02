import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Zap, ArrowRight, ShoppingCart, Sparkles, Home, Coffee } from "lucide-react";
import {
  categories,
  deals,
  trending,
  recommended,
  products,
  superCategories,
  groceryProducts,
  snacksDrinksProducts,
  beautyProducts,
  householdProducts,
} from "@/data/mockData";
import ProductCard from "@/components/ProductCard";
import SectionHeader from "@/components/SectionHeader";
import SearchBar from "@/components/SearchBar";
import freshFruit from "@/assets/images/fresh.jfif";
import milk from "@/assets/images/milk.jfif";
import banner from "@/assets/images/banner.png";

const banners = [
  {
    title: "Fresh Fruits Festival",
    subtitle: "Up to 40% off on seasonal fruits",
    gradient: "from-primary/20 to-accent",
    image: freshFruit,
  },
  {
    title: "Dairy Day Deals",
    subtitle: "Buy 2 Get 1 Free on dairy",
    gradient: "from-secondary/20 to-accent",
    image: milk,
  },
];

// Icon map for super categories
const superCatIcons: Record<string, React.ReactNode> = {
  grocery: <ShoppingCart className="w-6 h-6" />,
  "snacks-drinks": <Coffee className="w-6 h-6" />,
  beauty: <Sparkles className="w-6 h-6" />,
  household: <Home className="w-6 h-6" />,
};

const superCatProducts: Record<string, typeof products> = {
  grocery: groceryProducts,
  "snacks-drinks": snacksDrinksProducts,
  beauty: beautyProducts,
  household: householdProducts,
};

const Index = () => {
  return (
    <div className="pb-24 md:pb-8">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section
  className="relative overflow-hidden w-full"
  style={{ background: "linear-gradient(135deg, #ecfdf5 10%, #d1fae5 40%, #f0fdf4 70%, #fef9c3 100%)" }}
>
  
  <div className="container w-full py-6 md:py-10 lg:py-16 mt-0 md:mt-4 lg:-mt-12 mb-0 md:mb-4 lg:-mb-16 ">
    <div className="max-w-full space-y-4 ">
      <div className="flex items-center justify-between gap-4 md:gap-6 flex-row ">
        
        {/* LEFT SIDE */}
        <div className="flex-1 space-y-3 w-full md:w-[40%]">
          
          {/* MOVED BADGE HERE */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs sm:text-sm md:text-base font-semibold px-3 sm:px-4 py-1 sm:py-1.5 rounded-full relative -top-2 sm:-top-4 md:-top-2 whitespace-nowrap"
          >
            <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 " /> Delivery in 10 minutes
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-2xl sm:text-3xl md:text-5xl font-bold leading-tight -mt-4"
          >
            Groceries delivered{" "}
            <span className="gradient-text -mt-4">faster than ever</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xs sm:text-sm md:text-base text-muted-foreground max-w-md"
          >
            Fresh products, daily essentials, and more — at your door in minutes.
          </motion.p>
        </div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col items-end w-full md:w-[60%] lg:w-[55%] "
        >
          <div className="w-full h-50 overflow-hidden flex items-center justify-center">
            <img
              src={banner}
              alt="Groceries"
              className="object-contain transform scale-105 md:scale-150 lg:scale-105"
            />
          </div>

          
        </motion.div>

      </div>
      <div className="mt-6 w-full flex justify-center md:hidden">
  <SearchBar />
</div>
    </div>
  </div>
</section>

      {/* ── Super Categories ─────────────────────────────────── */}
      <section className="container mt-6 mb-2">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {superCategories.map((sc, i) => (
            <motion.div
              key={sc.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
            >
              <Link
                to={sc.id === "grocery" ? "/grocery" : `/products?superCategory=${sc.id}`}
                className={`glass-card flex items-center gap-3 px-4 py-3 bg-linear-to-br ${sc.gradient} hover:scale-[1.03] transition-transform cursor-pointer`}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${sc.color}22`, color: sc.color }}
                >
                  {superCatIcons[sc.id]}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-tight truncate">
                    {sc.name}
                  </p>
                  <p className="text-[10px] text-muted-foreground truncate">
                    {sc.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Sub Categories ───────────────────────────────────── */}
      <section className="container mt-4 mb-0 sm:-mb-2 md:-mb-4 lg:-mb-4">
        <SectionHeader title="Shop by Category" subtitle="Find what you need" link="/products" />
        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-10 gap-3">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04 }}
            >
              <Link to={`/products?category=${cat.id}`} className="category-card">
                <img
                  src={cat.icon}
                  alt={cat.name}
                  className="w-14 h-14 object-contain scale-140"
                />
                <span className="text-xs font-medium text-center leading-tight">
                  {cat.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Banners ──────────────────────────────────────────── */}
      <section className="container mt-8">
        <div className="grid md:grid-cols-2 gap-4">
          {banners.map((banner, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`glass-card p-6 bg-linear-to-br ${banner.gradient} flex items-center gap-4 cursor-pointer hover:scale-[1.02] transition-transform`}
            >
              <img
                src={banner.image}
                alt={banner.title}
                className="w-12 h-12 object-cover rounded-full scale-125"
              />
              <div>
                <h3 className="font-display font-bold text-lg">{banner.title}</h3>
                <p className="text-sm text-muted-foreground">{banner.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Deals of the Day ─────────────────────────────────── */}
      <section className="container mt-8">
        <SectionHeader
          title="Deals of the Day 🔥"
          subtitle={`${deals.length} offers — ends in 05:42:18`}
          link="/products"
        />
        <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
          {deals.map((product, i) => (
            <div key={product.id} className="min-w-45 max-w-50 shrink-0">
              <ProductCard product={product} index={i} />
            </div>
          ))}
        </div>
      </section>

      {/* ── Trending ─────────────────────────────────────────── */}
      <section className="container mt-8">
        <SectionHeader title="Trending Near You" subtitle="Popular in your area" link="/products" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {trending.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* ── Per-Super-Category Sections ──────────────────────── */}
      {superCategories.map((sc) => {
        const prods = superCatProducts[sc.id]?.slice(0, 6) ?? [];
        if (!prods.length) return null;
        return (
          <section key={sc.id} className="container mt-10">
            {/* Section header with coloured accent */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: `${sc.color}22`, color: sc.color }}
                >
                  {superCatIcons[sc.id]}
                </div>
                <div>
                  <h2 className="font-display font-bold text-lg leading-tight">
                    {sc.name}
                  </h2>
                  <p className="text-xs text-muted-foreground">{sc.description}</p>
                </div>
              </div>
              <Link
                to={`/products?superCategory=${sc.id}`}
                className="flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                See all <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
              {prods.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          </section>
        );
      })}

      {/* ── Recommended ──────────────────────────────────────── */}
      <section className="container mt-8">
        <SectionHeader title="Recommended for You" subtitle="Based on your preferences" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {recommended.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* ── Buy Again ────────────────────────────────────────── */}
      <section className="container mt-8">
        <SectionHeader title="Buy Again" subtitle="Your frequently ordered items" />
        <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
          {products.slice(0, 5).map((product, i) => (
            <div key={product.id} className="min-w-45 max-w-50 shrink-0">
              <ProductCard product={product} index={i} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Zap, Clock, Sparkles } from "lucide-react";
import { categories, deals, trending, recommended, products } from "@/data/mockData";
import ProductCard from "@/components/ProductCard";
import SectionHeader from "@/components/SectionHeader";
import SearchBar from "@/components/SearchBar";

const banners = [
  { title: "Fresh Fruits Festival", subtitle: "Up to 40% off on seasonal fruits", gradient: "from-primary/20 to-accent", emoji: "🍓" },
  { title: "Dairy Day Deals", subtitle: "Buy 2 Get 1 Free on dairy", gradient: "from-secondary/20 to-accent", emoji: "🥛" },
];

const Index = () => {
  return (
    <div className="pb-24 md:pb-8">
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="container py-8 md:py-16 -mt-8 -mb-8">
          <div className="max-w-2xl space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full"
            >
              <Zap className="w-4 h-4" /> Delivery in 10 minutes
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-display text-3xl md:text-5xl font-bold leading-tight"
            >
              Groceries delivered{" "}
              <span className="gradient-text">faster than ever</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground text-base md:text-lg max-w-md"
            >
              Fresh produce, daily essentials, and more — at your door in minutes.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="max-w-md md:hidden"
            >
              <SearchBar />
            </motion.div>
          </div>
          {/* Floating emojis */}
          
        </div>
      </section>

      {/* Categories */}
      <section className="container mt-8">
        <SectionHeader title="Shop by Category" subtitle="Find what you need" link="/products" />
        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-10 gap-3">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04 }}
            >
              <Link
                to={`/products?category=${cat.id}`}
                className="category-card"
              >
                <img
                  src={cat.icon}
                  alt={cat.name}
                  className="w-14 h-14 object-contain scale-140"
                />
                <span className="text-xs font-medium text-center leading-tight">{cat.name}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Banners */}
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
              <span className="text-5xl">{banner.emoji}</span>
              <div>
                <h3 className="font-display font-bold text-lg">{banner.title}</h3>
                <p className="text-sm text-muted-foreground">{banner.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Deals */}
      <section className="container mt-8">
        <SectionHeader title="Deals of the Day" subtitle="Don't miss these offers" link="/products" />
        <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
          {deals.map((product, i) => (
            <div key={product.id} className="min-w-[180px] max-w-[200px] shrink-0">
              <ProductCard product={product} index={i} />
            </div>
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="container mt-8">
        <SectionHeader title="Trending Near You" subtitle="Popular in your area" link="/products" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {trending.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* Recommended */}
      <section className="container mt-8">
        <SectionHeader title="Recommended for You" subtitle="Based on your preferences" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {recommended.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* Buy Again */}
      <section className="container mt-8">
        <SectionHeader title="Buy Again" subtitle="Your frequently ordered items" />
        <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
          {products.slice(0, 5).map((product, i) => (
            <div key={product.id} className="min-w-[180px] max-w-[200px] shrink-0">
              <ProductCard product={product} index={i} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;

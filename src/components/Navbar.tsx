import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Menu, X } from "lucide-react";
import { RiUserFill, RiShoppingBag4Fill } from '@remixicon/react';

import { useCart } from "../../src/context/CartContext";
import SearchBar from "../../src/components/SearchBar";

const Navbar = () => {
  const { totalItems, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-50 glass-card border-b border-border/50"
      >
        <div className="container flex items-center justify-between h-16 gap-4">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-xl btn-primary-gradient flex items-center justify-center text-primary-foreground font-display font-bold text-lg">
              G
            </div>
            <span className="font-display font-bold text-xl hidden sm:block">
              Grocer<span className="gradient-text">Ease</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-primary" />
            <span>Deliver to <strong className="text-foreground">Home</strong></span>
            <span className="text-primary text-xs font-semibold">• 10 min</span>
          </div>

          <div className="flex-1 max-w-xl hidden md:block">
            <SearchBar />
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/dashboard"
              className="flex items-center gap-1.5 p-2 rounded-xl hover:bg-muted transition-colors"
            >
              <RiUserFill className="w-5 h-5" />
              <span className="text-sm font-medium">Login</span>
            </Link>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-1.5 p-2 rounded-xl hover:bg-muted transition-colors"
            >
              <RiShoppingBag4Fill className="w-5 h-5" />
              <span className="text-sm font-medium">My Cart</span>
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 w-5 h-5 btn-primary-gradient text-[11px] rounded-full flex items-center justify-center text-primary-foreground font-bold"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-muted transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* ── Mobile dropdown menu ── THIS WAS MISSING ── */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: "easeInOut" }}
              className="md:hidden overflow-hidden border-t border-border/40 bg-background"
            >
              <div className="container py-4 flex flex-col gap-4">

                {/* Search bar */}
                <SearchBar />

                {/* Delivery info */}
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground px-1">
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  <span>Deliver to <strong className="text-foreground">Home</strong></span>
                  <span className="text-primary text-xs font-semibold">• 10 min</span>
                </div>

                {/* Nav links */}
                <div className="flex flex-col gap-1">
                  {[
                    { to: "/", icon: "🏠", label: "Home" },
                    { to: "/products", icon: "📦", label: "Browse Products" },
                    { to: "/cart", icon: "🛒", label: "My Cart" },
                    { to: "/dashboard", icon: "👤", label: "Account" },
                  ].map(item => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors text-sm font-medium
                        ${location.pathname === item.to
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                    >
                      <span className="text-base">{item.icon}</span>
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Mobile bottom nav */}
      <nav className="bottom-nav md:hidden flex items-center justify-around py-2">
        {[
          { to: "/", icon: "🏠", label: "Home" },
          { to: "/products", icon: "📦", label: "Browse" },
          { to: "/cart", icon: "🛒", label: "Cart" },
          { to: "/dashboard", icon: "👤", label: "Account" },
        ].map(item => (
          <Link
            key={item.to}
            to={item.to}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-colors ${
              location.pathname === item.to ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="text-[10px] font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
};

export default Navbar;
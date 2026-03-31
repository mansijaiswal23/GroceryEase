import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {  MapPin, Menu, X } from "lucide-react";
import { RiUserFill,RiShoppingBag4Fill   } from '@remixicon/react';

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
            {/* User / Login — visible on all screen sizes */}
            <Link
              to="/dashboard"
              className="flex items-center gap-1.5 p-2 rounded-xl hover:bg-muted transition-colors"
            >
              <RiUserFill   className="w-5 h-5" />
              <span className="text-sm font-medium">Login</span>
            </Link>

            {/* Cart — visible on all screen sizes */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-1.5 p-2 rounded-xl hover:bg-muted transition-colors"
            >
              <RiShoppingBag4Fill   className="w-5 h-5" />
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

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-muted transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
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
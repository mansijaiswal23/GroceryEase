import { motion } from "framer-motion";
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/mockData";
import SectionHeader from "@/components/SectionHeader";

const Cart = () => {
  const { items, updateQuantity, removeItem, subtotal, deliveryFee, discount, total } = useCart();
  const freeDeliveryProgress = Math.min((subtotal / 500) * 100, 100);
  const remaining = Math.max(500 - subtotal, 0);
  const upsell = products.filter(p => !items.find(i => i.product.id === p.id)).slice(0, 4);

  if (items.length === 0) {
    return (
      <div className="container py-16 text-center pb-24 md:pb-8">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="space-y-4">
          <span className="text-6xl block">🛒</span>
          <h1 className="font-display text-2xl font-bold">Your cart is empty</h1>
          <p className="text-muted-foreground">Start adding items to your cart</p>
          <Link to="/products" className="btn-primary-gradient inline-flex px-6 py-3 text-sm">
            Browse Products
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container py-6 pb-24 md:pb-8">
      <h1 className="font-display text-2xl font-bold mb-6">Your Cart</h1>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          {/* Free delivery bar */}
          {subtotal < 500 && (
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 text-sm mb-2">
                <Truck className="w-4 h-4 text-primary" />
                Add ₹{remaining.toFixed(0)} more for <strong className="text-primary">free delivery</strong>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundImage: "var(--gradient-primary)" }}
                  initial={{ width: 0 }}
                  animate={{ width: `${freeDeliveryProgress}%` }}
                />
              </div>
            </div>
          )}

          {items.map(item => (
            <motion.div key={item.product.id} layout className="glass-card p-4 flex gap-4">
              <img src={item.product.image} alt={item.product.name} className="w-20 h-20 rounded-xl object-cover" />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold line-clamp-1">{item.product.name}</h3>
                    <p className="text-xs text-muted-foreground">{item.product.unit}</p>
                  </div>
                  <button onClick={() => removeItem(item.product.id)} className="text-muted-foreground hover:text-destructive transition-colors p-1">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <span className="font-bold">₹{item.product.price * item.quantity}</span>
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center hover:bg-primary/10 transition-colors">
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-bold w-6 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <div className="glass-card-elevated p-6 space-y-4 h-fit sticky top-20">
          <h2 className="font-display font-bold text-lg flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" /> Order Summary
          </h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>₹{subtotal}</span></div>
            {discount > 0 && <div className="flex justify-between text-primary"><span>Savings</span><span>-₹{discount}</span></div>}
            <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span>
              <span>{deliveryFee === 0 ? <span className="text-primary font-medium">FREE</span> : `₹${deliveryFee}`}</span>
            </div>
            <div className="flex justify-between font-bold text-lg pt-3 border-t border-border">
              <span>Total</span><span>₹{total}</span>
            </div>
          </div>
          <Link to="/checkout" className="btn-primary-gradient w-full py-3 flex items-center justify-center gap-2 text-sm">
            Checkout <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Upsell */}
      {upsell.length > 0 && (
        <section className="mt-10">
          <SectionHeader title="You might also like" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
            {upsell.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </section>
      )}
    </div>
  );
};

export default Cart;

import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, Truck, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../../src/context/CartContext";

const CartDrawer = () => {
  const {
    items, isCartOpen, setIsCartOpen, updateQuantity, removeItem,
    subtotal, deliveryFee, discount, total, totalItems,
  } = useCart();

  const freeDeliveryProgress = Math.min((subtotal / 500) * 100, 100);
  const remaining = Math.max(500 - subtotal, 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-background z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <h2 className="font-display font-bold text-lg">Your Cart</h2>
                <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">
                  {totalItems} items
                </span>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="p-2 rounded-xl hover:bg-muted transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free delivery bar */}
            {subtotal > 0 && subtotal < 500 && (
              <div className="px-4 py-3 bg-accent/50">
                <div className="flex items-center gap-2 text-xs mb-1.5">
                  <Truck className="w-3.5 h-3.5 text-primary" />
                  <span>Add ₹{remaining.toFixed(0)} more for <strong className="text-primary">free delivery</strong></span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundImage: "var(--gradient-primary)" }}
                    initial={{ width: 0 }}
                    animate={{ width: `${freeDeliveryProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-3">
                  <span className="text-5xl">🛒</span>
                  <p className="font-display font-bold text-lg">Cart is empty</p>
                  <p className="text-sm text-muted-foreground">Add items to get started</p>
                  <button onClick={() => setIsCartOpen(false)} className="btn-primary-gradient px-6 py-2.5 text-sm mt-2">
                    Browse Products
                  </button>
                </div>
              ) : (
                <AnimatePresence>
                  {items.map(item => (
                    <motion.div
                      key={item.product.id}
                      layout
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -30, height: 0 }}
                      className="flex gap-3 glass-card p-3"
                    >
                      <img src={item.product.image} alt={item.product.name} className="w-16 h-16 rounded-xl object-cover" />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm line-clamp-1">{item.product.name}</h4>
                        <p className="text-xs text-muted-foreground">{item.product.unit}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="font-bold text-sm">₹{item.product.price * item.quantity}</span>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="w-6 h-6 rounded-md bg-muted flex items-center justify-center hover:bg-primary/10 transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="w-6 h-6 rounded-md bg-primary flex items-center justify-center text-primary-foreground"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-border p-4 space-y-3">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>₹{subtotal}</span></div>
                  {discount > 0 && <div className="flex justify-between text-primary"><span>Savings</span><span>-₹{discount}</span></div>}
                  <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>{deliveryFee === 0 ? <span className="text-primary font-medium">FREE</span> : `₹${deliveryFee}`}</span></div>
                  <div className="flex justify-between font-bold text-base pt-1.5 border-t border-border"><span>Total</span><span>₹{total}</span></div>
                </div>
                <Link
                  to="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="btn-primary-gradient w-full py-3 flex items-center justify-center gap-2 text-sm"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;

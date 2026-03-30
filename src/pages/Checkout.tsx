import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Clock, CreditCard, Banknote, Smartphone, Check, ShoppingBag, ArrowLeft, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext";

const addresses = [
  { id: "1", label: "Home", address: "123 Green Valley, Sector 15, Bangalore 560001" },
  { id: "2", label: "Office", address: "456 Tech Park, Whitefield, Bangalore 560066" },
];

const timeSlots = ["In 10 min", "In 30 min", "1-2 hours", "Schedule for later"];

const paymentMethods = [
  { id: "card", label: "Credit/Debit Card", icon: CreditCard },
  { id: "upi", label: "UPI Payment", icon: Smartphone },
  { id: "cod", label: "Cash on Delivery", icon: Banknote },
];

const Checkout = () => {
  const { items, subtotal, deliveryFee, discount, total, clearCart } = useCart();
  const [selectedAddress, setSelectedAddress] = useState("1");
  const [selectedSlot, setSelectedSlot] = useState("In 10 min");
  const [selectedPayment, setSelectedPayment] = useState("upi");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const navigate = useNavigate();

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="container py-16 text-center">
        <span className="text-5xl">🛒</span>
        <p className="font-display font-bold text-xl mt-3">Cart is empty</p>
        <Link to="/products" className="text-primary text-sm font-semibold mt-2 inline-block">Browse products</Link>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="container py-16 text-center pb-24 md:pb-8">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", damping: 15 }} className="space-y-4">
          <motion.span className="text-7xl block" animate={{ rotate: [0, -10, 10, 0] }} transition={{ repeat: 2, duration: 0.5 }}>🎉</motion.span>
          <h1 className="font-display text-3xl font-bold">Order Placed!</h1>
          <p className="text-muted-foreground">Your groceries will arrive in ~10 minutes</p>
          <div className="glass-card inline-block p-6 mt-4">
            <div className="flex items-center gap-2 text-primary font-semibold">
              <Sparkles className="w-5 h-5" /> You earned 50 reward points!
            </div>
          </div>
          <div className="pt-4">
            <Link to="/" className="btn-primary-gradient inline-flex px-6 py-3 text-sm">Back to Home</Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container py-6 pb-24 md:pb-8">
      <Link to="/cart" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4">
        <ArrowLeft className="w-4 h-4" /> Back to cart
      </Link>
      <h1 className="font-display text-2xl font-bold mb-6">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Address */}
          <div className="glass-card p-5 space-y-3">
            <h2 className="font-display font-bold flex items-center gap-2"><MapPin className="w-5 h-5 text-primary" /> Delivery Address</h2>
            {addresses.map(addr => (
              <button
                key={addr.id}
                onClick={() => setSelectedAddress(addr.id)}
                className={`w-full text-left p-3 rounded-xl border-2 transition-all ${
                  selectedAddress === addr.id ? "border-primary bg-primary/5" : "border-transparent bg-muted/50 hover:bg-muted"
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    selectedAddress === addr.id ? "border-primary" : "border-muted-foreground/30"
                  }`}>
                    {selectedAddress === addr.id && <Check className="w-3 h-3 text-primary" />}
                  </div>
                  <span className="font-semibold text-sm">{addr.label}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1 ml-7">{addr.address}</p>
              </button>
            ))}
          </div>

          {/* Time slot */}
          <div className="glass-card p-5 space-y-3">
            <h2 className="font-display font-bold flex items-center gap-2"><Clock className="w-5 h-5 text-primary" /> Delivery Time</h2>
            <div className="grid grid-cols-2 gap-2">
              {timeSlots.map(slot => (
                <button
                  key={slot}
                  onClick={() => setSelectedSlot(slot)}
                  className={`p-3 rounded-xl text-sm font-medium transition-all ${
                    selectedSlot === slot ? "bg-primary text-primary-foreground" : "bg-muted/50 hover:bg-muted text-foreground"
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {/* Payment */}
          <div className="glass-card p-5 space-y-3">
            <h2 className="font-display font-bold flex items-center gap-2"><CreditCard className="w-5 h-5 text-primary" /> Payment Method</h2>
            {paymentMethods.map(method => (
              <button
                key={method.id}
                onClick={() => setSelectedPayment(method.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${
                  selectedPayment === method.id ? "border-primary bg-primary/5" : "border-transparent bg-muted/50 hover:bg-muted"
                }`}
              >
                <method.icon className={`w-5 h-5 ${selectedPayment === method.id ? "text-primary" : "text-muted-foreground"}`} />
                <span className="text-sm font-medium">{method.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="glass-card-elevated p-6 space-y-4 h-fit sticky top-20">
          <h2 className="font-display font-bold text-lg flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" /> Order Summary
          </h2>
          <div className="space-y-2 text-sm max-h-40 overflow-y-auto">
            {items.map(item => (
              <div key={item.product.id} className="flex justify-between">
                <span className="text-muted-foreground truncate mr-2">{item.product.name} x{item.quantity}</span>
                <span>₹{item.product.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="space-y-2 text-sm border-t border-border pt-3">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>₹{subtotal}</span></div>
            {discount > 0 && <div className="flex justify-between text-primary"><span>Savings</span><span>-₹{discount}</span></div>}
            <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span>
              <span>{deliveryFee === 0 ? <span className="text-primary font-medium">FREE</span> : `₹${deliveryFee}`}</span>
            </div>
            <div className="flex justify-between font-bold text-lg pt-3 border-t border-border">
              <span>Total</span><span>₹{total}</span>
            </div>
          </div>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => { setOrderPlaced(true); clearCart(); }}
            className="btn-primary-gradient w-full py-3 text-sm font-semibold"
          >
            Place Order • ₹{total}
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

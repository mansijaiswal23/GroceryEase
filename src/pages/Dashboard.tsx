import { motion } from "framer-motion";
import { Package, MapPin, RotateCcw, Crown } from "lucide-react";
// import { Link } from "react-router-dom";
import { products } from "@/data/mockData";
import { useCart } from "@/context/CartContext";

const orders = [
  { id: "ORD-001", date: "Mar 28, 2026", items: 5, total: 485, status: "Delivered" },
  { id: "ORD-002", date: "Mar 25, 2026", items: 3, total: 310, status: "Delivered" },
  { id: "ORD-003", date: "Mar 20, 2026", items: 8, total: 720, status: "Delivered" },
];

const savedAddresses = [
  { id: "1", label: "Home", address: "123 Green Valley, Sector 15, Bangalore", isDefault: true },
  { id: "2", label: "Office", address: "456 Tech Park, Whitefield, Bangalore", isDefault: false },
];

const Dashboard = () => {
  const { addItem } = useCart();

  return (
    <div className="container py-6 pb-24 md:pb-8 space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl btn-primary-gradient flex items-center justify-center text-2xl text-primary-foreground font-display font-bold">
            A
          </div>
          <div>
            <h1 className="font-display text-xl font-bold">Hi, Alex!</h1>
            <p className="text-sm text-muted-foreground">QuickCart member since Jan 2026</p>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 bg-accent/50 rounded-xl p-3">
          <Crown className="w-5 h-5 text-secondary" />
          <span className="text-sm font-medium">230 Reward Points</span>
          <span className="text-xs text-muted-foreground ml-auto">≈ ₹23 savings</span>
        </div>
      </motion.div>

      {/* Quick actions grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { icon: Package, label: "My Orders", count: "3 orders", to: "#orders" },
          { icon: MapPin, label: "Addresses", count: "2 saved", to: "#addresses" },
          { icon: RotateCcw, label: "Buy Again", count: "12 items", to: "#reorder" },
          { icon: Crown, label: "Rewards", count: "230 pts", to: "#rewards" },
        ].map((action, i) => (
          <motion.a
            key={action.label}
            href={action.to}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card p-4 hover:scale-[1.02] transition-transform"
          >
            <action.icon className="w-6 h-6 text-primary mb-2" />
            <p className="font-semibold text-sm">{action.label}</p>
            <p className="text-xs text-muted-foreground">{action.count}</p>
          </motion.a>
        ))}
      </div>

      {/* Orders */}
      <section id="orders">
        <h2 className="font-display text-xl font-bold mb-4">Order History</h2>
        <div className="space-y-3">
          {orders.map((order, i) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card p-4 flex items-center justify-between"
            >
              <div>
                <p className="font-semibold text-sm">{order.id}</p>
                <p className="text-xs text-muted-foreground">{order.date} • {order.items} items</p>
              </div>
              <div className="text-right">
                <p className="font-bold">₹{order.total}</p>
                <span className="text-xs text-primary font-medium">{order.status}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Buy Again */}
      <section id="reorder">
        <h2 className="font-display text-xl font-bold mb-4">Buy Again</h2>
        <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
          {products.slice(0, 6).map(product => (
            <div key={product.id} className="min-w-[160px] shrink-0 glass-card p-3 text-center space-y-2">
              <img src={product.image} alt={product.name} className="w-16 h-16 rounded-xl object-cover mx-auto" />
              <p className="text-xs font-medium line-clamp-1">{product.name}</p>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => addItem(product)}
                className="btn-primary-gradient w-full py-1.5 text-xs flex items-center justify-center gap-1"
              >
                <RotateCcw className="w-3 h-3" /> Reorder
              </motion.button>
            </div>
          ))}
        </div>
      </section>

      {/* Addresses */}
      <section id="addresses">
        <h2 className="font-display text-xl font-bold mb-4">Saved Addresses</h2>
        <div className="space-y-3">
          {savedAddresses.map(addr => (
            <div key={addr.id} className="glass-card p-4 flex items-center gap-3">
              <MapPin className="w-5 h-5 text-primary shrink-0" />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm">{addr.label}</span>
                  {addr.isDefault && <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">Default</span>}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{addr.address}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;

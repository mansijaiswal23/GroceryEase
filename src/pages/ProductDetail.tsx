import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, Clock, ArrowLeft, Plus, Minus, ShoppingCart } from "lucide-react";
import { products } from "@/data/mockData";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";
import SectionHeader from "@/components/SectionHeader";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const { items, addItem, updateQuantity } = useCart();

  if (!product) {
    return (
      <div className="container py-16 text-center">
        <span className="text-5xl">😕</span>
        <p className="font-display font-bold text-xl mt-3">Product not found</p>
        <Link to="/products" className="text-primary text-sm font-semibold mt-2 inline-block">Back to products</Link>
      </div>
    );
  }

  const cartItem = items.find(i => i.product.id === product.id);
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const boughtTogether = products.filter(p => p.category !== product.category).slice(0, 3);

  return (
    <div className="container py-6 pb-24 md:pb-8">
      <Link to="/products" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4">
        <ArrowLeft className="w-4 h-4" /> Back to products
      </Link>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card overflow-hidden"
        >
          <div className="relative aspect-square">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            {product.discount && (
              <span className="absolute top-4 left-4 badge-discount text-sm px-3 py-1">
                {product.discount}% OFF
              </span>
            )}
          </div>
        </motion.div>

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div>
            <p className="text-sm text-primary font-medium capitalize">{product.category}</p>
            <h1 className="font-display text-2xl md:text-3xl font-bold mt-1">{product.name}</h1>
            <p className="text-muted-foreground text-sm mt-1">{product.unit}</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-primary/10 text-primary px-2.5 py-1 rounded-lg text-sm font-semibold">
              <Star className="w-4 h-4 fill-current" /> {product.rating}
            </div>
            <span className="text-sm text-muted-foreground">{product.reviews} reviews</span>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Clock className="w-4 h-4 text-primary" /> {product.deliveryTime}
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="font-display text-3xl font-bold">₹{product.price}</span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-muted-foreground line-through">₹{product.originalPrice}</span>
                <span className="text-sm text-primary font-semibold">Save ₹{product.originalPrice - product.price}</span>
              </>
            )}
          </div>

          <p className="text-muted-foreground leading-relaxed">{product.description}</p>

          {/* Add to cart */}
          <div className="flex gap-3 pt-2">
            {!cartItem ? (
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => addItem(product)}
                className="btn-primary-gradient px-8 py-3 flex items-center gap-2 text-sm"
              >
                <ShoppingCart className="w-4 h-4" /> Add to Cart
              </motion.button>
            ) : (
              <div className="flex items-center gap-3 bg-primary/10 rounded-xl px-3 py-2">
                <button
                  onClick={() => updateQuantity(product.id, cartItem.quantity - 1)}
                  className="w-9 h-9 rounded-xl bg-primary/20 flex items-center justify-center text-primary"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-bold text-lg w-8 text-center">{cartItem.quantity}</span>
                <button
                  onClick={() => updateQuantity(product.id, cartItem.quantity + 1)}
                  className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-primary-foreground"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Frequently bought together */}
          {boughtTogether.length > 0 && (
            <div className="pt-4">
              <h3 className="font-display font-bold text-sm mb-3">Frequently Bought Together</h3>
              <div className="flex gap-3 overflow-x-auto scrollbar-hide">
                {boughtTogether.map(p => (
                  <div key={p.id} className="min-w-[140px] max-w-[160px] shrink-0">
                    <ProductCard product={p} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-12">
          <SectionHeader title="Related Products" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
            {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;

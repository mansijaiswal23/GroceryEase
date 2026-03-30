import { motion } from "framer-motion";
import { Plus, Minus, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../../src/context/CartContext";
import type { Product } from "../../src/data/mockData";

const ProductCard = ({ product, index = 0 }: { product: Product; index?: number }) => {
  const { items, addItem, updateQuantity } = useCart();
  const cartItem = items.find(i => i.product.id === product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="product-card group"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative overflow-hidden aspect-square bg-muted/50">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          {product.discount && (
            <span className="absolute top-2 left-2 badge-discount">
              {product.discount}% OFF
            </span>
          )}
          <div className="absolute top-2 right-2 flex items-center gap-1 bg-card/80 backdrop-blur-sm text-xs px-2 py-1 rounded-lg font-medium">
            <Clock className="w-3 h-3 text-primary" />
            {product.deliveryTime}
          </div>
        </div>
      </Link>

      <div className="p-3 space-y-2">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-sm line-clamp-1 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-muted-foreground">{product.unit}</p>
        </Link>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="font-bold text-base">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-xs text-muted-foreground line-through">₹{product.originalPrice}</span>
            )}
          </div>

          {!cartItem ? (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => addItem(product)}
              className="btn-primary-gradient px-3 py-1.5 text-xs flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add
            </motion.button>
          ) : (
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="flex items-center gap-2 bg-primary/10 rounded-xl px-1"
            >
              <button
                onClick={() => updateQuantity(product.id, cartItem.quantity - 1)}
                className="w-7 h-7 rounded-lg bg-primary/20 flex items-center justify-center text-primary hover:bg-primary/30 transition-colors"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-sm font-bold w-5 text-center">{cartItem.quantity}</span>
              <button
                onClick={() => updateQuantity(product.id, cartItem.quantity + 1)}
                className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center text-primary-foreground hover:opacity-90 transition-opacity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;

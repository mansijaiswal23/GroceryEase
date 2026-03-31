import fruitsImg from "@/assets/images/fruit.png";
import vegetables from "@/assets/images/vegetables.png";
import dairy from "@/assets/images/dairy.png";
import snacks from "@/assets/images/snackss.png";
import beverages from "@/assets/images/beverages.png";
import bakery from "@/assets/images/bakery.png";
import meat from "@/assets/images/meat.jfif";
import frozen from "@/assets/images/frozen.png";
import organic from "@/assets/images/organic.jfif";
import household from "@/assets/images/household.jfif";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  category: string;
  superCategory: "grocery" | "snacks-drinks" | "beauty" | "household";
  rating: number;
  reviews: number;
  unit: string;
  description: string;
  inStock: boolean;
  deliveryTime: string;
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  count: number;
  superCategory: "grocery" | "snacks-drinks" | "beauty" | "household";
}

export interface SuperCategory {
  id: "grocery" | "snacks-drinks" | "beauty" | "household";
  name: string;
  icon: string;
  color: string;
  gradient: string;
  description: string;
}

export const superCategories: SuperCategory[] = [
  {
    id: "grocery",
    name: "Grocery & Kitchen",
    icon: "🛒",
    color: "hsl(120 55% 45%)",
    gradient: "from-green-500/20 to-emerald-400/10",
    description: "Fresh produce, dairy, meat & more",
  },
  {
    id: "snacks-drinks",
    name: "Snacks & Drinks",
    icon: "🍿",
    color: "hsl(30 90% 55%)",
    gradient: "from-orange-400/20 to-yellow-300/10",
    description: "Munchies, juices, sodas & more",
  },
  {
    id: "beauty",
    name: "Beauty & Personal Care",
    icon: "✨",
    color: "hsl(320 70% 60%)",
    gradient: "from-pink-400/20 to-purple-300/10",
    description: "Skincare, haircare & wellness",
  },
  {
    id: "household",
    name: "Household & Essentials",
    icon: "🏠",
    color: "hsl(220 65% 55%)",
    gradient: "from-blue-400/20 to-indigo-300/10",
    description: "Cleaning, laundry & home needs",
  },
];

export const categories: Category[] = [
  { id: "fruits", name: "Fresh Fruits", icon: fruitsImg, color: "hsl(0 80% 60%)", count: 45, superCategory: "grocery" },
  { id: "vegetables", name: "Vegetables", icon: vegetables, color: "hsl(120 60% 45%)", count: 62, superCategory: "grocery" },
  { id: "dairy", name: "Dairy & Eggs", icon: dairy, color: "hsl(40 90% 65%)", count: 28, superCategory: "grocery" },
  { id: "bakery", name: "Bakery", icon: bakery, color: "hsl(35 80% 50%)", count: 22, superCategory: "grocery" },
  { id: "meat", name: "Meat & Fish", icon: meat, color: "hsl(0 65% 50%)", count: 30, superCategory: "grocery" },
  { id: "frozen", name: "Frozen", icon: frozen, color: "hsl(200 70% 70%)", count: 18, superCategory: "grocery" },
  { id: "organic", name: "Organic", icon: organic, color: "hsl(145 65% 42%)", count: 35, superCategory: "grocery" },
  { id: "snacks", name: "Snacks", icon: snacks, color: "hsl(30 85% 55%)", count: 54, superCategory: "snacks-drinks" },
  { id: "beverages", name: "Beverages", icon: beverages, color: "hsl(200 80% 55%)", count: 38, superCategory: "snacks-drinks" },
  { id: "household", name: "Household", icon: household, color: "hsl(260 50% 60%)", count: 40, superCategory: "household" },
];

export const products: Product[] = [
  // ─── GROCERY & KITCHEN ───────────────────────────────────────────
  {
    id: "1", name: "Organic Bananas", price: 45, originalPrice: 60, discount: 25,
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop",
    category: "fruits", superCategory: "grocery", rating: 4.5, reviews: 234, unit: "1 dozen",
    description: "Fresh organic bananas sourced from local farms. Rich in potassium and perfect for smoothies.",
    inStock: true, deliveryTime: "10 min", badge: "Bestseller"
  },
  {
    id: "2", name: "Fresh Strawberries", price: 120, originalPrice: 150, discount: 20,
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=400&fit=crop",
    category: "fruits", superCategory: "grocery", rating: 4.8, reviews: 189, unit: "250g",
    description: "Sweet and juicy strawberries, hand-picked for freshness.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "3", name: "Avocado Hass", price: 90, originalPrice: 120, discount: 25,
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&h=400&fit=crop",
    category: "fruits", superCategory: "grocery", rating: 4.6, reviews: 156, unit: "2 pcs",
    description: "Premium Hass avocados, perfectly ripe and ready to eat.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "4", name: "Baby Spinach", price: 55, originalPrice: 70, discount: 21,
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=400&fit=crop",
    category: "vegetables", superCategory: "grocery", rating: 4.3, reviews: 98, unit: "200g",
    description: "Tender baby spinach leaves, washed and ready to use.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "5", name: "Cherry Tomatoes", price: 65, originalPrice: 80, discount: 19,
    image: "https://images.unsplash.com/photo-1546470427-0d4db154ceb8?w=400&h=400&fit=crop",
    category: "vegetables", superCategory: "grocery", rating: 4.4, reviews: 145, unit: "250g",
    description: "Sweet cherry tomatoes, vine-ripened for maximum flavor.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "6", name: "Greek Yogurt", price: 85, originalPrice: 100, discount: 15,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop",
    category: "dairy", superCategory: "grocery", rating: 4.7, reviews: 312, unit: "400g",
    description: "Creamy Greek yogurt, high in protein and probiotics.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "7", name: "Sourdough Bread", price: 110, originalPrice: 130, discount: 15,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop",
    category: "bakery", superCategory: "grocery", rating: 4.9, reviews: 267, unit: "1 loaf",
    description: "Artisan sourdough bread, baked fresh daily with natural starter.",
    inStock: true, deliveryTime: "15 min", badge: "Fresh Today"
  },
  {
    id: "10", name: "Free Range Eggs", price: 95, originalPrice: 110, discount: 14,
    image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=400&fit=crop",
    category: "dairy", superCategory: "grocery", rating: 4.8, reviews: 421, unit: "12 pcs",
    description: "Farm-fresh free-range eggs from happy hens.",
    inStock: true, deliveryTime: "10 min", badge: "Bestseller"
  },
  {
    id: "12", name: "Broccoli Fresh", price: 40, originalPrice: 55, discount: 27,
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&h=400&fit=crop",
    category: "vegetables", superCategory: "grocery", rating: 4.2, reviews: 87, unit: "500g",
    description: "Crisp, fresh broccoli florets packed with nutrients.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "13", name: "Paneer Fresh", price: 80, originalPrice: 100, discount: 20,
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=400&fit=crop",
    category: "dairy", superCategory: "grocery", rating: 4.6, reviews: 302, unit: "200g",
    description: "Soft, fresh homestyle paneer made from full-fat milk.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "14", name: "Whole Chicken", price: 280, originalPrice: 350, discount: 20,
    image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&h=400&fit=crop",
    category: "meat", superCategory: "grocery", rating: 4.5, reviews: 178, unit: "1 kg",
    description: "Farm-raised whole chicken, cleaned and ready to cook.",
    inStock: true, deliveryTime: "15 min"
  },
  {
    id: "15", name: "Mango Alphonso", price: 199, originalPrice: 280, discount: 29,
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&h=400&fit=crop",
    category: "fruits", superCategory: "grocery", rating: 4.9, reviews: 512, unit: "1 kg",
    description: "King of mangoes — Alphonso mangoes from Ratnagiri, sweet and aromatic.",
    inStock: true, deliveryTime: "10 min", badge: "Seasonal 🥭"
  },
  {
    id: "16", name: "Basmati Rice", price: 120, originalPrice: 150, discount: 20,
    image: "https://images.unsplash.com/photo-1536304993881-ff86e4dbc673?w=400&h=400&fit=crop",
    category: "grocery", superCategory: "grocery", rating: 4.7, reviews: 634, unit: "1 kg",
    description: "Long-grain aged basmati rice with a delicate aroma.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "17", name: "Organic Turmeric", price: 60, originalPrice: 80, discount: 25,
    image: "https://images.unsplash.com/photo-1615485500704-8e3b28edb8dd?w=400&h=400&fit=crop",
    category: "organic", superCategory: "grocery", rating: 4.8, reviews: 290, unit: "200g",
    description: "Pure, sun-dried organic turmeric powder with high curcumin content.",
    inStock: true, deliveryTime: "10 min"
  },

  // ─── SNACKS & DRINKS ─────────────────────────────────────────────
  {
    id: "8", name: "Fresh Orange Juice", price: 75, originalPrice: 95, discount: 21,
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=400&fit=crop",
    category: "beverages", superCategory: "snacks-drinks", rating: 4.5, reviews: 198, unit: "1L",
    description: "Cold-pressed orange juice, no added sugar or preservatives.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "9", name: "Trail Mix Premium", price: 195, originalPrice: 250, discount: 22,
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=400&fit=crop",
    category: "snacks", superCategory: "snacks-drinks", rating: 4.6, reviews: 143, unit: "300g",
    description: "Premium trail mix with almonds, cashews, cranberries and dark chocolate.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "11", name: "Almond Milk", price: 135, originalPrice: 160, discount: 16,
    image: "https://images.unsplash.com/photo-1600788886242-5c96aabe3757?w=400&h=400&fit=crop",
    category: "beverages", superCategory: "snacks-drinks", rating: 4.4, reviews: 176, unit: "1L",
    description: "Unsweetened almond milk, fortified with calcium and vitamins.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "18", name: "Lay's Classic Chips", price: 30, originalPrice: 40, discount: 25,
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=400&fit=crop",
    category: "snacks", superCategory: "snacks-drinks", rating: 4.3, reviews: 867, unit: "90g",
    description: "Crispy classic salted potato chips, everyone's favourite snack.",
    inStock: true, deliveryTime: "10 min", badge: "Party Pack"
  },
  {
    id: "19", name: "Red Bull Energy", price: 125, originalPrice: 150, discount: 17,
    image: "https://images.unsplash.com/photo-1527960471264-932f39eb5846?w=400&h=400&fit=crop",
    category: "beverages", superCategory: "snacks-drinks", rating: 4.6, reviews: 423, unit: "250ml",
    description: "Original Red Bull energy drink for an instant energy boost.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "20", name: "Dark Chocolate 70%", price: 140, originalPrice: 180, discount: 22,
    image: "https://images.unsplash.com/photo-1548907040-4baa42d10919?w=400&h=400&fit=crop",
    category: "snacks", superCategory: "snacks-drinks", rating: 4.8, reviews: 321, unit: "100g",
    description: "Rich, intense 70% dark chocolate with antioxidants.",
    inStock: true, deliveryTime: "10 min", badge: "Healthy Pick"
  },
  {
    id: "21", name: "Cold Brew Coffee", price: 180, originalPrice: 220, discount: 18,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=400&fit=crop",
    category: "beverages", superCategory: "snacks-drinks", rating: 4.7, reviews: 254, unit: "300ml",
    description: "Smooth, low-acid cold brew coffee, ready to drink.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "22", name: "Pringles Sour Cream", price: 99, originalPrice: 130, discount: 24,
    image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&h=400&fit=crop",
    category: "snacks", superCategory: "snacks-drinks", rating: 4.5, reviews: 512, unit: "165g",
    description: "Stackable crisps with tangy sour cream and onion flavour.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "23", name: "Green Tea Matcha", price: 220, originalPrice: 300, discount: 27,
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=400&fit=crop",
    category: "beverages", superCategory: "snacks-drinks", rating: 4.6, reviews: 189, unit: "100g",
    description: "Ceremonial grade Japanese matcha powder, rich in antioxidants.",
    inStock: true, deliveryTime: "10 min", badge: "Premium"
  },

  // ─── BEAUTY & PERSONAL CARE ───────────────────────────────────────
  {
    id: "24", name: "Vitamin C Face Serum", price: 349, originalPrice: 499, discount: 30,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop",
    category: "beauty", superCategory: "beauty", rating: 4.8, reviews: 1240, unit: "30ml",
    description: "Brightening Vitamin C serum that reduces dark spots and boosts radiance.",
    inStock: true, deliveryTime: "10 min", badge: "⭐ Top Rated"
  },
  {
    id: "25", name: "Argan Hair Oil", price: 299, originalPrice: 450, discount: 34,
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400&h=400&fit=crop",
    category: "beauty", superCategory: "beauty", rating: 4.7, reviews: 876, unit: "100ml",
    description: "Pure Moroccan argan oil for frizz-free, shiny and healthy hair.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "26", name: "SPF 50 Sunscreen", price: 275, originalPrice: 349, discount: 21,
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop",
    category: "beauty", superCategory: "beauty", rating: 4.6, reviews: 654, unit: "50g",
    description: "Lightweight, non-greasy sunscreen with PA++++ broad-spectrum protection.",
    inStock: true, deliveryTime: "10 min", badge: "Derma Tested"
  },
  {
    id: "27", name: "Charcoal Face Wash", price: 149, originalPrice: 199, discount: 25,
    image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=400&fit=crop",
    category: "beauty", superCategory: "beauty", rating: 4.4, reviews: 432, unit: "100ml",
    description: "Deep cleansing activated charcoal face wash for oily and acne-prone skin.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "28", name: "Lip Balm SPF 15", price: 89, originalPrice: 120, discount: 26,
    image: "https://images.unsplash.com/photo-1631214500004-80f6a5fa85b3?w=400&h=400&fit=crop",
    category: "beauty", superCategory: "beauty", rating: 4.5, reviews: 321, unit: "4g",
    description: "Moisturising tinted lip balm with SPF 15 protection.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "29", name: "Niacinamide Moisturiser", price: 399, originalPrice: 550, discount: 27,
    image: "https://images.unsplash.com/photo-1614806687007-2215bd53b88e?w=400&h=400&fit=crop",
    category: "beauty", superCategory: "beauty", rating: 4.9, reviews: 987, unit: "50ml",
    description: "Pore-minimising niacinamide moisturiser that balances and hydrates all skin types.",
    inStock: true, deliveryTime: "10 min", badge: "Viral Pick 🔥"
  },
  {
    id: "30", name: "Shower Gel Lavender", price: 199, originalPrice: 249, discount: 20,
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=400&fit=crop",
    category: "beauty", superCategory: "beauty", rating: 4.3, reviews: 267, unit: "250ml",
    description: "Gentle, soothing lavender shower gel for soft, fragrant skin.",
    inStock: true, deliveryTime: "10 min"
  },

  // ─── HOUSEHOLD & ESSENTIALS ───────────────────────────────────────
  {
    id: "31", name: "Liquid Detergent", price: 249, originalPrice: 350, discount: 29,
    image: "https://images.unsplash.com/photo-1585687433188-aef7d64e2620?w=400&h=400&fit=crop",
    category: "household", superCategory: "household", rating: 4.5, reviews: 543, unit: "1.5L",
    description: "Powerful liquid detergent that removes tough stains in cold water.",
    inStock: true, deliveryTime: "10 min", badge: "Value Pack"
  },
  {
    id: "32", name: "Toilet Cleaner", price: 89, originalPrice: 120, discount: 26,
    image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=400&h=400&fit=crop",
    category: "household", superCategory: "household", rating: 4.2, reviews: 312, unit: "500ml",
    description: "Thick bleach-based toilet cleaner that kills 99.9% of germs.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "33", name: "Microfibre Cloth Set", price: 199, originalPrice: 299, discount: 33,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
    category: "household", superCategory: "household", rating: 4.6, reviews: 412, unit: "6 pcs",
    description: "Ultra-soft microfibre cloths for streak-free cleaning on all surfaces.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "34", name: "Dishwash Liquid", price: 75, originalPrice: 99, discount: 24,
    image: "https://images.unsplash.com/photo-1584799068878-a45c88e56bcd?w=400&h=400&fit=crop",
    category: "household", superCategory: "household", rating: 4.4, reviews: 689, unit: "500ml",
    description: "Concentrated dish soap with lime fragrance that cuts through grease.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "35", name: "Air Freshener Spray", price: 149, originalPrice: 199, discount: 25,
    image: "https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=400&h=400&fit=crop",
    category: "household", superCategory: "household", rating: 4.3, reviews: 234, unit: "300ml",
    description: "Long-lasting floral air freshener that neutralises odours instantly.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "36", name: "Garbage Bags 30L", price: 99, originalPrice: 140, discount: 29,
    image: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=400&h=400&fit=crop",
    category: "household", superCategory: "household", rating: 4.1, reviews: 456, unit: "30 bags",
    description: "Sturdy, leak-proof garbage bags with drawstring closure.",
    inStock: true, deliveryTime: "10 min", badge: "Eco Friendly 🌿"
  },
];

// ─── DERIVED LISTS ────────────────────────────────────────────────────────────
export const deals = products.filter(p => (p.discount ?? 0) >= 20);
export const trending = products.slice(0, 6);
export const recommended = products.slice(4, 10);

export const groceryProducts = products.filter(p => p.superCategory === "grocery");
export const snacksDrinksProducts = products.filter(p => p.superCategory === "snacks-drinks");
export const beautyProducts = products.filter(p => p.superCategory === "beauty");
export const householdProducts = products.filter(p => p.superCategory === "household");
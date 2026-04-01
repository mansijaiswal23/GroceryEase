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
  grocerySubCategory?: string;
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

export interface GrocerySubCategory {
  id: string;
  name: string;
  emoji: string;
  color: string;
  bg: string;
  count: number;
  description: string;
}

// ─── SUPER CATEGORIES ────────────────────────────────────────────────────────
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

// ─── GROCERY SUB-CATEGORIES ───────────────────────────────────────────────────
export const grocerySubCategories: GrocerySubCategory[] = [
  { id: "fruits-veggies",      name: "Fruits & Veggies",      emoji: "🥦", color: "#16a34a", bg: "#dcfce7", count: 24, description: "Farm-fresh produce daily" },
  { id: "dairy-eggs",          name: "Dairy & Eggs",          emoji: "🥛", color: "#d97706", bg: "#fef3c7", count: 18, description: "Milk, cheese, eggs & more" },
  { id: "atta-rice-dal",       name: "Atta, Rice & Dal",      emoji: "🌾", color: "#b45309", bg: "#fef9c3", count: 20, description: "Staples for every kitchen" },
  { id: "masalas-spices",      name: "Masalas & Spices",      emoji: "🌶️", color: "#dc2626", bg: "#fee2e2", count: 22, description: "Whole & ground spices" },
  { id: "oils-fats",           name: "Oils & Fats",           emoji: "🫙", color: "#ca8a04", bg: "#fefce8", count: 15, description: "Cooking oils, ghee & butter" },
  { id: "meat-seafood",        name: "Meat & Seafood",        emoji: "🍗", color: "#9f1239", bg: "#ffe4e6", count: 16, description: "Fresh cuts & cleaned fish" },
  { id: "bakery-bread",        name: "Bakery & Bread",        emoji: "🍞", color: "#92400e", bg: "#fef3c7", count: 14, description: "Baked fresh every morning" },
  { id: "frozen-foods",        name: "Frozen Foods",          emoji: "🧊", color: "#0369a1", bg: "#e0f2fe", count: 12, description: "Ready meals & ice cream" },
  { id: "cleaning-supplies",   name: "Cleaning Supplies",     emoji: "🧹", color: "#4f46e5", bg: "#ede9fe", count: 18, description: "Keep your home spotless" },
  { id: "utensils-tools",      name: "Utensils & Tools",      emoji: "🍳", color: "#64748b", bg: "#f1f5f9", count: 20, description: "Cookware & kitchen tools" },
  { id: "kitchen-appliances",  name: "Kitchen Appliances",    emoji: "🔌", color: "#0f172a", bg: "#f8fafc", count: 10, description: "Mixers, ovens & more" },
  { id: "organic",             name: "Organic & Natural",     emoji: "🌿", color: "#15803d", bg: "#dcfce7", count: 16, description: "Certified organic products" },
];

// ─── BASE CATEGORIES (home page grid) ────────────────────────────────────────
export const categories: Category[] = [
  { id: "fruits",     name: "Fresh Fruits", icon: fruitsImg,   color: "hsl(0 80% 60%)",   count: 45, superCategory: "grocery" },
  { id: "vegetables", name: "Vegetables",   icon: vegetables,  color: "hsl(120 60% 45%)", count: 62, superCategory: "grocery" },
  { id: "dairy",      name: "Dairy & Eggs", icon: dairy,       color: "hsl(40 90% 65%)",  count: 28, superCategory: "grocery" },
  { id: "bakery",     name: "Bakery",       icon: bakery,      color: "hsl(35 80% 50%)",  count: 22, superCategory: "grocery" },
  { id: "meat",       name: "Meat & Fish",  icon: meat,        color: "hsl(0 65% 50%)",   count: 30, superCategory: "grocery" },
  { id: "frozen",     name: "Frozen",       icon: frozen,      color: "hsl(200 70% 70%)", count: 18, superCategory: "grocery" },
  { id: "organic",    name: "Organic",      icon: organic,     color: "hsl(145 65% 42%)", count: 35, superCategory: "grocery" },
  { id: "snacks",     name: "Snacks",       icon: snacks,      color: "hsl(30 85% 55%)",  count: 54, superCategory: "snacks-drinks" },
  { id: "beverages",  name: "Beverages",    icon: beverages,   color: "hsl(200 80% 55%)", count: 38, superCategory: "snacks-drinks" },
  { id: "household",  name: "Household",    icon: household,   color: "hsl(260 50% 60%)", count: 40, superCategory: "household" },
];

// ─── PRODUCTS ────────────────────────────────────────────────────────────────
export const products: Product[] = [

  // ── Fruits & Veggies ──────────────────────────────────────────────
  { id: "1",    name: "Organic Bananas",    price: 45,  originalPrice: 60,  discount: 25, image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop",  category: "fruits",     superCategory: "grocery", grocerySubCategory: "fruits-veggies",    rating: 4.5, reviews: 234,  unit: "1 dozen", description: "Fresh organic bananas sourced from local farms.",                              inStock: true, deliveryTime: "10 min", badge: "Bestseller" },
  { id: "2",    name: "Fresh Strawberries", price: 120, originalPrice: 150, discount: 20, image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=400&fit=crop",  category: "fruits",     superCategory: "grocery", grocerySubCategory: "fruits-veggies",    rating: 4.8, reviews: 189,  unit: "250g",    description: "Sweet and juicy strawberries, hand-picked for freshness.",                    inStock: true, deliveryTime: "10 min" },
  { id: "3",    name: "Avocado Hass",       price: 90,  originalPrice: 120, discount: 25, image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&h=400&fit=crop",  category: "fruits",     superCategory: "grocery", grocerySubCategory: "fruits-veggies",    rating: 4.6, reviews: 156,  unit: "2 pcs",   description: "Premium Hass avocados, perfectly ripe and ready to eat.",                     inStock: true, deliveryTime: "10 min" },
  { id: "4",    name: "Baby Spinach",       price: 55,  originalPrice: 70,  discount: 21, image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=400&fit=crop",  category: "vegetables", superCategory: "grocery", grocerySubCategory: "fruits-veggies",    rating: 4.3, reviews: 98,   unit: "200g",    description: "Tender baby spinach leaves, washed and ready to use.",                        inStock: true, deliveryTime: "10 min" },
  { id: "5",    name: "Cherry Tomatoes",    price: 65,  originalPrice: 80,  discount: 19, image: "https://images.unsplash.com/photo-1546470427-0d4db154ceb8?w=400&h=400&fit=crop",     category: "vegetables", superCategory: "grocery", grocerySubCategory: "fruits-veggies",    rating: 4.4, reviews: 145,  unit: "250g",    description: "Sweet cherry tomatoes, vine-ripened for maximum flavor.",                     inStock: true, deliveryTime: "10 min" },
  { id: "12",   name: "Broccoli Fresh",     price: 40,  originalPrice: 55,  discount: 27, image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&h=400&fit=crop",  category: "vegetables", superCategory: "grocery", grocerySubCategory: "fruits-veggies",    rating: 4.2, reviews: 87,   unit: "500g",    description: "Crisp, fresh broccoli florets packed with nutrients.",                        inStock: true, deliveryTime: "10 min" },
  { id: "15",   name: "Mango Alphonso",     price: 199, originalPrice: 280, discount: 29, image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&h=400&fit=crop",     category: "fruits",     superCategory: "grocery", grocerySubCategory: "fruits-veggies",    rating: 4.9, reviews: 512,  unit: "1 kg",    description: "King of mangoes — Alphonso mangoes from Ratnagiri.",                          inStock: true, deliveryTime: "10 min", badge: "Seasonal 🥭" },
  { id: "fv-1", name: "Red Onions",         price: 35,  originalPrice: 50,  discount: 30, image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400&h=400&fit=crop",  category: "vegetables", superCategory: "grocery", grocerySubCategory: "fruits-veggies",    rating: 4.1, reviews: 320,  unit: "1 kg",    description: "Fresh red onions, a staple in every Indian kitchen.",                         inStock: true, deliveryTime: "10 min" },
  { id: "fv-2", name: "Potatoes",           price: 28,  originalPrice: 40,  discount: 30, image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=400&fit=crop",  category: "vegetables", superCategory: "grocery", grocerySubCategory: "fruits-veggies",    rating: 4.2, reviews: 410,  unit: "1 kg",    description: "Smooth, starchy potatoes perfect for curries, fries and more.",               inStock: true, deliveryTime: "10 min" },

  // ── Dairy & Eggs ──────────────────────────────────────────────────
  { id: "6",    name: "Greek Yogurt",       price: 85,  originalPrice: 100, discount: 15, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop",  category: "dairy",      superCategory: "grocery", grocerySubCategory: "dairy-eggs",        rating: 4.7, reviews: 312,  unit: "400g",    description: "Creamy Greek yogurt, high in protein and probiotics.",                        inStock: true, deliveryTime: "10 min" },
  { id: "10",   name: "Free Range Eggs",    price: 95,  originalPrice: 110, discount: 14, image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=400&fit=crop",  category: "dairy",      superCategory: "grocery", grocerySubCategory: "dairy-eggs",        rating: 4.8, reviews: 421,  unit: "12 pcs",  description: "Farm-fresh free-range eggs from happy hens.",                                 inStock: true, deliveryTime: "10 min", badge: "Bestseller" },
  { id: "13",   name: "Paneer Fresh",       price: 80,  originalPrice: 100, discount: 20, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=400&fit=crop",  category: "dairy",      superCategory: "grocery", grocerySubCategory: "dairy-eggs",        rating: 4.6, reviews: 302,  unit: "200g",    description: "Soft, fresh homestyle paneer made from full-fat milk.",                       inStock: true, deliveryTime: "10 min" },
  { id: "de-1", name: "Full Cream Milk",    price: 60,  originalPrice: 72,  discount: 17, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop",     category: "dairy",      superCategory: "grocery", grocerySubCategory: "dairy-eggs",        rating: 4.7, reviews: 890,  unit: "1L",      description: "Farm-fresh full cream milk, pasteurised and homogenised.",                    inStock: true, deliveryTime: "10 min" },
  { id: "de-2", name: "Amul Butter",        price: 55,  originalPrice: 65,  discount: 15, image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&h=400&fit=crop",  category: "dairy",      superCategory: "grocery", grocerySubCategory: "dairy-eggs",        rating: 4.8, reviews: 1200, unit: "100g",    description: "Creamy, salted butter for cooking, spreading and baking.",                    inStock: true, deliveryTime: "10 min", badge: "Bestseller" },
  { id: "de-3", name: "Cheddar Cheese",     price: 199, originalPrice: 249, discount: 20, image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&h=400&fit=crop",  category: "dairy",      superCategory: "grocery", grocerySubCategory: "dairy-eggs",        rating: 4.5, reviews: 345,  unit: "200g",    description: "Mild, creamy cheddar cheese, great for sandwiches and melting.",              inStock: true, deliveryTime: "10 min" },

  // ── Atta, Rice & Dal ──────────────────────────────────────────────
  { id: "16",    name: "Basmati Rice",        price: 120, originalPrice: 150, discount: 20, image: "https://images.unsplash.com/photo-1536304993881-ff86e4dbc673?w=400&h=400&fit=crop",  category: "grocery", superCategory: "grocery", grocerySubCategory: "atta-rice-dal", rating: 4.7, reviews: 634,  unit: "1 kg",  description: "Long-grain aged basmati rice with a delicate aroma.",                         inStock: true, deliveryTime: "10 min" },
  { id: "ard-1", name: "Aashirvaad Atta",     price: 65,  originalPrice: 80,  discount: 19, image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=400&fit=crop",  category: "grocery", superCategory: "grocery", grocerySubCategory: "atta-rice-dal", rating: 4.8, reviews: 1540, unit: "1 kg",  description: "100% whole wheat atta, stone-ground for soft rotis.",                         inStock: true, deliveryTime: "10 min", badge: "Bestseller" },
  { id: "ard-2", name: "Toor Dal",            price: 95,  originalPrice: 120, discount: 21, image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&h=400&fit=crop",  category: "grocery", superCategory: "grocery", grocerySubCategory: "atta-rice-dal", rating: 4.6, reviews: 487,  unit: "500g",  description: "Premium quality toor dal (split pigeon peas), cooks quickly.",               inStock: true, deliveryTime: "10 min" },
  { id: "ard-3", name: "Moong Dal Yellow",    price: 85,  originalPrice: 110, discount: 23, image: "https://images.unsplash.com/photo-1655987640847-71c3a9f2cd57?w=400&h=400&fit=crop",  category: "grocery", superCategory: "grocery", grocerySubCategory: "atta-rice-dal", rating: 4.5, reviews: 320,  unit: "500g",  description: "Split yellow moong dal, light and easy to digest.",                           inStock: true, deliveryTime: "10 min" },
  { id: "ard-4", name: "Sonamasuri Rice",     price: 75,  originalPrice: 95,  discount: 21, image: "https://images.unsplash.com/photo-1593030103066-0093718efeb9?w=400&h=400&fit=crop",  category: "grocery", superCategory: "grocery", grocerySubCategory: "atta-rice-dal", rating: 4.6, reviews: 412,  unit: "1 kg",  description: "Medium-grain Sonamasuri rice, low GI and perfect for everyday meals.",        inStock: true, deliveryTime: "10 min" },
  { id: "ard-5", name: "Chana Dal",           price: 78,  originalPrice: 99,  discount: 21, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=400&fit=crop",  category: "grocery", superCategory: "grocery", grocerySubCategory: "atta-rice-dal", rating: 4.4, reviews: 278,  unit: "500g",  description: "Split Bengal gram dal, great for dal tadka and snacks.",                      inStock: true, deliveryTime: "10 min" },

  // ── Masalas & Spices ──────────────────────────────────────────────
  { id: "17",   name: "Organic Turmeric",     price: 60,  originalPrice: 80,  discount: 25, image: "https://images.unsplash.com/photo-1615485500704-8e3b28edb8dd?w=400&h=400&fit=crop",  category: "organic",  superCategory: "grocery", grocerySubCategory: "masalas-spices", rating: 4.8, reviews: 290,  unit: "200g",  description: "Pure, sun-dried organic turmeric powder with high curcumin content.",         inStock: true, deliveryTime: "10 min" },
  { id: "ms-1", name: "MDH Garam Masala",     price: 55,  originalPrice: 75,  discount: 27, image: "https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=400&h=400&fit=crop",  category: "grocery",  superCategory: "grocery", grocerySubCategory: "masalas-spices", rating: 4.7, reviews: 876,  unit: "100g",  description: "Authentic blend of whole spices for rich, aromatic curries.",                 inStock: true, deliveryTime: "10 min", badge: "Bestseller" },
  { id: "ms-2", name: "Red Chilli Powder",    price: 45,  originalPrice: 60,  discount: 25, image: "https://images.unsplash.com/photo-1583119022894-919a68a3d0e3?w=400&h=400&fit=crop",  category: "grocery",  superCategory: "grocery", grocerySubCategory: "masalas-spices", rating: 4.6, reviews: 534,  unit: "200g",  description: "Vibrant red chilli powder with a perfect balance of heat and colour.",         inStock: true, deliveryTime: "10 min" },
  { id: "ms-3", name: "Coriander Powder",     price: 35,  originalPrice: 50,  discount: 30, image: "https://images.unsplash.com/photo-1599909631542-a2a63fc30e8b?w=400&h=400&fit=crop",  category: "grocery",  superCategory: "grocery", grocerySubCategory: "masalas-spices", rating: 4.5, reviews: 312,  unit: "200g",  description: "Freshly ground coriander powder with a citrusy, earthy aroma.",               inStock: true, deliveryTime: "10 min" },
  { id: "ms-4", name: "Rajma Masala",         price: 49,  originalPrice: 65,  discount: 25, image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=400&h=400&fit=crop",  category: "grocery",  superCategory: "grocery", grocerySubCategory: "masalas-spices", rating: 4.4, reviews: 201,  unit: "100g",  description: "Ready masala blend for restaurant-style rajma curry at home.",                inStock: true, deliveryTime: "10 min" },
  { id: "ms-5", name: "Black Pepper Whole",   price: 70,  originalPrice: 95,  discount: 26, image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop",  category: "grocery",  superCategory: "grocery", grocerySubCategory: "masalas-spices", rating: 4.7, reviews: 165,  unit: "100g",  description: "Premium whole black peppercorns, bold and pungent.",                          inStock: true, deliveryTime: "10 min" },

  // ── Oils & Fats ───────────────────────────────────────────────────
  { id: "of-1", name: "Saffola Gold Oil",        price: 175, originalPrice: 220, discount: 20, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop",  category: "grocery", superCategory: "grocery", grocerySubCategory: "oils-fats", rating: 4.7, reviews: 1102, unit: "1L",    description: "Heart-healthy blended cooking oil with Rice Bran & Corn oil.",                inStock: true, deliveryTime: "10 min", badge: "Heart Healthy" },
  { id: "of-2", name: "Pure Cow Ghee",           price: 380, originalPrice: 480, discount: 21, image: "https://images.unsplash.com/photo-1631044641724-a5bfa8520ea0?w=400&h=400&fit=crop",  category: "grocery", superCategory: "grocery", grocerySubCategory: "oils-fats", rating: 4.9, reviews: 876,  unit: "500ml", description: "Traditionally churned pure desi cow ghee with rich aroma.",                    inStock: true, deliveryTime: "10 min", badge: "A2 Milk 🐄" },
  { id: "of-3", name: "Extra Virgin Olive Oil",  price: 449, originalPrice: 599, discount: 25, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop",  category: "grocery", superCategory: "grocery", grocerySubCategory: "oils-fats", rating: 4.6, reviews: 432,  unit: "500ml", description: "Cold-pressed extra virgin olive oil for dressings and light cooking.",        inStock: true, deliveryTime: "10 min" },
  { id: "of-4", name: "Coconut Oil",             price: 199, originalPrice: 260, discount: 23, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop",     category: "grocery", superCategory: "grocery", grocerySubCategory: "oils-fats", rating: 4.5, reviews: 567,  unit: "500ml", description: "Cold-pressed virgin coconut oil, great for cooking and skin.",                inStock: true, deliveryTime: "10 min" },
  { id: "of-5", name: "Mustard Oil Kachi Ghani", price: 140, originalPrice: 180, discount: 22, image: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=400&h=400&fit=crop",  category: "grocery", superCategory: "grocery", grocerySubCategory: "oils-fats", rating: 4.6, reviews: 789,  unit: "1L",    description: "Cold-pressed kachi ghani mustard oil with a pungent kick.",                   inStock: true, deliveryTime: "10 min" },

  // ── Meat & Seafood ────────────────────────────────────────────────
  { id: "14",   name: "Whole Chicken",   price: 280, originalPrice: 350, discount: 20, image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&h=400&fit=crop",  category: "meat", superCategory: "grocery", grocerySubCategory: "meat-seafood", rating: 4.5, reviews: 178, unit: "1 kg",  description: "Farm-raised whole chicken, cleaned and ready to cook.",          inStock: true, deliveryTime: "15 min" },
  { id: "mf-1", name: "Chicken Breast",  price: 220, originalPrice: 280, discount: 21, image: "https://images.unsplash.com/photo-1604503468506-a8da13d11d36?w=400&h=400&fit=crop",  category: "meat", superCategory: "grocery", grocerySubCategory: "meat-seafood", rating: 4.6, reviews: 543, unit: "500g",  description: "Boneless, skinless chicken breast — high protein, low fat.",     inStock: true, deliveryTime: "15 min", badge: "High Protein" },
  { id: "mf-2", name: "Rohu Fish",       price: 199, originalPrice: 260, discount: 23, image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=400&fit=crop",     category: "meat", superCategory: "grocery", grocerySubCategory: "meat-seafood", rating: 4.4, reviews: 267, unit: "500g",  description: "Fresh Rohu fish, cleaned and cut into curry pieces.",            inStock: true, deliveryTime: "15 min" },
  { id: "mf-3", name: "Prawns Medium",   price: 349, originalPrice: 450, discount: 22, image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400&h=400&fit=crop",  category: "meat", superCategory: "grocery", grocerySubCategory: "meat-seafood", rating: 4.7, reviews: 321, unit: "250g",  description: "Fresh, deveined medium prawns ready for cooking.",               inStock: true, deliveryTime: "15 min" },

  // ── Bakery & Bread ────────────────────────────────────────────────
  { id: "7",    name: "Sourdough Bread",   price: 110, originalPrice: 130, discount: 15, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop",  category: "bakery", superCategory: "grocery", grocerySubCategory: "bakery-bread", rating: 4.9, reviews: 267, unit: "1 loaf", description: "Artisan sourdough bread, baked fresh daily with natural starter.", inStock: true, deliveryTime: "15 min", badge: "Fresh Today" },
  { id: "bb-1", name: "Whole Wheat Bread", price: 45,  originalPrice: 55,  discount: 18, image: "https://images.unsplash.com/photo-1598373182133-52452f7691ef?w=400&h=400&fit=crop",  category: "bakery", superCategory: "grocery", grocerySubCategory: "bakery-bread", rating: 4.4, reviews: 567, unit: "400g",   description: "Soft whole wheat sandwich bread, no maida added.",               inStock: true, deliveryTime: "10 min" },
  { id: "bb-2", name: "Butter Croissants", price: 95,  originalPrice: 125, discount: 24, image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=400&fit=crop",     category: "bakery", superCategory: "grocery", grocerySubCategory: "bakery-bread", rating: 4.7, reviews: 312, unit: "4 pcs",  description: "Flaky, buttery croissants baked fresh every morning.",           inStock: true, deliveryTime: "15 min", badge: "Baked Today 🥐" },
  { id: "bb-3", name: "Multigrain Buns",   price: 65,  originalPrice: 85,  discount: 24, image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&h=400&fit=crop",     category: "bakery", superCategory: "grocery", grocerySubCategory: "bakery-bread", rating: 4.3, reviews: 189, unit: "6 pcs",  description: "Soft multigrain burger buns with sesame seeds on top.",          inStock: true, deliveryTime: "10 min" },

  // ── Frozen Foods ──────────────────────────────────────────────────
  { id: "ff-1", name: "McCain Fries",      price: 99,  originalPrice: 130, discount: 24, image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=400&h=400&fit=crop",  category: "frozen", superCategory: "grocery", grocerySubCategory: "frozen-foods", rating: 4.6, reviews: 876, unit: "400g",  description: "Crispy golden fries, ready in minutes from the air fryer or oven.", inStock: true, deliveryTime: "10 min", badge: "Air Fryer Ready" },
  { id: "ff-2", name: "Frozen Peas",       price: 55,  originalPrice: 75,  discount: 27, image: "https://images.unsplash.com/photo-1587302525609-b2f7b5194f0e?w=400&h=400&fit=crop",  category: "frozen", superCategory: "grocery", grocerySubCategory: "frozen-foods", rating: 4.3, reviews: 312, unit: "500g",  description: "Flash-frozen garden peas retaining full nutrition and colour.",      inStock: true, deliveryTime: "10 min" },
  { id: "ff-3", name: "Chicken Nuggets",   price: 175, originalPrice: 229, discount: 24, image: "https://images.unsplash.com/photo-1562802378-063ec186a863?w=400&h=400&fit=crop",     category: "frozen", superCategory: "grocery", grocerySubCategory: "frozen-foods", rating: 4.5, reviews: 432, unit: "400g",  description: "Crispy breaded chicken nuggets, a family favourite.",               inStock: true, deliveryTime: "10 min" },
  { id: "ff-4", name: "Vanilla Ice Cream", price: 149, originalPrice: 199, discount: 25, image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400&h=400&fit=crop",  category: "frozen", superCategory: "grocery", grocerySubCategory: "frozen-foods", rating: 4.7, reviews: 654, unit: "500ml", description: "Rich, creamy vanilla ice cream made with real milk and cream.",      inStock: true, deliveryTime: "10 min" },

  // ── Cleaning Supplies ─────────────────────────────────────────────
  { id: "cs-1", name: "Vim Dishwash Bar",     price: 30,  originalPrice: 40,  discount: 25, image: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=400&h=400&fit=crop",  category: "household", superCategory: "grocery", grocerySubCategory: "cleaning-supplies", rating: 4.4, reviews: 1230, unit: "155g",  description: "Powerful dishwash bar that cuts through grease with ease.",          inStock: true, deliveryTime: "10 min", badge: "Value Buy" },
  { id: "cs-2", name: "Colin Glass Cleaner",  price: 79,  originalPrice: 99,  discount: 20, image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=400&fit=crop",  category: "household", superCategory: "grocery", grocerySubCategory: "cleaning-supplies", rating: 4.5, reviews: 432,  unit: "500ml", description: "Streak-free glass and surface cleaner with a fresh fragrance.",      inStock: true, deliveryTime: "10 min" },
  { id: "cs-3", name: "Harpic Power Plus",    price: 89,  originalPrice: 120, discount: 26, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",     category: "household", superCategory: "grocery", grocerySubCategory: "cleaning-supplies", rating: 4.3, reviews: 567,  unit: "500ml", description: "Kills 99.9% of germs and removes tough stains under the rim.",     inStock: true, deliveryTime: "10 min" },
  { id: "cs-4", name: "Scotch-Brite Scrubber",price: 45,  originalPrice: 60,  discount: 25, image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=400&fit=crop",  category: "household", superCategory: "grocery", grocerySubCategory: "cleaning-supplies", rating: 4.6, reviews: 876,  unit: "3 pcs",  description: "Heavy-duty scrub pads that don't scratch non-stick cookware.",      inStock: true, deliveryTime: "10 min" },
  { id: "cs-5", name: "Floor Cleaner Phenyl", price: 99,  originalPrice: 130, discount: 24, image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=400&h=400&fit=crop",  category: "household", superCategory: "grocery", grocerySubCategory: "cleaning-supplies", rating: 4.2, reviews: 345,  unit: "1L",    description: "Pine-scented floor cleaner that disinfects and leaves a fresh smell.", inStock: true, deliveryTime: "10 min" },

  // ── Utensils & Tools ──────────────────────────────────────────────
  { id: "ut-1", name: "Non-Stick Tawa 30cm", price: 499, originalPrice: 699, discount: 29, image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop",     category: "household", superCategory: "grocery", grocerySubCategory: "utensils-tools", rating: 4.6, reviews: 543, unit: "1 pc",   description: "Heavy-gauge non-stick tawa for perfectly cooked rotis and dosas.", inStock: true, deliveryTime: "10 min", badge: "PFOA Free" },
  { id: "ut-2", name: "Pressure Cooker 3L",  price: 799, originalPrice: 1099,discount: 27, image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=400&fit=crop",  category: "household", superCategory: "grocery", grocerySubCategory: "utensils-tools", rating: 4.8, reviews: 876, unit: "3 litre", description: "Stainless steel pressure cooker with safety valve and ISI mark.",   inStock: true, deliveryTime: "10 min" },
  { id: "ut-3", name: "Silicone Spatula Set",price: 249, originalPrice: 349, discount: 29, image: "https://images.unsplash.com/photo-1584990347449-39ce6e2a3fc9?w=400&h=400&fit=crop",  category: "household", superCategory: "grocery", grocerySubCategory: "utensils-tools", rating: 4.5, reviews: 312, unit: "3 pcs",  description: "Heat-resistant silicone spatulas, safe on all cookware.",          inStock: true, deliveryTime: "10 min" },
  { id: "ut-4", name: "Steel Kadai 28cm",    price: 349, originalPrice: 499, discount: 30, image: "https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?w=400&h=400&fit=crop",  category: "household", superCategory: "grocery", grocerySubCategory: "utensils-tools", rating: 4.4, reviews: 234, unit: "1 pc",   description: "Thick-bottomed stainless steel kadai for deep frying and curries.", inStock: true, deliveryTime: "10 min" },
  { id: "ut-5", name: "Knife Set 5-piece",   price: 599, originalPrice: 849, discount: 29, image: "https://images.unsplash.com/photo-1593618998160-e34014e67546?w=400&h=400&fit=crop",  category: "household", superCategory: "grocery", grocerySubCategory: "utensils-tools", rating: 4.7, reviews: 412, unit: "5 pcs",  description: "German steel knife set with ergonomic handles and a storage block.", inStock: true, deliveryTime: "10 min", badge: "Chef's Choice" },

  // ── Kitchen Appliances ────────────────────────────────────────────
  { id: "ka-1", name: "Mixer Grinder 750W",  price: 2499, originalPrice: 3499, discount: 29, image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=400&fit=crop",  category: "household", superCategory: "grocery", grocerySubCategory: "kitchen-appliances", rating: 4.6, reviews: 1234, unit: "1 pc",     description: "Powerful 750W mixer grinder with 3 jars and 5-year warranty.", inStock: true, deliveryTime: "Today", badge: "Top Seller" },
  { id: "ka-2", name: "Electric Kettle 1.5L",price: 699,  originalPrice: 999,  discount: 30, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=400&fit=crop",     category: "household", superCategory: "grocery", grocerySubCategory: "kitchen-appliances", rating: 4.5, reviews: 876,  unit: "1.5 litre", description: "Fast-boil stainless steel kettle with auto shut-off.",           inStock: true, deliveryTime: "Today" },
  { id: "ka-3", name: "Air Fryer 4L",        price: 3999, originalPrice: 5999, discount: 33, image: "https://images.unsplash.com/photo-1585664811087-47f65abbad64?w=400&h=400&fit=crop",  category: "household", superCategory: "grocery", grocerySubCategory: "kitchen-appliances", rating: 4.8, reviews: 2345, unit: "4 litre",   description: "Oil-free air fryer with 7 preset cooking modes.",               inStock: true, deliveryTime: "Today", badge: "Best Value 🔥" },
  { id: "ka-4", name: "Induction Cooktop",   price: 1799, originalPrice: 2499, discount: 28, image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop",     category: "household", superCategory: "grocery", grocerySubCategory: "kitchen-appliances", rating: 4.5, reviews: 654,  unit: "1 pc",     description: "2000W induction cooktop with 8 power levels and touch controls.", inStock: true, deliveryTime: "Today" },

  // ── Organic & Natural ─────────────────────────────────────────────
  { id: "org-1", name: "Organic Honey",   price: 299, originalPrice: 399, discount: 25, image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&h=400&fit=crop",  category: "organic", superCategory: "grocery", grocerySubCategory: "organic", rating: 4.9, reviews: 1102, unit: "500g",  description: "Raw, unprocessed organic honey from Himalayan wildflowers.",   inStock: true, deliveryTime: "10 min", badge: "Raw & Pure" },
  { id: "org-2", name: "Organic Jaggery", price: 80,  originalPrice: 110, discount: 27, image: "https://images.unsplash.com/photo-1621955964441-c173e01c135b?w=400&h=400&fit=crop",  category: "organic", superCategory: "grocery", grocerySubCategory: "organic", rating: 4.6, reviews: 432,  unit: "500g",  description: "Unrefined organic jaggery, rich in iron and minerals.",        inStock: true, deliveryTime: "10 min" },
  { id: "org-3", name: "Flax Seeds",      price: 89,  originalPrice: 120, discount: 26, image: "https://images.unsplash.com/photo-1515023115689-589c33041d3c?w=400&h=400&fit=crop",  category: "organic", superCategory: "grocery", grocerySubCategory: "organic", rating: 4.5, reviews: 312,  unit: "250g",  description: "Organic flax seeds, rich in omega-3 and dietary fibre.",       inStock: true, deliveryTime: "10 min" },

  // ─── SNACKS & DRINKS ─────────────────────────────────────────────
  { id: "8",  name: "Fresh Orange Juice",  price: 75,  originalPrice: 95,  discount: 21, image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=400&fit=crop",  category: "beverages", superCategory: "snacks-drinks", rating: 4.5, reviews: 198, unit: "1L",    description: "Cold-pressed orange juice, no added sugar or preservatives.",    inStock: true, deliveryTime: "10 min" },
  { id: "9",  name: "Trail Mix Premium",   price: 195, originalPrice: 250, discount: 22, image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=400&fit=crop",  category: "snacks",    superCategory: "snacks-drinks", rating: 4.6, reviews: 143, unit: "300g",  description: "Premium trail mix with almonds, cashews, cranberries and dark chocolate.", inStock: true, deliveryTime: "10 min" },
  { id: "11", name: "Almond Milk",         price: 135, originalPrice: 160, discount: 16, image: "https://images.unsplash.com/photo-1600788886242-5c96aabe3757?w=400&h=400&fit=crop",  category: "beverages", superCategory: "snacks-drinks", rating: 4.4, reviews: 176, unit: "1L",    description: "Unsweetened almond milk, fortified with calcium and vitamins.",   inStock: true, deliveryTime: "10 min" },
  { id: "18", name: "Lay's Classic Chips", price: 30,  originalPrice: 40,  discount: 25, image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=400&fit=crop",  category: "snacks",    superCategory: "snacks-drinks", rating: 4.3, reviews: 867, unit: "90g",   description: "Crispy classic salted potato chips, everyone's favourite snack.",  inStock: true, deliveryTime: "10 min", badge: "Party Pack" },
  { id: "19", name: "Red Bull Energy",     price: 125, originalPrice: 150, discount: 17, image: "https://images.unsplash.com/photo-1527960471264-932f39eb5846?w=400&h=400&fit=crop",  category: "beverages", superCategory: "snacks-drinks", rating: 4.6, reviews: 423, unit: "250ml", description: "Original Red Bull energy drink for an instant energy boost.",     inStock: true, deliveryTime: "10 min" },
  { id: "20", name: "Dark Chocolate 70%",  price: 140, originalPrice: 180, discount: 22, image: "https://images.unsplash.com/photo-1548907040-4baa42d10919?w=400&h=400&fit=crop",     category: "snacks",    superCategory: "snacks-drinks", rating: 4.8, reviews: 321, unit: "100g",  description: "Rich, intense 70% dark chocolate with antioxidants.",             inStock: true, deliveryTime: "10 min", badge: "Healthy Pick" },
  { id: "21", name: "Cold Brew Coffee",    price: 180, originalPrice: 220, discount: 18, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=400&fit=crop",  category: "beverages", superCategory: "snacks-drinks", rating: 4.7, reviews: 254, unit: "300ml", description: "Smooth, low-acid cold brew coffee, ready to drink.",              inStock: true, deliveryTime: "10 min" },
  { id: "22", name: "Pringles Sour Cream", price: 99,  originalPrice: 130, discount: 24, image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&h=400&fit=crop",  category: "snacks",    superCategory: "snacks-drinks", rating: 4.5, reviews: 512, unit: "165g",  description: "Stackable crisps with tangy sour cream and onion flavour.",       inStock: true, deliveryTime: "10 min" },
  { id: "23", name: "Green Tea Matcha",    price: 220, originalPrice: 300, discount: 27, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=400&fit=crop",     category: "beverages", superCategory: "snacks-drinks", rating: 4.6, reviews: 189, unit: "100g",  description: "Ceremonial grade Japanese matcha powder, rich in antioxidants.",  inStock: true, deliveryTime: "10 min", badge: "Premium" },

  // ─── BEAUTY & PERSONAL CARE ───────────────────────────────────────
  { id: "24", name: "Vitamin C Face Serum",    price: 349, originalPrice: 499, discount: 30, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop",  category: "beauty", superCategory: "beauty", rating: 4.8, reviews: 1240, unit: "30ml",  description: "Brightening Vitamin C serum that reduces dark spots and boosts radiance.", inStock: true, deliveryTime: "10 min", badge: "⭐ Top Rated" },
  { id: "25", name: "Argan Hair Oil",           price: 299, originalPrice: 450, discount: 34, image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400&h=400&fit=crop",  category: "beauty", superCategory: "beauty", rating: 4.7, reviews: 876,  unit: "100ml", description: "Pure Moroccan argan oil for frizz-free, shiny and healthy hair.",          inStock: true, deliveryTime: "10 min" },
  { id: "26", name: "SPF 50 Sunscreen",         price: 275, originalPrice: 349, discount: 21, image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop",     category: "beauty", superCategory: "beauty", rating: 4.6, reviews: 654,  unit: "50g",   description: "Lightweight, non-greasy sunscreen with PA++++ broad-spectrum protection.", inStock: true, deliveryTime: "10 min", badge: "Derma Tested" },
  { id: "27", name: "Charcoal Face Wash",       price: 149, originalPrice: 199, discount: 25, image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=400&fit=crop",     category: "beauty", superCategory: "beauty", rating: 4.4, reviews: 432,  unit: "100ml", description: "Deep cleansing activated charcoal face wash for oily and acne-prone skin.", inStock: true, deliveryTime: "10 min" },
  { id: "28", name: "Lip Balm SPF 15",          price: 89,  originalPrice: 120, discount: 26, image: "https://images.unsplash.com/photo-1631214500004-80f6a5fa85b3?w=400&h=400&fit=crop",  category: "beauty", superCategory: "beauty", rating: 4.5, reviews: 321,  unit: "4g",    description: "Moisturising tinted lip balm with SPF 15 protection.",                    inStock: true, deliveryTime: "10 min" },
  { id: "29", name: "Niacinamide Moisturiser",  price: 399, originalPrice: 550, discount: 27, image: "https://images.unsplash.com/photo-1614806687007-2215bd53b88e?w=400&h=400&fit=crop",  category: "beauty", superCategory: "beauty", rating: 4.9, reviews: 987,  unit: "50ml",  description: "Pore-minimising niacinamide moisturiser that balances and hydrates all skin types.", inStock: true, deliveryTime: "10 min", badge: "Viral Pick 🔥" },
  { id: "30", name: "Shower Gel Lavender",      price: 199, originalPrice: 249, discount: 20, image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=400&fit=crop",  category: "beauty", superCategory: "beauty", rating: 4.3, reviews: 267,  unit: "250ml", description: "Gentle, soothing lavender shower gel for soft, fragrant skin.",             inStock: true, deliveryTime: "10 min" },

  // ─── HOUSEHOLD & ESSENTIALS ───────────────────────────────────────
  { id: "31", name: "Liquid Detergent",    price: 249, originalPrice: 350, discount: 29, image: "https://images.unsplash.com/photo-1585687433188-aef7d64e2620?w=400&h=400&fit=crop",  category: "household", superCategory: "household", rating: 4.5, reviews: 543, unit: "1.5L",    description: "Powerful liquid detergent that removes tough stains in cold water.", inStock: true, deliveryTime: "10 min", badge: "Value Pack" },
  { id: "32", name: "Toilet Cleaner",      price: 89,  originalPrice: 120, discount: 26, image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=400&h=400&fit=crop",  category: "household", superCategory: "household", rating: 4.2, reviews: 312, unit: "500ml",   description: "Thick bleach-based toilet cleaner that kills 99.9% of germs.",     inStock: true, deliveryTime: "10 min" },
  { id: "33", name: "Microfibre Cloth Set",price: 199, originalPrice: 299, discount: 33, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",     category: "household", superCategory: "household", rating: 4.6, reviews: 412, unit: "6 pcs",    description: "Ultra-soft microfibre cloths for streak-free cleaning on all surfaces.", inStock: true, deliveryTime: "10 min" },
  { id: "34", name: "Dishwash Liquid",     price: 75,  originalPrice: 99,  discount: 24, image: "https://images.unsplash.com/photo-1584799068878-a45c88e56bcd?w=400&h=400&fit=crop",  category: "household", superCategory: "household", rating: 4.4, reviews: 689, unit: "500ml",   description: "Concentrated dish soap with lime fragrance that cuts through grease.", inStock: true, deliveryTime: "10 min" },
  { id: "35", name: "Air Freshener Spray", price: 149, originalPrice: 199, discount: 25, image: "https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=400&h=400&fit=crop",  category: "household", superCategory: "household", rating: 4.3, reviews: 234, unit: "300ml",   description: "Long-lasting floral air freshener that neutralises odours instantly.", inStock: true, deliveryTime: "10 min" },
  { id: "36", name: "Garbage Bags 30L",    price: 99,  originalPrice: 140, discount: 29, image: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=400&h=400&fit=crop",  category: "household", superCategory: "household", rating: 4.1, reviews: 456, unit: "30 bags",  description: "Sturdy, leak-proof garbage bags with drawstring closure.",          inStock: true, deliveryTime: "10 min", badge: "Eco Friendly 🌿" },
];

// ─── DERIVED LISTS ────────────────────────────────────────────────────────────
export const deals = products.filter(p => (p.discount ?? 0) >= 20);
export const trending = products.slice(0, 6);
export const recommended = products.slice(4, 10);

export const groceryProducts      = products.filter(p => p.superCategory === "grocery");
export const snacksDrinksProducts = products.filter(p => p.superCategory === "snacks-drinks");
export const beautyProducts       = products.filter(p => p.superCategory === "beauty");
export const householdProducts    = products.filter(p => p.superCategory === "household");

export const getGroceryBySubCategory = (subId: string) =>
  products.filter(p => p.superCategory === "grocery" && p.grocerySubCategory === subId);
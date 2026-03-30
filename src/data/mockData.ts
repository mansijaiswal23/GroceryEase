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
  rating: number;
  reviews: number;
  unit: string;
  description: string;
  inStock: boolean;
  deliveryTime: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  count: number;
}

export const categories: Category[] = [
  { id: "fruits", name: "Fresh Fruits", icon: fruitsImg, color: "hsl(0 80% 60%)", count: 45 },
  { id: "vegetables", name: "Vegetables", icon: vegetables, color: "hsl(120 60% 45%)", count: 62 },
  { id: "dairy", name: "Dairy & Eggs", icon: dairy, color: "hsl(40 90% 65%)", count: 28 },
  { id: "snacks", name: "Snacks", icon: snacks, color: "hsl(30 85% 55%)", count: 54 },
  { id: "beverages", name: "Beverages", icon: beverages, color: "hsl(200 80% 55%)", count: 38 },
  { id: "bakery", name: "Bakery", icon: bakery, color: "hsl(35 80% 50%)", count: 22 },
  { id: "meat", name: "Meat & Fish", icon: meat, color: "hsl(0 65% 50%)", count: 30 },
  { id: "frozen", name: "Frozen", icon:frozen, color: "hsl(200 70% 70%)", count: 18 },
  { id: "organic", name: "Organic", icon: organic, color: "hsl(145 65% 42%)", count: 35 },
  { id: "household", name: "Household", icon: household, color: "hsl(260 50% 60%)", count: 40 },
];

export const products: Product[] = [
  {
    id: "1", name: "Organic Bananas", price: 45, originalPrice: 60, discount: 25,
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop",
    category: "fruits", rating: 4.5, reviews: 234, unit: "1 dozen",
    description: "Fresh organic bananas sourced from local farms. Rich in potassium and perfect for smoothies.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "2", name: "Fresh Strawberries", price: 120, originalPrice: 150, discount: 20,
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=400&fit=crop",
    category: "fruits", rating: 4.8, reviews: 189, unit: "250g",
    description: "Sweet and juicy strawberries, hand-picked for freshness.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "3", name: "Avocado Hass", price: 90, originalPrice: 120, discount: 25,
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&h=400&fit=crop",
    category: "fruits", rating: 4.6, reviews: 156, unit: "2 pcs",
    description: "Premium Hass avocados, perfectly ripe and ready to eat.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "4", name: "Baby Spinach", price: 55, originalPrice: 70, discount: 21,
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=400&fit=crop",
    category: "vegetables", rating: 4.3, reviews: 98, unit: "200g",
    description: "Tender baby spinach leaves, washed and ready to use.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "5", name: "Cherry Tomatoes", price: 65, originalPrice: 80, discount: 19,
    image: "https://images.unsplash.com/photo-1546470427-0d4db154ceb8?w=400&h=400&fit=crop",
    category: "vegetables", rating: 4.4, reviews: 145, unit: "250g",
    description: "Sweet cherry tomatoes, vine-ripened for maximum flavor.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "6", name: "Greek Yogurt", price: 85, originalPrice: 100, discount: 15,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop",
    category: "dairy", rating: 4.7, reviews: 312, unit: "400g",
    description: "Creamy Greek yogurt, high in protein and probiotics.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "7", name: "Sourdough Bread", price: 110, originalPrice: 130, discount: 15,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop",
    category: "bakery", rating: 4.9, reviews: 267, unit: "1 loaf",
    description: "Artisan sourdough bread, baked fresh daily with natural starter.",
    inStock: true, deliveryTime: "15 min"
  },
  {
    id: "8", name: "Fresh Orange Juice", price: 75, originalPrice: 95, discount: 21,
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=400&fit=crop",
    category: "beverages", rating: 4.5, reviews: 198, unit: "1L",
    description: "Cold-pressed orange juice, no added sugar or preservatives.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "9", name: "Trail Mix Premium", price: 195, originalPrice: 250, discount: 22,
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=400&fit=crop",
    category: "snacks", rating: 4.6, reviews: 143, unit: "300g",
    description: "Premium trail mix with almonds, cashews, cranberries and dark chocolate.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "10", name: "Free Range Eggs", price: 95, originalPrice: 110, discount: 14,
    image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=400&fit=crop",
    category: "dairy", rating: 4.8, reviews: 421, unit: "12 pcs",
    description: "Farm-fresh free-range eggs from happy hens.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "11", name: "Almond Milk", price: 135, originalPrice: 160, discount: 16,
    image: "https://images.unsplash.com/photo-1600788886242-5c96aabe3757?w=400&h=400&fit=crop",
    category: "beverages", rating: 4.4, reviews: 176, unit: "1L",
    description: "Unsweetened almond milk, fortified with calcium and vitamins.",
    inStock: true, deliveryTime: "10 min"
  },
  {
    id: "12", name: "Broccoli Fresh", price: 40, originalPrice: 55, discount: 27,
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&h=400&fit=crop",
    category: "vegetables", rating: 4.2, reviews: 87, unit: "500g",
    description: "Crisp, fresh broccoli florets packed with nutrients.",
    inStock: true, deliveryTime: "10 min"
  },
];

export const deals = products.filter(p => (p.discount ?? 0) >= 20);
export const trending = products.slice(0, 6);
export const recommended = products.slice(4, 10);

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  images: string[];
  category: 'phones' | 'laptops' | 'headphones' | 'gaming' | 'accessories';
  brand: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  specs?: Record<string, string>;
  featured?: boolean;
}

export const products: Product[] = [
  // Phones
  {
    id: '1',
    name: 'Stellar X Pro',
    price: 999,
    originalPrice: 1199,
    description: 'Premium flagship smartphone with advanced AI capabilities and stunning display',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
      'https://images.unsplash.com/photo-1592286927505-ea4e0c3c2c28?w=800&q=80',
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=80',
    ],
    category: 'phones',
    brand: 'Stellar',
    rating: 4.8,
    reviews: 1247,
    inStock: true,
    specs: {
      'Display': '6.7" AMOLED',
      'Processor': 'Quantum X1',
      'RAM': '12GB',
      'Storage': '256GB',
      'Camera': '108MP Triple',
      'Battery': '5000mAh',
    },
    featured: true,
  },
  {
    id: '2',
    name: 'Nova Edge 5G',
    price: 699,
    description: 'Sleek design meets powerful performance in this mid-range marvel',
    image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800&q=80',
      'https://images.unsplash.com/photo-1603921326210-6edd2d60ca68?w=800&q=80',
    ],
    category: 'phones',
    brand: 'Nova',
    rating: 4.5,
    reviews: 892,
    inStock: true,
    specs: {
      'Display': '6.5" OLED',
      'Processor': 'Fusion A7',
      'RAM': '8GB',
      'Storage': '128GB',
      'Camera': '64MP Dual',
      'Battery': '4500mAh',
    },
  },
  {
    id: '3',
    name: 'Phoenix Mini',
    price: 449,
    description: 'Compact powerhouse with flagship features in a pocket-friendly size',
    image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&q=80',
    ],
    category: 'phones',
    brand: 'Phoenix',
    rating: 4.3,
    reviews: 634,
    inStock: true,
  },
  // Laptops
  {
    id: '4',
    name: 'TechBook Pro 16',
    price: 2499,
    description: 'Professional-grade laptop for creators and developers',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80',
      'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&q=80',
    ],
    category: 'laptops',
    brand: 'TechBook',
    rating: 4.9,
    reviews: 2134,
    inStock: true,
    specs: {
      'Display': '16" Retina',
      'Processor': 'Intel i9',
      'RAM': '32GB',
      'Storage': '1TB SSD',
      'Graphics': 'RTX 4070',
      'Battery': '14 hours',
    },
    featured: true,
  },
  {
    id: '5',
    name: 'UltraBook Air',
    price: 1299,
    description: 'Ultra-lightweight laptop with all-day battery life',
    image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=800&q=80',
      'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=800&q=80',
    ],
    category: 'laptops',
    brand: 'UltraBook',
    rating: 4.6,
    reviews: 1456,
    inStock: true,
    specs: {
      'Display': '13.3" IPS',
      'Processor': 'Intel i7',
      'RAM': '16GB',
      'Storage': '512GB SSD',
      'Graphics': 'Integrated',
      'Battery': '18 hours',
    },
  },
  {
    id: '6',
    name: 'Gaming Beast X1',
    price: 1899,
    description: 'High-performance gaming laptop with RGB everything',
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&q=80',
    ],
    category: 'laptops',
    brand: 'BeastTech',
    rating: 4.7,
    reviews: 987,
    inStock: true,
    specs: {
      'Display': '15.6" 165Hz',
      'Processor': 'AMD Ryzen 9',
      'RAM': '32GB',
      'Storage': '1TB SSD',
      'Graphics': 'RTX 4080',
      'Battery': '6 hours',
    },
    featured: true,
  },
  // Headphones
  {
    id: '7',
    name: 'SoundWave Pro Max',
    price: 399,
    description: 'Premium noise-cancelling headphones with spatial audio',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80',
    ],
    category: 'headphones',
    brand: 'SoundWave',
    rating: 4.8,
    reviews: 3421,
    inStock: true,
    specs: {
      'Type': 'Over-ear',
      'Connectivity': 'Bluetooth 5.3',
      'Battery': '40 hours',
      'ANC': 'Adaptive',
      'Driver': '40mm',
    },
    featured: true,
  },
  {
    id: '8',
    name: 'BeatsPod True Wireless',
    price: 249,
    description: 'True wireless earbuds with immersive sound quality',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80',
    ],
    category: 'headphones',
    brand: 'BeatsPod',
    rating: 4.5,
    reviews: 2187,
    inStock: true,
  },
  {
    id: '9',
    name: 'Studio Monitor Elite',
    price: 549,
    description: 'Professional studio headphones for audiophiles',
    image: 'https://images.unsplash.com/photo-1545127398-14699f92334b?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1545127398-14699f92334b?w=800&q=80',
    ],
    category: 'headphones',
    brand: 'StudioPro',
    rating: 4.9,
    reviews: 876,
    inStock: true,
  },
  // Gaming
  {
    id: '10',
    name: 'GamePad Elite Controller',
    price: 179,
    description: 'Pro-grade controller with customizable buttons and triggers',
    image: 'https://images.unsplash.com/photo-1592840062661-6ab00c5efcfe?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1592840062661-6ab00c5efcfe?w=800&q=80',
    ],
    category: 'gaming',
    brand: 'GamePad',
    rating: 4.7,
    reviews: 1543,
    inStock: true,
  },
  {
    id: '11',
    name: 'VR Headset Pro',
    price: 799,
    description: 'Next-gen virtual reality headset with 4K display',
    image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&q=80',
    ],
    category: 'gaming',
    brand: 'VRTech',
    rating: 4.6,
    reviews: 892,
    inStock: true,
    featured: true,
  },
  {
    id: '12',
    name: 'Mechanical Keyboard RGB',
    price: 149,
    description: 'Premium mechanical keyboard with Cherry MX switches',
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80',
    ],
    category: 'gaming',
    brand: 'KeyMaster',
    rating: 4.8,
    reviews: 2341,
    inStock: true,
  },
  // Accessories
  {
    id: '13',
    name: 'PowerBank Ultra 20000mAh',
    price: 79,
    description: 'High-capacity power bank with fast charging support',
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&q=80',
    ],
    category: 'accessories',
    brand: 'PowerTech',
    rating: 4.4,
    reviews: 1876,
    inStock: true,
  },
  {
    id: '14',
    name: 'Wireless Charger Pad',
    price: 49,
    description: 'Fast wireless charging pad compatible with all Qi devices',
    image: 'https://images.unsplash.com/photo-1591290619762-d141f8c7c0f8?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1591290619762-d141f8c7c0f8?w=800&q=80',
    ],
    category: 'accessories',
    brand: 'ChargeFast',
    rating: 4.3,
    reviews: 1234,
    inStock: true,
  },
  {
    id: '15',
    name: 'USB-C Hub Pro',
    price: 89,
    description: '7-in-1 USB-C hub with 4K HDMI and fast data transfer',
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=800&q=80',
    ],
    category: 'accessories',
    brand: 'HubMaster',
    rating: 4.6,
    reviews: 987,
    inStock: true,
  },
  {
    id: '16',
    name: 'Smart Watch Elite',
    price: 399,
    originalPrice: 499,
    description: 'Premium smartwatch with health tracking and GPS',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80',
    ],
    category: 'accessories',
    brand: 'SmartTech',
    rating: 4.7,
    reviews: 2456,
    inStock: true,
    featured: true,
  },
];

export const categories = [
  { id: 'phones', name: 'Phones', icon: 'smartphone' },
  { id: 'laptops', name: 'Laptops', icon: 'laptop' },
  { id: 'headphones', name: 'Headphones', icon: 'headphones' },
  { id: 'gaming', name: 'Gaming', icon: 'gamepad' },
  { id: 'accessories', name: 'Accessories', icon: 'package' },
];

export const brands = Array.from(new Set(products.map(p => p.brand))).sort();

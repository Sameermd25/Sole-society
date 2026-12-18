export const products = [
  { id: 1, brand: "NIKE", name: "Air Max Pulse", category: "Running", price: 7499, mrp: 9999, color: "Sail / Black", sizes: [6,7,8,9,10], tag: "BESTSELLER", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=85" },
  { id: 2, brand: "ADIDAS", name: "Forum Low Classic", category: "Lifestyle", price: 5999, mrp: 7999, color: "Cloud White", sizes: [6,7,8,9,10,11], tag: "NEW DROP", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=900&q=85" },
  { id: 3, brand: "NEW BALANCE", name: "574 Core", category: "Lifestyle", price: 6799, mrp: 8999, color: "Grey / Navy", sizes: [7,8,9,10,11], tag: "", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=900&q=85" },
  { id: 4, brand: "PUMA", name: "RS-X Reinvention", category: "Running", price: 4999, mrp: 8999, color: "White / Red", sizes: [6,7,8,9,10], tag: "HOT PRICE", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=900&q=85" },
  { id: 5, brand: "NIKE", name: "Dunk Low Retro", category: "Lifestyle", price: 8299, mrp: 10995, color: "Panda", sizes: [6,7,8,9,10,11], tag: "ICONIC", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=900&q=85" },
  { id: 6, brand: "ASICS", name: "Gel-1130", category: "Running", price: 7199, mrp: 9999, color: "Cream / Silver", sizes: [7,8,9,10,11], tag: "", image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=900&q=85" },
  { id: 7, brand: "CONVERSE", name: "Chuck 70 High", category: "Classics", price: 4299, mrp: 5999, color: "Parchment", sizes: [5,6,7,8,9,10], tag: "EVERGREEN", image: "https://images.unsplash.com/photo-1494496195158-c3becb4f2475?w=900&q=85" },
  { id: 8, brand: "VANS", name: "Old Skool", category: "Classics", price: 3899, mrp: 5499, color: "Black / White", sizes: [6,7,8,9,10,11], tag: "", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=900&q=85" },
  { id: 9, brand: "NEW BALANCE", name: "9060", category: "Lifestyle", price: 11999, mrp: 14999, color: "Sea Salt", sizes: [7,8,9,10,11], tag: "LIMITED", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=900&q=85" },
  { id: 10, brand: "ADIDAS", name: "Ultraboost Light", category: "Running", price: 9999, mrp: 13999, color: "Core Black", sizes: [6,7,8,9,10], tag: "", image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=900&q=85" },
  { id: 11, brand: "PUMA", name: "Suede Classic", category: "Classics", price: 3599, mrp: 4999, color: "Navy", sizes: [6,7,8,9,10], tag: "CULT FAVOURITE", image: "https://images.unsplash.com/photo-1520256862855-398228c41684?w=900&q=85" },
  { id: 12, brand: "NIKE", name: "Blazer Mid '77", category: "Lifestyle", price: 6999, mrp: 9999, color: "Vintage White", sizes: [6,7,8,9,10,11], tag: "", image: "https://images.unsplash.com/photo-1460353581641-37bADDab0fa2?w=900&q=85" }
];

export const coupons = [
  { code: "WELCOME200", title: "A little welcome gift", description: "Flat ₹200 off your first-style refresh.", min: 1500, type: "flat", value: 200, expiry: "31 Dec 2026" },
  { code: "KICKS15", title: "Your next pair, 15% off", description: "Get 15% off, up to ₹500.", min: 3000, type: "percent", value: 15, cap: 500, expiry: "28 Dec 2026" },
  { code: "FRESH500", title: "Big energy. Bigger savings.", description: "Flat ₹500 off on orders above ₹6,000.", min: 6000, type: "flat", value: 500, expiry: "31 Dec 2026" },
  { code: "MOVE10", title: "Move more, save more", description: "10% off up to ₹300.", min: 2000, type: "percent", value: 10, cap: 300, expiry: "30 Dec 2026" },
  { code: "STREET100", title: "Street-ready savings", description: "Flat ₹100 off on your order.", min: 999, type: "flat", value: 100, expiry: "25 Dec 2026" }
];
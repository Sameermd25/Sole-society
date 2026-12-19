// Coupon expiries are relative to today so the demo never goes stale.
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const inDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`; };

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
  { id: 12, brand: "NIKE", name: "Blazer Mid '77", category: "Lifestyle", price: 6999, mrp: 9999, color: "Vintage White", sizes: [6,7,8,9,10,11], tag: "", image: "https://images.unsplash.com/photo-1460353581641-37bADDab0fa2?w=900&q=85" },
  { id: 13, brand: "ADIDAS", name: "Samba OG", category: "Classics", price: 7999, mrp: 10999, color: "White / Black", sizes: [6,7,8,9,10,11], tag: "CULT CLASSIC", image: "https://images.unsplash.com/photo-1639822094742-a6b546e58a0e?w=900&q=85" },
  { id: 14, brand: "NIKE", name: "Air Force 1 '07", category: "Lifestyle", price: 7495, mrp: 9995, color: "Triple White", sizes: [6,7,8,9,10,11], tag: "ICON STATUS", image: "https://images.unsplash.com/photo-1625860191460-10a66c7384fb?w=900&q=85" },
  { id: 15, brand: "PUMA", name: "Palermo Leather", category: "Classics", price: 5999, mrp: 7999, color: "Green / White", sizes: [6,7,8,9,10], tag: "NEW DROP", image: "https://images.unsplash.com/photo-1724921194807-c0d17dc7cfe4?w=900&q=85" },
  { id: 16, brand: "ASICS", name: "Gel-Kayano 14", category: "Running", price: 11999, mrp: 14999, color: "White / Pure Silver", sizes: [7,8,9,10,11], tag: "TRENDING", image: "https://images.unsplash.com/photo-1687444365871-a2e06ff2295a?w=900&q=85" },
  { id: 17, brand: "NEW BALANCE", name: "327", category: "Lifestyle", price: 8499, mrp: 10999, color: "Moonbeam / Sea Salt", sizes: [6,7,8,9,10,11], tag: "EVERYDAY ICON", image: "https://images.unsplash.com/photo-1680204101678-01741d4d4a2a?w=900&q=85" },
  { id: 18, brand: "VANS", name: "Authentic", category: "Classics", price: 3299, mrp: 4499, color: "Black", sizes: [5,6,7,8,9,10], tag: "ALWAYS IN", image: "https://images.unsplash.com/photo-1706611760648-6c23297bd78a?w=900&q=85" },
  { id: 19, brand: "ADIDAS", name: "Gazelle Indoor", category: "Classics", price: 8999, mrp: 11999, color: "Collegiate Green", sizes: [6,7,8,9,10], tag: "FAN FAVOURITE", image: "https://images.unsplash.com/photo-1705329584770-3f0cb812dde5?w=900&q=85" },
  { id: 20, brand: "NIKE", name: "Pegasus 41", category: "Running", price: 8995, mrp: 11995, color: "Black / Anthracite", sizes: [6,7,8,9,10,11], tag: "DAILY RUNNER", image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=900&q=85" },
  { id: 21, brand: "PUMA", name: "Deviate Nitro 3", category: "Running", price: 10999, mrp: 13999, color: "Blue / Lime", sizes: [6,7,8,9,10], tag: "PERFORMANCE", image: "https://images.unsplash.com/photo-1637437757614-6491c8e915b5?w=900&q=85" },
  { id: 22, brand: "CONVERSE", name: "Chuck Taylor All Star Low", category: "Classics", price: 2999, mrp: 3999, color: "Optical White", sizes: [5,6,7,8,9,10], tag: "TIMELESS", image: "https://images.unsplash.com/photo-1640000013087-842012285d30?w=900&q=85" },
  { id: 23, brand: "NEW BALANCE", name: "2002R", category: "Lifestyle", price: 10999, mrp: 13999, color: "Rain Cloud", sizes: [7,8,9,10,11], tag: "PREMIUM PICK", image: "https://images.unsplash.com/photo-1719916243924-662496085ac9?w=900&q=85" },
  { id: 24, brand: "ADIDAS", name: "Superstar II", category: "Classics", price: 6999, mrp: 8999, color: "White / Black", sizes: [6,7,8,9,10,11], tag: "ORIGINAL", image: "https://images.unsplash.com/flagged/photo-1556637640-2c80d3201be8?w=900&q=85" },
  { id: 25, brand: "NIKE", name: "Air Zoom Structure 25", category: "Running", price: 9995, mrp: 12995, color: "White / Grey", sizes: [6,7,8,9,10], tag: "SUPPORTIVE RIDE", image: "https://images.unsplash.com/photo-1625515921533-c9195ff2a7e2?w=900&q=85" },
  { id: 26, brand: "PUMA", name: "Caven 2.0", category: "Lifestyle", price: 3499, mrp: 4999, color: "White / Navy", sizes: [6,7,8,9,10], tag: "UNDER ₹4K", image: "https://images.unsplash.com/photo-1650012933684-a76e67674438?w=900&q=85" },
  { id: 27, brand: "ASICS", name: "GT-2000 13", category: "Running", price: 8999, mrp: 11999, color: "Black / Orange", sizes: [7,8,9,10,11], tag: "STABILITY", image: "https://images.unsplash.com/photo-1625860191460-10a66c7384fb?w=900&q=85" },
  { id: 28, brand: "VANS", name: "Sk8-Hi", category: "Classics", price: 4999, mrp: 6499, color: "Black / White", sizes: [6,7,8,9,10,11], tag: "SKATE ICON", image: "https://images.unsplash.com/photo-1640000013087-842012285d30?w=900&q=85" },
  { id: 29, brand: "NEW BALANCE", name: "Fresh Foam X 1080", category: "Running", price: 13999, mrp: 16999, color: "White / Grey", sizes: [7,8,9,10,11], tag: "SOFT LANDING", image: "https://images.unsplash.com/photo-1719916243924-662496085ac9?w=900&q=85" },
  { id: 30, brand: "CONVERSE", name: "Run Star Hike", category: "Lifestyle", price: 6499, mrp: 8499, color: "Black / Egret", sizes: [5,6,7,8,9,10], tag: "STATEMENT PAIR", image: "https://images.unsplash.com/photo-1507047746428-f7c4c0471ff2?w=900&q=85" }
];

export const coupons = [
  { code: "WELCOME200", title: "A little welcome gift", description: "Flat ₹200 off your first-style refresh.", min: 1500, type: "flat", value: 200, expiry: inDays(90) },
  { code: "KICKS15", title: "Your next pair, 15% off", description: "Get 15% off, up to ₹500.", min: 3000, type: "percent", value: 15, cap: 500, expiry: inDays(45) },
  { code: "FRESH500", title: "Big energy. Bigger savings.", description: "Flat ₹500 off on orders above ₹6,000.", min: 6000, type: "flat", value: 500, expiry: inDays(90) },
  { code: "MOVE10", title: "Move more, save more", description: "10% off up to ₹300.", min: 2000, type: "percent", value: 10, cap: 300, expiry: inDays(60) },
  { code: "STREET100", title: "Street-ready savings", description: "Flat ₹100 off on your order.", min: 999, type: "flat", value: 100, expiry: inDays(30) }
];
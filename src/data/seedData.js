// ===== CATEGORIES =====
export const categories = [
  { id: 'freshwater', name: 'Freshwater Fish', slug: 'freshwater', icon: '🐟', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400' },
  { id: 'marine', name: 'Marine Fish', slug: 'marine', icon: '🐠', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400' },
  { id: 'shellfish', name: 'Shellfish', slug: 'shellfish', icon: '🦐', image: 'https://images.unsplash.com/photo-1565680018093-ebb6e57e4e36?w=400' },
  { id: 'crabs', name: 'Crabs', slug: 'crabs', icon: '🦀', image: 'https://images.unsplash.com/photo-1553659971-f01207815844?w=400' },
  { id: 'dried', name: 'Dried Fish', slug: 'dried', icon: '🐡', image: 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=400' },
  { id: 'exotic', name: 'Exotic & Imported', slug: 'exotic', icon: '🦞', image: 'https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?w=400' },
];

// ===== PRODUCTS =====
export const products = [
  {
    id: 'prod-001',
    categoryId: 'marine',
    localName: 'Vanjaram',
    englishName: 'Seer Fish',
    description: 'Premium wild-caught seer fish from the Bay of Bengal. Known for its firm, white flesh and rich flavor profile. Perfect for grilling, frying, or making traditional fish curry.',
    pricePerKg: 1249,
    stockStatus: 'in-stock',
    freshnessType: 'fresh-today',
    isSeasonal: false,
    hasWholesalePricing: true,
    unitsSold: 342,
    origin: 'Bay of Bengal',
    images: [
      { url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800', angleLabel: 'Main' },
      { url: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800', angleLabel: 'Fillet' },
      { url: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=800', angleLabel: 'Cleaned' },
    ],
    weights: [
      { id: 'w1', weightGrams: 250, price: 312 },
      { id: 'w2', weightGrams: 500, price: 625 },
      { id: 'w3', weightGrams: 1000, price: 1249 },
    ],
    cleaningOptions: [
      { id: 'c1', name: 'Whole', surcharge: 0 },
      { id: 'c2', name: 'Cleaned', surcharge: 30 },
      { id: 'c3', name: 'Curry-cut', surcharge: 50 },
      { id: 'c4', name: 'Fillet', surcharge: 80 },
    ],
    nutrition: { protein: 24.5, fat: 5.2, caloriesPer100g: 150 },
    tags: ['Premium Grade', 'Wild Caught'],
  },
  {
    id: 'prod-002',
    categoryId: 'shellfish',
    localName: 'Tiger Prawns',
    englishName: 'Jumbo Tiger Prawns',
    description: 'Deveined and cleaned jumbo tiger prawns. Perfect for grilling or classic curry. Sourced sustainably from coastal farms.',
    pricePerKg: 699,
    stockStatus: 'in-stock',
    freshnessType: 'fresh-today',
    isSeasonal: false,
    hasWholesalePricing: true,
    unitsSold: 287,
    origin: 'Coastal Andhra',
    images: [
      { url: 'https://images.unsplash.com/photo-1565680018093-ebb6e57e4e36?w=800', angleLabel: 'Main' },
      { url: 'https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=800', angleLabel: 'Cleaned' },
    ],
    weights: [
      { id: 'w1', weightGrams: 250, price: 175 },
      { id: 'w2', weightGrams: 500, price: 350 },
      { id: 'w3', weightGrams: 1000, price: 699 },
    ],
    cleaningOptions: [
      { id: 'c1', name: 'Head-On', surcharge: 0 },
      { id: 'c2', name: 'Cleaned', surcharge: 20 },
      { id: 'c3', name: 'Deveined', surcharge: 40 },
    ],
    nutrition: { protein: 20.1, fat: 1.7, caloriesPer100g: 99 },
    tags: ['Deep Sea Sourced'],
  },
  {
    id: 'prod-003',
    categoryId: 'exotic',
    localName: 'Salmon',
    englishName: 'Atlantic Salmon',
    description: 'Premium Atlantic salmon fillet, rich in Omega-3. Sourced sustainably from certified farms. Perfect for sashimi, grilling, or baking.',
    pricePerKg: 1849,
    stockStatus: 'in-stock',
    freshnessType: 'chilled',
    isSeasonal: false,
    hasWholesalePricing: true,
    unitsSold: 195,
    origin: 'North Atlantic',
    images: [
      { url: 'https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?w=800', angleLabel: 'Main' },
      { url: 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=800', angleLabel: 'Fillet' },
    ],
    weights: [
      { id: 'w1', weightGrams: 250, price: 462 },
      { id: 'w2', weightGrams: 500, price: 925 },
      { id: 'w3', weightGrams: 1000, price: 1849 },
    ],
    cleaningOptions: [
      { id: 'c1', name: 'Whole Block', surcharge: 0 },
      { id: 'c2', name: 'Fillet (Skin On)', surcharge: 60 },
      { id: 'c3', name: 'Sashimi Slices', surcharge: 100 },
    ],
    nutrition: { protein: 20.4, fat: 13.4, caloriesPer100g: 208 },
    tags: ['Premium Grade', 'Sashimi Grade'],
  },
  {
    id: 'prod-004',
    categoryId: 'freshwater',
    localName: 'Karimeen',
    englishName: 'Pearl Spot',
    description: 'The prized pearl spot fish from Kerala backwaters. Famous for Karimeen Pollichathu. Delicate flavor and tender white meat.',
    pricePerKg: 850,
    stockStatus: 'in-stock',
    freshnessType: 'fresh-today',
    isSeasonal: false,
    hasWholesalePricing: true,
    unitsSold: 512,
    origin: 'Kerala Backwaters',
    images: [
      { url: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=800', angleLabel: 'Main' },
    ],
    weights: [
      { id: 'w1', weightGrams: 250, price: 213 },
      { id: 'w2', weightGrams: 500, price: 425 },
      { id: 'w3', weightGrams: 1000, price: 850 },
    ],
    cleaningOptions: [
      { id: 'c1', name: 'Whole', surcharge: 0 },
      { id: 'c2', name: 'Cleaned', surcharge: 20 },
      { id: 'c3', name: 'Curry-cut', surcharge: 30 },
    ],
    nutrition: { protein: 19.5, fat: 2.8, caloriesPer100g: 105 },
    tags: ['Kerala Special', 'Freshwater'],
  },
  {
    id: 'prod-005',
    categoryId: 'marine',
    localName: 'Pomfret',
    englishName: 'White Pomfret',
    description: 'Premium white pomfret, the king of coastal cuisine. Extremely delicate, buttery flavor with thin bones. Ideal for frying and grilling.',
    pricePerKg: 1100,
    stockStatus: 'in-stock',
    freshnessType: 'fresh-today',
    isSeasonal: false,
    hasWholesalePricing: false,
    unitsSold: 248,
    origin: 'Arabian Sea',
    images: [
      { url: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800', angleLabel: 'Main' },
    ],
    weights: [
      { id: 'w1', weightGrams: 250, price: 275 },
      { id: 'w2', weightGrams: 500, price: 550 },
      { id: 'w3', weightGrams: 1000, price: 1100 },
    ],
    cleaningOptions: [
      { id: 'c1', name: 'Whole', surcharge: 0 },
      { id: 'c2', name: 'Cleaned', surcharge: 25 },
      { id: 'c3', name: 'Fillet', surcharge: 60 },
    ],
    nutrition: { protein: 21.0, fat: 3.4, caloriesPer100g: 118 },
    tags: ['Premium Grade', 'Wild Caught'],
  },
  {
    id: 'prod-006',
    categoryId: 'marine',
    localName: 'Kanavai',
    englishName: 'Giant Squid',
    description: 'Fresh giant squid rings, perfect for calamari fry or seafood stir-fry. Tender texture when cooked right.',
    pricePerKg: 389,
    stockStatus: 'in-stock',
    freshnessType: 'fresh-today',
    isSeasonal: true,
    hasWholesalePricing: false,
    unitsSold: 134,
    origin: 'Indian Ocean',
    images: [
      { url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800', angleLabel: 'Main' },
    ],
    weights: [
      { id: 'w1', weightGrams: 250, price: 97 },
      { id: 'w2', weightGrams: 500, price: 195 },
      { id: 'w3', weightGrams: 1000, price: 389 },
    ],
    cleaningOptions: [
      { id: 'c1', name: 'Whole Tentacles', surcharge: 0 },
      { id: 'c2', name: 'Rings', surcharge: 30 },
      { id: 'c3', name: 'Cleaned', surcharge: 20 },
    ],
    nutrition: { protein: 18.0, fat: 1.4, caloriesPer100g: 92 },
    tags: ['Deep Sea Sourced', 'Seasonal'],
  },
  {
    id: 'prod-007',
    categoryId: 'freshwater',
    localName: 'Catla',
    englishName: 'Catla Fish',
    description: 'Large freshwater catla, a staple in Bengali and North Indian fish curry. Rich, oily flesh with big flavors.',
    pricePerKg: 320,
    stockStatus: 'in-stock',
    freshnessType: 'fresh-today',
    isSeasonal: false,
    hasWholesalePricing: true,
    unitsSold: 890,
    origin: 'River Farms',
    images: [
      { url: 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=800', angleLabel: 'Main' },
    ],
    weights: [
      { id: 'w1', weightGrams: 500, price: 160 },
      { id: 'w2', weightGrams: 1000, price: 320 },
      { id: 'w3', weightGrams: 2000, price: 620 },
    ],
    cleaningOptions: [
      { id: 'c1', name: 'Whole', surcharge: 0 },
      { id: 'c2', name: 'Cleaned', surcharge: 15 },
      { id: 'c3', name: 'Curry-cut', surcharge: 30 },
    ],
    nutrition: { protein: 19.5, fat: 2.6, caloriesPer100g: 104 },
    tags: ['Daily Staple', 'Freshwater'],
  },
  {
    id: 'prod-008',
    categoryId: 'dried',
    localName: 'Nethili Karuvadu',
    englishName: 'Dried Anchovy',
    description: 'Sun-dried anchovies, hand-picked and salt-cured. A pantry staple for South Indian cooking. Perfect for frying or adding to sambar.',
    pricePerKg: 450,
    stockStatus: 'in-stock',
    freshnessType: 'dried',
    isSeasonal: false,
    hasWholesalePricing: true,
    unitsSold: 156,
    origin: 'Tamil Nadu Coast',
    images: [
      { url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800', angleLabel: 'Main' },
    ],
    weights: [
      { id: 'w1', weightGrams: 100, price: 55 },
      { id: 'w2', weightGrams: 250, price: 125 },
      { id: 'w3', weightGrams: 500, price: 225 },
    ],
    cleaningOptions: [],
    nutrition: { protein: 42.0, fat: 6.0, caloriesPer100g: 230 },
    tags: ['Pantry Staple', 'Sun Dried'],
  },
  {
    id: 'prod-009',
    categoryId: 'marine',
    localName: 'Mathi',
    englishName: 'Indian Sardine',
    description: 'Fresh sardines, a daily staple loaded with omega-3. Great for frying or making spicy fish curry. Affordable nutrition.',
    pricePerKg: 220,
    stockStatus: 'in-stock',
    freshnessType: 'fresh-today',
    isSeasonal: false,
    hasWholesalePricing: true,
    unitsSold: 678,
    origin: 'Kerala Coast',
    images: [
      { url: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=800', angleLabel: 'Main' },
    ],
    weights: [
      { id: 'w1', weightGrams: 250, price: 55 },
      { id: 'w2', weightGrams: 500, price: 110 },
      { id: 'w3', weightGrams: 1000, price: 220 },
    ],
    cleaningOptions: [
      { id: 'c1', name: 'Whole', surcharge: 0 },
      { id: 'c2', name: 'Cleaned', surcharge: 15 },
    ],
    nutrition: { protein: 20.9, fat: 11.4, caloriesPer100g: 208 },
    tags: ['Daily Staple'],
  },
  {
    id: 'prod-010',
    categoryId: 'shellfish',
    localName: 'Eral',
    englishName: 'White Prawns',
    description: 'Medium-sized white prawns, sweet and succulent. Perfect for prawn masala, biryani, and stir-fry dishes.',
    pricePerKg: 499,
    stockStatus: 'limited',
    freshnessType: 'fresh-today',
    isSeasonal: false,
    hasWholesalePricing: false,
    unitsSold: 198,
    origin: 'Coastal Tamil Nadu',
    images: [
      { url: 'https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=800', angleLabel: 'Main' },
    ],
    weights: [
      { id: 'w1', weightGrams: 250, price: 125 },
      { id: 'w2', weightGrams: 500, price: 250 },
      { id: 'w3', weightGrams: 1000, price: 499 },
    ],
    cleaningOptions: [
      { id: 'c1', name: 'Head-On', surcharge: 0 },
      { id: 'c2', name: 'Cleaned', surcharge: 25 },
      { id: 'c3', name: 'Deveined', surcharge: 45 },
    ],
    nutrition: { protein: 18.4, fat: 1.2, caloriesPer100g: 85 },
    tags: ['Limited Stock'],
  },
  {
    id: 'prod-011',
    categoryId: 'crabs',
    localName: 'Nandu',
    englishName: 'Blue Crab',
    description: 'Live blue crabs from the coastal waters of Tamil Nadu. Sweet, tender crab meat perfect for crab masala or pepper crab.',
    pricePerKg: 750,
    stockStatus: 'in-stock',
    freshnessType: 'fresh-today',
    isSeasonal: true,
    hasWholesalePricing: true,
    unitsSold: 167,
    origin: 'Bay of Bengal',
    images: [
      { url: 'https://images.unsplash.com/photo-1553659971-f01207815844?w=800', angleLabel: 'Main' },
    ],
    weights: [
      { id: 'w1', weightGrams: 500, price: 375 },
      { id: 'w2', weightGrams: 1000, price: 750 },
      { id: 'w3', weightGrams: 2000, price: 1450 },
    ],
    cleaningOptions: [
      { id: 'c1', name: 'Whole & Live', surcharge: 0 },
      { id: 'c2', name: 'Cleaned & Cut', surcharge: 40 },
    ],
    nutrition: { protein: 19.0, fat: 0.9, caloriesPer100g: 89 },
    tags: ['Seasonal', 'Live Arrival'],
  },
  {
    id: 'prod-012',
    categoryId: 'exotic',
    localName: 'Lobster',
    englishName: 'Blue Lobster',
    description: 'Premium wild-caught blue lobster from the deep Atlantic. The crown jewel of seafood luxury. Perfect for grilling or butter-poaching.',
    pricePerKg: 3500,
    stockStatus: 'in-stock',
    freshnessType: 'chilled',
    isSeasonal: true,
    hasWholesalePricing: true,
    unitsSold: 67,
    origin: 'North Atlantic',
    images: [
      { url: 'https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?w=800', angleLabel: 'Main' },
    ],
    weights: [
      { id: 'w1', weightGrams: 500, price: 1750 },
      { id: 'w2', weightGrams: 1000, price: 3500 },
      { id: 'w3', weightGrams: 2000, price: 6800 },
    ],
    cleaningOptions: [
      { id: 'c1', name: 'Whole & Live', surcharge: 0 },
      { id: 'c2', name: 'Tail Fillet', surcharge: 120 },
    ],
    nutrition: { protein: 19.0, fat: 0.9, caloriesPer100g: 89 },
    tags: ['Ultra-Fresh Arrival', 'Premium Grade'],
  },
];

// ===== SERVICEABLE PINCODES =====
export const serviceablePincodes = [
  { pincode: '600001', areaName: 'Chennai - George Town' },
  { pincode: '600002', areaName: 'Chennai - Park Town' },
  { pincode: '600004', areaName: 'Chennai - Royapettah' },
  { pincode: '600006', areaName: 'Chennai - Triplicane' },
  { pincode: '600010', areaName: 'Chennai - Kilpauk' },
  { pincode: '600015', areaName: 'Chennai - Nandanam' },
  { pincode: '600017', areaName: 'Chennai - T.Nagar' },
  { pincode: '600018', areaName: 'Chennai - Mylapore' },
  { pincode: '600020', areaName: 'Chennai - Adyar' },
  { pincode: '600024', areaName: 'Chennai - Ashok Nagar' },
  { pincode: '600028', areaName: 'Chennai - Chromepet' },
  { pincode: '600034', areaName: 'Chennai - Guindy' },
  { pincode: '600040', areaName: 'Chennai - Anna Nagar' },
  { pincode: '600042', areaName: 'Chennai - Kodambakkam' },
  { pincode: '600044', areaName: 'Chennai - Velachery' },
  { pincode: '600050', areaName: 'Chennai - Sholinganallur' },
  { pincode: '600078', areaName: 'Chennai - Porur' },
  { pincode: '600083', areaName: 'Chennai - Perumbakkam' },
  { pincode: '600092', areaName: 'Chennai - Medavakkam' },
  { pincode: '600096', areaName: 'Chennai - Tambaram' },
  { pincode: '600097', areaName: 'Chennai - OMR' },
  { pincode: '600100', areaName: 'Chennai - Pallikaranai' },
  { pincode: '600119', areaName: 'Chennai - Siruseri' },
  { pincode: '603103', areaName: 'Chennai - ECR/Kanathur' },
];

// ===== STORE SETTINGS =====
export const settings = {
  storeName: 'Aquatic Premium',
  storeTagline: 'Fresh from the Sea, Right to Your Door',
  phone: '+91 98765 43210',
  email: 'hello@aquaticpremium.in',
  whatsapp: '919876543210',
  address: '42, Marina Beach Road, Mylapore, Chennai - 600004',
  fssaiLicense: 'LIC.NO. 100225960000412',
  gstNumber: '33AAAFA1234F1ZQ',
  instagram: 'https://instagram.com/aquaticpremium',
  facebook: 'https://facebook.com/aquaticpremium',
  googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.99!2d80.27!3d13.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAzJzAwLjAiTiA4MMKwMTYnMTIuMCJF!5e0!3m2!1sen!2sin!4v1234567890',
  storeHours: {
    monday: { open: '7:00 AM', close: '9:00 PM' },
    tuesday: { open: '7:00 AM', close: '9:00 PM' },
    wednesday: { open: '7:00 AM', close: '9:00 PM' },
    thursday: { open: '7:00 AM', close: '9:00 PM' },
    friday: { open: '7:00 AM', close: '9:00 PM' },
    saturday: { open: '6:00 AM', close: '10:00 PM' },
    sunday: { open: '8:00 AM', close: '8:00 PM' },
  },
  deliveryCharge: 49,
  freeDeliveryAbove: 499,
  gstPercentage: 5,
};

// ===== DELIVERY SLOTS =====
export const deliverySlots = [
  { id: 'slot-1', label: 'Morning (7 AM – 10 AM)', startTime: '7:00 AM', endTime: '10:00 AM', maxOrders: 20, currentOrders: 14 },
  { id: 'slot-2', label: 'Afternoon (12 PM – 3 PM)', startTime: '12:00 PM', endTime: '3:00 PM', maxOrders: 20, currentOrders: 8 },
  { id: 'slot-3', label: 'Evening (5 PM – 8 PM)', startTime: '5:00 PM', endTime: '8:00 PM', maxOrders: 25, currentOrders: 25 },
];

// ===== COUPONS =====
export const coupons = [
  { id: 'coup-1', code: 'FIRST20', discountType: 'percentage', discountValue: 20, minOrderValue: 299, usageLimit: 1, expiryDate: '2026-12-31', description: '20% off on your first order' },
  { id: 'coup-2', code: 'FRESH50', discountType: 'flat', discountValue: 50, minOrderValue: 499, usageLimit: 100, expiryDate: '2026-06-30', description: '₹50 off on orders above ₹499' },
  { id: 'coup-3', code: 'BULK100', discountType: 'flat', discountValue: 100, minOrderValue: 999, usageLimit: 50, expiryDate: '2026-12-31', description: '₹100 off on orders above ₹999' },
  { id: 'coup-4', code: 'SEAFOOD15', discountType: 'percentage', discountValue: 15, minOrderValue: 599, usageLimit: 200, expiryDate: '2026-09-30', description: '15% off on seafood items' },
];

// ===== BANNERS =====
export const banners = [
  { id: 'ban-1', imageUrl: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=1200', title: '🐟 Fresh Catch of the Day — 25% Off Seer Fish!', link: '/shop?category=marine', startDate: '2026-01-01', endDate: '2026-12-31', isActive: true },
  { id: 'ban-2', imageUrl: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=1200', title: '🦞 Exotic Imports — Atlantic Salmon & Blue Lobster!', link: '/shop?category=exotic', startDate: '2026-01-01', endDate: '2026-12-31', isActive: true },
  { id: 'ban-3', imageUrl: 'https://images.unsplash.com/photo-1565680018093-ebb6e57e4e36?w=1200', title: '🦐 Tiger Prawns Festival — Bulk Discounts Available', link: '/wholesale', startDate: '2026-01-01', endDate: '2026-12-31', isActive: true },
];

// ===== REVIEWS =====
export const reviews = [
  { id: 'rev-1', userId: 'user-1', productId: 'prod-001', rating: 5, reviewText: 'Absolutely fresh seer fish! The curry-cut was perfect and saved me so much time.', reviewerName: 'Priya K.', status: 'approved', createdAt: '2026-03-15' },
  { id: 'rev-2', userId: 'user-2', productId: 'prod-002', rating: 4, reviewText: 'Great quality tiger prawns. Slightly smaller than expected but taste was amazing.', reviewerName: 'Rahul M.', status: 'approved', createdAt: '2026-03-10' },
  { id: 'rev-3', userId: 'user-3', productId: 'prod-004', rating: 5, reviewText: 'The pearl spot fish (Karimeen) was incredibly fresh. Tasted just like Kerala backwater catch. Highly recommend!', reviewerName: 'Anitha S.', status: 'approved', createdAt: '2026-03-08' },
  { id: 'rev-4', userId: 'user-4', productId: 'prod-003', rating: 5, reviewText: 'Best salmon I have had in India. Sashimi grade quality, arrived perfectly chilled.', reviewerName: 'David R.', status: 'approved', createdAt: '2026-02-28' },
  { id: 'rev-5', userId: 'user-5', productId: 'prod-001', rating: 4, reviewText: 'Good quality fish, delivery was on time. The fillet option is very convenient.', reviewerName: 'Meena J.', status: 'approved', createdAt: '2026-02-25' },
  { id: 'rev-6', userId: 'user-1', productId: 'prod-005', rating: 5, reviewText: 'White pomfret was incredibly tender and buttery. Fried it with minimal spices and it was heavenly!', reviewerName: 'Priya K.', status: 'approved', createdAt: '2026-02-20' },
];

// ===== BLOG POSTS =====
export const blogPosts = [
  {
    id: 'blog-1', title: 'The Ultimate Guide to Buying Fresh Fish', slug: 'guide-buying-fresh-fish',
    author: 'Chef Arjun', readTime: '5 min read', tags: ['Health Tips', 'Buying Guide'],
    summary: 'Learn how to identify the freshest catch at the market with these 7 expert tips.',
    featuredImage: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=600',
    content: '# The Ultimate Guide to Buying Fresh Fish\n\nBuying fresh fish can be tricky. Here are our expert tips to ensure you always get the best quality...\n\n## 1. Check the Eyes\nFresh fish have clear, bright, bulging eyes. Cloudy or sunken eyes indicate the fish is past its prime.\n\n## 2. Smell Test\nFresh fish should smell like the ocean — clean and briny. Avoid any fish with a strong "fishy" odor.\n\n## 3. Touch the Flesh\nPress the flesh gently. Fresh fish flesh springs back immediately. If the indent stays, the fish is not fresh.\n\n## 4. Examine the Gills\nLift the gill covers — they should be bright red or pink, not brown or grey.\n\n## 5. Look at the Scales\nScales should be shiny and tightly attached. Dull, loose scales indicate age.',
    isFeatured: true, publishedAt: '2026-03-15'
  },
  {
    id: 'blog-2', title: 'Spicy Prawn Masala Recipe', slug: 'spicy-prawn-masala-recipe',
    author: 'Chef Meena', readTime: '3 min read', tags: ['Recipes', 'Seafood'],
    summary: 'A traditional South Indian prawn masala that will transport you to the coast.',
    featuredImage: 'https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=600',
    content: '# Spicy Prawn Masala\n\n## Ingredients\n- 500g Tiger Prawns (cleaned & deveined)\n- 2 onions (finely chopped)\n- 3 tomatoes (pureed)\n- 2 tbsp coconut oil\n- 1 tsp turmeric\n- 2 tsp red chilli powder\n- 1 tsp garam masala\n- Curry leaves, salt to taste\n\n## Instructions\n1. Marinate prawns with turmeric and salt for 15 minutes\n2. Heat coconut oil, add curry leaves and onions\n3. Cook until golden, add tomato puree\n4. Add spices, cook for 5 minutes\n5. Add prawns, cook for 8-10 minutes\n6. Garnish with coriander and serve hot!',
    isFeatured: false, publishedAt: '2026-03-08'
  },
  {
    id: 'blog-3', title: 'Why Omega-3 Matters for Your Health', slug: 'omega-3-health-benefits',
    author: 'Dr. Priya', readTime: '4 min read', tags: ['Health Tips', 'Nutrition'],
    summary: 'Discover how including fish in your diet can transform your heart health, brain function, and more.',
    featuredImage: 'https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?w=600',
    content: '# Why Omega-3 Matters\n\nOmega-3 fatty acids are essential nutrients that your body cannot produce on its own. They are crucial for brain function, reducing inflammation, and supporting heart health.\n\n## Benefits\n- Reduces risk of heart disease\n- Supports brain development and memory\n- Fights inflammation in joints\n- Improves eye health\n\n## Best Sources\nFatty fish like salmon, mackerel, and sardines are among the richest sources of omega-3.',
    isFeatured: false, publishedAt: '2026-02-28'
  },
  {
    id: 'blog-4', title: 'Sustainable Fishing: Our Promise', slug: 'sustainable-fishing-promise',
    author: 'Aquatic Premium', readTime: '6 min read', tags: ['Sourcing Stories', 'Sustainability'],
    summary: 'How Aquatic Premium ensures ethical and sustainable sourcing from fishermen communities.',
    featuredImage: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600',
    content: '# Sustainable Fishing: Our Promise\n\nAt Aquatic Premium, sustainability is not just a buzzword — it is the foundation of everything we do.\n\n## Our Practices\n- Direct sourcing from small-scale fishermen\n- No deep-sea trawling methods\n- Fair pricing for fishing communities\n- Cold chain maintained from catch to delivery\n\n## Impact\nOver the past 2 years, we have supported 150+ fishing families while maintaining the highest quality standards.',
    isFeatured: false, publishedAt: '2026-02-15'
  },
];

// ===== FAQ =====
export const faqs = [
  { id: 'faq-1', question: 'How do you ensure freshness of the fish?', answer: 'All our fish are sourced directly from fishermen and coastal farms every morning. We maintain a cold chain from catch to your doorstep, ensuring everything stays at optimal temperature.', category: 'Freshness' },
  { id: 'faq-2', question: 'What areas do you deliver to?', answer: 'We currently deliver within a 15 km radius across Chennai. Enter your pincode on our homepage to check if we deliver to your area. We are expanding rapidly!', category: 'Delivery' },
  { id: 'faq-3', question: 'What cleaning options are available?', answer: 'We offer Whole, Cleaned, Curry-cut, and Fillet options for most fish. Each cleaning type has a small surcharge clearly shown during selection.', category: 'Cleaning' },
  { id: 'faq-4', question: 'What payment methods do you accept?', answer: 'We accept UPI, Credit/Debit Cards, Net Banking (via Razorpay), Cash on Delivery, and Pay at Store for pickup orders.', category: 'Payments' },
  { id: 'faq-5', question: 'Do you offer bulk/wholesale pricing?', answer: 'Yes! We offer special pricing for orders above 5kg, 10kg, and 25kg+. Visit our Wholesale page or contact our B2B team for custom quotes.', category: 'Bulk Orders' },
  { id: 'faq-6', question: 'What is your refund policy?', answer: 'If you are not satisfied with the quality, contact us within 2 hours of delivery. We offer full refund or replacement for quality issues. Photos may be required.', category: 'Refunds' },
  { id: 'faq-7', question: 'How fast is delivery?', answer: 'We offer same-day delivery in 3 slots: Morning (7–10 AM), Afternoon (12–3 PM), and Evening (5–8 PM). Orders placed before 6 AM can be delivered in the morning slot.', category: 'Delivery' },
  { id: 'faq-8', question: 'Can I schedule a recurring order?', answer: 'Yes! With our Subscription plans, you can schedule weekly or bi-weekly deliveries of your favorite fish at a discounted price.', category: 'Bulk Orders' },
];

// ===== LOYALTY TIERS =====
export const loyaltyTiers = [
  { id: 'tier-1', tierName: 'Silver', minPoints: 0, maxPoints: 500, perks: 'Free delivery on orders above ₹299, Birthday discount 10%' },
  { id: 'tier-2', tierName: 'Gold', minPoints: 501, maxPoints: 2000, perks: 'Free delivery on all orders, 15% birthday discount, Priority support, Early access to deals' },
  { id: 'tier-3', tierName: 'Platinum', minPoints: 2001, maxPoints: 99999, perks: 'Free delivery always, 20% birthday discount, Dedicated account manager, Exclusive fish access, Monthly free item' },
];

// ===== WHOLESALE PRICING TIERS =====
export const wholesalePricingTiers = [
  { tier: '5kg', discount: '8%', minimumOrder: '5 kg per item', features: ['Standard packaging', 'Regular delivery slots', 'Email support'] },
  { tier: '10kg', discount: '15%', minimumOrder: '10 kg per item', features: ['Bulk packaging', 'Priority delivery', 'Phone support', 'Weekly invoicing'] },
  { tier: '25kg+', discount: '22%', minimumOrder: '25 kg per item', features: ['Custom packaging', 'Dedicated time slots', 'Account manager', 'Monthly credit', 'Custom cuts available'] },
];

// ===== TESTIMONIALS =====
export const testimonials = [
  { id: 'test-1', businessName: 'The Marina Restaurant', quoteText: 'Aquatic Premium has been our sole fish supplier for over 2 years. The consistency in quality and freshness is unmatched. Our customers can taste the difference.', isApproved: true },
  { id: 'test-2', businessName: 'Spice Route Hotel', quoteText: 'Reliable delivery, premium quality fish, and excellent bulk pricing. They understand the needs of the hospitality industry.', isApproved: true },
  { id: 'test-3', businessName: 'Coastal Kitchen Catering', quoteText: 'We switched to Aquatic Premium 6 months ago and our food costs dropped by 12% without any compromise on quality. Highly recommended!', isApproved: true },
];

// ===== SAMPLE ORDERS (for demo) =====
export const sampleOrders = [
  {
    id: 'ORD-2026-001', userId: 'user-1', customerName: 'Priya Sharma', status: 'delivered',
    totalAmount: 1524, paymentMethod: 'UPI', paymentStatus: 'paid',
    deliveryType: 'delivery', slotId: 'slot-1',
    items: [
      { productId: 'prod-001', productName: 'Seer Fish', weightLabel: '1kg', cleaningOption: 'Curry-cut', quantity: 1, unitPrice: 1299 },
      { productId: 'prod-009', productName: 'Indian Sardine', weightLabel: '500g', cleaningOption: 'Cleaned', quantity: 2, unitPrice: 125 },
    ],
    orderNotes: 'Please clean without head',
    createdAt: '2026-04-05', deliveredAt: '2026-04-05',
    deliveryPartner: { name: 'Ravi K.', phone: '+91 9xxxx xxxxx' },
  },
  {
    id: 'ORD-2026-002', userId: 'user-1', customerName: 'Karthik Raja', status: 'out-for-delivery',
    totalAmount: 849, paymentMethod: 'Card', paymentStatus: 'paid',
    deliveryType: 'delivery', slotId: 'slot-2',
    items: [
      { productId: 'prod-002', productName: 'Tiger Prawns', weightLabel: '500g', cleaningOption: 'Deveined', quantity: 2, unitPrice: 390 },
    ],
    orderNotes: '',
    createdAt: '2026-04-09',
    deliveryPartner: { name: 'Suresh M.', phone: '+91 9xxxx xxxxx' },
  },
];

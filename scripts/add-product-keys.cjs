const fs = require('fs');
const path = require('path');
const enPath = path.join(__dirname, '..', 'src', 'i18n', 'locales', 'en.json');
const en = JSON.parse(fs.readFileSync(enPath, 'utf8'));

// Add product translation keys
en.products = {
  // === FISH ===
  "fish-001": { name: "Rohu Fish", localName: "Rohu", desc: "Freshly harvested rohu from our own ponds. Firm white flesh with mild, sweet flavor." },
  "fish-002": { name: "Catla Fish", localName: "Catla", desc: "Premium catla from our ponds. Rich, oily flesh perfect for Bengali-style curry." },
  "fish-003": { name: "Tilapia", localName: "Tilapia", desc: "Mild, versatile pond-grown tilapia. Great for fry, grill, or curry." },
  "fish-004": { name: "Grass Carp", localName: "Grass Carp", desc: "Farm-raised grass carp. Mild taste, few bones, great for beginners." },
  "fish-005": { name: "Silver Carp", localName: "Silver Carp", desc: "Light, tender silver carp from our ponds. Great for fry and curry." },
  "fish-006": { name: "Mrigal Fish", localName: "Mrigal", desc: "Traditional pond-grown mrigal. Delicate flavour, soft white flesh." },
  "fish-007": { name: "Pangasius", localName: "Pangasius", desc: "Boneless-friendly pangasius. Mild, clean taste — ideal for kids and quick meals." },
  "fish-008": { name: "Country Catfish", localName: "Nattu Keluthi", desc: "Wild-flavour country catfish. Prized in South Indian cooking for its rich taste." },
  "fish-009": { name: "Walking Catfish", localName: "Walking Catfish", desc: "Protein-rich walking catfish. Bold flavour, firm flesh." },
  "fish-010": { name: "Common Carp", localName: "Common Carp", desc: "Versatile common carp from freshwater ponds. Great for curry and fry." },
  "fish-011": { name: "Murrel (Snakehead)", localName: "Viraal", desc: "Premium murrel snakehead. Considered medicinal, rich in protein." },
  "fish-012": { name: "Pearl Spot", localName: "Karimeen", desc: "Kerala's prized pearl spot. Delicate, sweet flesh — a true delicacy." },
  "fish-013": { name: "Dried Prawns", localName: "Dried Prawns", desc: "Sun-dried prawns. Intense umami flavour for chutneys, rice and curries." },
  "fish-014": { name: "Dry Fish (Nethili)", localName: "Nethili Karuvadu", desc: "Traditional sun-dried anchovy. A staple in South Indian households." },
  "fish-015": { name: "Fish Eggs (Roe)", localName: "Meen Muttai", desc: "Fresh fish roe from our ponds. Rich in omega-3 and protein." },

  // === POULTRY ===
  "poultry-001": { name: "Broiler Chicken – Whole", localName: "Broiler Kozhi", desc: "Farm-raised broiler chicken. Soft, tender meat — perfect for everyday cooking." },
  "poultry-002": { name: "Chicken Breast (Boneless)", localName: "Chicken Breast", desc: "Lean, boneless chicken breast. High protein, low fat — ideal for grilling." },
  "poultry-003": { name: "Chicken Drumstick", localName: "Chicken Drumstick", desc: "Juicy chicken drumsticks. Great for tandoori, curry, or fry." },
  "poultry-004": { name: "Chicken Wings", localName: "Chicken Wings", desc: "Crispy-ready chicken wings. Perfect for frying, grilling or baking." },
  "poultry-005": { name: "Chicken Liver & Gizzard", localName: "Chicken Liver", desc: "Nutrient-rich chicken liver and gizzard. Traditional delicacy." },
  "poultry-006": { name: "Country Chicken – Whole", localName: "Nattu Kozhi", desc: "Free-range country chicken. Rich, gamey flavour — authentic taste." },
  "poultry-007": { name: "Country Chicken – Curry Cut", localName: "Nattu Kozhi Curry Cut", desc: "Country chicken pre-cut for curry. Convenient and flavourful." },
  "poultry-008": { name: "Goat Meat (Mutton)", localName: "Aattu Kari", desc: "Fresh goat meat. Tender, rich flavour — perfect for biryani and curry." },
  "poultry-009": { name: "Goat Ribs", localName: "Aattu Potta Elumbu", desc: "Meaty goat ribs. Slow-cook or grill for melt-in-mouth texture." },
  "poultry-010": { name: "Goat Liver", localName: "Aattu Eeral", desc: "Fresh goat liver. Iron-rich, packed with nutrients." },
  "poultry-011": { name: "Quail – Whole", localName: "Kaadai", desc: "Farm-raised quail. Small, flavourful bird — a sought-after delicacy." },
  "poultry-012": { name: "Duck – Whole", localName: "Vaathu", desc: "Farm-raised whole duck. Rich, dark meat with distinctive flavour." },
  "poultry-013": { name: "Farm Eggs (Broiler)", localName: "Muttai", desc: "Fresh farm eggs from our poultry. Daily collection, always fresh." },
  "poultry-014": { name: "Country Eggs (Nattu)", localName: "Nattu Muttai", desc: "Free-range country eggs. Rich yolk, superior nutrition." },
  "poultry-015": { name: "Quail Eggs", localName: "Kaadai Muttai", desc: "Tiny, nutrient-dense quail eggs. Popular in South Indian cuisine." },
  "poultry-016": { name: "Boneless Keema (Minced)", localName: "Keema", desc: "Fresh minced goat meat. Ready for kofta, keema curry, or parathas." },
  "poultry-017": { name: "Brain (Goat)", localName: "Aattu Moolai", desc: "Fresh goat brain. Prized delicacy, rich and creamy." },
  "poultry-018": { name: "Chicken Keema", localName: "Chicken Keema", desc: "Minced chicken. Versatile for cutlets, rolls, and keema curry." },

  // === VEGETABLES ===
  "veg-001": { name: "Spinach (Palak)", localName: "Keerai", desc: "Farm-fresh spinach. Iron-rich, perfect for dal and sabzi." },
  "veg-002": { name: "Amaranth Greens", localName: "Mulai Keerai", desc: "Tender amaranth greens. Packed with calcium and vitamins." },
  "veg-003": { name: "Moringa Leaves", localName: "Murungai Keerai", desc: "Nutrient-dense moringa leaves. A superfood from our farm." },
  "veg-004": { name: "Carrot", localName: "Carrot", desc: "Crunchy farm-fresh carrots. Sweet and nutritious." },
  "veg-005": { name: "Beetroot", localName: "Beetroot", desc: "Deep-red beetroot. Earthy sweetness, great for juices and salads." },
  "veg-006": { name: "Radish (White)", localName: "Mullangi", desc: "Crisp white radish. Adds crunch to sambhar and salads." },
  "veg-007": { name: "Potato", localName: "Urulai Kilangu", desc: "Farm-fresh potatoes. Versatile staple for every kitchen." },
  "veg-008": { name: "Sweet Potato", localName: "Sakkarai Valli Kilangu", desc: "Naturally sweet, fiber-rich sweet potato." },
  "veg-009": { name: "Bottle Gourd", localName: "Sorakkai", desc: "Tender bottle gourd. Light, hydrating — perfect for kootu and kuzhambu." },
  "veg-010": { name: "Bitter Gourd", localName: "Pavakkai", desc: "Fresh bitter gourd. Great for health-conscious cooking." },
  "veg-011": { name: "Ridge Gourd", localName: "Peerkangai", desc: "Tender ridge gourd. Mild flavour, great for stir-fries." },
  "veg-012": { name: "Snake Gourd", localName: "Pudalangai", desc: "Long, tender snake gourd. A South Indian favourite." },
  "veg-013": { name: "Ash Gourd", localName: "Poosanikai", desc: "Mild ash gourd. Used in kootu, halwa, and Ayurvedic cooking." },
  "veg-014": { name: "French Beans", localName: "Beans", desc: "Crispy fresh french beans. Farm-picked, perfect for poriyal." },
  "veg-015": { name: "Cluster Beans", localName: "Kothavarangai", desc: "Fresh cluster beans. Great for stir-fry and rice preparations." },
  "veg-016": { name: "Drumstick", localName: "Murungakkai", desc: "Fresh drumsticks from our farm. Essential for sambhar." },
  "veg-017": { name: "Broad Beans (Avarakkai)", localName: "Avarakkai", desc: "Fresh broad beans. A beloved ingredient in Tamil cuisine." },
  "veg-018": { name: "Tomato", localName: "Thakkali", desc: "Ripe, juicy tomatoes. Farm-fresh, no cold storage." },
  "veg-019": { name: "Brinjal (Eggplant)", localName: "Kathirikai", desc: "Glossy, fresh brinjal. Perfect for bharta, curry, and fry." },
  "veg-020": { name: "Green Chilli", localName: "Pachai Milagai", desc: "Spicy green chillies. Adds kick to any dish." },
  "veg-021": { name: "Lady's Finger (Okra)", localName: "Vendakkai", desc: "Tender okra. Farm-fresh, perfect for fry and curry." },
  "veg-022": { name: "Onion", localName: "Vengayam", desc: "Essential cooking onions. Fresh, firm, no cold storage." },
  "veg-023": { name: "Garlic", localName: "Poondu", desc: "Fresh garlic bulbs. Aromatic, essential for flavour." },
  "veg-024": { name: "Ginger", localName: "Inji", desc: "Fresh ginger root. Pungent and aromatic." },
  "veg-025": { name: "Curry Leaves", localName: "Kariveppilai", desc: "Aromatic curry leaves. Freshly picked, fragrant." },
  "veg-026": { name: "Raw Banana", localName: "Vaazhaikai", desc: "Green raw banana. Starchy and versatile for chips and curry." },
  "veg-027": { name: "Banana Flower", localName: "Vaazhaipoo", desc: "Fresh banana flower. Rich in fiber, great for vazhaipoo vadai." },
  "veg-028": { name: "Banana Stem", localName: "Vaazhai Thandu", desc: "Fresh banana stem. Fiber-rich, great for kootu." },
  "veg-029": { name: "Elephant Yam", localName: "Senai Kilangu", desc: "Starchy elephant yam. Excellent for roast and curry." },
  "veg-030": { name: "Tapioca (Cassava)", localName: "Maravalli Kilangu", desc: "Fresh tapioca root. A Kerala-Tamil Nadu favourite." },

  // === FRUITS ===
  "fruit-001": { name: "Banana (Poovan)", localName: "Poovan Vaazhaipazham", desc: "Sweet, fragrant poovan banana. Farm-ripened, daily harvest." },
  "fruit-002": { name: "Banana (Robusta)", localName: "Robusta Vaazhaipazham", desc: "Large, creamy robusta banana. Great for smoothies and eating." },
  "fruit-003": { name: "Papaya", localName: "Pappali", desc: "Farm-fresh ripe papaya. Sweet, juicy, rich in enzymes." },
  "fruit-004": { name: "Guava", localName: "Koyyapazham", desc: "Crunchy, fragrant guava. Vitamin C powerhouse." },
  "fruit-005": { name: "Watermelon", localName: "Thannir Pazham", desc: "Juicy, sweet watermelon. Refreshing and hydrating." },
  "fruit-006": { name: "Muskmelon", localName: "Mulam Pazham", desc: "Sweet muskmelon. Farm-fresh, perfect for summer." },
  "fruit-007": { name: "Pomegranate", localName: "Mathulai", desc: "Ruby-red pomegranate. Antioxidant-rich superfruit." },
  "fruit-008": { name: "Sapota (Chikoo)", localName: "Sapota", desc: "Sweet, caramel-flavoured sapota. Melt-in-mouth goodness." },
  "fruit-009": { name: "Alphonso Mango", localName: "Alphonso Mango", desc: "King of mangoes. Premium Alphonso — golden, aromatic, heavenly." },
  "fruit-010": { name: "Banganapalli Mango", localName: "Banganapalli", desc: "Popular Andhra mango. Sweet, fiberless, great for eating and juice." },
  "fruit-011": { name: "Sweet Lime (Mosambi)", localName: "Sathukudi", desc: "Refreshing sweet lime. Mild, sweet citrus — great for juice." },
  "fruit-012": { name: "Orange", localName: "Orange", desc: "Juicy, tangy oranges. Rich in Vitamin C." },
  "fruit-013": { name: "Lemon", localName: "Elumichai", desc: "Fresh, tart lemons. Essential for every Indian kitchen." },
  "fruit-014": { name: "Dragon Fruit", localName: "Dragon Fruit", desc: "Exotic dragon fruit. Vibrant, mildly sweet superfruit." },
  "fruit-015": { name: "Avocado", localName: "Avocado", desc: "Creamy, nutrient-dense avocado. Healthy fats galore." }
};

// Add category and subcategory translation keys
en.categoryNames = {
  fish: "Fish",
  poultry: "Poultry & Meat",
  vegetables: "Vegetables",
  fruits: "Fruits"
};

en.subCategoryNames = {
  freshwater: "Freshwater Fish",
  catfish: "Catfish",
  carp: "Carp Varieties",
  "dried-fish": "Dried Fish",
  "fish-eggs": "Fish Eggs",
  broiler: "Broiler Chicken",
  "country-chicken": "Country Chicken",
  mutton: "Mutton / Goat",
  "other-poultry": "Quail, Duck & More",
  eggs: "Eggs",
  "variety-meat": "Variety Meats",
  leafy: "Leafy Greens",
  root: "Root Vegetables",
  gourd: "Gourds & Squash",
  beans: "Beans & Pods",
  nightshade: "Nightshades",
  allium: "Aromatics",
  "seasonal-veg": "Seasonal & Regional",
  everyday: "Everyday Fruits",
  "seasonal-fruit": "Seasonal Fruits",
  citrus: "Citrus",
  "exotic-fruit": "Exotic & Premium"
};

// Add cleaning option translations
en.cleaningOptions = {
  Whole: "Whole",
  Cleaned: "Cleaned",
  "Curry-cut": "Curry-cut",
  Boneless: "Boneless",
  "Fillet": "Fillet",
  "Half": "Half",
  "Quarter": "Quarter",
  "Skinned": "Skinned",
  "De-veined": "De-veined",
  "Full Piece": "Full Piece",
  "Pieces": "Pieces",
  "Legs Only": "Legs Only",
  "Breast Piece": "Breast Piece",
  "Biryani Cut": "Biryani Cut",
  "Minced": "Minced",
  "Without Skin": "Without Skin",
  "With Bone": "With Bone",
  "Bone-in Pieces": "Bone-in Pieces",
  "Sliced": "Sliced"
};

fs.writeFileSync(enPath, JSON.stringify(en, null, 2) + '\n', 'utf8');
console.log('en.json updated with product/category/cleaning translations!');
console.log('Total keys now:', countKeys(en));

function countKeys(obj, count = 0) {
  for (const k of Object.keys(obj)) {
    if (typeof obj[k] === 'object' && obj[k] !== null) count = countKeys(obj[k], count);
    else count++;
  }
  return count;
}

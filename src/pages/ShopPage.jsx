import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ShoppingCart, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { products, categories } from '../data/seedData';
import { useCart } from '../contexts/CartContext';

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [selectedWeight, setSelectedWeight] = useState(product.weights.length > 1 ? 1 : 0);
  const [selectedCleaning, setSelectedCleaning] = useState(0);

  const weight = product.weights[selectedWeight];
  const cleaning = product.cleaningOptions[selectedCleaning] || null;
  const totalPrice = (weight?.price || product.pricePerKg) + (cleaning?.surcharge || 0);

  const stockClass = product.stockStatus === 'in-stock' ? 'in-stock' : product.stockStatus === 'limited' ? 'limited' : 'out-of-stock';
  const stockLabel = product.stockStatus === 'in-stock' ? 'In Stock' : product.stockStatus === 'limited' ? 'Limited Stock' : 'Out of Stock';

  const freshnessColors = {
    'fresh-today': 'bg-green-500/15 text-green-400 border-green-500/20',
    'chilled': 'bg-blue-500/15 text-blue-400 border-blue-500/20',
    'frozen': 'bg-purple-500/15 text-purple-400 border-purple-500/20',
    'pre-order': 'bg-yellow-500/15 text-yellow-400 border-yellow-500/20',
  };
  const freshnessLabels = { 'fresh-today': 'Ultra-Fresh Arrival', 'chilled': 'Chilled (4°C)', 'frozen': 'Frozen', 'pre-order': 'Pre-order' };

  return (
    <div className="glass-card-hover overflow-hidden flex flex-col">
      {/* Image */}
      <Link to={`/product/${product.id}`} className="relative h-44 md:h-48 overflow-hidden block">
        <img src={product.images[0]?.url} alt={product.englishName} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
        {product.isSeasonal && (
          <span className="absolute top-3 right-3 bg-amber-500/90 text-white text-[0.65rem] font-bold px-2 py-1 rounded-lg uppercase">Seasonal</span>
        )}
      </Link>

      <div className="p-4 flex-1 flex flex-col">
        {/* Stock Status */}
        <div className={`stock-badge ${stockClass} mb-2`}>
          <span className={`stock-dot ${stockClass}`} />
          {stockLabel}
        </div>

        {/* Name */}
        <Link to={`/product/${product.id}`}>
          <h3 className="text-white font-semibold text-sm mb-0.5 hover:text-cyan-400 transition-colors">{product.englishName}</h3>
          <p className="text-white/35 text-xs italic">{product.localName}</p>
        </Link>

        {/* Price */}
        <p className="text-white font-bold text-xl mt-2">₹{totalPrice.toLocaleString()} <span className="text-white/40 font-normal text-sm">/ {weight?.label || (weight?.weightGrams >= 1000 ? weight.weightGrams/1000+'kg' : weight?.weightGrams+'g')}</span></p>

        {/* Weight Pills */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {product.weights.map((w, i) => (
            <button
              key={w.id}
              onClick={() => setSelectedWeight(i)}
              className={`weight-pill !py-1.5 !px-3 !text-xs ${selectedWeight === i ? 'active' : ''}`}
            >
              {w.label || (w.weightGrams >= 1000 ? w.weightGrams/1000+'kg' : w.weightGrams+'g')}
            </button>
          ))}
        </div>

        {/* Cleaning Selector - hidden on mobile */}
        {product.cleaningOptions.length > 0 && (
          <div className="relative mt-3 hidden md:block">
            <select
              value={selectedCleaning}
              onChange={(e) => setSelectedCleaning(Number(e.target.value))}
              className="w-full glass-input !py-2 !px-3 !text-xs !rounded-xl appearance-none cursor-pointer pr-8"
            >
              {product.cleaningOptions.map((opt, i) => (
                <option key={opt.id} value={i} className="bg-navy-900 text-white">
                  {opt.name}{opt.surcharge > 0 ? ` +₹${opt.surcharge}` : ''}
                </option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
          </div>
        )}

        {/* Tags - hidden on mobile */}
        {product.tags.length > 0 && (
          <div className="hidden md:flex flex-wrap gap-1.5 mt-3">
            {product.tags.slice(0, 2).map((tag, i) => (
              <span key={i} className={`text-[0.65rem] font-semibold px-2.5 py-1 rounded-lg border ${freshnessColors[product.freshnessType] || 'bg-cyan-400/10 text-cyan-400 border-cyan-400/20'}`}>
                {i === 0 ? (freshnessLabels[product.freshnessType] || tag) : tag}
              </span>
            ))}
          </div>
        )}

        {/* Wholesale note - hidden on mobile */}
        {product.hasWholesalePricing && (
          <p className="hidden md:block text-white/30 text-[0.7rem] mt-2 italic">Bulk pricing: 5kg+ at discounted rate</p>
        )}

        {/* Add to Cart */}
        <button
          onClick={() => addToCart(product, weight, cleaning)}
          disabled={product.stockStatus === 'out-of-stock'}
          className="btn-cyan w-full mt-auto !mt-3 md:!mt-4 !py-2 md:!py-2.5 !text-xs md:!text-sm disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ShoppingCart size={14} className="md:w-4 md:h-4" />
          <span className="hidden md:inline">Add to Cart</span>
          <span className="md:hidden">Add</span>
        </button>
      </div>
    </div>
  );
}

function FilterSidebar({ filters, setFilters, onClose, isMobile }) {
  const priceRange = { min: 0, max: 4000 };

  return (
    <div className={`${isMobile ? '' : 'sticky top-24'}`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-white font-semibold text-lg">Filters</h3>
        <button onClick={() => setFilters({ category: '', freshness: '', priceMin: 0, priceMax: 4000, cleaning: '', inStockOnly: false })} className="text-cyan-400 text-sm font-medium hover:underline">
          Clear all
        </button>
        {isMobile && (
          <button onClick={onClose} className="ml-2 text-white/50"><X size={20} /></button>
        )}
      </div>

      {/* Category */}
      <div className="mb-6">
        <h4 className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-3">Category</h4>
        <div className="space-y-2">
          {categories.map(cat => (
            <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="radio"
                name="category"
                checked={filters.category === cat.slug}
                onChange={() => setFilters(p => ({ ...p, category: p.category === cat.slug ? '' : cat.slug }))}
                className="w-4 h-4 rounded-full border-2 border-white/20 bg-transparent accent-cyan-400"
              />
              <span className="text-sm text-white/70 group-hover:text-white transition-colors">{cat.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <h4 className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-3">Price Range</h4>
        <div className="flex items-center justify-between text-white/50 text-xs mb-2">
          <span>₹{filters.priceMin}</span>
          <span>₹{filters.priceMax}</span>
        </div>
        <input
          type="range"
          min={priceRange.min}
          max={priceRange.max}
          value={filters.priceMax}
          onChange={(e) => setFilters(p => ({ ...p, priceMax: Number(e.target.value) }))}
          className="w-full accent-cyan-400"
        />
      </div>

      {/* Freshness */}
      <div className="mb-6">
        <h4 className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-3">Freshness</h4>
        <div className="flex flex-wrap gap-2">
          {['fresh-today', 'chilled', 'frozen'].map(f => (
            <button
              key={f}
              onClick={() => setFilters(p => ({ ...p, freshness: p.freshness === f ? '' : f }))}
              className={`weight-pill !py-1.5 !px-3 !text-xs ${filters.freshness === f ? 'active' : ''}`}
            >
              {f === 'fresh-today' ? 'Ultra-Fresh' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Preparation */}
      <div className="mb-6">
        <h4 className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-3">Preparation</h4>
        <div className="relative">
          <select
            value={filters.cleaning}
            onChange={(e) => setFilters(p => ({ ...p, cleaning: e.target.value }))}
            className="w-full glass-input !py-2.5 !px-3 !text-sm appearance-none cursor-pointer"
          >
            <option value="" className="bg-navy-900">All</option>
            <option value="Whole" className="bg-navy-900">Whole Fish</option>
            <option value="Cleaned" className="bg-navy-900">Cleaned</option>
            <option value="Curry-cut" className="bg-navy-900">Curry-cut</option>
            <option value="Fillet" className="bg-navy-900">Fillet</option>
          </select>
          <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
        </div>
      </div>

      {/* Availability */}
      <div className="mb-6">
        <h4 className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-3">Availability</h4>
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-sm text-white/70">In Stock Only</span>
          <button
            onClick={() => setFilters(p => ({ ...p, inStockOnly: !p.inStockOnly }))}
            className={`w-11 h-6 rounded-full transition-all ${filters.inStockOnly ? 'bg-cyan-400' : 'bg-white/15'}`}
          >
            <span className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${filters.inStockOnly ? 'translate-x-5.5' : 'translate-x-0.5'}`} />
          </button>
        </label>
      </div>
    </div>
  );
}

export default function ShopPage() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || '';
  const searchQuery = searchParams.get('search') || '';

  const [filters, setFilters] = useState({
    category: initialCategory,
    freshness: '',
    priceMin: 0,
    priceMax: 4000,
    cleaning: '',
    inStockOnly: false,
  });
  const [sortBy, setSortBy] = useState('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.englishName.toLowerCase().includes(q) ||
        p.localName.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }
    if (filters.category) result = result.filter(p => p.categoryId === filters.category);
    if (filters.freshness) result = result.filter(p => p.freshnessType === filters.freshness);
    if (filters.priceMax < 4000) result = result.filter(p => p.pricePerKg <= filters.priceMax);
    if (filters.inStockOnly) result = result.filter(p => p.stockStatus !== 'out-of-stock');
    if (filters.cleaning) result = result.filter(p => p.cleaningOptions.some(c => c.name === filters.cleaning));

    switch (sortBy) {
      case 'price-low': result.sort((a, b) => a.pricePerKg - b.pricePerKg); break;
      case 'price-high': result.sort((a, b) => b.pricePerKg - a.pricePerKg); break;
      case 'popular': result.sort((a, b) => b.unitsSold - a.unitsSold); break;
      default: break;
    }
    return result;
  }, [filters, sortBy, searchQuery]);

  return (
    <div className="py-8">
      <div className="page-container">
        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <FilterSidebar filters={filters} setFilters={setFilters} isMobile={false} />
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Header */}
            <div className="flex items-start md:items-center justify-between mb-8 flex-col md:flex-row gap-4">
              <div>
                <h1 className="section-title text-2xl md:text-3xl italic">Wild Marketplace</h1>
                <p className="section-subtitle">Sourced ethically from the North Atlantic and Pacific deeps.</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-white/40 text-sm shrink-0">Showing {filteredProducts.length} products</span>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="glass-input !py-2 !px-4 !pr-8 !text-sm !rounded-xl appearance-none cursor-pointer"
                  >
                    <option value="featured" className="bg-navy-900">Sort by: Featured</option>
                    <option value="price-low" className="bg-navy-900">Price: Low to High</option>
                    <option value="price-high" className="bg-navy-900">Price: High to Low</option>
                    <option value="popular" className="bg-navy-900">Most Popular</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Mobile Filter Button */}
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden btn-outline !py-2.5 mb-6 w-full"
            >
              <SlidersHorizontal size={16} />
              Filters
            </button>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-white/40 text-lg">No products found matching your filters.</p>
                <button onClick={() => setFilters({ category: '', freshness: '', priceMin: 0, priceMax: 4000, cleaning: '', inStockOnly: false })} className="btn-cyan mt-4">
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileFiltersOpen(false)} />
          <div className="absolute bottom-0 left-0 right-0 bg-navy-900 rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto border-t border-white/10">
            <FilterSidebar filters={filters} setFilters={setFilters} onClose={() => setMobileFiltersOpen(false)} isMobile={true} />
            <button onClick={() => setMobileFiltersOpen(false)} className="btn-cyan w-full mt-4">
              Apply Filters ({filteredProducts.length} results)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

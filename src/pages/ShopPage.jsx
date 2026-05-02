import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, ShoppingCart, Grid3X3, List, X, Package, ToggleLeft, ToggleRight, Scale, AlertTriangle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { products, categories } from '../data/seedData';
import { useCart } from '../contexts/CartContext';
import { useBulk } from '../contexts/BulkContext';

function ProductCard({ product, viewMode, isBulkMode, getBulkPrice, t }) {
  const { addToCart } = useCart();
  const cat = categories.find(c => c.id === product.categoryId);
  const isFishOrMeat = product.categoryId === 'fish' || product.categoryId === 'poultry';

  const bulkInfo = isBulkMode ? getBulkPrice(product, 5) : null;

  const handleAdd = (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (isBulkMode) {
      addToCart(product, {
        id: 'bulk-5kg',
        weightGrams: 5000,
        price: (bulkInfo?.pricePerKg || product.pricePerKg) * 5,
        label: '5 kg (Bulk)',
      }, product.cleaningOptions?.[0] || null);
    } else {
      addToCart(product, product.weights[0], product.cleaningOptions?.[0] || null);
    }
  };

  const freshnessBadge = {
    'fresh-today': { text: t('shop.freshToday'), color: 'bg-green-500/15 text-green-400 border-green-500/20' },
    'chilled': { text: t('shop.chilled'), color: 'bg-blue-500/15 text-blue-400 border-blue-500/20' },
    'dried': { text: t('shop.dried'), color: 'bg-amber-500/15 text-amber-400 border-amber-500/20' },
  }[product.freshnessType] || { text: t('shop.fresh'), color: 'bg-green-500/15 text-green-400 border-green-500/20' };

  if (viewMode === 'list') {
    return (
      <Link to={`/product/${product.id}`} className="glass-card-hover flex gap-4 p-4 group">
        <div className="w-28 h-28 rounded-xl overflow-hidden shrink-0 bg-navy-900/50">
          {product.images[0]?.url ? (
            <img src={product.images[0].url} alt={t(`products.${product.id}.name`, product.englishName)} className="w-full h-full object-cover" loading="lazy" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-3xl opacity-50">{cat?.icon || '📦'}</div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-white font-semibold text-sm">{t(`products.${product.id}.name`, product.englishName)}</h3>
            </div>
            <span className={`shrink-0 px-2 py-0.5 rounded-full text-[0.65rem] font-semibold border ${freshnessBadge.color}`}>{freshnessBadge.text}</span>
          </div>
          <p className="text-white/35 text-xs mt-1 line-clamp-2 hidden md:block">{t(`products.${product.id}.desc`, product.description)}</p>
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-3">
              {isBulkMode ? (
                <>
                  <p className="text-green-400 font-bold text-lg">₹{bulkInfo?.pricePerKg}<span className="text-xs text-white/40 font-normal">/kg</span></p>
                  {bulkInfo?.discount > 0 && <span className="px-1.5 py-0.5 rounded bg-green-500/15 text-green-400 text-[0.6rem] font-bold">{bulkInfo.discount}% OFF</span>}
                  <span className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-400 text-[0.6rem] font-bold">{t('product.bulk')}</span>
                </>
              ) : (
                <>
                  <p className="text-green-400 font-bold text-lg">₹{product.weights[0]?.price}</p>
                  <span className="text-white/30 text-xs">{product.weights[0]?.label}</span>
                  {product.bulkEligible && <span className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-400 text-[0.6rem] font-bold">{t('product.bulk')}</span>}
                </>
              )}
            </div>
            <button onClick={handleAdd} className="btn-cyan !py-2 !px-4 !text-xs !rounded-xl">{isBulkMode ? t('shop.add5kg') : t('shop.add')}</button>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/product/${product.id}`} className="glass-card-hover overflow-hidden group">
      <div className="relative h-40 md:h-48 overflow-hidden bg-navy-900/50">
        {product.images[0]?.url ? (
          <img src={product.images[0].url} alt={t(`products.${product.id}.name`, product.englishName)} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl opacity-40">{cat?.icon || '📦'}</div>
        )}
        <span className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[0.6rem] font-semibold border ${freshnessBadge.color}`}>{freshnessBadge.text}</span>
        {product.bulkEligible && (
          <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-[0.6rem] font-bold border border-amber-500/20">{t('product.bulk')}</span>
        )}
        {product.stockStatus === 'limited' && (
          <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 text-[0.6rem] font-bold border border-red-500/20">{t('shop.limitedStock')}</span>
        )}
        {isBulkMode && bulkInfo?.discount > 0 && (
          <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 text-[0.6rem] font-bold border border-green-500/20">{bulkInfo.discount}% OFF</span>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-white font-semibold text-sm mb-2 truncate">{t(`products.${product.id}.name`, product.englishName)}</h3>

        {/* Cleaning options — only for fish & meat, hidden on mobile */}
        {!isBulkMode && isFishOrMeat && product.cleaningOptions?.length > 0 && (
          <div className="hidden md:flex flex-wrap gap-1 mb-2">
            {product.cleaningOptions.slice(0, 3).map(opt => (
              <span key={opt.id} className="px-2 py-0.5 rounded-full bg-white/5 text-white/40 text-[0.6rem]">{t(`cleaningOptions.${opt.name}`, opt.name)}</span>
            ))}
          </div>
        )}

        {/* Bulk pricing tiers mini-display */}
        {isBulkMode && product.bulkPricingTiers?.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2">
            {product.bulkPricingTiers.slice(0, 3).map((tier, i) => (
              <span key={i} className="px-2 py-0.5 rounded-full bg-green-400/8 text-green-400/70 text-[0.6rem]">{tier.minKg}kg+ → {tier.discount}% off</span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between mt-auto">
          <div>
            {isBulkMode ? (
              <>
                <span className="text-white/35 text-[0.65rem]">{t('shop.perKgBulk')}</span>
                <p className="text-green-400 font-bold text-base">₹{bulkInfo?.pricePerKg}</p>
              </>
            ) : (
              <>
                <span className="text-white/35 text-[0.65rem]">{product.weights[0]?.label}</span>
                <p className="text-green-400 font-bold text-base">₹{product.weights[0]?.price}</p>
              </>
            )}
          </div>
          <button onClick={handleAdd} className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-white/6 border border-white/10 flex items-center justify-center text-white/60 hover:text-green-400 hover:border-green-400/30 hover:bg-green-400/10 transition-all">
            <ShoppingCart size={15} />
          </button>
        </div>
      </div>
    </Link>
  );
}

export default function ShopPage() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('popular');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const { isBulkMode, toggleBulkMode, getBulkPrice } = useBulk();

  const activeCategory = searchParams.get('category') || 'all';
  const activeSubCategory = searchParams.get('sub') || 'all';

  // Auto-enable bulk mode from URL param
  const urlBulk = searchParams.get('bulk');
  useState(() => {
    if (urlBulk === '1') toggleBulkMode();
  });

  const setCategory = (catId) => {
    const params = new URLSearchParams();
    if (catId !== 'all') params.set('category', catId);
    if (searchQuery) params.set('search', searchQuery);
    setSearchParams(params);
  };

  const setSubCategory = (subId) => {
    const params = new URLSearchParams(searchParams);
    if (subId !== 'all') params.set('sub', subId);
    else params.delete('sub');
    setSearchParams(params);
  };

  const currentCategory = categories.find(c => c.id === activeCategory || c.slug === activeCategory);
  const subCategories = currentCategory?.subCategories || [];

  const SORT_OPTIONS = [
    { value: 'popular', label: t('shop.sortPopularity') },
    { value: 'price-asc', label: t('shop.sortPriceLow') },
    { value: 'price-desc', label: t('shop.sortPriceHigh') },
    { value: 'newest', label: t('shop.sortNewest') },
    { value: 'fresh', label: t('shop.sortFreshness') },
  ];

  // Filter & sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (isBulkMode) {
      result = result.filter(p => p.bulkEligible);
    }

    if (activeCategory !== 'all') {
      result = result.filter(p => p.categoryId === activeCategory);
    }

    if (activeSubCategory !== 'all') {
      result = result.filter(p => p.subCategory === activeSubCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.englishName.toLowerCase().includes(q) ||
        p.localName.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags?.some(tag => tag.toLowerCase().includes(q))
      );
    }

    switch (sortBy) {
      case 'price-asc': result.sort((a, b) => (a.weights[0]?.price || 0) - (b.weights[0]?.price || 0)); break;
      case 'price-desc': result.sort((a, b) => (b.weights[0]?.price || 0) - (a.weights[0]?.price || 0)); break;
      case 'newest': result.reverse(); break;
      case 'fresh': result.sort((a, b) => (a.freshnessType === 'fresh-today' ? -1 : 1)); break;
      case 'popular': default: result.sort((a, b) => (b.unitsSold || 0) - (a.unitsSold || 0)); break;
    }

    return result;
  }, [activeCategory, activeSubCategory, searchQuery, sortBy, isBulkMode]);

  // Search suggestions
  const suggestions = useMemo(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) return [];
    const q = searchQuery.toLowerCase();
    const source = isBulkMode ? products.filter(p => p.bulkEligible) : products;
    return source
      .filter(p => p.englishName.toLowerCase().includes(q) || p.localName.toLowerCase().includes(q))
      .slice(0, 5)
      .map(p => ({ id: p.id, name: `${p.englishName} (${p.localName})` }));
  }, [searchQuery, isBulkMode]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-navy-900/50 border-b border-white/5">
        <div className="page-container py-12">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">
                {currentCategory ? currentCategory.icon + ' ' + t(`categoryNames.${currentCategory.id}`, currentCategory.name) : '🛒 ' + t('shop.allProducts')}
              </h1>
              <p className="text-white/40 text-sm">
                {t('shop.productsAvailable', { count: filteredProducts.length })} · {isBulkMode ? t('shop.bulkPricingActive') : t('shop.farmFreshDaily')}
              </p>
            </div>

            {/* Bulk Order Mode Toggle */}
            <button
              onClick={toggleBulkMode}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all border ${
                isBulkMode
                  ? 'bg-green-400/15 text-green-400 border-green-400/30 shadow-[0_0_20px_rgba(74,222,128,0.1)]'
                  : 'bg-white/5 text-white/50 border-white/10 hover:text-white hover:border-white/20'
              }`}
            >
              {isBulkMode ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
              <span>{t('shop.bulkOrder')}</span>
              <span className={`text-[0.6rem] px-1.5 py-0.5 rounded-full font-bold ${isBulkMode ? 'bg-green-400/20 text-green-300' : 'bg-white/10 text-white/40'}`}>
                {isBulkMode ? t('shop.on') : t('shop.off')}
              </span>
            </button>
          </div>

          {/* Bulk mode banner */}
          {isBulkMode && (
            <div className="mt-4 flex items-center gap-3 px-4 py-3 rounded-xl bg-green-400/8 border border-green-400/15">
              <Scale size={18} className="text-green-400 shrink-0" />
              <p className="text-green-400/80 text-xs">
                <strong>{t('shop.bulkModeBanner')}</strong>
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Category Tabs */}
      <div className="border-b border-white/5 bg-navy-950/50 sticky top-16 md:top-18 z-30">
        <div className="page-container">
          <div className="flex gap-1 overflow-x-auto no-scrollbar py-3">
            <button
              onClick={() => setCategory('all')}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === 'all'
                  ? 'bg-green-400/15 text-green-400 border border-green-400/25'
                  : 'text-white/50 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              🛒 {t('shop.all')}
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  activeCategory === cat.id || activeCategory === cat.slug
                    ? 'bg-green-400/15 text-green-400 border border-green-400/25'
                    : 'text-white/50 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {cat.icon} {t(`categoryNames.${cat.id}`, cat.name)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="page-container py-6">
        <div className="flex gap-6">
          {/* Sidebar */}
          {subCategories.length > 0 && (
            <aside className="hidden lg:block w-56 shrink-0">
              <div className="glass-card p-4 sticky top-36">
                <h3 className="text-white/80 text-sm font-semibold mb-3">{t('shop.subCategories')}</h3>
                <div className="space-y-1">
                  <button
                    onClick={() => setSubCategory('all')}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                      activeSubCategory === 'all' ? 'text-green-400 bg-green-400/10' : 'text-white/50 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {t('shop.all')} {t(`categoryNames.${currentCategory?.id}`, currentCategory?.name)}
                  </button>
                  {subCategories.map(sub => {
                    const source = isBulkMode ? products.filter(p => p.bulkEligible) : products;
                    const count = source.filter(p => p.subCategory === sub.id).length;
                    return (
                      <button
                        key={sub.id}
                        onClick={() => setSubCategory(sub.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex justify-between ${
                          activeSubCategory === sub.id ? 'text-green-400 bg-green-400/10' : 'text-white/50 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <span>{t(`subCategoryNames.${sub.id}`, sub.name)}</span>
                        <span className="text-white/25 text-xs">{count}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Bulk mode info */}
                {isBulkMode && (
                  <div className="mt-4 pt-4 border-t border-white/8">
                    <div className="flex items-center gap-2 text-amber-400/70 text-xs mb-2">
                      <AlertTriangle size={12} />
                      <span className="font-semibold">{t('shop.bulkInfo')}</span>
                    </div>
                    <ul className="space-y-1 text-white/40 text-[0.65rem]">
                      <li>• {t('shop.bulkMin5kg')}</li>
                      <li>• {t('shop.bulkPriceDrops')}</li>
                      <li>• {t('shop.bulkAdvance')}</li>
                      <li>• {t('shop.bulkFreeDelivery')}</li>
                    </ul>
                  </div>
                )}
              </div>
            </aside>
          )}

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 mb-6">
              {/* Search */}
              <div className="relative flex-1 min-w-[200px]">
                <div className="flex items-center glass-input !p-0 !rounded-xl overflow-hidden">
                  <Search size={16} className="ml-3 text-white/40 shrink-0" />
                  <input
                    type="text"
                    placeholder={t('shop.searchPlaceholder')}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-transparent text-white/90 text-sm px-3 py-2.5 flex-1 outline-none placeholder:text-white/30"
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} className="p-2 text-white/30 hover:text-white/60"><X size={14} /></button>
                  )}
                </div>
                {/* Autocomplete */}
                {suggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-1 glass-card p-2 z-20 border border-white/10">
                    {suggestions.map(s => (
                      <Link
                        key={s.id}
                        to={`/product/${s.id}`}
                        className="block px-3 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg"
                      >
                        {s.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Sub-category mobile filter */}
              {subCategories.length > 0 && (
                <div className="lg:hidden">
                  <select
                    value={activeSubCategory}
                    onChange={(e) => setSubCategory(e.target.value)}
                    className="glass-input !py-2.5 !px-3 !rounded-xl text-sm text-white/80 min-w-[140px]"
                  >
                    <option value="all">{t('shop.allSubCategories')}</option>
                    {subCategories.map(sub => (
                      <option key={sub.id} value={sub.id}>{t(`subCategoryNames.${sub.id}`, sub.name)}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="glass-input !py-2.5 !px-3 !rounded-xl text-sm text-white/80"
              >
                {SORT_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>

              {/* View Toggle */}
              <div className="hidden md:flex items-center border border-white/10 rounded-xl overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2.5 transition-all ${viewMode === 'grid' ? 'bg-green-400/15 text-green-400' : 'text-white/40 hover:text-white/70'}`}
                >
                  <Grid3X3 size={16} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2.5 transition-all ${viewMode === 'list' ? 'bg-green-400/15 text-green-400' : 'text-white/40 hover:text-white/70'}`}
                >
                  <List size={16} />
                </button>
              </div>
            </div>

            {/* Product Grid / List */}
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <Package size={48} className="text-white/15 mb-4" />
                <h3 className="text-white/60 text-lg font-semibold mb-1">{t('shop.noProducts')}</h3>
                <p className="text-white/30 text-sm">{isBulkMode ? t('shop.noProductsBulk') : t('shop.noProductsHint')}</p>
              </div>
            ) : (
              <div className={
                viewMode === 'grid'
                  ? 'grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4'
                  : 'flex flex-col gap-3'
              }>
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} viewMode={viewMode} isBulkMode={isBulkMode} getBulkPrice={getBulkPrice} t={t} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

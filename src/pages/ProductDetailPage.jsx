import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ShoppingCart, Minus, Plus, ChevronRight, ChevronDown, Star, Clock, Truck, Scale, AlertTriangle, Send, X, Package } from 'lucide-react';
import { products, reviews as allReviews, settings } from '../data/seedData';
import { useCart } from '../contexts/CartContext';
import { useBulk } from '../contexts/BulkContext';

export default function ProductDetailPage() {
  const { t } = useTranslation();
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const { addToCart } = useCart();
  const { isBulkMode, getBulkPrice, BULK_WEIGHT_OPTIONS } = useBulk();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedWeight, setSelectedWeight] = useState(product?.weights.length > 1 ? 1 : 0);
  const [selectedCleaning, setSelectedCleaning] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showBulkPricing, setShowBulkPricing] = useState(false);
  const [showCustomQtyForm, setShowCustomQtyForm] = useState(false);
  const [customQtyForm, setCustomQtyForm] = useState({ name: '', phone: '', quantity: '', deliveryDate: '' });
  const [customQtySubmitted, setCustomQtySubmitted] = useState(false);

  // Bulk mode state
  const [selectedBulkWeight, setSelectedBulkWeight] = useState(0);
  const [customBulkKg, setCustomBulkKg] = useState('');

  if (!product) {
    return (
      <div className="page-container py-20 text-center">
        <h1 className="text-2xl font-bold text-white mb-4">{t('product.notFound')}</h1>
        <Link to="/shop" className="btn-cyan">{t('product.backToShop')}</Link>
      </div>
    );
  }

  const weight = product.weights[selectedWeight];
  const cleaning = product.cleaningOptions?.[selectedCleaning] || null;
  const unitPrice = (weight?.price || 0) + (cleaning?.surcharge || 0);
  const totalPrice = unitPrice * quantity;

  // Bulk pricing
  const activeBulkKg = customBulkKg ? Number(customBulkKg) : (BULK_WEIGHT_OPTIONS[selectedBulkWeight]?.kg || 5);
  const bulkInfo = getBulkPrice(product, activeBulkKg);
  const bulkTotalPrice = bulkInfo.pricePerKg * activeBulkKg;

  const productReviews = allReviews.filter(r => r.productId === product.id && r.status === 'approved');
  const avgRating = productReviews.length > 0 ? (productReviews.reduce((s, r) => s + r.rating, 0) / productReviews.length).toFixed(1) : 0;

  const relatedProducts = products.filter(p => p.categoryId === product.categoryId && p.id !== product.id).slice(0, 3);

  // Delivery estimate
  const now = new Date();
  const hour = now.getHours();
  const deliveryEstimate = hour < 14 ? t('product.deliveredByToday') : t('product.deliveredTomorrow');

  const handleAddToCart = () => {
    if (isBulkMode && product.bulkEligible) {
      addToCart(product, {
        id: `bulk-${activeBulkKg}kg`,
        weightGrams: activeBulkKg * 1000,
        price: bulkInfo.pricePerKg * activeBulkKg,
        label: `${activeBulkKg} kg (Bulk)`,
      }, cleaning, 1);
    } else {
      addToCart(product, weight, cleaning, quantity);
    }
  };

  const handleCustomQtySubmit = (e) => {
    e.preventDefault();
    setCustomQtySubmitted(true);
    setTimeout(() => { setShowCustomQtyForm(false); setCustomQtySubmitted(false); }, 2000);
  };

  // Bulk stock status display
  const bulkStockLabel = product.bulkEligible
    ? (product.stockStatus === 'limited' ? t('product.bulkStockLimited') : t('product.bulkStockAvailable'))
    : t('product.bulkNotAvailable');

  const isFishOrMeat = product.categoryId === 'fish' || product.categoryId === 'poultry';

  return (
    <div>
      {/* Breadcrumb */}
      <div className="page-container py-4">
        <div className="flex items-center gap-2 text-xs text-white/40">
          <Link to="/shop" className="hover:text-white transition-colors">{t('nav.shop')}</Link>
          <ChevronRight size={12} />
          <span className="text-white/60">{t(`products.${product.id}.name`, product.englishName)}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="page-container pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left — Images */}
          <div>
            <div className="rounded-2xl overflow-hidden border border-white/8 mb-4">
              <img
                src={product.images[selectedImage]?.url}
                alt={t(`products.${product.id}.name`, product.englishName)}
                className="w-full h-[300px] md:h-[420px] object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-20 h-16 rounded-xl overflow-hidden border-2 transition-all ${selectedImage === i ? 'border-green-400' : 'border-white/10 hover:border-white/25'}`}
                  >
                    <img src={img.url} alt={img.angleLabel} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Fixed Bottom Bar (desktop) */}
            <div className="hidden lg:flex items-center justify-between mt-6 glass-card p-4">
              <div>
                <p className="text-white/40 text-xs">{t('product.grandTotal')}</p>
                <p className="text-3xl font-bold text-white">
                  ₹{(isBulkMode && product.bulkEligible ? bulkTotalPrice : totalPrice).toLocaleString()}
                </p>
              </div>
              <div className="flex items-center gap-3">
                {!(isBulkMode && product.bulkEligible) && (
                  <div className="flex items-center gap-0 border border-white/15 rounded-xl overflow-hidden">
                    <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-3 py-2.5 text-white/60 hover:text-white hover:bg-white/5 transition-all">
                      <Minus size={16} />
                    </button>
                    <span className="px-4 py-2.5 text-white font-semibold text-sm min-w-[40px] text-center">{quantity}</span>
                    <button onClick={() => setQuantity(q => q + 1)} className="px-3 py-2.5 text-white/60 hover:text-white hover:bg-white/5 transition-all">
                      <Plus size={16} />
                    </button>
                  </div>
                )}
                <button onClick={handleAddToCart} className="btn-cyan !py-3 !px-8">
                  <ShoppingCart size={18} />
                  {isBulkMode && product.bulkEligible
                    ? `${t('shop.add')} ${activeBulkKg}kg — ₹${bulkTotalPrice.toLocaleString()}`
                    : `${t('product.addToCart')} — ₹${totalPrice.toLocaleString()}`}
                </button>
              </div>
            </div>
          </div>

          {/* Right — Details */}
          <div>
            {/* Delivery Estimate */}
            <div className="flex items-center gap-2 text-green-400 text-xs font-medium mb-4">
              <Truck size={14} />
              <span>{deliveryEstimate}</span>
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-2">
              {t('product.farmFresh')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">{t(`products.${product.id}.name`, product.englishName)}</span>
            </h1>
            <p className="text-white/50 text-sm mb-4 leading-relaxed">{t(`products.${product.id}.desc`, product.description)}</p>

            {/* Bulk Availability Badge */}
            {product.bulkEligible && (
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold mb-4 ${
                product.stockStatus === 'limited'
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  : 'bg-green-400/10 text-green-400 border border-green-400/20'
              }`}>
                <Package size={12} />
                {bulkStockLabel}
              </div>
            )}

            {/* Bulk Prep Time */}
            {product.bulkEligible && isFishOrMeat && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-amber-500/8 border border-amber-500/10 mb-4">
                <Clock size={14} className="text-amber-400 shrink-0" />
                <p className="text-amber-400/80 text-xs">{t('product.bulkAdvanceNotice')}</p>
              </div>
            )}

            {/* Spec Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              {[
                { label: t('product.origin'), value: product.origin },
                { label: t('product.weight'), value: t('product.weightOptions', { count: product.weights.length }) },
                { label: t('product.freshness'), value: product.freshnessType === 'fresh-today' ? t('product.freshToday') : product.freshnessType },
                { label: t('product.prep'), value: t('product.prepStyles', { count: product.cleaningOptions?.length || 0 }) },
              ].map((spec, i) => (
                <div key={i} className="glass-card p-3 text-center">
                  <p className="text-white/30 text-[0.65rem] uppercase tracking-wider mb-1">{spec.label}</p>
                  <p className="text-white text-xs font-semibold capitalize">{spec.value}</p>
                </div>
              ))}
            </div>

            {/* Nutritional Profile */}
            {product.nutrition && (
              <div className="glass-card p-5 mb-6">
                <p className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-3 italic">{t('product.nutritionalProfile')} <span className="text-white/30 font-normal">{t('product.perServing')}</span></p>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-2xl font-bold text-white">{product.nutrition.protein}<span className="text-sm text-white/40 font-normal">g</span></p>
                    <p className="text-white/30 text-xs">{t('product.protein')}</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{product.nutrition.fat}<span className="text-sm text-white/40 font-normal">g</span></p>
                    <p className="text-white/30 text-xs">{t('product.fats')}</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{product.nutrition.caloriesPer100g}<span className="text-sm text-white/40 font-normal">kcal</span></p>
                    <p className="text-white/30 text-xs">{t('product.calories')}</p>
                  </div>
                </div>
              </div>
            )}

            {/* ── BULK PRICING TABLE (expandable) ── */}
            {product.bulkEligible && product.bulkPricingTiers?.length > 0 && (
              <div className="glass-card overflow-hidden mb-6">
                <button
                  onClick={() => setShowBulkPricing(!showBulkPricing)}
                  className="w-full flex items-center justify-between p-4 hover:bg-white/3 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Scale size={16} className="text-green-400" />
                    <span className="text-white font-semibold text-sm">{t('product.bulkPricing')}</span>
                    <span className="text-green-400 text-xs font-medium">{t('product.saveUpTo', { percent: Math.max(...product.bulkPricingTiers.map(tier => tier.discount)) })}</span>
                  </div>
                  <ChevronDown size={16} className={`text-white/40 transition-transform ${showBulkPricing ? 'rotate-180' : ''}`} />
                </button>
                {showBulkPricing && (
                  <div className="px-4 pb-4">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-white/8">
                          <th className="text-left text-white/40 text-xs font-medium pb-2 uppercase tracking-wider">{t('product.quantity')}</th>
                          <th className="text-right text-white/40 text-xs font-medium pb-2 uppercase tracking-wider">{t('product.pricePerKg')}</th>
                          <th className="text-right text-white/40 text-xs font-medium pb-2 uppercase tracking-wider">{t('product.discount')}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {product.bulkPricingTiers.map((tier, i) => {
                          const discountedPrice = Math.round(product.pricePerKg * (1 - tier.discount / 100));
                          const isLast = i === product.bulkPricingTiers.length - 1;
                          return (
                            <tr key={i} className={`border-b border-white/5 ${isLast ? 'bg-green-400/5' : ''}`}>
                              <td className="py-2.5 text-white/80">
                                {isLast ? `${tier.minKg}kg+` : `${tier.minKg}kg – ${(product.bulkPricingTiers[i + 1]?.minKg - 1) || '∞'}kg`}
                              </td>
                              <td className="py-2.5 text-right text-white font-semibold">₹{discountedPrice}</td>
                              <td className="py-2.5 text-right">
                                <span className={`px-2 py-0.5 rounded-full text-[0.65rem] font-bold ${
                                  isLast
                                    ? 'bg-green-400/15 text-green-400'
                                    : 'bg-white/8 text-white/60'
                                }`}>
                                  {tier.discount}% {t('product.off')} {isLast && `· ${t('product.bestPrice')}`}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                    <p className="text-white/30 text-[0.65rem] mt-2">{t('product.retailBasePrice', { price: product.pricePerKg })}</p>
                  </div>
                )}
              </div>
            )}

            {/* ── BULK WEIGHT SELECTOR (when bulk mode ON) ── */}
            {isBulkMode && product.bulkEligible ? (
              <div className="mb-5">
                <p className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-3">{t('product.selectBulkQuantity')}</p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {BULK_WEIGHT_OPTIONS.map((w, i) => (
                    <button
                      key={w.id}
                      onClick={() => { setSelectedBulkWeight(i); setCustomBulkKg(''); }}
                      className={`weight-pill ${selectedBulkWeight === i && !customBulkKg ? 'active' : ''}`}
                    >
                      {w.label}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    placeholder={t('product.customKg')}
                    value={customBulkKg}
                    onChange={(e) => setCustomBulkKg(e.target.value)}
                    min="5"
                    className="glass-input !py-2 !px-3 !rounded-xl text-sm w-32"
                  />
                  <span className="text-white/30 text-xs">{t('product.minKg')}</span>
                </div>
                <div className="mt-3 flex items-center gap-3 text-sm">
                  <span className="text-white/40">{t('product.unitPrice')}</span>
                  <span className="text-green-400 font-bold">₹{bulkInfo.pricePerKg}/kg</span>
                  {bulkInfo.discount > 0 && <span className="text-green-400/70 text-xs">({bulkInfo.discount}% {t('product.off')})</span>}
                  <span className="text-white/25">→</span>
                  <span className="text-white font-bold">₹{bulkTotalPrice.toLocaleString()} {t('product.total')}</span>
                </div>
              </div>
            ) : (
              <>
                {/* Weight Selector */}
                <div className="mb-5">
                  <p className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-3">{t('product.selectWeightPortion')}</p>
                  <div className="flex flex-wrap gap-2">
                    {product.weights.map((w, i) => (
                      <button
                        key={w.id}
                        onClick={() => setSelectedWeight(i)}
                        className={`weight-pill ${selectedWeight === i ? 'active' : ''}`}
                      >
                        {w.label || (w.weightGrams >= 1000 ? w.weightGrams/1000+'kg' : w.weightGrams+'g')}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Cleaning Selector */}
            {product.cleaningOptions?.length > 0 && (
              <div className="mb-5">
                <p className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-3">{t('product.cleaningAndCut')}</p>
                <div className="space-y-2">
                  {product.cleaningOptions.map((opt, i) => (
                    <label
                      key={opt.id}
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                        selectedCleaning === i
                          ? 'border-green-400/40 bg-green-400/5'
                          : 'border-white/8 hover:border-white/15'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="cleaning"
                          checked={selectedCleaning === i}
                          onChange={() => setSelectedCleaning(i)}
                          className="accent-green-400"
                        />
                        <span className="text-sm text-white/80">{t(`cleaningOptions.${opt.name}`, opt.name)}</span>
                      </div>
                      <span className={`text-sm font-medium ${opt.surcharge > 0 ? 'text-green-400' : 'text-white/40'}`}>
                        {opt.surcharge > 0 ? `+₹${opt.surcharge}` : t('product.free')}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity (retail only) */}
            {!(isBulkMode && product.bulkEligible) && (
              <div className="mb-6">
                <p className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-3">{t('product.quantity')}</p>
                <div className="flex items-center gap-0 border border-white/15 rounded-xl overflow-hidden w-fit">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-4 py-2.5 text-white/60 hover:text-white hover:bg-white/5 transition-all">
                    <Minus size={16} />
                  </button>
                  <span className="px-5 py-2.5 text-white font-semibold min-w-[50px] text-center">{quantity}</span>
                  <button onClick={() => setQuantity(q => q + 1)} className="px-4 py-2.5 text-white/60 hover:text-white hover:bg-white/5 transition-all">
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* Total + Buy */}
            <div className="flex items-center justify-between glass-card p-4 mb-6">
              <div>
                <p className="text-white/40 text-xs uppercase tracking-wider">{t('product.totalEstimated')}</p>
                <p className="text-3xl font-bold text-white">
                  ₹{(isBulkMode && product.bulkEligible ? bulkTotalPrice : totalPrice).toLocaleString()}
                </p>
              </div>
              <button onClick={handleAddToCart} className="btn-cyan !py-3 !px-8">
                {t('product.buy')}
              </button>
            </div>

            {/* Request Custom Quantity Button */}
            {product.bulkEligible && (
              <button
                onClick={() => setShowCustomQtyForm(true)}
                className="w-full mb-6 py-3 px-4 rounded-xl border border-amber-400/20 bg-amber-400/5 text-amber-400 text-sm font-semibold hover:bg-amber-400/10 transition-all flex items-center justify-center gap-2"
              >
                <Send size={14} />
                {t('product.requestCustomQuantity')}
              </button>
            )}

            {/* Custom Quantity Modal */}
            {showCustomQtyForm && (
              <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="glass-card p-6 w-full max-w-md relative">
                  <button onClick={() => setShowCustomQtyForm(false)} className="absolute top-4 right-4 text-white/40 hover:text-white"><X size={18} /></button>
                  <h3 className="text-white font-bold text-lg mb-4">{t('product.requestCustomTitle')}</h3>
                  <p className="text-white/40 text-xs mb-4">{t('product.requestCustomDesc')}</p>
                  {customQtySubmitted ? (
                    <div className="text-center py-6">
                      <div className="w-12 h-12 rounded-full bg-green-400/15 flex items-center justify-center mx-auto mb-3">
                        <Send size={20} className="text-green-400" />
                      </div>
                      <p className="text-green-400 font-semibold">{t('product.requestSubmitted')}</p>
                      <p className="text-white/40 text-xs mt-1">{t('product.wellCallYou')}</p>
                    </div>
                  ) : (
                    <form onSubmit={handleCustomQtySubmit} className="space-y-3">
                      <input placeholder={t('product.yourName')} required className="glass-input w-full" value={customQtyForm.name} onChange={e => setCustomQtyForm(p => ({...p, name: e.target.value}))} />
                      <input placeholder={t('product.phoneNumber')} required className="glass-input w-full" value={customQtyForm.phone} onChange={e => setCustomQtyForm(p => ({...p, phone: e.target.value}))} />
                      <input placeholder={t('product.requiredQuantity')} required type="number" className="glass-input w-full" value={customQtyForm.quantity} onChange={e => setCustomQtyForm(p => ({...p, quantity: e.target.value}))} />
                      <input placeholder={t('product.deliveryDate')} type="date" className="glass-input w-full" value={customQtyForm.deliveryDate} onChange={e => setCustomQtyForm(p => ({...p, deliveryDate: e.target.value}))} />
                      <p className="text-white/30 text-xs">{t(`products.${product.id}.name`, product.englishName)}</p>
                      <button type="submit" className="btn-cyan w-full !py-3">{t('product.submitRequest')}</button>
                    </form>
                  )}
                </div>
              </div>
            )}

            {/* Recipe Suggestion */}
            <div className="glass-card overflow-hidden mb-6">
              <div className="relative h-32">
                <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600" alt="Recipe" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 to-transparent" />
                <div className="absolute bottom-3 left-4">
                  <p className="text-green-400 text-[0.65rem] font-semibold uppercase tracking-wider">{t('product.recipeIdea')}</p>
                  <p className="text-white font-semibold text-sm">{t('product.homeStyleCurry', { name: t(`products.${product.id}.localName`, product.localName) })}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Frequently Bought Together */}
        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <h2 className="section-title text-xl md:text-2xl italic mb-8">{t('product.frequentlyBought')}</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {relatedProducts.map(rp => (
                <Link key={rp.id} to={`/product/${rp.id}`} className="glass-card-hover overflow-hidden group">
                  <div className="h-36 overflow-hidden">
                    <img src={rp.images[0]?.url} alt={t(`products.${rp.id}.name`, rp.englishName)} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <span className="text-green-400 text-[0.65rem] font-semibold uppercase tracking-wider">{rp.tags?.[0] || 'Essentials'}</span>
                    <h3 className="text-white text-sm font-semibold mt-1">{t(`products.${rp.id}.name`, rp.englishName)}</h3>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-white font-bold">₹{rp.weights[0]?.price}</p>
                      <button
                        onClick={(e) => { e.preventDefault(); addToCart(rp, rp.weights[0], rp.cleaningOptions?.[0] || null); }}
                        className="w-8 h-8 rounded-lg bg-green-400/15 text-green-400 flex items-center justify-center hover:bg-green-400/25 transition-all"
                      >
                        <ShoppingCart size={14} />
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Reviews */}
        {productReviews.length > 0 && (
          <section className="mt-16">
            <h2 className="section-title text-xl md:text-2xl italic mb-8">{t('product.customerReviews')}</h2>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={18} className={s <= Math.round(avgRating) ? 'text-yellow-400 fill-yellow-400' : 'text-white/15'} />
                ))}
              </div>
              <span className="text-white font-semibold">{avgRating}</span>
              <span className="text-white/40 text-sm">({productReviews.length} {t('product.reviews')})</span>
            </div>
            <div className="space-y-4">
              {productReviews.map(review => (
                <div key={review.id} className="glass-card p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex items-center gap-0.5">
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} size={12} className={s <= review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-white/15'} />
                      ))}
                    </div>
                    <span className="text-white/60 text-xs">{review.reviewerName}</span>
                    <span className="text-white/30 text-xs">{review.createdAt}</span>
                  </div>
                  <p className="text-white/70 text-sm">{review.reviewText}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile Fixed Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-navy-950/95 backdrop-blur-xl border-t border-white/8 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/40 text-xs">{t('product.total')}</p>
            <p className="text-xl font-bold text-white">
              ₹{(isBulkMode && product.bulkEligible ? bulkTotalPrice : totalPrice).toLocaleString()}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {!(isBulkMode && product.bulkEligible) && (
              <div className="flex items-center border border-white/15 rounded-xl overflow-hidden">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-2.5 py-2 text-white/60"><Minus size={14} /></button>
                <span className="px-3 py-2 text-white font-semibold text-sm">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} className="px-2.5 py-2 text-white/60"><Plus size={14} /></button>
              </div>
            )}
            <button onClick={handleAddToCart} className="btn-cyan !py-2.5 !px-6 !text-sm">
              <ShoppingCart size={16} />
              {isBulkMode && product.bulkEligible ? `${t('shop.add')} ${activeBulkKg}kg` : t('product.addToCart')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

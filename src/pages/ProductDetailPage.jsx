import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Minus, Plus, ChevronRight, Star, Clock, Truck } from 'lucide-react';
import { products, reviews as allReviews, settings } from '../data/seedData';
import { useCart } from '../contexts/CartContext';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const { addToCart } = useCart();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedWeight, setSelectedWeight] = useState(product?.weights.length > 1 ? 1 : 0);
  const [selectedCleaning, setSelectedCleaning] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="page-container py-20 text-center">
        <h1 className="text-2xl font-bold text-white mb-4">Product Not Found</h1>
        <Link to="/shop" className="btn-cyan">Back to Shop</Link>
      </div>
    );
  }

  const weight = product.weights[selectedWeight];
  const cleaning = product.cleaningOptions[selectedCleaning] || null;
  const unitPrice = (weight?.price || product.pricePerKg) + (cleaning?.surcharge || 0);
  const totalPrice = unitPrice * quantity;

  const productReviews = allReviews.filter(r => r.productId === product.id && r.status === 'approved');
  const avgRating = productReviews.length > 0 ? (productReviews.reduce((s, r) => s + r.rating, 0) / productReviews.length).toFixed(1) : 0;

  const relatedProducts = products.filter(p => p.categoryId === product.categoryId && p.id !== product.id).slice(0, 3);

  // Delivery estimate
  const now = new Date();
  const hour = now.getHours();
  const deliveryEstimate = hour < 14 ? 'Delivered by 8 PM today' : 'Delivered Tomorrow by 10 AM';

  return (
    <div>
      {/* Breadcrumb */}
      <div className="page-container py-4">
        <div className="flex items-center gap-2 text-xs text-white/40">
          <Link to="/shop" className="hover:text-white transition-colors">Marketplace</Link>
          <ChevronRight size={12} />
          <span className="text-white/60">{product.englishName}</span>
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
                alt={product.englishName}
                className="w-full h-[300px] md:h-[420px] object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-20 h-16 rounded-xl overflow-hidden border-2 transition-all ${selectedImage === i ? 'border-cyan-400' : 'border-white/10 hover:border-white/25'}`}
                  >
                    <img src={img.url} alt={img.angleLabel} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Fixed Bottom Bar (price + qty + add to cart) - visible at bottom */}
            <div className="hidden lg:flex items-center justify-between mt-6 glass-card p-4">
              <div>
                <p className="text-white/40 text-xs">Grand Total</p>
                <p className="text-3xl font-bold text-white">₹{totalPrice.toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-0 border border-white/15 rounded-xl overflow-hidden">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-3 py-2.5 text-white/60 hover:text-white hover:bg-white/5 transition-all">
                    <Minus size={16} />
                  </button>
                  <span className="px-4 py-2.5 text-white font-semibold text-sm min-w-[40px] text-center">{quantity}</span>
                  <button onClick={() => setQuantity(q => q + 1)} className="px-3 py-2.5 text-white/60 hover:text-white hover:bg-white/5 transition-all">
                    <Plus size={16} />
                  </button>
                </div>
                <button onClick={() => addToCart(product, weight, cleaning, quantity)} className="btn-cyan !py-3 !px-8">
                  <ShoppingCart size={18} />
                  Add to Cart — ₹{totalPrice.toLocaleString()}
                </button>
              </div>
            </div>
          </div>

          {/* Right — Details */}
          <div>
            {/* Delivery Estimate */}
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-medium mb-4">
              <Truck size={14} />
              <span>{deliveryEstimate}</span>
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-2">
              Wild Caught <span className="text-gradient-cyan">{product.englishName}</span>
            </h1>
            <p className="text-white/50 text-sm mb-6 leading-relaxed">{product.description}</p>

            {/* Spec Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              {[
                { label: 'Origin', value: product.origin },
                { label: 'Weight', value: `${product.weights.length} options` },
                { label: 'Freshness', value: product.freshnessType === 'fresh-today' ? 'Fresh Today' : product.freshnessType },
                { label: 'Prep', value: `${product.cleaningOptions.length} styles` },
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
                <p className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-3 italic">Nutritional Profile <span className="text-white/30 font-normal">/ 100g serving</span></p>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-2xl font-bold text-white">{product.nutrition.protein}<span className="text-sm text-white/40 font-normal">g</span></p>
                    <p className="text-white/30 text-xs">Protein</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{product.nutrition.fat}<span className="text-sm text-white/40 font-normal">g</span></p>
                    <p className="text-white/30 text-xs">Omega-3 Fats</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{product.nutrition.caloriesPer100g}<span className="text-sm text-white/40 font-normal">kcal</span></p>
                    <p className="text-white/30 text-xs">Calories</p>
                  </div>
                </div>
              </div>
            )}

            {/* Weight Selector */}
            <div className="mb-5">
              <p className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-3">Select Weight Portion</p>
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

            {/* Cleaning Selector */}
            {product.cleaningOptions.length > 0 && (
              <div className="mb-5">
                <p className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-3">Cleaning & Cut</p>
                <div className="space-y-2">
                  {product.cleaningOptions.map((opt, i) => (
                    <label
                      key={opt.id}
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                        selectedCleaning === i
                          ? 'border-cyan-400/40 bg-cyan-400/5'
                          : 'border-white/8 hover:border-white/15'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="cleaning"
                          checked={selectedCleaning === i}
                          onChange={() => setSelectedCleaning(i)}
                          className="accent-cyan-400"
                        />
                        <span className="text-sm text-white/80">{opt.name}</span>
                      </div>
                      <span className={`text-sm font-medium ${opt.surcharge > 0 ? 'text-cyan-400' : 'text-white/40'}`}>
                        {opt.surcharge > 0 ? `+₹${opt.surcharge}` : 'Free'}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <p className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-3">Quantity</p>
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

            {/* Total + Buy */}
            <div className="flex items-center justify-between glass-card p-4 mb-6">
              <div>
                <p className="text-white/40 text-xs uppercase tracking-wider">Total Estimated</p>
                <p className="text-3xl font-bold text-white">₹{totalPrice.toLocaleString()}</p>
              </div>
              <button onClick={() => addToCart(product, weight, cleaning, quantity)} className="btn-cyan !py-3 !px-8">
                Buy →
              </button>
            </div>

            {/* Recipe Suggestion */}
            <div className="glass-card overflow-hidden mb-6">
              <div className="relative h-32">
                <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600" alt="Recipe" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 to-transparent" />
                <div className="absolute bottom-3 left-4">
                  <p className="text-cyan-400 text-[0.65rem] font-semibold uppercase tracking-wider">Chef's Suggestion</p>
                  <p className="text-white font-semibold text-sm">Spicy {product.localName} Masala</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Frequently Bought Together */}
        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <h2 className="section-title text-xl md:text-2xl italic mb-8">Frequently Bought Together</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {relatedProducts.map(rp => (
                <Link key={rp.id} to={`/product/${rp.id}`} className="glass-card-hover overflow-hidden group">
                  <div className="h-36 overflow-hidden">
                    <img src={rp.images[0]?.url} alt={rp.englishName} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <span className="text-cyan-400 text-[0.65rem] font-semibold uppercase tracking-wider">{rp.tags[0] || 'Essentials'}</span>
                    <h3 className="text-white text-sm font-semibold mt-1">{rp.englishName}</h3>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-white font-bold">₹{rp.pricePerKg.toLocaleString()}</p>
                      <button
                        onClick={(e) => { e.preventDefault(); addToCart(rp, rp.weights[0], rp.cleaningOptions[0]); }}
                        className="w-8 h-8 rounded-lg bg-cyan-400/15 text-cyan-400 flex items-center justify-center hover:bg-cyan-400/25 transition-all"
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
            <h2 className="section-title text-xl md:text-2xl italic mb-8">Customer Reviews</h2>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={18} className={s <= Math.round(avgRating) ? 'text-yellow-400 fill-yellow-400' : 'text-white/15'} />
                ))}
              </div>
              <span className="text-white font-semibold">{avgRating}</span>
              <span className="text-white/40 text-sm">({productReviews.length} reviews)</span>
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
            <p className="text-white/40 text-xs">Total</p>
            <p className="text-xl font-bold text-white">₹{totalPrice.toLocaleString()}</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center border border-white/15 rounded-xl overflow-hidden">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-2.5 py-2 text-white/60"><Minus size={14} /></button>
              <span className="px-3 py-2 text-white font-semibold text-sm">{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)} className="px-2.5 py-2 text-white/60"><Plus size={14} /></button>
            </div>
            <button onClick={() => addToCart(product, weight, cleaning, quantity)} className="btn-cyan !py-2.5 !px-6 !text-sm">
              <ShoppingCart size={16} />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

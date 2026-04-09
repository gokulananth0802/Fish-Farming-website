import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, ChevronLeft, ChevronRight, MapPin, CheckCircle, XCircle, Clock, Shield, Truck, Award, Leaf, Sparkles } from 'lucide-react';
import { products, categories, serviceablePincodes, settings } from '../data/seedData';
import { useCart } from '../contexts/CartContext';

function HeroBanner() {
  return (
    <section className="relative w-full min-h-[520px] md:min-h-[600px] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <video
          src="/hero-video.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/80 to-navy-950/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent" />
      </div>

      <div className="page-container relative z-10 py-20">
        <div className="max-w-2xl">
          <p className="text-cyan-400 text-xs font-semibold uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
            <Sparkles size={14} /> Premium Selection · Delivery within 15 km
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-[1.1] mb-6">
            Fresh from the{' '}
            <span className="text-gradient-cyan">Ocean</span>,{' '}
            Right to Your Door.
          </h1>
          <div className="flex flex-wrap gap-3 mt-8">
            <a href="#top-selling" className="btn-cyan text-base">
              Order Now
            </a>
            <Link to="/shop" className="btn-outline text-base">
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function DeliveryChecker() {
  const [pincode, setPincode] = useState('');
  const [result, setResult] = useState(null);

  const checkDelivery = (e) => {
    e.preventDefault();
    const found = serviceablePincodes.find(s => s.pincode === pincode.trim());
    setResult(found ? { available: true, area: found.areaName } : { available: false });
  };

  return (
    <form onSubmit={checkDelivery} className="flex items-center gap-2 mt-8 max-w-lg">
      <div className="flex items-center flex-1 glass-input !p-0 !rounded-2xl overflow-hidden">
        <MapPin size={18} className="text-white/40 ml-4 shrink-0" />
        <input
          type="text"
          placeholder="Enter a pincode for availability"
          value={pincode}
          onChange={(e) => { setPincode(e.target.value); setResult(null); }}
          className="bg-transparent text-white/90 text-sm px-3 py-3.5 flex-1 outline-none placeholder:text-white/35"
        />
      </div>
      <button type="submit" className="btn-cyan !py-3.5 !px-6 shrink-0">
        Check
      </button>
    </form>
  );
}

function DeliveryResult({ result }) {
  if (!result) return null;
  return (
    <div className={`flex items-center gap-2 mt-3 text-sm font-medium ${result.available ? 'text-green-400' : 'text-red-400'}`}>
      {result.available ? <CheckCircle size={16} /> : <XCircle size={16} />}
      {result.available ? `✓ We deliver to ${result.area}!` : 'Not available in this area yet.'}
    </div>
  );
}

function parseAmPm(timeStr) {
  const [time, period] = timeStr.split(' ');
  let [h, m] = time.split(':').map(Number);
  if (period === 'PM' && h !== 12) h += 12;
  if (period === 'AM' && h === 12) h = 0;
  return h * 60 + m;
}

function StoreStatusBadge() {
  const now = new Date();
  const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const today = dayNames[now.getDay()];
  const hours = settings.storeHours[today];
  
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const openMinutes = parseAmPm(hours.open);
  const closeMinutes = parseAmPm(hours.close);
  
  const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;

  return (
    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold ${
      isOpen
        ? 'bg-green-500/15 text-green-400 border border-green-500/20'
        : 'bg-red-500/15 text-red-400 border border-red-500/20'
    }`}>
      <span className={`w-2 h-2 rounded-full ${isOpen ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`} />
      {isOpen ? `Open Now · Closes at ${hours.close}` : `Closed · Opens ${hours.open}`}
    </div>
  );
}

function TrustBadges() {
  const badges = [
    { icon: <Shield size={18} />, label: '100% Fresh' },
    { icon: <Truck size={18} />, label: 'Same Day Delivery' },
    { icon: <Award size={18} />, label: 'FSSAI Certified' },
    { icon: <Sparkles size={18} />, label: 'Hygiene Assured' },
    { icon: <Leaf size={18} />, label: 'No Preservatives' },
  ];

  return (
    <section className="border-y border-white/5 bg-navy-950/50">
      <div className="page-container py-5">
        <div className="flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
          {badges.map((badge, i) => (
            <div key={i} className="flex items-center gap-2.5 text-white/50 shrink-0">
              <span className="text-cyan-400">{badge.icon}</span>
              <span className="text-xs font-semibold uppercase tracking-wider whitespace-nowrap">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryNavigation() {
  const categoryIcons = {
    freshwater: '🐟', marine: '🐠', shellfish: '🦐', crabs: '🦀', dried: '🐡', exotic: '🦞',
  };

  return (
    <section className="py-16">
      <div className="page-container">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-cyan-400 text-xs font-semibold uppercase tracking-[0.15em] mb-2">Curated Selection</p>
            <h2 className="section-title text-2xl md:text-3xl">Explore Categories</h2>
          </div>
          <Link to="/shop" className="text-cyan-400 text-sm font-semibold hover:underline flex items-center gap-1">
            View All Categories →
          </Link>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {categories.map(cat => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.slug}`}
              className="glass-card-hover p-6 flex flex-col items-center gap-3 text-center group"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl group-hover:bg-cyan-400/10 group-hover:border-cyan-400/20 transition-all">
                {categoryIcons[cat.slug] || '📦'}
              </div>
              <span className="text-sm font-medium text-white/80 group-hover:text-white transition-colors">{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function TopSellingProducts() {
  const scrollRef = useRef(null);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const topProducts = [...products]
    .sort((a, b) => b.unitsSold - a.unitsSold)
    .slice(0, 8);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
    }
  };

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    e.preventDefault();
    addToCart(product, product.weights[product.weights.length > 1 ? 1 : 0], product.cleaningOptions[0]);
  };

  return (
    <section id="top-selling" className="py-16 bg-navy-900/30">
      <div className="page-container">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="section-title text-2xl md:text-3xl italic">Top Selling This Week</h2>
            <p className="section-subtitle">The ocean's finest, preferred by our elite members.</p>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <button onClick={() => scroll(-1)} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-all">
              <ChevronLeft size={18} />
            </button>
            <button onClick={() => scroll(1)} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-all">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
        <div ref={scrollRef} className="flex gap-5 overflow-x-auto no-scrollbar pb-4 -mx-2 px-2">
          {topProducts.map(product => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="glass-card-hover shrink-0 w-[260px] overflow-hidden group cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={product.images[0]?.url}
                  alt={product.englishName}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {product.isSeasonal && (
                  <span className="absolute top-3 left-3 badge-pill !text-[0.7rem]">Seasonal</span>
                )}
              </div>
              {/* Content */}
              <div className="p-4">
                <h3 className="text-white font-semibold text-sm mb-0.5">{product.englishName}</h3>
                <p className="text-white/40 text-xs mb-3">{product.description.substring(0, 60)}...</p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-white/40 text-xs">{product.weights[0]?.label || (product.weights[0]?.weightGrams >= 1000 ? product.weights[0]?.weightGrams/1000 + 'kg' : product.weights[0]?.weightGrams + 'g')}</span>
                    <p className="text-cyan-400 font-bold text-lg">₹{product.pricePerKg.toLocaleString()}</p>
                  </div>
                  <button
                    onClick={(e) => handleAddToCart(e, product)}
                    className="w-10 h-10 rounded-xl bg-white/6 border border-white/10 flex items-center justify-center text-white/60 hover:text-cyan-400 hover:border-cyan-400/30 hover:bg-cyan-400/10 transition-all"
                  >
                    <ShoppingCart size={16} />
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const [deliveryResult, setDeliveryResult] = useState(null);

  const checkDelivery = (pincode) => {
    const found = serviceablePincodes.find(s => s.pincode === pincode.trim());
    setDeliveryResult(found ? { available: true, area: found.areaName } : { available: false });
  };

  return (
    <div>
      {/* Hero */}
      <HeroBanner />

      {/* Delivery Checker + Store Status overlay */}
      <div className="page-container mt-0 md:-mt-8 relative z-10 mb-4">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const pincode = e.target.elements.pincode.value;
              checkDelivery(pincode);
            }}
            className="flex items-center gap-2 flex-1 max-w-lg"
          >
            <div className="flex items-center flex-1 glass-input !p-0 !rounded-2xl overflow-hidden">
              <MapPin size={18} className="text-white/40 ml-4 shrink-0" />
              <input
                name="pincode"
                type="text"
                placeholder="Enter a pincode for availability"
                className="bg-transparent text-white/90 text-sm px-3 py-3.5 flex-1 outline-none placeholder:text-white/35"
              />
            </div>
            <button type="submit" className="btn-cyan !py-3.5 !px-6 shrink-0">
              Check
            </button>
          </form>
          <StoreStatusBadge />
        </div>
        <DeliveryResult result={deliveryResult} />
      </div>

      {/* Trust Badges */}
      <TrustBadges />

      {/* Categories */}
      <CategoryNavigation />

      {/* Top Selling */}
      <TopSellingProducts />
    </div>
  );
}

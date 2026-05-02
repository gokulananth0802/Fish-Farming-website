import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, ChevronLeft, ChevronRight, MapPin, CheckCircle, XCircle, Clock, Shield, Truck, Award, Leaf, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { products, categories, serviceablePincodes, settings } from '../data/seedData';
import { useCart } from '../contexts/CartContext';

function HeroBanner() {
  const { t } = useTranslation();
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
          <p className="text-green-400 text-xs font-semibold uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
            <Sparkles size={14} /> {t('hero.badge')}
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-[1.1] mb-6">
            {t('hero.titleFresh')}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">{t('hero.titleFish')}</span>,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-300">{t('hero.titlePoultry')}</span>,{' '}
            {t('hero.titleMore')}
          </h1>
          <p className="text-white/60 text-base md:text-lg max-w-xl mb-8">
            {t('hero.subtitle')}
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#top-selling" className="btn-cyan text-base">
              {t('hero.cta')}
            </a>
            <Link to="/shop" className="btn-outline text-base">
              {t('hero.browse')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function DeliveryResult({ result }) {
  const { t } = useTranslation();
  if (!result) return null;
  return (
    <div className={`flex items-center gap-2 mt-3 text-sm font-medium ${result.available ? 'text-green-400' : 'text-red-400'}`}>
      {result.available ? <CheckCircle size={16} /> : <XCircle size={16} />}
      {result.available ? t('delivery.available', { area: result.area }) : t('delivery.unavailable')}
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
  const { t } = useTranslation();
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
      {isOpen ? t('delivery.openNow', { time: hours.close }) : t('delivery.closed', { time: hours.open })}
    </div>
  );
}

function TrustBadges() {
  const { t } = useTranslation();
  const badges = [
    { icon: <Shield size={18} />, label: t('trust.farmFresh') },
    { icon: <Truck size={18} />, label: t('trust.sameDay') },
    { icon: <Award size={18} />, label: t('trust.fssai') },
    { icon: <Sparkles size={18} />, label: t('trust.pondGrown') },
    { icon: <Leaf size={18} />, label: t('trust.noPreservatives') },
  ];

  return (
    <section className="border-y border-white/5 bg-navy-950/50">
      <div className="page-container py-5">
        <div className="flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
          {badges.map((badge, i) => (
            <div key={i} className="flex items-center gap-2.5 text-white/50 shrink-0">
              <span className="text-green-400">{badge.icon}</span>
              <span className="text-xs font-semibold uppercase tracking-wider whitespace-nowrap">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryNavigation() {
  const { t } = useTranslation();
  return (
    <section className="py-16">
      <div className="page-container">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-green-400 text-xs font-semibold uppercase tracking-[0.15em] mb-2">{t('sections.whatWeOffer')}</p>
            <h2 className="section-title text-2xl md:text-3xl">{t('sections.shopByCategory')}</h2>
          </div>
          <Link to="/shop" className="text-green-400 text-sm font-semibold hover:underline flex items-center gap-1">
            {t('sections.viewAll')}
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map(cat => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.slug}`}
              className="glass-card-hover p-6 flex flex-col items-center gap-3 text-center group"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-3xl group-hover:bg-green-400/10 group-hover:border-green-400/20 transition-all">
                {cat.icon}
              </div>
              <span className="text-sm font-medium text-white/80 group-hover:text-white transition-colors">{cat.name}</span>
              <span className="text-xs text-white/35">{t('sections.subCategories', { count: cat.subCategories?.length || 0 })}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function TopSellingProducts() {
  const { t } = useTranslation();
  const scrollRef = useRef(null);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const topProducts = [...products]
    .sort((a, b) => b.unitsSold - a.unitsSold)
    .slice(0, 10);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
    }
  };

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    e.preventDefault();
    addToCart(product, product.weights[product.weights.length > 1 ? 1 : 0], product.cleaningOptions?.[0] || null);
  };

  return (
    <section id="top-selling" className="py-16 bg-navy-900/30">
      <div className="page-container">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="section-title text-2xl md:text-3xl italic">{t('sections.topSelling')}</h2>
            <p className="section-subtitle">{t('sections.topSellingSubtitle')}</p>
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
              <div className="relative h-44 overflow-hidden bg-navy-900/50">
                {product.images[0]?.url ? (
                  <img
                    src={product.images[0]?.url}
                    alt={product.englishName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-5xl opacity-50">
                    {categories.find(c => c.id === product.categoryId)?.icon || '📦'}
                  </div>
                )}
                {product.isSeasonal && (
                  <span className="absolute top-3 left-3 badge-pill !text-[0.7rem]">{t('product.seasonal')}</span>
                )}
                {product.bulkEligible && (
                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-[0.65rem] font-bold border border-amber-500/20">
                    {t('product.bulk')}
                  </span>
                )}
              </div>
              {/* Content */}
              <div className="p-4">
                <h3 className="text-white font-semibold text-sm mb-0.5">{product.englishName}</h3>
                <p className="text-white/40 text-xs mb-3">{product.localName} · {product.origin}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-white/40 text-xs">
                      {product.weights[0]?.label || (product.weights[0]?.weightGrams >= 1000 ? product.weights[0]?.weightGrams/1000 + 'kg' : product.weights[0]?.weightGrams + 'g')}
                    </span>
                    <p className="text-green-400 font-bold text-lg">₹{product.weights[0]?.price}</p>
                  </div>
                  <button
                    onClick={(e) => handleAddToCart(e, product)}
                    className="w-10 h-10 rounded-xl bg-white/6 border border-white/10 flex items-center justify-center text-white/60 hover:text-green-400 hover:border-green-400/30 hover:bg-green-400/10 transition-all"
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
  const { t } = useTranslation();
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
      <div className="page-container py-6 relative z-10">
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
                placeholder={t('delivery.pincodePlaceholder')}
                className="bg-transparent text-white/90 text-sm px-3 py-3.5 flex-1 outline-none placeholder:text-white/35"
              />
            </div>
            <button type="submit" className="btn-cyan !py-3.5 !px-6 shrink-0">
              {t('delivery.check')}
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

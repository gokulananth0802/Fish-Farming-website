import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, ChevronLeft, ChevronRight, Clock, Copy, Gift, Award, Mail, Send } from 'lucide-react';
import { banners, products, coupons, loyaltyTiers, settings } from '../data/seedData';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

export default function OffersPage() {
  const { addToCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const [currentBanner, setCurrentBanner] = useState(0);
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => setCurrentBanner(p => (p + 1) % banners.length), 4000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const seasonalPicks = products.filter(p => p.isSeasonal || p.categoryId === 'exotic').slice(0, 4);
  const referralCode = user?.referralCode || 'AQUA_SIGNUP';

  return (
    <div className="py-8">
      {/* Banner Carousel */}
      <div className="page-container mb-12">
        <div className="relative rounded-2xl overflow-hidden h-48 md:h-64">
          {banners.map((ban, i) => (
            <Link key={ban.id} to={ban.link} className={`absolute inset-0 transition-opacity duration-500 ${i === currentBanner ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
              <img src={ban.imageUrl} alt={ban.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <h2 className="text-white text-xl md:text-2xl font-bold">{ban.title}</h2>
              </div>
            </Link>
          ))}
          <div className="absolute bottom-4 right-4 flex gap-2 z-10">
            <button onClick={() => setCurrentBanner(p => (p - 1 + banners.length) % banners.length)} className="w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center"><ChevronLeft size={16} /></button>
            <button onClick={() => setCurrentBanner(p => (p + 1) % banners.length)} className="w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center"><ChevronRight size={16} /></button>
          </div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {banners.map((_, i) => (
              <button key={i} onClick={() => setCurrentBanner(i)} className={`w-2 h-2 rounded-full transition-all ${i === currentBanner ? 'bg-cyan-400 w-6' : 'bg-white/30'}`} />
            ))}
          </div>
        </div>
      </div>

      <div className="page-container">
        {/* Seasonal Specials */}
        <section className="mb-12">
          <h2 className="section-title text-2xl mb-6">🐟 Seasonal Specials</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {seasonalPicks.map(p => (
              <div key={p.id} className="glass-card-hover overflow-hidden flex">
                <div className="w-32 h-32 shrink-0"><img src={p.images[0]?.url} alt={p.englishName} className="w-full h-full object-cover" /></div>
                <div className="p-4 flex-1">
                  <h3 className="text-white font-semibold text-sm">{p.englishName}</h3>
                  <p className="text-white/40 text-xs mt-1">{p.description.substring(0, 80)}...</p>
                  <div className="flex items-center justify-between mt-3">
                    <p className="text-cyan-400 font-bold text-lg">₹{p.pricePerKg}</p>
                    <button onClick={() => addToCart(p, p.weights[0], p.cleaningOptions[0])} className="btn-cyan !py-2 !px-4 !text-xs"><ShoppingCart size={14} /> Add</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Coupon Codes */}
        <section className="mb-12">
          <h2 className="section-title text-2xl mb-6">🎟️ Available Coupons</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {coupons.map(c => (
              <div key={c.id} className="glass-card p-5 flex items-center justify-between">
                <div>
                  <p className="text-cyan-400 font-bold text-lg">{c.code}</p>
                  <p className="text-white/50 text-xs">{c.description}</p>
                  <p className="text-white/30 text-[0.65rem] mt-1">Min ₹{c.minOrderValue} · Expires {c.expiryDate}</p>
                </div>
                <button onClick={() => { navigator.clipboard.writeText(c.code); setCopied(c.id); setTimeout(() => setCopied(false), 2000); }}
                  className="btn-outline !py-2 !px-4 !text-xs shrink-0">
                  {copied === c.id ? '✓ Copied' : <><Copy size={12} /> Copy</>}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Referral */}
        <section className="mb-12">
          <h2 className="section-title text-2xl mb-6">🔗 Refer & Earn</h2>
          <div className="glass-card p-6">
            <p className="text-white/60 text-sm mb-4">Share your referral code with friends. When they complete their first order, you both earn 100 loyalty points!</p>
            <div className="flex gap-3">
              <div className="glass-input flex-1 flex items-center !py-2"><Gift size={16} className="text-cyan-400 mr-2" /><span className="text-white font-mono font-semibold">{referralCode}</span></div>
              <button onClick={() => { navigator.clipboard.writeText(`https://aquaticpremium.in/?ref=${referralCode}`); setCopied('ref'); setTimeout(() => setCopied(false), 2000); }}
                className="btn-cyan !py-2 !px-4 !text-sm">{copied === 'ref' ? '✓ Copied!' : <><Copy size={14} /> Copy Link</>}</button>
            </div>
          </div>
        </section>

        {/* Loyalty Tiers */}
        <section className="mb-12">
          <h2 className="section-title text-2xl mb-6"><Award size={24} className="inline text-cyan-400" /> Loyalty Tiers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {loyaltyTiers.map(tier => (
              <div key={tier.id} className="glass-card p-5">
                <h3 className="text-white font-bold text-lg mb-1">{tier.tierName}</h3>
                <p className="text-cyan-400 text-sm mb-3">{tier.minPoints} — {tier.maxPoints} points</p>
                <p className="text-white/50 text-xs leading-relaxed">{tier.perks}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Newsletter */}
        <section className="mb-12">
          <div className="glass-card p-8 text-center">
            <Mail size={32} className="text-cyan-400 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">Get Fresh Deals in Your Inbox</h2>
            <p className="text-white/50 text-sm mb-6">Subscribe for exclusive offers, new arrivals, and seasonal catch alerts.</p>
            <form onSubmit={(e) => { e.preventDefault(); setSubscribed(true); setEmail(''); }} className="flex gap-2 max-w-md mx-auto">
              <input type="email" placeholder="Email Address" value={email} onChange={e => setEmail(e.target.value)} className="glass-input flex-1" required />
              <button type="submit" className="btn-cyan !px-6"><Send size={16} /></button>
            </form>
            {subscribed && <p className="text-green-400 text-sm mt-3">✓ Subscribed!</p>}
          </div>
        </section>
      </div>
    </div>
  );
}

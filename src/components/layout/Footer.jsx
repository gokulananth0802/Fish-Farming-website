import { Link } from 'react-router-dom';
import { Send } from 'lucide-react';
import { settings } from '../../data/seedData';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-navy-950/80 mt-20">
      <div className="page-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="text-xl font-bold text-gradient-cyan">
              Aquatic Premium
            </Link>
            <p className="mt-4 text-white/40 text-sm leading-relaxed">
              Redefining the standard of fresh products. From the deep blue to your
              dining table, we ensure traceability and luxury in every bite.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href={settings.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-cyan-400 hover:border-cyan-400/30 transition-all"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5"/></svg>
              </a>
              <a
                href={settings.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-cyan-400 hover:border-cyan-400/30 transition-all"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-sm font-semibold text-cyan-400 uppercase tracking-wider mb-5">Explore</h4>
            <div className="space-y-3">
              <Link to="/about" className="block text-sm text-white/45 hover:text-white transition-colors">Traceability</Link>
              <Link to="/about" className="block text-sm text-white/45 hover:text-white transition-colors">Our Fishermen</Link>
              <Link to="/about" className="block text-sm text-white/45 hover:text-white transition-colors">Deep Sea Sourcing</Link>
              <Link to="/wholesale" className="block text-sm text-white/45 hover:text-white transition-colors">Bulk Orders</Link>
              <Link to="/shop" className="block text-sm text-white/45 hover:text-white transition-colors">Marketplace</Link>
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-semibold text-cyan-400 uppercase tracking-wider mb-5">Support</h4>
            <div className="space-y-3">
              <Link to="/store" className="block text-sm text-white/45 hover:text-white transition-colors">Shipping</Link>
              <Link to="/faq" className="block text-sm text-white/45 hover:text-white transition-colors">Returns</Link>
              <Link to="/contact" className="block text-sm text-white/45 hover:text-white transition-colors">Terms</Link>
              <Link to="/wholesale" className="block text-sm text-white/45 hover:text-white transition-colors">Wholesale</Link>
              <Link to="/contact" className="block text-sm text-white/45 hover:text-white transition-colors">Contact Us</Link>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-semibold text-cyan-400 uppercase tracking-wider mb-5">Join the Deep</h4>
            <p className="text-sm text-white/40 mb-4">Subscribe for exclusive catch alerts and recipes.</p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="glass-input flex-1 text-sm py-2.5 px-4"
                required
              />
              <button
                type="submit"
                className="btn-cyan !px-4 !py-2.5 !rounded-xl shrink-0"
              >
                <Send size={16} />
              </button>
            </form>
            {subscribed && (
              <p className="text-green-400 text-xs mt-2">✓ Subscribed successfully!</p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="page-container py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            © {currentYear} Aquatic Premium Editorial. Ethically Sourced. {settings.fssaiLicense}
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-xs text-white/30 hover:text-white/60 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-xs text-white/30 hover:text-white/60 transition-colors">Terms</Link>
            <Link to="/refund" className="text-xs text-white/30 hover:text-white/60 transition-colors">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

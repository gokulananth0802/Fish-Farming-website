import { Link } from 'react-router-dom';
import { Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { settings } from '../../data/seedData';
import { useState } from 'react';

export default function Footer() {
  const { t } = useTranslation();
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
            <Link to="/" className="text-xl font-bold">
              <span className="text-green-400">SSRJ</span>
              <span className="text-white/90"> Farms</span>
            </Link>
            <p className="mt-4 text-white/40 text-sm leading-relaxed">
              {t('footer.description')}
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href={settings.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-green-400 hover:border-green-400/30 transition-all"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5"/></svg>
              </a>
              <a
                href={settings.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-green-400 hover:border-green-400/30 transition-all"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-sm font-semibold text-green-400 uppercase tracking-wider mb-5">{t('footer.shop')}</h4>
            <div className="space-y-3">
              <Link to="/shop?category=fish" className="block text-sm text-white/45 hover:text-white transition-colors">{t('footer.pondFish')}</Link>
              <Link to="/shop?category=poultry" className="block text-sm text-white/45 hover:text-white transition-colors">{t('footer.poultryMeat')}</Link>
              <Link to="/shop?category=vegetables" className="block text-sm text-white/45 hover:text-white transition-colors">{t('footer.freshVegetables')}</Link>
              <Link to="/shop?category=fruits" className="block text-sm text-white/45 hover:text-white transition-colors">{t('footer.freshFruits')}</Link>
              <Link to="/wholesale" className="block text-sm text-white/45 hover:text-white transition-colors">{t('footer.bulkOrders')}</Link>
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-semibold text-green-400 uppercase tracking-wider mb-5">{t('footer.support')}</h4>
            <div className="space-y-3">
              <Link to="/about" className="block text-sm text-white/45 hover:text-white transition-colors">{t('footer.aboutFarm')}</Link>
              <Link to="/store" className="block text-sm text-white/45 hover:text-white transition-colors">{t('footer.storeDelivery')}</Link>
              <Link to="/faq" className="block text-sm text-white/45 hover:text-white transition-colors">{t('footer.faqs')}</Link>
              <Link to="/contact" className="block text-sm text-white/45 hover:text-white transition-colors">{t('footer.contactUs')}</Link>
              <Link to="/reviews" className="block text-sm text-white/45 hover:text-white transition-colors">{t('footer.customerReviews')}</Link>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-semibold text-green-400 uppercase tracking-wider mb-5">{t('footer.stayFresh')}</h4>
            <p className="text-sm text-white/40 mb-4">{t('footer.newsletterText')}</p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                placeholder={t('footer.emailPlaceholder')}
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
              <p className="text-green-400 text-xs mt-2">{t('footer.subscribed')}</p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="page-container py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            {t('footer.copyright', { year: currentYear, license: settings.fssaiLicense })}
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-xs text-white/30 hover:text-white/60 transition-colors">{t('footer.privacy')}</Link>
            <Link to="/terms" className="text-xs text-white/30 hover:text-white/60 transition-colors">{t('footer.terms')}</Link>
            <Link to="/refund" className="text-xs text-white/30 hover:text-white/60 transition-colors">{t('footer.refund')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

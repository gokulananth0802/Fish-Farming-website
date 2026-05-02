import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import LanguageSwitcher from '../LanguageSwitcher/LanguageSwitcher';

export default function Navbar() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { cartCount } = useCart();
  const { isAuthenticated, isBusiness, isBusinessVerified } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const navLinks = [
    { label: t('nav.shop'), path: '/shop' },
    ...(isBusinessVerified ? [
      { label: t('nav.dashboard'), path: '/business-dashboard' },
      { label: t('nav.templates'), path: '/templates' },
    ] : [
      { label: t('nav.bulkOrders'), path: '/wholesale' },
    ]),
    { label: t('nav.about'), path: '/about' },
    { label: t('nav.blog'), path: '/blog' },
  ];

  const categoryTabs = [
    { label: t('nav.fish'), path: '/shop?category=fish' },
    { label: t('nav.poultryMeat'), path: '/shop?category=poultry' },
    { label: t('nav.vegetables'), path: '/shop?category=vegetables' },
    { label: t('nav.fruits'), path: '/shop?category=fruits' },
  ];

  const isActive = (path) => location.pathname === path || location.pathname + location.search === path;

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setMobileOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-navy-950/90 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20'
        : 'bg-navy-950/70 backdrop-blur-md'
    }`}>
      <div className="page-container">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="text-lg md:text-xl font-bold tracking-tight">
              <span className="text-green-400">SSRJ</span>
              <span className="text-white/90"> Farms</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive(link.path)
                    ? 'text-green-400 bg-green-400/8'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="relative">
              <div className="flex items-center bg-white/6 border border-white/8 rounded-2xl overflow-hidden hover:border-white/15 transition-colors focus-within:border-green-400/40">
                <Search size={16} className="ml-4 text-white/40" />
                <input
                  type="text"
                  placeholder={t('nav.searchPlaceholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent text-white/90 text-sm px-3 py-2.5 w-44 focus:w-56 transition-all outline-none placeholder:text-white/30"
                />
              </div>
            </form>

            {/* Language Switcher */}
            <LanguageSwitcher />

            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2.5 rounded-xl text-white/70 hover:text-white hover:bg-white/5 transition-all"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-green-400 text-navy-950 text-xs font-bold flex items-center justify-center">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>

            {/* User */}
            <Link
              to={isAuthenticated ? '/profile' : '/login'}
              className="p-2.5 rounded-xl text-white/70 hover:text-white hover:bg-white/5 transition-all"
            >
              <User size={20} />
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-2">
            <Link to="/cart" className="relative p-2 text-white/70">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-green-400 text-navy-950 text-xs font-bold flex items-center justify-center">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>
            <Link to={isAuthenticated ? '/profile' : '/login'} className="p-2 text-white/70">
              <User size={20} />
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-white/70"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Desktop Category Tabs */}
        <div className="hidden md:flex items-center gap-1 pb-2 -mt-1 overflow-x-auto">
          {categoryTabs.map(tab => (
            <Link
              key={tab.path}
              to={tab.path}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 whitespace-nowrap ${
                isActive(tab.path)
                  ? 'text-green-400 bg-green-400/10'
                  : 'text-white/50 hover:text-white/80 hover:bg-white/5'
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 ${
        mobileOpen ? 'max-h-[80vh] opacity-100 overflow-y-auto' : 'max-h-0 opacity-0 overflow-hidden'
      }`}>
        <div className="bg-navy-950/95 backdrop-blur-xl border-t border-white/5 px-6 py-4 space-y-1">
          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="mb-3">
            <div className="flex items-center bg-white/6 border border-white/10 rounded-2xl overflow-hidden">
              <Search size={16} className="ml-4 text-white/40" />
              <input
                type="text"
                placeholder={t('nav.searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-white/90 text-sm px-3 py-3 flex-1 outline-none placeholder:text-white/30"
              />
            </div>
          </form>

          {/* Category Tabs - Mobile */}
          <div className="flex flex-wrap gap-2 mb-3 pb-3 border-b border-white/5">
            {categoryTabs.map(tab => (
              <Link
                key={tab.path}
                to={tab.path}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-white/60 bg-white/5 hover:text-green-400 hover:bg-green-400/10 transition-all"
              >
                {tab.label}
              </Link>
            ))}
          </div>

          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                isActive(link.path)
                  ? 'text-green-400 bg-green-400/8'
                  : 'text-white/70 hover:text-white hover:bg-white/5'
              }`}
            >
              {link.label}
            </Link>
          ))}

          {/* Language Switcher - Mobile */}
          <div className="pt-3 mt-2 border-t border-white/5">
            <LanguageSwitcher variant="inline" />
          </div>
        </div>
      </div>
    </nav>
  );
}

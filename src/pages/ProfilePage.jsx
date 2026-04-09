import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { sampleOrders, loyaltyTiers, products } from '../data/seedData';
import { User, Package, Heart, Award, MapPin, Settings, LogOut, ShoppingCart, ChevronRight, Edit2, Trash2, Clock, Star } from 'lucide-react';

export default function ProfilePage() {
  const { user, isAuthenticated, logout, updateProfile } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');

  if (!isAuthenticated) {
    return (
      <div className="page-container py-20 text-center">
        <User size={64} className="text-white/15 mx-auto mb-6" />
        <h1 className="text-2xl font-bold text-white mb-2">Login Required</h1>
        <p className="text-white/40 mb-6">Please sign in to view your profile.</p>
        <Link to="/login" className="btn-cyan">Sign In</Link>
      </div>
    );
  }

  const currentTier = loyaltyTiers.find(t => user.loyaltyPoints >= t.minPoints && user.loyaltyPoints <= t.maxPoints) || loyaltyTiers[0];
  const nextTier = loyaltyTiers.find(t => t.minPoints > user.loyaltyPoints);
  const tierProgress = nextTier ? ((user.loyaltyPoints - currentTier.minPoints) / (nextTier.minPoints - currentTier.minPoints)) * 100 : 100;

  const tabs = [
    { id: 'orders', label: 'Orders', icon: <Package size={16} /> },
    { id: 'addresses', label: 'Addresses', icon: <MapPin size={16} /> },
    { id: 'wishlist', label: 'Wishlist', icon: <Heart size={16} /> },
    { id: 'loyalty', label: 'Loyalty', icon: <Award size={16} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={16} /> },
  ];

  const handleReorder = (order) => {
    order.items.forEach(item => {
      const product = products.find(p => p.id === item.productId);
      if (product) addToCart(product, product.weights[0], product.cleaningOptions[0], item.quantity);
    });
    navigate('/cart');
  };

  return (
    <div className="page-container py-8">
      {/* Profile Header */}
      <div className="glass-card p-6 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-cyan-400/15 border border-cyan-400/20 flex items-center justify-center text-cyan-400 text-2xl font-bold">
            {user.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-white">{user.name || 'User'}</h1>
              {user.userType === 'wholesale' && <span className="badge-pill !text-[0.65rem]">Wholesale Buyer</span>}
            </div>
            <p className="text-white/40 text-sm">{user.email} · {user.phone}</p>
          </div>
          <button onClick={() => { logout(); navigate('/'); }} className="btn-outline !py-2 !px-4 !text-sm">
            <LogOut size={14} /> Logout
          </button>
        </div>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Orders', value: sampleOrders.length, icon: <Package size={20} />, link: '#orders' },
          { label: 'Wishlist', value: 3, icon: <Heart size={20} />, link: '#wishlist' },
          { label: 'Loyalty Points', value: user.loyaltyPoints, icon: <Award size={20} />, link: '#loyalty' },
          { label: 'Addresses', value: 2, icon: <MapPin size={20} />, link: '#addresses' },
        ].map((card, i) => (
          <div key={i} className="glass-card-hover p-5 cursor-pointer" onClick={() => setActiveTab(card.link.replace('#', ''))}>
            <div className="text-cyan-400 mb-3">{card.icon}</div>
            <p className="text-2xl font-bold text-white">{card.value}</p>
            <p className="text-white/40 text-xs mt-1">{card.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-white/5 rounded-xl mb-8 overflow-x-auto no-scrollbar">
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${activeTab === tab.id ? 'bg-cyan-400/15 text-cyan-400' : 'text-white/50 hover:text-white/70'}`}>
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <h2 className="text-white font-semibold text-lg mb-4">Order History</h2>
          {sampleOrders.map(order => (
            <div key={order.id} className="glass-card p-5">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-white font-semibold">{order.id}</p>
                  <p className="text-white/40 text-xs">{order.createdAt}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  order.status === 'delivered' ? 'bg-green-500/15 text-green-400' : 'bg-cyan-400/15 text-cyan-400'
                }`}>{order.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</span>
              </div>
              <div className="space-y-1 text-sm text-white/60 mb-3">
                {order.items.map((item, i) => (
                  <p key={i}>{item.productName} ({item.weightLabel}) x{item.quantity}</p>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <p className="text-white font-bold">₹{order.totalAmount.toLocaleString()}</p>
                <div className="flex gap-2">
                  <Link to={`/track/${order.id}`} className="btn-outline !py-1.5 !px-3 !text-xs">Track</Link>
                  <button onClick={() => handleReorder(order)} className="btn-cyan !py-1.5 !px-3 !text-xs">Reorder</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'addresses' && (
        <div className="space-y-4">
          <h2 className="text-white font-semibold text-lg mb-4">Saved Addresses</h2>
          {[
            { id: 1, name: 'Home', address: '42, 2nd Cross Street, Anna Nagar, Chennai - 600040', phone: '+91 98765 43210', isDefault: true },
            { id: 2, name: 'Office', address: '15, IT Park, Siruseri, Chennai - 600119', phone: '+91 98765 43210', isDefault: false },
          ].map(addr => (
            <div key={addr.id} className={`glass-card p-5 border ${addr.isDefault ? 'border-cyan-400/30' : 'border-transparent'}`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-white font-semibold text-sm">{addr.name}</span>
                  {addr.isDefault && <span className="text-cyan-400 text-[0.65rem] font-semibold">Default</span>}
                </div>
                <div className="flex gap-2">
                  <button className="text-white/30 hover:text-cyan-400 transition-colors"><Edit2 size={14} /></button>
                  <button className="text-white/30 hover:text-red-400 transition-colors"><Trash2 size={14} /></button>
                </div>
              </div>
              <p className="text-white/50 text-sm">{addr.address}</p>
              <p className="text-white/40 text-xs mt-1">{addr.phone}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'wishlist' && (
        <div>
          <h2 className="text-white font-semibold text-lg mb-4">Wishlist</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {products.slice(0, 3).map(p => (
              <div key={p.id} className="glass-card-hover overflow-hidden">
                <Link to={`/product/${p.id}`} className="block h-36 overflow-hidden">
                  <img src={p.images[0]?.url} alt={p.englishName} className="w-full h-full object-cover hover:scale-105 transition-transform" />
                </Link>
                <div className="p-4">
                  <h3 className="text-white text-sm font-semibold">{p.englishName}</h3>
                  <p className="text-cyan-400 font-bold mt-1">₹{p.pricePerKg}</p>
                  <div className="flex gap-2 mt-3">
                    <button className="btn-cyan flex-1 !py-2 !text-xs" onClick={() => addToCart(p, p.weights[0], p.cleaningOptions[0])}>
                      <ShoppingCart size={12} /> Add
                    </button>
                    <button className="btn-outline !py-2 !px-3 !text-xs"><Trash2 size={12} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'loyalty' && (
        <div>
          <h2 className="text-white font-semibold text-lg mb-4">Loyalty Program</h2>
          <div className="glass-card p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-white/40 text-xs uppercase tracking-wider">Current Tier</p>
                <p className="text-2xl font-bold text-cyan-400">{currentTier.tierName}</p>
              </div>
              <div className="text-right">
                <p className="text-white/40 text-xs">Points Balance</p>
                <p className="text-2xl font-bold text-white">{user.loyaltyPoints}</p>
              </div>
            </div>
            {nextTier && (
              <>
                <div className="w-full h-2 bg-white/8 rounded-full overflow-hidden mb-2">
                  <div className="h-full bg-gradient-to-r from-cyan-400 to-cyan-500 rounded-full transition-all" style={{ width: `${Math.min(tierProgress, 100)}%` }} />
                </div>
                <p className="text-white/40 text-xs">{nextTier.minPoints - user.loyaltyPoints} points to {nextTier.tierName}</p>
              </>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {loyaltyTiers.map(tier => (
              <div key={tier.id} className={`glass-card p-5 ${tier.id === currentTier.id ? 'border border-cyan-400/30' : ''}`}>
                <h3 className="text-white font-semibold mb-1">{tier.tierName}</h3>
                <p className="text-white/40 text-xs mb-3">{tier.minPoints} - {tier.maxPoints} pts</p>
                <p className="text-white/50 text-xs leading-relaxed">{tier.perks}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div>
          <h2 className="text-white font-semibold text-lg mb-4">Preferences</h2>
          <div className="glass-card p-6 space-y-4">
            <div>
              <label className="text-white/50 text-xs font-semibold uppercase tracking-wider block mb-2">Default Cleaning Preference</label>
              <select className="glass-input w-full md:w-64 appearance-none">
                <option className="bg-navy-900">Cleaned</option>
                <option className="bg-navy-900">Curry-cut</option>
                <option className="bg-navy-900">Fillet</option>
                <option className="bg-navy-900">Whole</option>
              </select>
            </div>
            <div>
              <label className="text-white/50 text-xs font-semibold uppercase tracking-wider block mb-2">Preferred Delivery Slot</label>
              <select className="glass-input w-full md:w-64 appearance-none">
                <option className="bg-navy-900">Morning (7-10 AM)</option>
                <option className="bg-navy-900">Afternoon (12-3 PM)</option>
                <option className="bg-navy-900">Evening (5-8 PM)</option>
              </select>
            </div>
            <button className="btn-cyan !py-2.5 !px-6">Save Preferences</button>
          </div>
        </div>
      )}
    </div>
  );
}

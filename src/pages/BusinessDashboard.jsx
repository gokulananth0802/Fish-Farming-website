import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useBulk } from '../contexts/BulkContext';
import { useCart } from '../contexts/CartContext';
import {
  LayoutDashboard, ShoppingCart, FileText, Package, BarChart3, LogOut,
  Phone, MessageCircle, Plus, ChevronRight, Calendar, TrendingUp,
  Award, Clock, Download, ArrowRight, User, Home
} from 'lucide-react';

// Simulated order data
const MOCK_ORDERS = [
  { id: 'ORD-2401', date: '2026-04-14', items: 'Catla Fish (25kg), Chicken (10kg)', total: 12400, status: 'Delivered' },
  { id: 'ORD-2398', date: '2026-04-10', items: 'Tomato (50kg), Onion (50kg), Potato (30kg)', total: 5200, status: 'Delivered' },
  { id: 'ORD-2395', date: '2026-04-07', items: 'Rohu Fish (15kg), Prawns (5kg)', total: 8900, status: 'Delivered' },
  { id: 'ORD-2390', date: '2026-04-03', items: 'Mixed Vegetables (80kg)', total: 4800, status: 'Delivered' },
];

function Sidebar({ activeSection, setActiveSection, onLogout, businessName }) {
  const navItems = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders', label: 'Order History', icon: FileText },
    { id: 'templates', label: 'Templates', icon: Package },
    { id: 'stats', label: 'Analytics', icon: BarChart3 },
  ];

  return (
    <aside className="w-64 bg-navy-950/80 border-r border-white/5 min-h-screen p-4 flex flex-col shrink-0 hidden lg:flex">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 mb-8 px-2">
        <div className="w-8 h-8 rounded-lg bg-green-400/15 flex items-center justify-center">
          <span className="text-green-400 text-sm font-bold">S</span>
        </div>
        <span className="text-white font-bold text-sm">SSRJ Farms</span>
        <span className="text-white/30 text-[0.6rem] px-1.5 py-0.5 rounded-full bg-white/5 ml-auto">B2B</span>
      </Link>

      {/* Business Name */}
      <div className="px-2 mb-6">
        <p className="text-white/30 text-[0.6rem] uppercase tracking-wider">Business</p>
        <p className="text-white text-sm font-semibold truncate">{businessName || 'My Business'}</p>
      </div>

      {/* Nav */}
      <nav className="space-y-1 flex-1">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
              activeSection === item.id
                ? 'bg-green-400/10 text-green-400 font-semibold'
                : 'text-white/50 hover:text-white hover:bg-white/5'
            }`}
          >
            <item.icon size={16} />
            {item.label}
          </button>
        ))}
      </nav>

      {/* Actions */}
      <div className="space-y-2 mt-4 pt-4 border-t border-white/8">
        <Link to="/" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/50 hover:text-white hover:bg-white/5 transition-all">
          <Home size={16} /> Back to Store
        </Link>
        <button onClick={onLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-400/60 hover:text-red-400 hover:bg-red-400/5 transition-all">
          <LogOut size={16} /> Logout
        </button>
      </div>
    </aside>
  );
}

export default function BusinessDashboard() {
  const { user, logout, isBusinessVerified, isBusinessPending } = useAuth();
  const { orderTemplates, markTemplateUsed } = useBulk();
  const { setCartItems } = useCart();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('overview');
  const [dateFilter, setDateFilter] = useState('all');

  if (!user || user.userType !== 'business') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="glass-card p-8 text-center max-w-md">
          <User size={48} className="text-white/20 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Business Account Required</h2>
          <p className="text-white/40 text-sm mb-6">Register a business account to access the dashboard.</p>
          <Link to="/login" className="btn-cyan">Register as Business</Link>
        </div>
      </div>
    );
  }

  if (isBusinessPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="glass-card p-8 text-center max-w-md">
          <Clock size={48} className="text-amber-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Verification Pending</h2>
          <p className="text-white/40 text-sm mb-2">Your business account is being verified by our team.</p>
          <p className="text-amber-400 text-xs font-medium">Expected approval time: within 24 hours</p>
          <div className="mt-6">
            <Link to="/" className="btn-outline">Back to Store</Link>
          </div>
        </div>
      </div>
    );
  }

  const handleReorder = (template) => {
    markTemplateUsed(template.id);
    // Load items into cart
    const cartItems = template.items.map(item => ({
      cartKey: `${item.productId}-reorder-${Date.now()}`,
      productId: item.productId,
      productName: item.productName,
      localName: '',
      image: '',
      weightOption: { weightGrams: 1000, price: item.unitPrice },
      weightLabel: item.weightLabel,
      cleaningOption: null,
      cleaningName: 'Whole',
      surcharge: 0,
      unitPrice: item.unitPrice,
      quantity: item.quantity,
      isBulkItem: item.isBulkItem || false,
      weightKg: 1,
    }));
    setCartItems(cartItems);
    navigate('/cart');
  };

  const handleLogout = () => { logout(); navigate('/'); };

  // Stats
  const totalOrders = MOCK_ORDERS.length;
  const totalSpend = MOCK_ORDERS.reduce((s, o) => s + o.total, 0);

  return (
    <div className="flex min-h-screen bg-navy-950">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} onLogout={handleLogout} businessName={user.businessName} />

      {/* Mobile Top Bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-navy-950/95 backdrop-blur-xl border-b border-white/8 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-green-400/15 flex items-center justify-center">
              <span className="text-green-400 text-xs font-bold">S</span>
            </div>
            <span className="text-white font-semibold text-sm">{user.businessName}</span>
          </div>
          <div className="flex gap-1">
            {['overview', 'orders', 'templates'].map(s => (
              <button key={s} onClick={() => setActiveSection(s)} className={`px-2.5 py-1.5 rounded-lg text-[0.65rem] font-medium ${activeSection === s ? 'bg-green-400/15 text-green-400' : 'text-white/40'}`}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-8 overflow-auto pt-16 lg:pt-8">
        {/* Overview */}
        {activeSection === 'overview' && (
          <div className="space-y-6 max-w-5xl">
            {/* Welcome Banner */}
            <div className="glass-card p-6 bg-gradient-to-r from-green-400/8 to-emerald-400/5 border-green-400/15">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-white mb-1">Welcome, {user.businessName}!</h1>
                  <p className="text-white/40 text-sm">Your account manager: <strong className="text-white/60">Rajesh Kumar</strong> · +91 98765 43210</p>
                </div>
                <Link to="/shop?bulk=1" className="btn-cyan !py-3 !px-6 shrink-0">
                  <Plus size={16} /> Place New Bulk Order
                </Link>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Orders This Month', value: totalOrders, icon: Package, color: 'text-green-400' },
                { label: 'Spend This Month', value: `₹${totalSpend.toLocaleString()}`, icon: TrendingUp, color: 'text-cyan-400' },
                { label: 'Loyalty Points', value: user.loyaltyPoints || 250, icon: Award, color: 'text-amber-400' },
                { label: 'Templates', value: orderTemplates.length, icon: FileText, color: 'text-purple-400' },
              ].map((stat, i) => (
                <div key={i} className="glass-card p-4">
                  <stat.icon size={18} className={`${stat.color} mb-2`} />
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-white/40 text-xs">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Quick Reorder */}
            {orderTemplates.length > 0 && (
              <div>
                <h2 className="text-white font-semibold mb-4 flex items-center gap-2"><Package size={16} className="text-green-400" /> Quick Reorder</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {orderTemplates.slice(0, 3).map(tpl => (
                    <div key={tpl.id} className="glass-card p-4">
                      <h3 className="text-white font-semibold text-sm mb-2">{tpl.name}</h3>
                      <p className="text-white/40 text-xs mb-1">{tpl.items?.length || 0} items</p>
                      <p className="text-white/30 text-[0.6rem] mb-3">
                        {tpl.lastUsedAt ? `Last used: ${new Date(tpl.lastUsedAt).toLocaleDateString()}` : 'Never used'}
                      </p>
                      <p className="text-green-400 font-bold text-lg mb-3">₹{(tpl.estimatedTotal || 0).toLocaleString()}</p>
                      <button onClick={() => handleReorder(tpl)} className="btn-cyan w-full !py-2 !text-xs">
                        <ShoppingCart size={14} /> Reorder Now
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recent Orders */}
            <div>
              <h2 className="text-white font-semibold mb-4 flex items-center gap-2"><Clock size={16} className="text-green-400" /> Recent Orders</h2>
              <div className="space-y-3">
                {MOCK_ORDERS.slice(0, 3).map(order => (
                  <div key={order.id} className="glass-card p-4 flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-white font-semibold text-sm">{order.id}</span>
                        <span className="px-2 py-0.5 rounded-full bg-green-400/15 text-green-400 text-[0.6rem] font-bold">{order.status}</span>
                      </div>
                      <p className="text-white/40 text-xs">{order.items}</p>
                      <p className="text-white/30 text-[0.6rem]">{order.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-bold">₹{order.total.toLocaleString()}</p>
                      <button className="text-white/30 hover:text-green-400 text-xs mt-1 flex items-center gap-1 ml-auto">
                        <Download size={10} /> Invoice
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Account Manager Card */}
            <div className="glass-card p-5 max-w-sm">
              <h3 className="text-white font-semibold text-sm mb-3">Your Account Manager</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-green-400/15 flex items-center justify-center">
                  <User size={18} className="text-green-400" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Rajesh Kumar</p>
                  <p className="text-white/40 text-xs">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex gap-2">
                <a href="tel:+919876543210" className="btn-outline flex-1 !py-2 !text-xs"><Phone size={12} /> Call</a>
                <a href="https://wa.me/919876543210" target="_blank" className="btn-cyan flex-1 !py-2 !text-xs"><MessageCircle size={12} /> WhatsApp</a>
              </div>
            </div>
          </div>
        )}

        {/* Orders History */}
        {activeSection === 'orders' && (
          <div className="max-w-5xl">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-xl font-bold text-white">Order History</h1>
              <select value={dateFilter} onChange={e => setDateFilter(e.target.value)} className="glass-input !py-2 !px-3 !rounded-xl text-sm">
                <option value="all">All Time</option>
                <option value="month">This Month</option>
                <option value="week">This Week</option>
              </select>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left text-white/40 text-xs font-medium px-4 py-3">Order ID</th>
                    <th className="text-left text-white/40 text-xs font-medium px-4 py-3">Date</th>
                    <th className="text-left text-white/40 text-xs font-medium px-4 py-3">Items</th>
                    <th className="text-right text-white/40 text-xs font-medium px-4 py-3">Total</th>
                    <th className="text-center text-white/40 text-xs font-medium px-4 py-3">Status</th>
                    <th className="text-right text-white/40 text-xs font-medium px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {MOCK_ORDERS.map(order => (
                    <tr key={order.id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                      <td className="px-4 py-3 text-white font-semibold">{order.id}</td>
                      <td className="px-4 py-3 text-white/60">{order.date}</td>
                      <td className="px-4 py-3 text-white/50 max-w-[200px] truncate">{order.items}</td>
                      <td className="px-4 py-3 text-white font-semibold text-right">₹{order.total.toLocaleString()}</td>
                      <td className="px-4 py-3 text-center">
                        <span className="px-2 py-0.5 rounded-full bg-green-400/15 text-green-400 text-[0.6rem] font-bold">{order.status}</span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button className="text-white/30 hover:text-green-400 text-xs flex items-center gap-1 ml-auto"><Download size={12} /> Invoice</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Templates */}
        {activeSection === 'templates' && (
          <div className="max-w-5xl">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-xl font-bold text-white">Order Templates</h1>
              <Link to="/shop?bulk=1" className="btn-cyan !py-2 !px-4 !text-sm"><Plus size={14} /> Create New</Link>
            </div>
            {orderTemplates.length === 0 ? (
              <div className="glass-card p-12 text-center">
                <Package size={48} className="text-white/15 mx-auto mb-4" />
                <h3 className="text-white/60 font-semibold mb-2">No templates yet</h3>
                <p className="text-white/30 text-sm mb-4">Save a bulk order as a template to quickly reorder.</p>
                <Link to="/shop?bulk=1" className="btn-cyan">Place Bulk Order</Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orderTemplates.map(tpl => (
                  <div key={tpl.id} className="glass-card p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-white font-semibold">{tpl.name}</h3>
                        <p className="text-white/30 text-xs">
                          Created {new Date(tpl.createdAt).toLocaleDateString()}
                          {tpl.isRecurring && <span className="ml-2 text-amber-400">🔄 {tpl.recurrenceFrequency}</span>}
                        </p>
                      </div>
                      <p className="text-green-400 font-bold text-lg">₹{(tpl.estimatedTotal || 0).toLocaleString()}</p>
                    </div>
                    <div className="space-y-1 mb-4">
                      {tpl.items?.map((item, i) => (
                        <p key={i} className="text-white/50 text-xs">{item.productName} — {item.weightLabel} × {item.quantity}</p>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleReorder(tpl)} className="btn-cyan !py-2 !px-4 !text-xs"><ShoppingCart size={12} /> Reorder Now</button>
                      <Link to="/templates" className="btn-outline !py-2 !px-4 !text-xs">Edit</Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Stats */}
        {activeSection === 'stats' && (
          <div className="max-w-5xl">
            <h1 className="text-xl font-bold text-white mb-6">Analytics</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-card p-6">
                <h3 className="text-white/60 text-sm mb-4">Monthly Spend Trend</h3>
                <div className="flex items-end gap-2 h-32">
                  {[65, 45, 80, 55, 90, 70].map((h, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div className="w-full bg-green-400/20 rounded-t" style={{ height: `${h}%` }} />
                      <span className="text-white/30 text-[0.55rem]">{['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'][i]}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="glass-card p-6">
                <h3 className="text-white/60 text-sm mb-4">Top Categories</h3>
                <div className="space-y-3">
                  {[
                    { name: 'Fish', pct: 40, color: 'bg-cyan-400' },
                    { name: 'Vegetables', pct: 30, color: 'bg-green-400' },
                    { name: 'Poultry', pct: 20, color: 'bg-amber-400' },
                    { name: 'Fruits', pct: 10, color: 'bg-purple-400' },
                  ].map(cat => (
                    <div key={cat.name}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-white/60">{cat.name}</span>
                        <span className="text-white/40">{cat.pct}%</span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <div className={`h-full ${cat.color} rounded-full`} style={{ width: `${cat.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

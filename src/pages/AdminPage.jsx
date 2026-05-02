import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Package, Users, DollarSign, ShoppingBag, Settings, ChevronDown, Plus, Edit2, Trash2, Eye, Bell, TrendingUp, Clock, Star, AlertTriangle, CheckCircle, XCircle, Truck, Filter, Download } from 'lucide-react';
import { products, sampleOrders, reviews as allReviews, settings } from '../data/seedData';
import { useAuth } from '../contexts/AuthContext';

export default function AdminPage() {
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  // Simple admin check (demo)
  const isAdmin = isAuthenticated && user?.userType === 'admin';

  if (!isAuthenticated) {
    return (
      <div className="page-container py-20 text-center">
        <h1 className="text-2xl font-bold text-white mb-4">Admin Access Required</h1>
        <p className="text-white/40 mb-6">Please sign in with an admin account.</p>
        <Link to="/login" className="btn-cyan">Sign In</Link>
      </div>
    );
  }

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: <BarChart3 size={16} /> },
    { id: 'orders', label: 'Orders', icon: <Package size={16} /> },
    { id: 'products', label: 'Products', icon: <ShoppingBag size={16} /> },
    { id: 'customers', label: 'Customers', icon: <Users size={16} /> },
    { id: 'reviews', label: 'Reviews', icon: <Star size={16} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={16} /> },
  ];

  const pendingReviews = allReviews.filter(r => r.status === 'pending');
  const todayOrders = sampleOrders.filter(o => o.status !== 'delivered').length;
  const totalRevenue = sampleOrders.reduce((s, o) => s + o.totalAmount, 0);

  return (
    <div className="py-8">
      <div className="page-container">
        <div className="flex items-center gap-4 mb-8">
          <h1 className="section-title text-2xl md:text-3xl">Admin Panel</h1>
          <span className="badge-pill !text-[0.65rem]">Demo Mode</span>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-white/5 rounded-xl mb-8 overflow-x-auto no-scrollbar">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${activeTab === tab.id ? 'bg-green-400/15 text-green-400' : 'text-white/50 hover:text-white/70'}`}>
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div>
            {/* Stat Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { label: "Today's Revenue", value: `₹${totalRevenue.toLocaleString()}`, icon: <DollarSign size={20} />, trend: '+12%', color: 'text-green-400' },
                { label: 'Active Orders', value: todayOrders, icon: <Package size={20} />, trend: `${todayOrders} pending`, color: 'text-green-400' },
                { label: 'Total Products', value: products.length, icon: <ShoppingBag size={20} />, trend: 'In catalog', color: 'text-white/40' },
                { label: 'Pending Reviews', value: pendingReviews.length, icon: <Star size={20} />, trend: 'Needs action', color: 'text-amber-400' },
              ].map((stat, i) => (
                <div key={i} className="glass-card p-5">
                  <div className="text-green-400 mb-3">{stat.icon}</div>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-white/40 text-xs mt-1">{stat.label}</p>
                  <p className={`text-xs mt-1 ${stat.color}`}>{stat.trend}</p>
                </div>
              ))}
            </div>

            {/* Recent Orders */}
            <div className="glass-card p-6 mb-6">
              <h3 className="text-white font-semibold mb-4">Recent Orders</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-white/40 text-xs uppercase tracking-wider border-b border-white/8">
                      <th className="text-left py-3 pr-4">Order ID</th>
                      <th className="text-left py-3 pr-4">Customer</th>
                      <th className="text-left py-3 pr-4">Items</th>
                      <th className="text-left py-3 pr-4">Total</th>
                      <th className="text-left py-3 pr-4">Status</th>
                      <th className="text-left py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sampleOrders.map(order => (
                      <tr key={order.id} className="border-b border-white/5">
                        <td className="py-3 pr-4 text-green-400 font-mono text-xs">{order.id}</td>
                        <td className="py-3 pr-4 text-white/70">{order.customerName}</td>
                        <td className="py-3 pr-4 text-white/50">{order.items.length} items</td>
                        <td className="py-3 pr-4 text-white font-semibold">₹{order.totalAmount}</td>
                        <td className="py-3 pr-4">
                          <span className={`px-2 py-1 rounded-md text-xs font-semibold ${
                            order.status === 'delivered' ? 'bg-green-500/15 text-green-400' :
                            order.status === 'out-for-delivery' ? 'bg-blue-500/15 text-blue-400' :
                            'bg-amber-500/15 text-amber-400'
                          }`}>{order.status.replace(/-/g, ' ')}</span>
                        </td>
                        <td className="py-3">
                          <button className="text-white/30 hover:text-green-400 transition-colors"><Eye size={14} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Add Product', icon: <Plus size={18} /> },
                { label: 'Send Notifications', icon: <Bell size={18} /> },
                { label: 'Adjust Delivery Slots', icon: <Clock size={18} /> },
                { label: 'Export Report', icon: <Download size={18} /> },
              ].map((action, i) => (
                <button key={i} className="glass-card-hover p-4 flex items-center gap-3 text-left">
                  <span className="text-green-400">{action.icon}</span>
                  <span className="text-white/70 text-sm">{action.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ORDERS */}
        {activeTab === 'orders' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white font-semibold text-lg">All Orders</h2>
              <div className="flex gap-2">
                <button className="btn-outline !py-2 !px-3 !text-xs"><Filter size={12} /> Filter</button>
                <button className="btn-outline !py-2 !px-3 !text-xs"><Download size={12} /> Export CSV</button>
              </div>
            </div>
            <div className="space-y-3">
              {sampleOrders.map(order => (
                <div key={order.id} className="glass-card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="text-green-400 font-mono text-sm">{order.id}</p>
                      <p className="text-white/40 text-xs">{order.createdAt}</p>
                    </div>
                    <div className="hidden md:block">
                      <p className="text-white/70 text-sm">{order.customerName}</p>
                      <p className="text-white/40 text-xs">{order.items.length} items</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="text-white font-bold">₹{order.totalAmount}</p>
                    <select className="glass-input !py-1.5 !px-2 !text-xs !rounded-lg appearance-none" defaultValue={order.status}>
                      <option className="bg-navy-900" value="order-placed">Order Placed</option>
                      <option className="bg-navy-900" value="being-prepared">Being Prepared</option>
                      <option className="bg-navy-900" value="out-for-delivery">Out for Delivery</option>
                      <option className="bg-navy-900" value="delivered">Delivered</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PRODUCTS */}
        {activeTab === 'products' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white font-semibold text-lg">Products ({products.length})</h2>
              <button className="btn-cyan !py-2 !px-4 !text-sm"><Plus size={14} /> Add Product</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-white/40 text-xs uppercase tracking-wider border-b border-white/8">
                    <th className="text-left py-3 pr-4">Image</th>
                    <th className="text-left py-3 pr-4">Name</th>
                    <th className="text-left py-3 pr-4">Price</th>
                    <th className="text-left py-3 pr-4">Stock</th>
                    <th className="text-left py-3 pr-4">Category</th>
                    <th className="text-left py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p.id} className="border-b border-white/5">
                      <td className="py-3 pr-4"><div className="w-10 h-10 rounded-lg overflow-hidden"><img src={p.images[0]?.url} alt="" className="w-full h-full object-cover" /></div></td>
                      <td className="py-3 pr-4"><p className="text-white/80">{p.englishName}</p><p className="text-white/30 text-xs">{p.localName}</p></td>
                      <td className="py-3 pr-4 text-white font-semibold">₹{p.weights?.[0]?.price || 'N/A'}</td>
                      <td className="py-3 pr-4">
                        <span className={`stock-badge ${p.stockStatus === 'in-stock' ? 'in-stock' : p.stockStatus === 'limited' ? 'limited' : 'out-of-stock'}`}>
                          <span className={`stock-dot ${p.stockStatus === 'in-stock' ? 'in-stock' : p.stockStatus === 'limited' ? 'limited' : 'out-of-stock'}`} />
                          {p.stockStatus.replace('-', ' ')}
                        </span>
                      </td>
                      <td className="py-3 pr-4 text-white/50 capitalize">{p.categoryId}</td>
                      <td className="py-3 flex gap-2">
                        <button className="text-white/30 hover:text-green-400"><Edit2 size={14} /></button>
                        <button className="text-white/30 hover:text-red-400"><Trash2 size={14} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CUSTOMERS */}
        {activeTab === 'customers' && (
          <div>
            <h2 className="text-white font-semibold text-lg mb-6">Customers</h2>
            <div className="space-y-3">
              {[
                { name: 'Priya Sharma', email: 'priya@example.com', orders: 8, type: 'retail', spent: '₹12,400' },
                { name: 'Karthik Raja', email: 'karthik@example.com', orders: 3, type: 'retail', spent: '₹4,800' },
                { name: 'Marina Bay Restaurant', email: 'marina@business.com', orders: 24, type: 'wholesale', spent: '₹1,45,000' },
              ].map((cust, i) => (
                <div key={i} className="glass-card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-400/15 text-green-400 font-bold flex items-center justify-center">{cust.name[0]}</div>
                    <div>
                      <p className="text-white/80 text-sm font-semibold">{cust.name}</p>
                      <p className="text-white/40 text-xs">{cust.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 text-sm">
                    <span className={`px-2 py-1 rounded-md text-xs ${cust.type === 'wholesale' ? 'bg-purple-500/15 text-purple-400' : 'bg-white/5 text-white/40'}`}>{cust.type}</span>
                    <span className="text-white/50">{cust.orders} orders</span>
                    <span className="text-white font-semibold">{cust.spent}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* REVIEWS */}
        {activeTab === 'reviews' && (
          <div>
            <h2 className="text-white font-semibold text-lg mb-6">Review Moderation</h2>
            <div className="space-y-3">
              {allReviews.map(review => {
                const product = products.find(p => p.id === review.productId);
                return (
                  <div key={review.id} className="glass-card p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="flex gap-0.5">{[1,2,3,4,5].map(s => <Star key={s} size={12} className={s <= review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-white/15'} />)}</div>
                        <span className="text-white/60 text-xs">{review.reviewerName}</span>
                        <span className={`px-2 py-0.5 rounded text-[0.65rem] font-semibold ${review.status === 'approved' ? 'bg-green-500/15 text-green-400' : 'bg-amber-500/15 text-amber-400'}`}>{review.status}</span>
                      </div>
                      <div className="flex gap-2">
                        <button className="w-7 h-7 rounded-lg bg-green-500/10 text-green-400 flex items-center justify-center hover:bg-green-500/20"><CheckCircle size={14} /></button>
                        <button className="w-7 h-7 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center hover:bg-red-500/20"><XCircle size={14} /></button>
                      </div>
                    </div>
                    {product && <p className="text-green-400 text-xs mb-1">on {product.englishName}</p>}
                    <p className="text-white/60 text-sm">{review.reviewText}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SETTINGS */}
        {activeTab === 'settings' && (
          <div>
            <h2 className="text-white font-semibold text-lg mb-6">Store Settings</h2>
            <div className="space-y-6">
              <div className="glass-card p-6">
                <h3 className="text-white font-semibold mb-4">General</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><label className="text-white/40 text-xs uppercase tracking-wider block mb-2">Store Name</label><input defaultValue={settings.storeName} className="glass-input w-full" /></div>
                  <div><label className="text-white/40 text-xs uppercase tracking-wider block mb-2">Phone</label><input defaultValue={settings.phone} className="glass-input w-full" /></div>
                  <div><label className="text-white/40 text-xs uppercase tracking-wider block mb-2">Email</label><input defaultValue={settings.email} className="glass-input w-full" /></div>
                  <div><label className="text-white/40 text-xs uppercase tracking-wider block mb-2">WhatsApp</label><input defaultValue={settings.whatsapp} className="glass-input w-full" /></div>
                </div>
              </div>
              <div className="glass-card p-6">
                <h3 className="text-white font-semibold mb-4">Delivery</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div><label className="text-white/40 text-xs uppercase tracking-wider block mb-2">Delivery Charge</label><input type="number" defaultValue={settings.deliveryCharge} className="glass-input w-full" /></div>
                  <div><label className="text-white/40 text-xs uppercase tracking-wider block mb-2">Free Delivery Above</label><input type="number" defaultValue={settings.freeDeliveryAbove} className="glass-input w-full" /></div>
                  <div><label className="text-white/40 text-xs uppercase tracking-wider block mb-2">GST %</label><input type="number" defaultValue={settings.gstPercentage} className="glass-input w-full" /></div>
                </div>
              </div>
              <button className="btn-cyan !py-3 !px-8">Save Settings</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

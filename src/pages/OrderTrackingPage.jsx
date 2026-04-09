import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Circle, Clock, Phone, MessageCircle, XCircle } from 'lucide-react';
import { sampleOrders, settings } from '../data/seedData';
import { useState } from 'react';

export default function OrderTrackingPage() {
  const { orderId } = useParams();
  const order = sampleOrders.find(o => o.id === orderId);
  const [cancelled, setCancelled] = useState(false);

  if (!order) {
    return (
      <div className="page-container py-20 text-center">
        <h1 className="text-2xl font-bold text-white mb-4">Order Not Found</h1>
        <p className="text-white/40 mb-6">Order ID: {orderId}</p>
        <Link to="/profile" className="btn-cyan">View All Orders</Link>
      </div>
    );
  }

  const statuses = ['Order Placed', 'Being Prepared', 'Out for Delivery', 'Delivered'];
  const statusMap = { 'order-placed': 0, 'being-prepared': 1, 'out-for-delivery': 2, 'delivered': 3 };
  const currentStep = cancelled ? -1 : (statusMap[order.status] ?? 0);

  return (
    <div className="page-container py-8 max-w-2xl mx-auto">
      <h1 className="section-title text-2xl mb-2">Track Order</h1>
      <p className="text-white/40 text-sm mb-8">Order ID: <span className="text-cyan-400 font-semibold">{order.id}</span></p>

      {cancelled ? (
        <div className="glass-card p-6 text-center mb-8">
          <XCircle size={48} className="text-red-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Order Cancelled</h2>
          <p className="text-white/40 text-sm">Your refund will be processed within 3-5 business days.</p>
        </div>
      ) : (
        <>
          {/* Status Stepper */}
          <div className="glass-card p-6 mb-8">
            <div className="flex items-center justify-between mb-2">
              {statuses.map((status, i) => (
                <div key={i} className="flex flex-col items-center text-center flex-1">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                    i <= currentStep ? 'bg-cyan-400 text-navy-950' : 'bg-white/8 text-white/30'
                  }`}>
                    {i <= currentStep ? <CheckCircle size={20} /> : <Circle size={20} />}
                  </div>
                  <p className={`text-xs font-medium ${i <= currentStep ? 'text-cyan-400' : 'text-white/30'}`}>{status}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center mt-2 px-5">
              {[1, 2, 3].map(i => (
                <div key={i} className={`flex-1 h-0.5 ${i <= currentStep ? 'bg-cyan-400' : 'bg-white/10'}`} />
              ))}
            </div>
          </div>

          {/* ETA */}
          <div className="glass-card p-5 mb-4 flex items-center gap-3">
            <Clock size={20} className="text-cyan-400 shrink-0" />
            <div>
              <p className="text-white font-semibold text-sm">Expected Delivery</p>
              <p className="text-white/50 text-xs">Arriving by 8:00 PM today</p>
            </div>
          </div>

          {/* Delivery Partner */}
          {order.deliveryPartner && (
            <div className="glass-card p-5 mb-4">
              <p className="text-white/40 text-xs uppercase tracking-wider mb-3">Delivery Partner</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-semibold">{order.deliveryPartner.name}</p>
                  <p className="text-white/40 text-xs">{order.deliveryPartner.phone}</p>
                </div>
                <div className="flex gap-2">
                  <a href={`tel:${order.deliveryPartner.phone}`} className="w-10 h-10 rounded-xl bg-white/6 border border-white/10 flex items-center justify-center text-white/60 hover:text-cyan-400 hover:border-cyan-400/30 transition-all">
                    <Phone size={16} />
                  </a>
                  <a href={`https://wa.me/${order.deliveryPartner.phone.replace(/\D/g, '')}`} target="_blank" className="w-10 h-10 rounded-xl bg-[#25D366]/15 border border-[#25D366]/30 flex items-center justify-center text-[#25D366] transition-all">
                    <MessageCircle size={16} />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Store Contact */}
          <div className="glass-card p-5 mb-4">
            <p className="text-white/40 text-xs uppercase tracking-wider mb-3">Need Help?</p>
            <div className="flex gap-3">
              <a href={`tel:${settings.phone}`} className="btn-outline flex-1 !py-2.5 !text-sm"><Phone size={14} /> Call Store</a>
              <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" className="btn-cyan flex-1 !py-2.5 !text-sm"><MessageCircle size={14} /> WhatsApp</a>
            </div>
          </div>
        </>
      )}

      {/* Cancel */}
      {currentStep === 0 && !cancelled && (
        <button onClick={() => setCancelled(true)} className="w-full text-center text-red-400 text-sm hover:underline mt-4">
          Cancel Order
        </button>
      )}

      {/* Order Items */}
      <div className="glass-card p-5 mt-6">
        <p className="text-white/40 text-xs uppercase tracking-wider mb-3">Order Items</p>
        <div className="space-y-2">
          {order.items.map((item, i) => (
            <div key={i} className="flex justify-between text-sm">
              <span className="text-white/70">{item.productName} ({item.weightLabel}) x{item.quantity}</span>
              <span className="text-white/80">₹{item.unitPrice * item.quantity}</span>
            </div>
          ))}
          <hr className="border-white/8 my-2" />
          <div className="flex justify-between text-white font-bold"><span>Total</span><span>₹{order.totalAmount}</span></div>
        </div>
      </div>
    </div>
  );
}

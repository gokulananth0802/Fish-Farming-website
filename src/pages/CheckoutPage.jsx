import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MapPin, Clock, CreditCard, Banknote, Smartphone, Store, FileText, CheckCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { deliverySlots, settings } from '../data/seedData';

export default function CheckoutPage() {
  const { t } = useTranslation();
  const { cartItems, cartSubtotal, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [deliveryType, setDeliveryType] = useState('delivery');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [orderNotes, setOrderNotes] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [address, setAddress] = useState({ name: user?.name || '', phone: user?.phone || '', line1: '', line2: '', landmark: '', city: 'Chennai', pincode: '' });

  const deliveryCharge = deliveryType === 'pickup' ? 0 : (cartSubtotal >= settings.freeDeliveryAbove ? 0 : settings.deliveryCharge);
  const gst = Math.round(cartSubtotal * settings.gstPercentage / 100);
  const grandTotal = cartSubtotal + deliveryCharge + gst;

  const handlePlaceOrder = () => {
    const id = 'ORD-' + new Date().getFullYear() + '-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    setOrderId(id);
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="page-container py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} className="text-green-400" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">{t('checkout.orderConfirmed')}</h1>
        <p className="text-white/50 mb-2">{t('checkout.orderPlaced', { orderId })}</p>
        <p className="text-white/40 text-sm mb-8">{t('checkout.whatsappConfirmation')}</p>
        <div className="glass-card p-6 max-w-md mx-auto text-left mb-8">
          <h3 className="text-white font-semibold mb-3">{t('checkout.orderSummary')}</h3>
          <p className="text-white/50 text-sm">{t('checkout.deliveryCharge')}: {deliveryType === 'pickup' ? t('checkout.pickup') : t('checkout.delivery')}</p>
          {selectedSlot && <p className="text-white/50 text-sm">{t('checkout.timeSlot')}: {deliverySlots.find(s => s.id === selectedSlot)?.label}</p>}
          <p className="text-white font-bold text-lg mt-2">{t('checkout.total')}: ₹{grandTotal.toLocaleString()}</p>
        </div>
        <div className="flex justify-center gap-4">
          <Link to={`/track/${orderId}?new=1`} className="btn-cyan">{t('checkout.trackOrder')}</Link>
          <Link to="/shop" className="btn-outline">{t('checkout.continueShopping')}</Link>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="page-container py-20 text-center">
        <h1 className="text-2xl font-bold text-white mb-4">{t('checkout.nothingToCheckout')}</h1>
        <Link to="/shop" className="btn-cyan">{t('checkout.browseProducts')}</Link>
      </div>
    );
  }

  return (
    <div className="page-container py-8">
      <h1 className="section-title text-2xl md:text-3xl mb-8">{t('checkout.title')}</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Delivery vs Pickup */}
          <div className="glass-card p-6">
            <h3 className="text-white font-semibold mb-4">{t('checkout.deliveryMethod')}</h3>
            <div className="grid grid-cols-2 gap-3">
              {[{ type: 'delivery', icon: <MapPin size={18} />, label: t('checkout.delivery') }, { type: 'pickup', icon: <Store size={18} />, label: t('checkout.pickup') }].map(opt => (
                <button key={opt.type} onClick={() => setDeliveryType(opt.type)}
                  className={`p-4 rounded-xl border text-left transition-all flex items-center gap-3 ${deliveryType === opt.type ? 'border-green-400/40 bg-green-400/5' : 'border-white/8 hover:border-white/15'}`}>
                  <span className="text-green-400">{opt.icon}</span>
                  <span className="text-white text-sm font-medium">{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Address Form */}
          {deliveryType === 'delivery' && (
            <div className="glass-card p-6">
              <h3 className="text-white font-semibold mb-4">{t('checkout.deliveryAddress')}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input placeholder={t('checkout.name')} value={address.name} onChange={e => setAddress(p => ({...p, name: e.target.value}))} className="glass-input" />
                <input placeholder={t('checkout.phone')} value={address.phone} onChange={e => setAddress(p => ({...p, phone: e.target.value}))} className="glass-input" />
                <input placeholder={t('checkout.addressLine1')} value={address.line1} onChange={e => setAddress(p => ({...p, line1: e.target.value}))} className="glass-input md:col-span-2" />
                <input placeholder={t('checkout.addressLine2')} value={address.line2} onChange={e => setAddress(p => ({...p, line2: e.target.value}))} className="glass-input" />
                <input placeholder={t('checkout.landmark')} value={address.landmark} onChange={e => setAddress(p => ({...p, landmark: e.target.value}))} className="glass-input" />
                <input placeholder={t('checkout.city')} value={address.city} onChange={e => setAddress(p => ({...p, city: e.target.value}))} className="glass-input" />
                <input placeholder={t('checkout.pincode')} value={address.pincode} onChange={e => setAddress(p => ({...p, pincode: e.target.value}))} className="glass-input" />
              </div>
            </div>
          )}

          {deliveryType === 'pickup' && (
            <div className="glass-card p-6">
              <h3 className="text-white font-semibold mb-3">{t('checkout.pickupLocation')}</h3>
              <p className="text-white/50 text-sm">{settings.address}</p>
              <p className="text-green-400 text-sm mt-2">{t('checkout.showOrderId')}</p>
            </div>
          )}

          {/* Time Slot */}
          <div className="glass-card p-6">
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2"><Clock size={18} className="text-green-400" /> {t('checkout.deliveryTimeSlot')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {deliverySlots.map(slot => {
                const full = slot.currentOrders >= slot.maxOrders;
                return (
                  <button key={slot.id} onClick={() => !full && setSelectedSlot(slot.id)} disabled={full}
                    className={`p-4 rounded-xl border text-left transition-all ${selectedSlot === slot.id ? 'border-green-400/40 bg-green-400/5' : full ? 'border-white/5 opacity-40 cursor-not-allowed' : 'border-white/8 hover:border-white/15'}`}>
                    <p className="text-white text-sm font-medium">{slot.label}</p>
                    {full && <p className="text-red-400 text-xs mt-1">{t('checkout.fullyBooked')}</p>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Order Notes */}
          <div className="glass-card p-6">
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2"><FileText size={18} className="text-green-400" /> {t('checkout.orderNotes')}</h3>
            <textarea placeholder={t('checkout.notesPlaceholder')} value={orderNotes} onChange={(e) => setOrderNotes(e.target.value)}
              className="glass-input w-full min-h-[80px] resize-none" />
          </div>

          {/* Payment */}
          <div className="glass-card p-6">
            <h3 className="text-white font-semibold mb-4">{t('checkout.paymentMethod')}</h3>
            <div className="space-y-3">
              {[
                { id: 'upi', icon: <Smartphone size={18} />, label: t('checkout.upi') },
                { id: 'card', icon: <CreditCard size={18} />, label: t('checkout.card') },
                { id: 'netbanking', icon: <CreditCard size={18} />, label: t('checkout.netBanking') },
                { id: 'cod', icon: <Banknote size={18} />, label: t('checkout.cod') },
                { id: 'store', icon: <Store size={18} />, label: t('checkout.payAtStore') },
              ].map(pm => (
                <label key={pm.id} className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${paymentMethod === pm.id ? 'border-green-400/40 bg-green-400/5' : 'border-white/8 hover:border-white/15'}`}>
                  <input type="radio" name="payment" checked={paymentMethod === pm.id} onChange={() => setPaymentMethod(pm.id)} className="accent-green-400" />
                  <span className="text-green-400">{pm.icon}</span>
                  <span className="text-white/80 text-sm">{pm.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="glass-card p-6 h-fit sticky top-24">
          <h3 className="text-white font-semibold mb-4">{t('checkout.orderSummary')}</h3>
          <div className="space-y-3 mb-4">
            {cartItems.map(item => (
              <div key={item.cartKey} className="flex justify-between text-sm">
                <span className="text-white/60 truncate pr-2">{item.productName} x{item.quantity}</span>
                <span className="text-white/80 shrink-0">₹{(item.unitPrice * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <hr className="border-white/8 my-3" />
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-white/60"><span>{t('checkout.subtotal')}</span><span>₹{cartSubtotal.toLocaleString()}</span></div>
            <div className="flex justify-between text-white/60"><span>{t('checkout.deliveryCharge')}</span><span>{deliveryCharge === 0 ? <span className="text-green-400">{t('checkout.free')}</span> : `₹${deliveryCharge}`}</span></div>
            <div className="flex justify-between text-white/60"><span>{t('checkout.gst')} ({settings.gstPercentage}%)</span><span>₹{gst}</span></div>
            <hr className="border-white/8" />
            <div className="flex justify-between text-white font-bold text-lg"><span>{t('checkout.total')}</span><span>₹{grandTotal.toLocaleString()}</span></div>
          </div>
          <button onClick={handlePlaceOrder} className="btn-cyan w-full !mt-6 !py-3">
            {t('checkout.placeOrder')} — ₹{grandTotal.toLocaleString()}
          </button>
        </div>
      </div>
    </div>
  );
}

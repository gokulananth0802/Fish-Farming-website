import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, Tag, ArrowLeft, Scale, Calendar, Clock, Users, FileText, Save, Package } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useCart } from '../contexts/CartContext';
import { useBulk } from '../contexts/BulkContext';
import { useAuth } from '../contexts/AuthContext';
import { coupons, settings } from '../data/seedData';
import { useState } from 'react';

export default function CartPage() {
  const { t } = useTranslation();
  const { cartItems, updateQuantity, removeFromCart, cartSubtotal, totalWeightKg, hasBulkItems } = useCart();
  const { saveTemplate } = useBulk();
  const { isBusinessVerified } = useAuth();

  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');

  // Bulk-specific fields
  const [scheduledDate, setScheduledDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('morning');
  const [eventName, setEventName] = useState('');
  const [headcount, setHeadcount] = useState('');
  const [bulkNotes, setBulkNotes] = useState('');
  const [templateName, setTemplateName] = useState('');
  const [templateSaved, setTemplateSaved] = useState(false);

  const applyCoupon = () => {
    const coupon = coupons.find(c => c.code.toLowerCase() === couponCode.trim().toLowerCase());
    if (!coupon) { setCouponError('Invalid coupon code'); setAppliedCoupon(null); return; }
    if (new Date(coupon.expiryDate) < new Date()) { setCouponError('Coupon has expired'); setAppliedCoupon(null); return; }
    if (cartSubtotal < coupon.minOrderValue) { setCouponError(`Min order ₹${coupon.minOrderValue} required`); setAppliedCoupon(null); return; }
    setAppliedCoupon(coupon); setCouponError('');
  };

  const discount = appliedCoupon ? (appliedCoupon.discountType === 'percentage' ? Math.round(cartSubtotal * appliedCoupon.discountValue / 100) : appliedCoupon.discountValue) : 0;

  const deliveryCharge = hasBulkItems
    ? (totalWeightKg >= 25 ? 0 : Math.round(totalWeightKg * 8))
    : (cartSubtotal >= settings.freeDeliveryAbove ? 0 : settings.deliveryCharge);

  const gst = Math.round((cartSubtotal - discount) * settings.gstPercentage / 100);
  const grandTotal = cartSubtotal - discount + deliveryCharge + gst;

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  const handleSaveTemplate = () => {
    if (!templateName.trim()) return;
    saveTemplate({
      name: templateName,
      items: cartItems.map(item => ({
        productId: item.productId,
        productName: item.productName,
        weightLabel: item.weightLabel,
        unitPrice: item.unitPrice,
        quantity: item.quantity,
        isBulkItem: item.isBulkItem,
      })),
      estimatedTotal: grandTotal,
    });
    setTemplateSaved(true);
    setTimeout(() => setTemplateSaved(false), 2500);
  };

  if (cartItems.length === 0) {
    return (
      <div className="page-container py-20 text-center">
        <ShoppingBag size={64} className="text-white/15 mx-auto mb-6" />
        <h1 className="text-2xl font-bold text-white mb-2">{t('cart.empty')}</h1>
        <p className="text-white/40 mb-6">{t('cart.emptyExplore')}</p>
        <Link to="/shop" className="btn-cyan">{t('cart.browseProducts')}</Link>
      </div>
    );
  }

  return (
    <div className="page-container py-8">
      <Link to="/shop" className="inline-flex items-center gap-2 text-white/50 text-sm hover:text-green-400 transition-colors mb-6">
        <ArrowLeft size={16} /> {t('cart.continueShopping')}
      </Link>
      <h1 className="section-title text-2xl md:text-3xl mb-2">{t('cart.title')} ({t('cart.items', { count: cartItems.length })})</h1>

      {/* Total Weight Banner */}
      {hasBulkItems && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-green-400/8 border border-green-400/15 mb-6">
          <Scale size={18} className="text-green-400 shrink-0" />
          <p className="text-green-400/80 text-sm">
            <strong>{t('cart.estimatedWeight', { weight: totalWeightKg.toFixed(1) })}</strong>
            {totalWeightKg >= 25 && ` · ${t('cart.freeDelivery')}`}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-6">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map(item => (
            <div key={item.cartKey} className="glass-card p-4 flex gap-4">
              <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                <img src={item.image} alt={item.productName} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-white font-semibold text-sm">{item.productName}</h3>
                    <p className="text-white/40 text-xs">
                      {item.weightLabel} · {item.cleaningName}
                      {item.isBulkItem && <span className="ml-1.5 px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-400 text-[0.55rem] font-bold">{t('product.bulk')}</span>}
                    </p>
                  </div>
                  <button onClick={() => removeFromCart(item.cartKey)} className="text-white/30 hover:text-red-400 transition-colors p-1">
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center border border-white/15 rounded-xl overflow-hidden">
                    <button onClick={() => updateQuantity(item.cartKey, item.quantity - 1)} className="px-2.5 py-1.5 text-white/60 hover:text-white hover:bg-white/5"><Minus size={14} /></button>
                    <span className="px-3 py-1.5 text-white font-semibold text-sm">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.cartKey, item.quantity + 1)} className="px-2.5 py-1.5 text-white/60 hover:text-white hover:bg-white/5"><Plus size={14} /></button>
                  </div>
                  <p className="text-white font-bold">₹{(item.unitPrice * item.quantity).toLocaleString()}</p>
                </div>
              </div>
            </div>
          ))}

          {/* Bulk Order Details Section */}
          {hasBulkItems && (
            <div className="glass-card p-5 space-y-4">
              <h3 className="text-white font-semibold flex items-center gap-2"><Package size={16} className="text-green-400" /> {t('cart.bulkDetails')}</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-white/50 text-xs font-medium mb-1.5 flex items-center gap-1.5"><Calendar size={12} /> {t('cart.deliveryDate')} *</label>
                  <input type="date" min={minDate} value={scheduledDate} onChange={e => setScheduledDate(e.target.value)} className="glass-input w-full" />
                  <p className="text-white/30 text-[0.6rem] mt-1">{t('cart.minAdvance')}</p>
                </div>
                <div>
                  <label className="text-white/50 text-xs font-medium mb-1.5 flex items-center gap-1.5"><Clock size={12} /> {t('cart.timeSlot')}</label>
                  <select value={timeSlot} onChange={e => setTimeSlot(e.target.value)} className="glass-input w-full">
                    <option value="morning">{t('cart.morning')}</option>
                    <option value="afternoon">{t('cart.afternoon')}</option>
                    <option value="evening">{t('cart.evening')}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-white/50 text-xs font-medium mb-1.5 flex items-center gap-1.5"><FileText size={12} /> {t('cart.eventName')}</label>
                  <input type="text" placeholder={t('cart.eventPlaceholder')} value={eventName} onChange={e => setEventName(e.target.value)} className="glass-input w-full" />
                </div>
                <div>
                  <label className="text-white/50 text-xs font-medium mb-1.5 flex items-center gap-1.5"><Users size={12} /> {t('cart.peopleServed')}</label>
                  <input type="number" placeholder={t('cart.peoplePlaceholder')} value={headcount} onChange={e => setHeadcount(e.target.value)} className="glass-input w-full" min="1" />
                  {headcount && totalWeightKg && Number(headcount) > 0 && (
                    <p className="text-white/30 text-[0.6rem] mt-1">{t('cart.perPerson', { grams: (totalWeightKg / Number(headcount) * 1000).toFixed(0) })}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="text-white/50 text-xs font-medium mb-1.5">{t('cart.bulkNotes')}</label>
                <textarea rows={3} placeholder={t('cart.bulkNotesPlaceholder')} value={bulkNotes} onChange={e => setBulkNotes(e.target.value)} className="glass-input w-full resize-none" />
              </div>

              {isBusinessVerified && (
                <div className="flex items-center gap-3 pt-2 border-t border-white/8">
                  <input type="text" placeholder={t('cart.templatePlaceholder')} value={templateName} onChange={e => setTemplateName(e.target.value)} className="glass-input flex-1" />
                  <button
                    onClick={handleSaveTemplate}
                    disabled={!templateName.trim()}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      templateSaved
                        ? 'bg-green-400/15 text-green-400 border border-green-400/30'
                        : 'bg-white/5 text-white/60 border border-white/10 hover:text-white hover:bg-white/10 disabled:opacity-30'
                    }`}
                  >
                    <Save size={14} />
                    {templateSaved ? t('cart.saved') : t('cart.saveTemplate')}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="glass-card p-6 h-fit sticky top-24">
          <h3 className="text-white font-semibold mb-5">{t('cart.orderSummary')}</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-white/60"><span>{t('cart.subtotal')}</span><span>₹{cartSubtotal.toLocaleString()}</span></div>
            {hasBulkItems && (
              <div className="flex justify-between text-white/60"><span>{t('cart.totalWeight')}</span><span>{totalWeightKg.toFixed(1)} kg</span></div>
            )}
            {discount > 0 && <div className="flex justify-between text-green-400"><span>{t('cart.discount')}</span><span>-₹{discount}</span></div>}
            <div className="flex justify-between text-white/60">
              <span>{t('cart.delivery')}</span>
              <span>{deliveryCharge === 0 ? <span className="text-green-400">{t('cart.free')}</span> : `₹${deliveryCharge}`}</span>
            </div>
            {hasBulkItems && deliveryCharge > 0 && totalWeightKg < 25 && (
              <p className="text-white/25 text-[0.6rem]">{t('cart.freeDeliveryBulk')}</p>
            )}
            <div className="flex justify-between text-white/60"><span>{t('cart.gst')} ({settings.gstPercentage}%)</span><span>₹{gst}</span></div>
            <hr className="border-white/8 my-2" />
            <div className="flex justify-between text-white font-bold text-lg"><span>{t('cart.grandTotal')}</span><span>₹{grandTotal.toLocaleString()}</span></div>
          </div>

          {/* Coupon */}
          <div className="mt-5">
            <div className="flex gap-2">
              <div className="flex items-center flex-1 glass-input !p-0 !rounded-xl overflow-hidden">
                <Tag size={14} className="text-white/30 ml-3" />
                <input
                  type="text" placeholder={t('cart.couponCode')} value={couponCode}
                  onChange={(e) => { setCouponCode(e.target.value); setCouponError(''); }}
                  className="bg-transparent text-white/90 text-sm px-2 py-2.5 flex-1 outline-none placeholder:text-white/30"
                />
              </div>
              <button onClick={applyCoupon} className="btn-outline !py-2.5 !px-4 !text-sm !rounded-xl">{t('cart.apply')}</button>
            </div>
            {couponError && <p className="text-red-400 text-xs mt-2">{couponError}</p>}
            {appliedCoupon && <p className="text-green-400 text-xs mt-2">✓ {appliedCoupon.description}</p>}
          </div>

          <Link to="/checkout" className="btn-cyan w-full !mt-6 !py-3">
            {t('cart.checkout')}
          </Link>
        </div>
      </div>
    </div>
  );
}

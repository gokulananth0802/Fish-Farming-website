import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ChevronDown, Tag, ArrowLeft } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { coupons, settings } from '../data/seedData';
import { useState } from 'react';

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, updateCleaningOption, cartSubtotal } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');

  const applyCoupon = () => {
    const coupon = coupons.find(c => c.code.toLowerCase() === couponCode.trim().toLowerCase());
    if (!coupon) { setCouponError('Invalid coupon code'); setAppliedCoupon(null); return; }
    if (new Date(coupon.expiryDate) < new Date()) { setCouponError('Coupon has expired'); setAppliedCoupon(null); return; }
    if (cartSubtotal < coupon.minOrderValue) { setCouponError(`Min order ₹${coupon.minOrderValue} required`); setAppliedCoupon(null); return; }
    setAppliedCoupon(coupon); setCouponError('');
  };

  const discount = appliedCoupon ? (appliedCoupon.discountType === 'percentage' ? Math.round(cartSubtotal * appliedCoupon.discountValue / 100) : appliedCoupon.discountValue) : 0;
  const deliveryCharge = cartSubtotal >= settings.freeDeliveryAbove ? 0 : settings.deliveryCharge;
  const gst = Math.round((cartSubtotal - discount) * settings.gstPercentage / 100);
  const grandTotal = cartSubtotal - discount + deliveryCharge + gst;

  if (cartItems.length === 0) {
    return (
      <div className="page-container py-20 text-center">
        <ShoppingBag size={64} className="text-white/15 mx-auto mb-6" />
        <h1 className="text-2xl font-bold text-white mb-2">Your Cart is Empty</h1>
        <p className="text-white/40 mb-6">Explore our marketplace and add some fresh products!</p>
        <Link to="/shop" className="btn-cyan">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="page-container py-8">
      <Link to="/shop" className="inline-flex items-center gap-2 text-white/50 text-sm hover:text-cyan-400 transition-colors mb-6">
        <ArrowLeft size={16} /> Continue Shopping
      </Link>
      <h1 className="section-title text-2xl md:text-3xl mb-8">Your Cart ({cartItems.length} items)</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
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
                    <p className="text-white/40 text-xs">{item.weightLabel} · {item.cleaningName}</p>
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
        </div>

        {/* Order Summary */}
        <div className="glass-card p-6 h-fit sticky top-24">
          <h3 className="text-white font-semibold mb-5">Order Summary</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-white/60"><span>Subtotal</span><span>₹{cartSubtotal.toLocaleString()}</span></div>
            {discount > 0 && <div className="flex justify-between text-green-400"><span>Discount</span><span>-₹{discount}</span></div>}
            <div className="flex justify-between text-white/60"><span>Delivery</span><span>{deliveryCharge === 0 ? <span className="text-green-400">Free</span> : `₹${deliveryCharge}`}</span></div>
            <div className="flex justify-between text-white/60"><span>GST ({settings.gstPercentage}%)</span><span>₹{gst}</span></div>
            <hr className="border-white/8 my-2" />
            <div className="flex justify-between text-white font-bold text-lg"><span>Grand Total</span><span>₹{grandTotal.toLocaleString()}</span></div>
          </div>

          {/* Coupon */}
          <div className="mt-5">
            <div className="flex gap-2">
              <div className="flex items-center flex-1 glass-input !p-0 !rounded-xl overflow-hidden">
                <Tag size={14} className="text-white/30 ml-3" />
                <input
                  type="text" placeholder="Coupon code" value={couponCode}
                  onChange={(e) => { setCouponCode(e.target.value); setCouponError(''); }}
                  className="bg-transparent text-white/90 text-sm px-2 py-2.5 flex-1 outline-none placeholder:text-white/30"
                />
              </div>
              <button onClick={applyCoupon} className="btn-outline !py-2.5 !px-4 !text-sm !rounded-xl">Apply</button>
            </div>
            {couponError && <p className="text-red-400 text-xs mt-2">{couponError}</p>}
            {appliedCoupon && <p className="text-green-400 text-xs mt-2">✓ {appliedCoupon.description}</p>}
          </div>

          <Link to="/checkout" className="btn-cyan w-full !mt-6 !py-3">
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}

import { useParams, Link, useSearchParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  CheckCircle, Circle, Clock, Phone, MessageCircle, XCircle,
  MapPin, CreditCard, Package, ChevronRight, X, AlertTriangle,
  Truck, Store, ArrowLeft, PartyPopper, Map
} from 'lucide-react';
import { sampleOrders, settings } from '../data/seedData';

// ── Helpers ─────────────────────────────────────────────
function formatTimestamp(ts) {
  if (!ts) return '—';
  const d = new Date(ts);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    + ' at '
    + d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
}

function formatTime(ts) {
  if (!ts) return '—';
  return new Date(ts).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
}

// ── Component ───────────────────────────────────────────
export default function OrderTrackingPage() {
  const { t } = useTranslation();
  const { orderId } = useParams();
  const [searchParams] = useSearchParams();
  const isNew = searchParams.get('new') === '1';

  // Simulated order - in production this would come from API
  const [order, setOrder] = useState(null);
  const [showBanner, setShowBanner] = useState(isNew);
  const [cancelled, setCancelled] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);

  // Load order from sample data OR from localStorage (for freshly placed orders)
  useEffect(() => {
    const found = sampleOrders.find(o => o.id === orderId);
    if (found) {
      setOrder(found);
    } else {
      // Freshly placed order - create a Step-1 tracking stub
      const stored = localStorage.getItem(`ssrj_order_${orderId}`);
      if (stored) {
        setOrder(JSON.parse(stored));
      } else {
        setOrder({
          id: orderId,
          customerName: 'Customer',
          status: 'placed',
          totalAmount: 0,
          paymentMethod: 'Online',
          paymentStatus: 'paid',
          deliveryType: 'delivery',
          estimatedDeliveryTime: new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString(),
          deliveryAddress: 'Address provided at checkout',
          items: [],
          orderNotes: '',
          createdAt: new Date().toISOString(),
          deliveryPartner: null,
          trackingSteps: [
            { step: 1, name: t('tracking.stepPlaced'), emoji: '🛒', status: 'active', timestamp: new Date().toISOString(), description: t('tracking.stepPlacedDesc') },
            { step: 2, name: t('tracking.stepConfirmed'), emoji: '🏪', status: 'pending', timestamp: null, description: t('tracking.stepConfirmedDesc') },
            { step: 3, name: t('tracking.stepPacking'), emoji: '📦', status: 'pending', timestamp: null, description: t('tracking.stepPackingDesc') },
            { step: 4, name: t('tracking.stepOutForDelivery'), emoji: '🚴', status: 'pending', timestamp: null, description: t('tracking.stepOutForDeliveryDesc') },
            { step: 5, name: t('tracking.stepDelivered'), emoji: '✅', status: 'pending', timestamp: null, description: t('tracking.stepDeliveredDesc') },
          ],
        });
      }
    }
  }, [orderId]);

  // Auto-dismiss banner after 5 seconds
  useEffect(() => {
    if (showBanner) {
      const timer = setTimeout(() => setShowBanner(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [showBanner]);

  // Simulated polling (30s refresh) — in production this would call GET /api/orders/{id}/status
  useEffect(() => {
    if (!order || cancelled) return;
    const interval = setInterval(() => {
      // Simulated: no actual API call, just re-read sample data
      const found = sampleOrders.find(o => o.id === orderId);
      if (found) setOrder({ ...found });
    }, 30000);
    return () => clearInterval(interval);
  }, [order, orderId, cancelled]);

  if (!order) {
    return (
      <div className="page-container py-20 text-center">
        <Package size={64} className="text-white/15 mx-auto mb-6" />
        <h1 className="text-2xl font-bold text-white mb-2">{t('tracking.notFound')}</h1>
        <p className="text-white/40 mb-2">{t('tracking.orderId')}: <span className="text-green-400 font-mono">{orderId}</span></p>
        <p className="text-white/30 text-sm mb-6">{t('tracking.notFoundDesc')}</p>
        <Link to="/profile" className="btn-cyan">{t('tracking.viewMyOrders')}</Link>
      </div>
    );
  }

  const steps = order.trackingSteps || [];
  const isPickup = order.deliveryType === 'pickup';
  const activeStepIndex = steps.findIndex(s => s.status === 'active');
  const currentStepNum = activeStepIndex >= 0 ? activeStepIndex + 1 : (cancelled ? 0 : steps.filter(s => s.status === 'completed').length);
  const canCancel = !cancelled && currentStepNum <= 2 && order.status !== 'delivered';

  const handleCancelOrder = () => {
    setCancelled(true);
    setShowCancelModal(false);
  };

  const whatsappMessage = encodeURIComponent(`Hi SSRJ Farms, I have a query about my order #${order.id}. Please help.`);

  return (
    <div className="page-container py-6 pb-20">
      {/* ── Success Banner ── */}
      {showBanner && (
        <div className="mb-6 relative overflow-hidden rounded-2xl bg-gradient-to-r from-green-500/15 to-emerald-500/10 border border-green-400/25 p-4 flex items-center gap-3 animate-fade-in">
          <span className="text-2xl">🎉</span>
          <p className="text-green-400 font-semibold text-sm flex-1">
            {t('tracking.orderPlacedSuccess', { id: order.id })}
          </p>
          <button onClick={() => setShowBanner(false)} className="text-green-400/40 hover:text-green-400 transition-colors shrink-0">
            <X size={16} />
          </button>
        </div>
      )}

      {/* ── Back Link ── */}
      <Link to="/profile" className="inline-flex items-center gap-2 text-white/40 text-sm hover:text-green-400 transition-colors mb-6">
        <ArrowLeft size={16} /> {t('tracking.myOrders')}
      </Link>

      <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">{t('tracking.title')}</h1>
      <p className="text-white/40 text-sm mb-8">
        {t('tracking.orderId')}: <span className="text-green-400 font-semibold font-mono">{order.id}</span>
        <span className="text-white/20 mx-2">·</span>
        {formatTimestamp(order.createdAt)}
      </p>

      {/* ── Cancelled State ── */}
      {cancelled && (
        <div className="glass-card p-8 text-center mb-8 border border-red-400/15">
          <div className="w-16 h-16 rounded-full bg-red-400/10 flex items-center justify-center mx-auto mb-4">
            <XCircle size={36} className="text-red-400" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">{t('tracking.orderCancelled')}</h2>
          <p className="text-white/40 text-sm mb-1">{t('tracking.orderCancelledDesc', { id: order.id })}</p>
          <p className="text-white/30 text-xs">{t('tracking.refundInfo')}</p>
          <div className="flex justify-center gap-3 mt-6">
            <Link to="/shop" className="btn-cyan !py-2.5 !px-6">{t('tracking.shopAgain')}</Link>
            <Link to="/profile" className="btn-outline !py-2.5 !px-6">{t('tracking.myOrders')}</Link>
          </div>
        </div>
      )}

      {!cancelled && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ════════════════════ LEFT — STEPPER + DETAILS ════════════════════ */}
          <div className="lg:col-span-2 space-y-6">

            {/* ── Desktop Horizontal Stepper ── */}
            <div className="glass-card p-6 hidden md:block">
              <div className="flex items-start justify-between relative">
                {steps.map((step, i) => {
                  const isCompleted = step.status === 'completed';
                  const isActive = step.status === 'active';
                  const isPending = step.status === 'pending';
                  return (
                    <div key={step.step} className="flex flex-col items-center text-center flex-1 relative z-10">
                      {/* Circle */}
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 text-lg transition-all duration-500 ${
                        isCompleted
                          ? 'bg-green-400 text-navy-950 shadow-lg shadow-green-400/30'
                          : isActive
                          ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-navy-950 shadow-lg shadow-amber-400/30 animate-pulse'
                          : 'bg-white/6 text-white/25 border border-white/10'
                      }`}>
                        {isCompleted ? <CheckCircle size={22} /> : <span>{step.emoji}</span>}
                      </div>
                      {/* Label */}
                      <p className={`text-xs font-semibold leading-tight max-w-[90px] ${
                        isCompleted ? 'text-green-400' : isActive ? 'text-amber-400' : 'text-white/25'
                      }`}>
                        {step.name}
                      </p>
                      {isActive && (
                        <span className="text-[0.6rem] text-amber-400/70 font-medium mt-0.5">{t('tracking.inProgress')}</span>
                      )}
                      {isCompleted && step.timestamp && (
                        <span className="text-[0.55rem] text-white/25 mt-0.5">{formatTime(step.timestamp)}</span>
                      )}
                    </div>
                  );
                })}
              </div>
              {/* Connecting Lines */}
              <div className="flex items-center px-6 -mt-[4.5rem] mb-[3.2rem]">
                {[0, 1, 2, 3].map(i => {
                  const fromCompleted = steps[i]?.status === 'completed';
                  const toCompleted = steps[i + 1]?.status === 'completed' || steps[i + 1]?.status === 'active';
                  return (
                    <div key={i} className={`flex-1 h-[3px] rounded-full mx-1 transition-all duration-700 ${
                      fromCompleted && toCompleted ? 'bg-green-400' : 'bg-white/8'
                    }`} />
                  );
                })}
              </div>
            </div>

            {/* ── Mobile Vertical Stepper ── */}
            <div className="glass-card p-5 md:hidden">
              <div className="space-y-0">
                {steps.map((step, i) => {
                  const isCompleted = step.status === 'completed';
                  const isActive = step.status === 'active';
                  const isLast = i === steps.length - 1;
                  return (
                    <div key={step.step} className="flex gap-4">
                      {/* Line + Circle */}
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-sm ${
                          isCompleted
                            ? 'bg-green-400 text-navy-950'
                            : isActive
                            ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-navy-950 animate-pulse'
                            : 'bg-white/6 text-white/25 border border-white/10'
                        }`}>
                          {isCompleted ? <CheckCircle size={18} /> : <span>{step.emoji}</span>}
                        </div>
                        {!isLast && (
                          <div className={`w-0.5 h-16 my-1 rounded-full ${
                            isCompleted ? 'bg-green-400' : 'bg-white/8'
                          }`} />
                        )}
                      </div>
                      {/* Content */}
                      <div className={`pb-6 ${isLast ? '' : ''}`}>
                        <p className={`font-semibold text-sm ${
                          isCompleted ? 'text-green-400' : isActive ? 'text-amber-400' : 'text-white/25'
                        }`}>
                          {step.name}
                        </p>
                        {isActive && <span className="text-amber-400/70 text-[0.65rem] font-medium">{t('tracking.inProgress')}</span>}
                        {(isCompleted || isActive) && step.timestamp && (
                          <p className="text-white/30 text-[0.65rem] mt-0.5">{formatTimestamp(step.timestamp)}</p>
                        )}
                        {(isCompleted || isActive) && (
                          <p className="text-white/50 text-xs mt-1">{step.description}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ── Step Detail Cards (desktop) ── */}
            <div className="hidden md:grid grid-cols-1 gap-3">
              {steps.filter(s => s.status === 'completed' || s.status === 'active').map(step => (
                <div key={step.step} className={`glass-card p-4 flex items-start gap-4 border-l-4 ${
                  step.status === 'active'
                    ? 'border-l-amber-400 bg-amber-400/3'
                    : 'border-l-green-400/50'
                }`}>
                  <span className="text-xl shrink-0 mt-0.5">{step.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className={`font-semibold text-sm ${step.status === 'active' ? 'text-amber-400' : 'text-green-400'}`}>
                        {step.name}
                      </p>
                      {step.status === 'active' && (
                        <span className="px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-400 text-[0.55rem] font-bold">{t('tracking.inProgressUpper')}</span>
                      )}
                    </div>
                    <p className="text-white/30 text-[0.65rem]">{formatTimestamp(step.timestamp)}</p>
                    <p className="text-white/50 text-xs mt-1">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Delivery Partner ── */}
            {order.deliveryPartner && !isPickup && currentStepNum >= 4 && (
              <div className="glass-card p-5">
                <p className="text-white/40 text-xs uppercase tracking-wider mb-3">{t('tracking.deliveryPartner')}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-400/15 flex items-center justify-center text-green-400 font-bold text-sm">
                      {order.deliveryPartner.name?.[0]}
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">{order.deliveryPartner.name}</p>
                      <p className="text-white/40 text-xs">{order.deliveryPartner.phone}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <a href={`tel:${order.deliveryPartner.phone}`} className="w-10 h-10 rounded-xl bg-white/6 border border-white/10 flex items-center justify-center text-white/60 hover:text-green-400 hover:border-green-400/30 transition-all">
                      <Phone size={16} />
                    </a>
                    <a href={`https://wa.me/${order.deliveryPartner.phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-[#25D366]/15 border border-[#25D366]/30 flex items-center justify-center text-[#25D366] transition-all hover:bg-[#25D366]/25">
                      <MessageCircle size={16} />
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* ── Track on Map Button ── */}
            {!isPickup && currentStepNum >= 4 && order.status !== 'delivered' && (
              <Link
                to={`/map-track/${order.id}?lat=12.9825&lng=77.6068`}
                className="glass-card p-5 flex items-center gap-4 border border-green-400/20 hover:border-green-400/40 transition-all group cursor-pointer block"
              >
                <div className="w-12 h-12 rounded-xl bg-green-400/10 flex items-center justify-center shrink-0 group-hover:bg-green-400/20 transition-all">
                  <Map size={22} className="text-green-400" />
                </div>
                <div className="flex-1">
                  <p className="text-green-400 font-semibold text-sm">🗺️ {t('tracking.trackOnMap')}</p>
                  <p className="text-white/40 text-xs">{t('tracking.trackOnMapDesc')}</p>
                </div>
                <ChevronRight size={18} className="text-white/20 group-hover:text-green-400 transition-colors" />
              </Link>
            )}

            {/* ── Estimated Delivery ── */}
            {order.estimatedDeliveryTime && order.status !== 'delivered' && (
              <div className="glass-card p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-400/10 flex items-center justify-center shrink-0">
                  <Clock size={22} className="text-green-400" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">
                    {isPickup ? t('tracking.readyForPickup') : t('tracking.estimatedDelivery')}
                  </p>
                  <p className="text-white/50 text-xs">
                    {t('tracking.expectedBy')} {formatTimestamp(order.estimatedDeliveryTime)}
                  </p>
                </div>
              </div>
            )}

            {/* ── Action Buttons ── */}
            <div className="glass-card p-5">
              <p className="text-white/40 text-xs uppercase tracking-wider mb-4">{t('tracking.needHelp')}</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href={`tel:${settings.phone}`} className="btn-outline flex-1 !py-3 !text-sm justify-center">
                  <Phone size={15} /> 📞 {t('tracking.callStore')}
                </a>
                <a href={`https://wa.me/${settings.whatsapp}?text=${whatsappMessage}`} target="_blank" rel="noreferrer" className="btn-cyan flex-1 !py-3 !text-sm justify-center">
                  <MessageCircle size={15} /> 💬 {t('tracking.whatsappStore')}
                </a>
              </div>

              {/* Cancel Order */}
              {canCancel && (
                <button
                  onClick={() => setShowCancelModal(true)}
                  className="mt-4 w-full py-3 px-4 rounded-xl border border-red-400/20 bg-red-400/5 text-red-400 text-sm font-semibold hover:bg-red-400/10 transition-all flex items-center justify-center gap-2"
                >
                  <XCircle size={15} /> ❌ {t('tracking.cancelOrder')}
                </button>
              )}
              {!canCancel && !cancelled && order.status !== 'delivered' && currentStepNum > 2 && (
                <p className="mt-3 text-white/25 text-xs text-center">{t('tracking.cancelNotAvailable')}</p>
              )}
            </div>
          </div>

          {/* ════════════════════ RIGHT — ORDER SUMMARY ════════════════════ */}
          <div className="space-y-4">
            <div className="glass-card p-6 sticky top-24">
              <h3 className="text-white font-semibold mb-5 flex items-center gap-2">
                <Package size={16} className="text-green-400" /> {t('tracking.orderSummary')}
              </h3>

              {/* Order Meta */}
              <div className="space-y-3 text-sm mb-5">
                <div className="flex justify-between">
                  <span className="text-white/40">{t('tracking.orderId')}</span>
                  <span className="text-white font-mono text-xs">{order.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">{t('tracking.placedOn')}</span>
                  <span className="text-white/70 text-xs">{formatTimestamp(order.createdAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">{t('tracking.payment')}</span>
                  <span className="text-white/70 text-xs">{order.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">{isPickup ? t('tracking.pickup') : t('tracking.delivery')}</span>
                  <span className={`text-xs font-semibold ${isPickup ? 'text-amber-400' : 'text-green-400'}`}>
                    {isPickup ? `🏪 ${t('tracking.storePickup')}` : `🚴 ${t('tracking.homeDelivery')}`}
                  </span>
                </div>
              </div>

              {/* Delivery Address */}
              {!isPickup && order.deliveryAddress && (
                <div className="mb-5 p-3 rounded-xl bg-white/3 border border-white/5">
                  <div className="flex items-start gap-2">
                    <MapPin size={14} className="text-green-400 shrink-0 mt-0.5" />
                    <p className="text-white/50 text-xs leading-relaxed">{order.deliveryAddress}</p>
                  </div>
                </div>
              )}
              {isPickup && (
                <div className="mb-5 p-3 rounded-xl bg-amber-400/5 border border-amber-400/10">
                  <div className="flex items-start gap-2">
                    <Store size={14} className="text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-amber-400 text-xs font-semibold mb-0.5">{t('tracking.storePickup')}</p>
                      <p className="text-white/40 text-[0.65rem] leading-relaxed">{settings.address}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Estimated Delivery */}
              {order.estimatedDeliveryTime && order.status !== 'delivered' && (
                <div className="mb-5 p-3 rounded-xl bg-green-400/5 border border-green-400/10 flex items-center gap-2">
                  <Clock size={14} className="text-green-400 shrink-0" />
                  <span className="text-green-400 text-xs font-semibold">
                    {t('tracking.expectedBy')} {formatTime(order.estimatedDeliveryTime)}
                  </span>
                </div>
              )}

              <hr className="border-white/8 my-4" />

              {/* Items */}
              <p className="text-white/40 text-xs uppercase tracking-wider mb-3">{t('tracking.items')}</p>
              {order.items.length > 0 ? (
                <div className="space-y-2 mb-4">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <div className="flex-1 min-w-0 pr-2">
                        <p className="text-white/70 text-xs truncate">{item.productName}</p>
                        <p className="text-white/30 text-[0.6rem]">
                          {item.weightLabel}
                          {item.cleaningOption && ` · ${item.cleaningOption}`}
                          {item.quantity > 1 && ` × ${item.quantity}`}
                        </p>
                      </div>
                      <span className="text-white/80 text-xs shrink-0 font-medium">₹{(item.unitPrice * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-white/25 text-xs mb-4">{t('tracking.itemDetailsShortly')}</p>
              )}

              <hr className="border-white/8 my-3" />

              {/* Total */}
              <div className="flex justify-between text-white font-bold text-lg">
                <span>{t('tracking.totalPaid')}</span>
                <span>₹{order.totalAmount.toLocaleString()}</span>
              </div>
              {order.paymentStatus === 'pending' && (
                <p className="text-amber-400 text-xs mt-1 text-right">{t('tracking.cashOnDelivery')}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Cancel Confirmation Modal ── */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-card p-6 w-full max-w-sm text-center relative">
            <button onClick={() => setShowCancelModal(false)} className="absolute top-4 right-4 text-white/30 hover:text-white">
              <X size={16} />
            </button>
            <div className="w-14 h-14 rounded-full bg-red-400/10 flex items-center justify-center mx-auto mb-4">
              <AlertTriangle size={28} className="text-red-400" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">{t('tracking.cancelThisOrder')}</h3>
            <p className="text-white/40 text-sm mb-6">
              {t('tracking.cancelConfirmDesc', { id: order.id })}
            </p>
            <div className="flex gap-3">
              <button onClick={() => setShowCancelModal(false)} className="btn-outline flex-1 !py-3">{t('tracking.noKeepIt')}</button>
              <button onClick={handleCancelOrder} className="flex-1 py-3 px-4 rounded-xl bg-red-500 text-white font-semibold text-sm hover:bg-red-600 transition-all">
                {t('tracking.yesCancel')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

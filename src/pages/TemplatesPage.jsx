import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Package, ShoppingCart, Trash2, Edit3, Plus, Calendar, RotateCcw, ArrowLeft } from 'lucide-react';
import { useBulk } from '../contexts/BulkContext';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

export default function TemplatesPage() {
  const { t } = useTranslation();
  const { orderTemplates, deleteTemplate, markTemplateUsed, updateTemplateRecurrence } = useBulk();
  const { setCartItems } = useCart();
  const { isAuthenticated, isBusinessVerified } = useAuth();
  const navigate = useNavigate();
  const [editingRecurrence, setEditingRecurrence] = useState(null);

  if (!isAuthenticated) {
    return (
      <div className="page-container py-20 text-center">
        <Package size={64} className="text-white/15 mx-auto mb-6" />
        <h1 className="text-2xl font-bold text-white mb-2">{t('templates.loginRequired')}</h1>
        <p className="text-white/40 mb-6">{t('templates.loginDesc')}</p>
        <Link to="/login" className="btn-cyan">{t('templates.login')}</Link>
      </div>
    );
  }

  const handleReorder = (template) => {
    markTemplateUsed(template.id);
    const items = template.items.map(item => ({
      cartKey: `${item.productId}-reorder-${Date.now()}-${Math.random()}`,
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
    setCartItems(items);
    navigate('/cart');
  };

  const handleSetRecurrence = (tplId, frequency) => {
    updateTemplateRecurrence(tplId, !!frequency, frequency);
    setEditingRecurrence(null);
  };

  return (
    <div className="page-container py-8">
      <Link to={isBusinessVerified ? '/business-dashboard' : '/profile'} className="inline-flex items-center gap-2 text-white/50 text-sm hover:text-green-400 transition-colors mb-6">
        <ArrowLeft size={16} /> {t('templates.back')}
      </Link>

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">{t('templates.title')}</h1>
          <p className="text-white/40 text-sm">{t('templates.savedTemplates', { count: orderTemplates.length })}</p>
        </div>
        <Link to="/shop?bulk=1" className="btn-cyan !py-2.5 !px-5 !text-sm"><Plus size={14} /> {t('templates.newTemplate')}</Link>
      </div>

      {orderTemplates.length === 0 ? (
        <div className="glass-card p-16 text-center">
          <Package size={56} className="text-white/10 mx-auto mb-4" />
          <h2 className="text-lg font-semibold text-white/60 mb-2">{t('templates.noTemplates')}</h2>
          <p className="text-white/30 text-sm mb-6 max-w-sm mx-auto">
            {t('templates.noTemplatesDesc')}
          </p>
          <Link to="/shop?bulk=1" className="btn-cyan">{t('templates.placeBulkOrder')}</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orderTemplates.map(tpl => (
            <div key={tpl.id} className="glass-card p-6">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h2 className="text-white font-bold text-lg">{tpl.name}</h2>
                    {tpl.isRecurring && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-400 text-[0.6rem] font-bold flex items-center gap-1">
                        <RotateCcw size={10} /> {tpl.recurrenceFrequency}
                      </span>
                    )}
                  </div>
                  <p className="text-white/30 text-xs">
                    {t('templates.created')}: {new Date(tpl.createdAt).toLocaleDateString()}
                    {tpl.lastUsedAt && ` · ${t('templates.lastUsed')}: ${new Date(tpl.lastUsedAt).toLocaleDateString()}`}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => handleReorder(tpl)} className="btn-cyan !py-2 !px-5 !text-sm">
                    <ShoppingCart size={14} /> {t('templates.reorderNow')}
                  </button>
                  <button
                    onClick={() => setEditingRecurrence(editingRecurrence === tpl.id ? null : tpl.id)}
                    className="btn-outline !py-2 !px-3 !text-sm"
                    title={t('templates.scheduleRecurring')}
                  >
                    <Calendar size={14} />
                  </button>
                  <button onClick={() => deleteTemplate(tpl.id)} className="p-2 rounded-xl border border-red-400/20 text-red-400/50 hover:text-red-400 hover:bg-red-400/5 transition-all">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              {/* Recurrence Settings */}
              {editingRecurrence === tpl.id && (
                <div className="mb-4 p-3 rounded-xl bg-white/3 border border-white/8">
                  <p className="text-white/50 text-xs font-medium mb-2">{t('templates.scheduleRecurring')}</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { key: 'Weekly', label: t('templates.weekly') },
                      { key: 'Bi-weekly', label: t('templates.biWeekly') },
                      { key: 'Monthly', label: t('templates.monthly') },
                    ].map(freq => (
                      <button
                        key={freq.key}
                        onClick={() => handleSetRecurrence(tpl.id, freq.key)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                          tpl.recurrenceFrequency === freq.key
                            ? 'bg-green-400/15 text-green-400 border border-green-400/25'
                            : 'bg-white/5 text-white/40 border border-white/10 hover:text-white'
                        }`}
                      >
                        {freq.label}
                      </button>
                    ))}
                    {tpl.isRecurring && (
                      <button onClick={() => handleSetRecurrence(tpl.id, null)} className="px-3 py-1.5 rounded-lg text-xs font-medium text-red-400/60 hover:text-red-400 bg-red-400/5 border border-red-400/10">
                        {t('templates.remove')}
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Items list */}
              <div className="border-t border-white/8 pt-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1">
                  {tpl.items?.map((item, i) => (
                    <div key={i} className="flex items-center justify-between py-1">
                      <span className="text-white/60 text-sm">{item.productName}</span>
                      <span className="text-white/30 text-xs">{item.weightLabel} × {item.quantity} = ₹{(item.unitPrice * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-end mt-3 pt-3 border-t border-white/5">
                  <span className="text-green-400 font-bold">{t('templates.estTotal')}: ₹{(tpl.estimatedTotal || 0).toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

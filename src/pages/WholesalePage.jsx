import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Phone, MessageCircle, CheckCircle, Send } from 'lucide-react';
import { wholesalePricingTiers, testimonials, settings } from '../data/seedData';

const featureKeys = [
  ['tier1Feature1', 'tier1Feature2', 'tier1Feature3'],
  ['tier2Feature1', 'tier2Feature2', 'tier2Feature3', 'tier2Feature4'],
  ['tier3Feature1', 'tier3Feature2', 'tier3Feature3', 'tier3Feature4', 'tier3Feature5'],
];

const testimonialKeys = [
  { quote: 'testimonial1Quote', name: 'testimonial1Name' },
  { quote: 'testimonial2Quote', name: 'testimonial2Name' },
  { quote: 'testimonial3Quote', name: 'testimonial3Name' },
];

export default function WholesalePage() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({ businessName:'', type:'restaurant', gstNumber:'', quantity:'', frequency:'weekly', contactName:'', phone:'', email:'' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };
  const update = (field, value) => setFormData(p => ({...p, [field]: value}));

  return (
    <div>
      <section className="py-16 md:py-24 bg-navy-900/30">
        <div className="page-container text-center">
          <span className="badge-pill mb-6">{t('wholesale.badge')}</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">{t('wholesale.title')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">{t('wholesale.titleHighlight')}</span></h1>
          <p className="text-white/50 max-w-lg mx-auto mb-8">{t('wholesale.subtitle')}</p>
          <a href="#register" className="btn-cyan text-base">{t('wholesale.registerBusiness')}</a>
        </div>
      </section>

      <section className="py-16">
        <div className="page-container">
          <h2 className="section-title text-center text-2xl mb-12">{t('wholesale.bulkPricingTiers')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {wholesalePricingTiers.map((tier, i) => (
              <div key={i} className={`glass-card p-6 ${i === 2 ? 'border-2 border-green-400/30 relative' : ''}`}>
                {i === 2 && <span className="absolute -top-3 left-1/2 -translate-x-1/2 badge-pill !text-[0.7rem]">{t('wholesale.bestValue')}</span>}
                <h3 className="text-3xl font-bold text-white mb-1">{tier.tier}</h3>
                <p className="text-green-400 text-2xl font-bold mb-2">{tier.discount} <span className="text-white/40 text-sm font-normal">{t('wholesale.discountLabel')}</span></p>
                <p className="text-white/40 text-xs mb-4">{t('wholesale.minLabel', { min: tier.minimumOrder })}</p>
                <ul className="space-y-2">
                  {tier.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-white/60"><CheckCircle size={14} className="text-green-400 shrink-0" />{featureKeys[i] && featureKeys[i][j] ? t(`wholesale.${featureKeys[i][j]}`, f) : f}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="register" className="py-16 bg-navy-900/30">
        <div className="page-container max-w-2xl mx-auto">
          <h2 className="section-title text-center text-2xl mb-8">{t('wholesale.registerBusiness')}</h2>
          {submitted ? (
            <div className="glass-card p-8 text-center">
              <CheckCircle size={48} className="text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">{t('wholesale.applicationReceived')}</h3>
              <p className="text-white/50 text-sm">{t('wholesale.teamWillContact')}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="glass-card p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input placeholder={t('wholesale.businessName')} value={formData.businessName} onChange={e => update('businessName', e.target.value)} className="glass-input" required />
                <select value={formData.type} onChange={e => update('type', e.target.value)} className="glass-input appearance-none">
                  <option className="bg-navy-900" value="restaurant">{t('wholesale.restaurant')}</option>
                  <option className="bg-navy-900" value="hotel">{t('wholesale.hotel')}</option>
                  <option className="bg-navy-900" value="apartment">{t('wholesale.apartmentComplex')}</option>
                  <option className="bg-navy-900" value="function-hall">{t('wholesale.functionHall')}</option>
                  <option className="bg-navy-900" value="mess">{t('wholesale.messCanteen')}</option>
                  <option className="bg-navy-900" value="reseller">{t('wholesale.reseller')}</option>
                  <option className="bg-navy-900" value="other">{t('wholesale.other')}</option>
                </select>
                <input placeholder={t('wholesale.gstNumber')} value={formData.gstNumber} onChange={e => update('gstNumber', e.target.value)} className="glass-input" />
                <input placeholder={t('wholesale.monthlyQuantity')} value={formData.quantity} onChange={e => update('quantity', e.target.value)} className="glass-input" />
                <input placeholder={t('wholesale.contactPerson')} value={formData.contactName} onChange={e => update('contactName', e.target.value)} className="glass-input" required />
                <input placeholder={t('wholesale.phone')} value={formData.phone} onChange={e => update('phone', e.target.value)} className="glass-input" required />
                <input placeholder={t('wholesale.email')} type="email" value={formData.email} onChange={e => update('email', e.target.value)} className="glass-input md:col-span-2" required />
              </div>
              <button type="submit" className="btn-cyan w-full !py-3"><Send size={16} /> {t('wholesale.submitApplication')}</button>
            </form>
          )}
        </div>
      </section>

      <section className="py-16">
        <div className="page-container">
          <h2 className="section-title text-center text-2xl mb-8">{t('wholesale.b2bTestimonials')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((tst, i) => (
              <div key={tst.id} className="glass-card p-6">
                <p className="text-white/60 text-sm leading-relaxed italic mb-4">"{testimonialKeys[i] ? t(`wholesale.${testimonialKeys[i].quote}`, tst.quoteText) : tst.quoteText}"</p>
                <p className="text-green-400 font-semibold text-sm">{testimonialKeys[i] ? t(`wholesale.${testimonialKeys[i].name}`, tst.businessName) : tst.businessName}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="page-container text-center">
          <div className="glass-card p-6 max-w-md mx-auto">
            <h3 className="text-white font-semibold mb-3">{t('wholesale.accountManager')}</h3>
            <p className="text-white/50 text-sm mb-4">{t('wholesale.accountManagerDesc')}</p>
            <div className="flex gap-3 justify-center">
              <a href={`tel:${settings.phone}`} className="btn-outline !py-2.5 !px-6 !text-sm"><Phone size={14} /> {t('wholesale.call')}</a>
              <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" className="btn-cyan !py-2.5 !px-6 !text-sm"><MessageCircle size={14} /> {t('wholesale.whatsapp')}</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

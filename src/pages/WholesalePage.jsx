import { useState } from 'react';
import { Phone, MessageCircle, CheckCircle, Send } from 'lucide-react';
import { wholesalePricingTiers, testimonials, settings } from '../data/seedData';

export default function WholesalePage() {
  const [formData, setFormData] = useState({ businessName:'', type:'restaurant', gstNumber:'', quantity:'', frequency:'weekly', contactName:'', phone:'', email:'' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };
  const update = (field, value) => setFormData(p => ({...p, [field]: value}));

  return (
    <div>
      {/* Hero */}
      <section className="py-16 md:py-24 bg-navy-900/30">
        <div className="page-container text-center">
          <span className="badge-pill mb-6">B2B Wholesale</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Premium Bulk Pricing for <span className="text-gradient-cyan">Your Business</span></h1>
          <p className="text-white/50 max-w-lg mx-auto mb-8">Restaurants, hotels, and resellers — get the freshest fish at wholesale rates with dedicated support.</p>
          <a href="#register" className="btn-cyan text-base">Register Your Business</a>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-16">
        <div className="page-container">
          <h2 className="section-title text-center text-2xl mb-12">Bulk Pricing Tiers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {wholesalePricingTiers.map((tier, i) => (
              <div key={i} className={`glass-card p-6 ${i === 2 ? 'border-2 border-cyan-400/30 relative' : ''}`}>
                {i === 2 && <span className="absolute -top-3 left-1/2 -translate-x-1/2 badge-pill !text-[0.7rem]">Best Value</span>}
                <h3 className="text-3xl font-bold text-white mb-1">{tier.tier}</h3>
                <p className="text-cyan-400 text-2xl font-bold mb-2">{tier.discount} <span className="text-white/40 text-sm font-normal">discount</span></p>
                <p className="text-white/40 text-xs mb-4">Min: {tier.minimumOrder}</p>
                <ul className="space-y-2">
                  {tier.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-white/60"><CheckCircle size={14} className="text-cyan-400 shrink-0" />{f}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section id="register" className="py-16 bg-navy-900/30">
        <div className="page-container max-w-2xl mx-auto">
          <h2 className="section-title text-center text-2xl mb-8">Register Your Business</h2>
          {submitted ? (
            <div className="glass-card p-8 text-center">
              <CheckCircle size={48} className="text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Application Received!</h3>
              <p className="text-white/50 text-sm">Our team will contact you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="glass-card p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input placeholder="Business Name *" value={formData.businessName} onChange={e => update('businessName', e.target.value)} className="glass-input" required />
                <select value={formData.type} onChange={e => update('type', e.target.value)} className="glass-input appearance-none">
                  <option className="bg-navy-900" value="restaurant">Restaurant</option>
                  <option className="bg-navy-900" value="hotel">Hotel</option>
                  <option className="bg-navy-900" value="reseller">Reseller</option>
                  <option className="bg-navy-900" value="other">Other</option>
                </select>
                <input placeholder="GST Number" value={formData.gstNumber} onChange={e => update('gstNumber', e.target.value)} className="glass-input" />
                <input placeholder="Monthly Quantity Needed (kg)" value={formData.quantity} onChange={e => update('quantity', e.target.value)} className="glass-input" />
                <input placeholder="Contact Person *" value={formData.contactName} onChange={e => update('contactName', e.target.value)} className="glass-input" required />
                <input placeholder="Phone *" value={formData.phone} onChange={e => update('phone', e.target.value)} className="glass-input" required />
                <input placeholder="Email *" type="email" value={formData.email} onChange={e => update('email', e.target.value)} className="glass-input md:col-span-2" required />
              </div>
              <button type="submit" className="btn-cyan w-full !py-3"><Send size={16} /> Submit Application</button>
            </form>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="page-container">
          <h2 className="section-title text-center text-2xl mb-8">What Our B2B Clients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <div key={t.id} className="glass-card p-6">
                <p className="text-white/60 text-sm leading-relaxed italic mb-4">"{t.quoteText}"</p>
                <p className="text-cyan-400 font-semibold text-sm">{t.businessName}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Account Manager */}
      <section className="py-12">
        <div className="page-container text-center">
          <div className="glass-card p-6 max-w-md mx-auto">
            <h3 className="text-white font-semibold mb-3">Your Account Manager</h3>
            <p className="text-white/50 text-sm mb-4">Direct line for all wholesale inquiries</p>
            <div className="flex gap-3 justify-center">
              <a href={`tel:${settings.phone}`} className="btn-outline !py-2.5 !px-6 !text-sm"><Phone size={14} /> Call</a>
              <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" className="btn-cyan !py-2.5 !px-6 !text-sm"><MessageCircle size={14} /> WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState } from 'react';
import { Send, MessageCircle, Phone, Mail, MapPin, Clock, CheckCircle } from 'lucide-react';
import { settings } from '../data/seedData';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: 'general', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };
  const update = (field, value) => setFormData(p => ({ ...p, [field]: value }));

  return (
    <div className="page-container py-8">
      <h1 className="section-title text-2xl md:text-3xl mb-2 text-center">Contact Us</h1>
      <p className="section-subtitle text-center mb-12">We'd love to hear from you. Reach out through any channel below.</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Form */}
        <div>
          {submitted ? (
            <div className="glass-card p-8 text-center">
              <CheckCircle size={48} className="text-green-400 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-white mb-2">Message Sent!</h2>
              <p className="text-white/50 text-sm">We'll respond within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="glass-card p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input placeholder="Full Name *" value={formData.name} onChange={e => update('name', e.target.value)} className="glass-input" required />
                <input placeholder="Phone *" value={formData.phone} onChange={e => update('phone', e.target.value)} className="glass-input" required />
                <input type="email" placeholder="Email *" value={formData.email} onChange={e => update('email', e.target.value)} className="glass-input md:col-span-2" required />
              </div>
              <select value={formData.subject} onChange={e => update('subject', e.target.value)} className="glass-input w-full appearance-none">
                <option className="bg-navy-900" value="general">General Inquiry</option>
                <option className="bg-navy-900" value="order">Order Issue</option>
                <option className="bg-navy-900" value="wholesale">Wholesale Inquiry</option>
                <option className="bg-navy-900" value="feedback">Feedback</option>
                <option className="bg-navy-900" value="complaint">Complaint</option>
              </select>
              <textarea placeholder="Your message..." value={formData.message} onChange={e => update('message', e.target.value)} className="glass-input w-full min-h-[120px] resize-none" required />
              <button type="submit" className="btn-cyan w-full !py-3"><Send size={16} /> Send Message</button>
            </form>
          )}
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <div className="glass-card p-6">
            <h3 className="text-white font-semibold mb-4">Get in Touch</h3>
            <div className="space-y-4">
              {[
                { icon: <MapPin size={18} />, label: 'Address', value: settings.address },
                { icon: <Phone size={18} />, label: 'Phone', value: settings.phone },
                { icon: <Mail size={18} />, label: 'Email', value: settings.email },
                { icon: <Clock size={18} />, label: 'Hours', value: 'Daily 7:00 AM — 9:00 PM' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-0.5">{item.icon}</span>
                  <div>
                    <p className="text-white/30 text-xs uppercase tracking-wider">{item.label}</p>
                    <p className="text-white/70 text-sm">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Contact */}
          <div className="glass-card p-6">
            <h3 className="text-white font-semibold mb-4">Quick Contact</h3>
            <div className="grid grid-cols-2 gap-3">
              <a href={`tel:${settings.phone}`} className="btn-outline !py-3 !text-sm"><Phone size={14} /> Call Us</a>
              <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" className="btn-cyan !py-3 !text-sm"><MessageCircle size={14} /> WhatsApp</a>
            </div>
          </div>

          {/* Map */}
          <div className="glass-card overflow-hidden">
            <iframe src={settings.googleMapsEmbed} width="100%" height="250" style={{ border: 0 }} allowFullScreen loading="lazy" className="block" />
          </div>
        </div>
      </div>
    </div>
  );
}

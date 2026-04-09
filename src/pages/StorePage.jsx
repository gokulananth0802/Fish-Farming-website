import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react';
import { settings } from '../data/seedData';

export default function StorePage() {
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const today = new Date().getDay();

  return (
    <div className="page-container py-8">
      <h1 className="section-title text-2xl md:text-3xl mb-8">Our Store</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Info */}
        <div className="space-y-6">
          <div className="glass-card p-6">
            <h2 className="text-white font-semibold text-lg mb-4">{settings.storeName}</h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3"><MapPin size={16} className="text-cyan-400 shrink-0 mt-0.5" /><p className="text-white/60">{settings.address}</p></div>
              <div className="flex items-center gap-3"><Phone size={16} className="text-cyan-400" /><a href={`tel:${settings.phone}`} className="text-white/60 hover:text-cyan-400 transition-colors">{settings.phone}</a></div>
            </div>
            <div className="flex gap-3 mt-5">
              <a href={`tel:${settings.phone}`} className="btn-outline flex-1 !py-2.5 !text-sm"><Phone size={14} /> Call</a>
              <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" className="btn-cyan flex-1 !py-2.5 !text-sm"><MessageCircle size={14} /> WhatsApp</a>
            </div>
          </div>

          {/* Hours */}
          <div className="glass-card p-6">
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2"><Clock size={18} className="text-cyan-400" /> Store Hours</h3>
            <div className="space-y-2">
              {Object.entries(settings.storeHours).map(([day, hours], i) => {
                const isToday = dayNames[today].toLowerCase() === day;
                return (
                  <div key={day} className={`flex justify-between text-sm py-2 px-3 rounded-lg ${isToday ? 'bg-cyan-400/8 border border-cyan-400/15' : ''}`}>
                    <span className={`capitalize ${isToday ? 'text-cyan-400 font-semibold' : 'text-white/60'}`}>{day} {isToday && '(Today)'}</span>
                    <span className={isToday ? 'text-white font-semibold' : 'text-white/50'}>{hours.open} — {hours.close}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pickup Process */}
          <div className="glass-card p-6">
            <h3 className="text-white font-semibold mb-4">Pickup Process</h3>
            <div className="space-y-4">
              {['Place your order online & select "Store Pickup"', 'Receive confirmation with your Order ID', 'Visit our store during business hours', 'Show your Order ID at the counter & collect'].map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-cyan-400/15 text-cyan-400 text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                  <p className="text-white/60 text-sm">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Map & Gallery */}
        <div className="space-y-6">
          <div className="glass-card overflow-hidden">
            <iframe src={settings.googleMapsEmbed} width="100%" height="350" style={{ border: 0 }} allowFullScreen loading="lazy" className="block" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {['https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=400', 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400', 'https://images.unsplash.com/photo-1565680018093-ebb6e57e4e36?w=400', 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400'].map((img, i) => (
              <div key={i} className="rounded-2xl overflow-hidden border border-white/8 h-36">
                <img src={img} alt={`Store photo ${i+1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useTranslation } from 'react-i18next';
import { MapPin, Phone, MessageCircle, Clock, Truck } from 'lucide-react';
import { settings, businessHours } from '../data/seedData';

const dayKeyMap = {
  'Monday': 'dayMonday',
  'Tuesday': 'dayTuesday',
  'Wednesday': 'dayWednesday',
  'Thursday': 'dayThursday',
  'Friday': 'dayFriday',
  'Saturday': 'daySaturday',
  'Sunday': 'daySunday',
};

export default function StorePage() {
  const { t } = useTranslation();

  const dayName = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const todayHours = businessHours?.find(h => h.day === dayName);

  return (
    <div className="page-container py-8 max-w-3xl mx-auto">
      <h1 className="section-title text-2xl md:text-3xl mb-8 text-center">{t('store.title')}</h1>

      <div className="glass-card p-6 mb-6">
        <div className="flex items-start gap-3 mb-6">
          <MapPin size={18} className="text-green-400 shrink-0 mt-1" />
          <div>
            <p className="text-white font-semibold">{settings.storeName}</p>
            <p className="text-white/50 text-sm">{settings.address}</p>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-white/50 text-xs uppercase tracking-wider mb-3 flex items-center gap-2">
            <Clock size={14} /> {t('store.storeHours')}
          </h3>
          <div className="space-y-1.5">
            {businessHours?.map((h, i) => (
              <div key={i} className={`flex justify-between text-sm rounded-lg px-3 py-2 ${h.day === dayName ? 'bg-green-400/10 border border-green-400/20' : ''}`}>
                <span className={`${h.day === dayName ? 'text-green-400 font-semibold' : 'text-white/60'}`}>
                  {t(`store.${dayKeyMap[h.day]}`, h.day)} {h.day === dayName && `(${t('store.today')})`}
                </span>
                <span className={`${h.day === dayName ? 'text-green-400 font-semibold' : 'text-white/50'}`}>{h.hours}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <a href={`tel:${settings.phone}`} className="btn-outline !py-3 !text-sm"><Phone size={14} /> {t('store.call')}</a>
          <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" className="btn-cyan !py-3 !text-sm"><MessageCircle size={14} /> {t('store.whatsapp')}</a>
        </div>
      </div>

      <div className="glass-card overflow-hidden mb-6">
        <iframe src={settings.googleMapsEmbed} width="100%" height="300" style={{ border: 0 }} allowFullScreen loading="lazy" className="block" />
      </div>

      <div className="glass-card p-6">
        <h3 className="text-white font-semibold mb-4 flex items-center gap-2"><Truck size={16} className="text-green-400" /> {t('store.pickupProcess')}</h3>
        <div className="space-y-4">
          {[t('store.step1'), t('store.step2'), t('store.step3'), t('store.step4')].map((step, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-full bg-green-400/10 border border-green-400/20 flex items-center justify-center shrink-0 text-green-400 text-xs font-bold">{i + 1}</div>
              <p className="text-white/60 text-sm pt-0.5">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

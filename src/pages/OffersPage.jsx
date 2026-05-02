import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Gift, Tag, Copy, Check, Heart, Send } from 'lucide-react';
import { seasonalOffers, coupons, loyaltyTiers, settings } from '../data/seedData';

const seasonalKeys = [
  { title: 'seasonal1Title', desc: 'seasonal1Desc', discount: 'seasonal1Discount' },
  { title: 'seasonal2Title', desc: 'seasonal2Desc', discount: 'seasonal2Discount' },
  { title: 'seasonal3Title', desc: 'seasonal3Desc', discount: 'seasonal3Discount' },
];
const couponKeys = ['coupon1Desc', 'coupon2Desc', 'coupon3Desc', 'coupon4Desc'];
const tierKeys = [
  { name: 'tierSilver', perks: 'tierSilverPerks' },
  { name: 'tierGold', perks: 'tierGoldPerks' },
  { name: 'tierPlatinum', perks: 'tierPlatinumPerks' },
];

export default function OffersPage() {
  const { t } = useTranslation();
  const [copiedCode, setCopiedCode] = useState(null);
  const [referCopied, setReferCopied] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleCopy = (code) => { navigator.clipboard.writeText(code); setCopiedCode(code); setTimeout(() => setCopiedCode(null), 2000); };
  const handleReferCopy = () => { navigator.clipboard.writeText(`${window.location.origin}/?ref=FARMFRESH100`); setReferCopied(true); setTimeout(() => setReferCopied(false), 2000); };

  return (
    <div className="page-container py-8">
      {seasonalOffers?.length > 0 && (
        <section className="mb-12">
          <h2 className="section-title text-xl mb-6 flex items-center gap-2">{t('offers.seasonalSpecials')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {seasonalOffers.map((offer, i) => (
              <div key={i} className="glass-card-hover p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-green-400/10 to-transparent rounded-bl-3xl" />
                <span className="text-4xl mb-3 block">{offer.emoji}</span>
                <h3 className="text-white font-semibold mb-1">{seasonalKeys[i] ? t(`offers.${seasonalKeys[i].title}`, offer.title) : offer.title}</h3>
                <p className="text-white/40 text-xs mb-2 leading-relaxed">{seasonalKeys[i] ? t(`offers.${seasonalKeys[i].desc}`, offer.description) : offer.description}</p>
                <p className="text-green-400 font-bold text-lg">{seasonalKeys[i] ? t(`offers.${seasonalKeys[i].discount}`, offer.discount) : offer.discount}</p>
                {offer.minOrder && <p className="text-white/30 text-xs">{t('offers.minOrder', { amount: offer.minOrder })}</p>}
              </div>
            ))}
          </div>
        </section>
      )}
      {coupons?.length > 0 && (
        <section className="mb-12">
          <h2 className="section-title text-xl mb-6 flex items-center gap-2">{t('offers.availableCoupons')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {coupons.map((coupon, i) => (
              <div key={i} className="glass-card p-5 flex items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold text-sm mb-1">{couponKeys[i] ? t(`offers.${couponKeys[i]}`, coupon.description) : coupon.description}</p>
                  {coupon.minOrder && <p className="text-white/30 text-xs">{t('offers.minOrder', { amount: coupon.minOrder })}</p>}
                  {coupon.expiresAt && <p className="text-white/25 text-[0.65rem] mt-1">{t('offers.expires', { date: coupon.expiresAt })}</p>}
                </div>
                <button onClick={() => handleCopy(coupon.code)} className={`shrink-0 px-4 py-2 rounded-xl border text-sm font-mono font-bold transition-all ${copiedCode === coupon.code ? 'bg-green-400/15 border-green-400/30 text-green-400' : 'bg-white/5 border-white/10 text-white hover:border-green-400/30'}`}>
                  {copiedCode === coupon.code ? <><Check size={14} className="inline mr-1" />{t('offers.copied')}</> : <><Copy size={14} className="inline mr-1" />{coupon.code}</>}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
      <section className="mb-12">
        <div className="glass-card p-6 md:p-8 bg-gradient-to-r from-green-400/5 to-emerald-400/5 border border-green-400/15">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-400/15 flex items-center justify-center shrink-0"><Gift size={22} className="text-green-400" /></div>
            <div className="flex-1">
              <h3 className="text-white font-semibold text-lg mb-1">{t('offers.referAndEarn')}</h3>
              <p className="text-white/40 text-sm mb-4">{t('offers.referralDesc')}</p>
              <button onClick={handleReferCopy} className="btn-outline !py-2.5 !px-6 !text-sm">{referCopied ? t('offers.copiedLink') : t('offers.copyLink')}</button>
            </div>
          </div>
        </div>
      </section>
      {loyaltyTiers?.length > 0 && (
        <section className="mb-12">
          <h2 className="section-title text-xl mb-6">{t('offers.loyaltyTiers')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {loyaltyTiers.map((tier, i) => (
              <div key={i} className="glass-card p-5 text-center">
                <span className="text-3xl mb-2 block">{i === 0 ? '🥈' : i === 1 ? '🥇' : '💎'}</span>
                <h3 className="text-white font-semibold text-sm mb-1">{tierKeys[i] ? t(`offers.${tierKeys[i].name}`, tier.tierName) : tier.tierName}</h3>
                <p className="text-green-400 text-xs font-medium">{tier.minPoints}+ {t('offers.points')}</p>
                <p className="text-white/30 text-[0.65rem] mt-1">{tierKeys[i] ? t(`offers.${tierKeys[i].perks}`, tier.perks) : tier.perks}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      <section>
        <div className="glass-card p-6 text-center">
          <h3 className="text-white font-semibold text-lg mb-2">{t('offers.freshDeals')}</h3>
          <p className="text-white/40 text-sm mb-4">{t('offers.subscribeDesc')}</p>
          {subscribed ? (
            <p className="text-green-400 font-semibold">{t('offers.subscribed')}</p>
          ) : (
            <form onSubmit={e => { e.preventDefault(); setSubscribed(true); }} className="flex gap-3 max-w-md mx-auto">
              <input type="email" placeholder={t('offers.emailPlaceholder')} value={email} onChange={e => setEmail(e.target.value)} className="glass-input flex-1" required />
              <button type="submit" className="btn-cyan !py-2.5"><Send size={16} /></button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

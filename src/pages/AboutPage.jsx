import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Leaf, Eye, Tractor, Snowflake, Truck, Lock, Award, Heart, Fish, Sprout } from 'lucide-react';
import { settings } from '../data/seedData';

export default function AboutPage() {
  const { t } = useTranslation();

  return (
    <div>
      {/* Hero Section */}
      <section className="py-16 md:py-24">
        <div className="page-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="badge-pill mb-6">{t('about.ourStory')}</span>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-[1.1] mb-6">
                {t('about.titleFrom')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">{t('about.titleFarm')}</span> {t('about.titleToYour')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-300">{t('about.titleTable')}</span>
              </h1>
              <p className="text-white/50 leading-relaxed mb-6">
                {t('about.description')}
              </p>
              <p className="text-green-400 italic text-sm flex items-center gap-2">
                <span className="w-8 h-px bg-green-400" />
                {t('about.family')}
              </p>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600&q=80"
                  alt="SSRJ Farms"
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="page-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-8">
              <div className="w-12 h-12 rounded-xl bg-green-400/10 border border-green-400/20 flex items-center justify-center mb-5">
                <Leaf size={22} className="text-green-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{t('about.ourMission')}</h3>
              <p className="text-white/45 leading-relaxed text-sm">
                {t('about.missionDesc')}
              </p>
            </div>
            <div className="glass-card p-8">
              <div className="w-12 h-12 rounded-xl bg-green-400/10 border border-green-400/20 flex items-center justify-center mb-5">
                <Eye size={22} className="text-green-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{t('about.ourVision')}</h3>
              <p className="text-white/45 leading-relaxed text-sm">
                {t('about.visionDesc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-16 bg-navy-900/30">
        <div className="page-container">
          <h2 className="section-title text-center text-2xl md:text-3xl italic mb-12">
            {t('about.whatMakesDifferent')}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: <Fish size={24} />, title: t('about.pondGrownFish'), desc: t('about.pondGrownFishDesc') },
              { icon: <Heart size={24} />, title: t('about.freeRangePoultry'), desc: t('about.freeRangePoultryDesc') },
              { icon: <Sprout size={24} />, title: t('about.farmFreshVeggies'), desc: t('about.farmFreshVeggiesDesc') },
              { icon: <Tractor size={24} />, title: t('about.ownSupplyChain'), desc: t('about.ownSupplyChainDesc') },
            ].map((step, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-green-400/10 border border-green-400/20 flex items-center justify-center mx-auto mb-4 text-green-400">
                  {step.icon}
                </div>
                <h3 className="text-white font-semibold mb-2">{step.title}</h3>
                <p className="text-white/40 text-xs leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Farm to Door Journey */}
      <section className="py-16">
        <div className="page-container">
          <h2 className="section-title text-center text-2xl md:text-3xl italic mb-12">
            {t('about.farmToYourDoor')}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: <Tractor size={24} />, title: t('about.harvestedFresh'), desc: t('about.harvestedFreshDesc') },
              { icon: <Snowflake size={24} />, title: t('about.icePacked'), desc: t('about.icePackedDesc') },
              { icon: <Truck size={24} />, title: t('about.dispatched'), desc: t('about.dispatchedDesc') },
              { icon: <Lock size={24} />, title: t('about.atYourDoor'), desc: t('about.atYourDoorDesc') },
            ].map((step, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-green-400/10 border border-green-400/20 flex items-center justify-center mx-auto mb-4 text-green-400">
                  {step.icon}
                </div>
                <h3 className="text-white font-semibold mb-2">{step.title}</h3>
                <p className="text-white/40 text-xs leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="py-16 bg-navy-900/30">
        <div className="page-container">
          <h2 className="section-title text-center text-2xl md:text-3xl italic mb-12">
            {t('about.whoWeServe')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { emoji: '🏠', title: t('about.apartmentResidents'), desc: t('about.apartmentResidentsDesc') },
              { emoji: '🎉', title: t('about.functionHalls'), desc: t('about.functionHallsDesc') },
              { emoji: '🏨', title: t('about.hotelsRestaurants'), desc: t('about.hotelsRestaurantsDesc') },
              { emoji: '🍽️', title: t('about.messesCanteens'), desc: t('about.messesCanteensDesc') },
            ].map((item, i) => (
              <div key={i} className="glass-card p-6 text-center">
                <div className="text-4xl mb-4">{item.emoji}</div>
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-white/40 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FSSAI Certification */}
      <section className="py-16">
        <div className="page-container text-center">
          <div className="inline-block glass-card px-10 py-8">
            <p className="text-green-400 text-xs font-semibold uppercase tracking-[0.15em] mb-3">{t('about.qualityCertification')}</p>
            <p className="text-3xl md:text-4xl font-bold italic text-white mb-2">{t('about.fssaiCertified')}</p>
            <p className="text-white/40 text-sm">{settings.fssaiLicense}</p>
            <div className="flex items-center justify-center gap-4 mt-4">
              <Award size={20} className="text-green-400" />
              <span className="text-white/50 text-xs">{t('about.hygieneAssured')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-navy-900/30">
        <div className="page-container text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">{t('about.readyToTaste')}</h2>
          <p className="text-white/50 mb-8 max-w-lg mx-auto">
            {t('about.ctaDescription')}
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/shop" className="btn-cyan">{t('about.shopNow')}</Link>
            <Link to="/wholesale" className="btn-outline">{t('about.bulkOrdersCta')}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

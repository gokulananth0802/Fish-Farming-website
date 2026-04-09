import { Link } from 'react-router-dom';
import { Anchor, Eye, Ship, Snowflake, Truck, Lock, Award } from 'lucide-react';
import { settings } from '../data/seedData';

export default function AboutPage() {
  return (
    <div>
      {/* Hero Section — "Beyond the Tide" */}
      <section className="py-16 md:py-24">
        <div className="page-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="badge-pill mb-6">Our Origin</span>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-[1.1] mb-6">
                Beyond the <span className="text-gradient-cyan">Tide.</span>
              </h1>
              <p className="text-white/50 leading-relaxed mb-6">
                Founded in the misty coastal enclaves of South India,
                Aquatic Premium was born from a singular obsession: to bridge
                the gap between the bioluminescent depths and the world's most
                discerning tables. We don't just source seafood; we curate a
                sensory journey that honors the ocean's rhythm and the heritage
                of artisanal fishing.
              </p>
              <p className="text-cyan-400 italic text-sm flex items-center gap-2">
                <span className="w-8 h-px bg-cyan-400" />
                Elias Thorne, Founder
              </p>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
                  alt="Founder"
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
              <div className="w-12 h-12 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center mb-5">
                <Anchor size={22} className="text-cyan-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">The Mission</h3>
              <p className="text-white/45 leading-relaxed text-sm">
                To redefine high-end seafood consumption by ensuring
                transparency from the catch to the kitchen, empowering artisanal
                fishing communities while protecting the delicate aquatic
                ecosystems that sustain us.
              </p>
            </div>
            <div className="glass-card p-8">
              <div className="w-12 h-12 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center mb-5">
                <Eye size={22} className="text-cyan-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">The Vision</h3>
              <p className="text-white/45 leading-relaxed text-sm">
                A world where the bioluminescent abyss is preserved and
                respected, and where every dining experience is a testament to
                the purity, ethics, and unparalleled beauty of the sea.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Journey to Your Door */}
      <section className="py-16 bg-navy-900/30">
        <div className="page-container">
          <h2 className="section-title text-center text-2xl md:text-3xl italic mb-12">
            The Journey to Your Door
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: <Anchor size={24} />, title: 'Fishermen', desc: 'Ethically harvested, certified coastal artisans.' },
              { icon: <Ship size={24} />, title: 'Transport', desc: 'Climate-controlled logistics with zero-delay tracking.' },
              { icon: <Snowflake size={24} />, title: 'Cold Storage', desc: 'Deep-freeze preservation at optimal frozen-to-fresh parameters.' },
              { icon: <Lock size={24} />, title: 'Your Door', desc: 'Donor-to-consumer luxury, delivered with care.' },
            ].map((step, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center mx-auto mb-4 text-cyan-400">
                  {step.icon}
                </div>
                <h3 className="text-white font-semibold mb-2">{step.title}</h3>
                <p className="text-white/40 text-xs leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FSSAI Certification */}
      <section className="py-16">
        <div className="page-container text-center">
          <div className="inline-block glass-card px-10 py-8">
            <p className="text-cyan-400 text-xs font-semibold uppercase tracking-[0.15em] mb-3">Quality Certification</p>
            <p className="text-3xl md:text-4xl font-bold italic text-white mb-2">FSSAI</p>
            <p className="text-white/40 text-sm">{settings.fssaiLicense}</p>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="py-16">
        <div className="page-container text-center">
          <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-cyan-400/30 mx-auto mb-4">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80"
              alt="Founder"
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="text-white font-bold text-lg">Elias Thorne</h3>
          <p className="text-cyan-400 text-xs font-semibold uppercase tracking-wider">Founder & Curator</p>
        </div>
      </section>
    </div>
  );
}

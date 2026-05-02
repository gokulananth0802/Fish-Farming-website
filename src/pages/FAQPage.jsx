import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown, Search, MessageCircle, Phone } from 'lucide-react';
import { faqs, settings } from '../data/seedData';

const categoryKeyMap = {
  'Freshness': 'catFreshness',
  'Delivery': 'catDelivery',
  'Cleaning': 'catCleaning',
  'Payments': 'catPayments',
  'Bulk Orders': 'catBulkOrders',
  'Refunds': 'catRefunds',
};

export default function FAQPage() {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [openFaq, setOpenFaq] = useState(null);

  // Map seedData FAQ index to translation keys
  const translatedFaqs = faqs.map((faq, index) => ({
    ...faq,
    question: t(`faq.q${index + 1}`, faq.question),
    answer: t(`faq.a${index + 1}`, faq.answer),
    translatedCategory: t(`faq.${categoryKeyMap[faq.category] || faq.category}`, faq.category),
  }));

  const faqCategories = [...new Set(faqs.map(f => f.category))];
  const filtered = searchTerm
    ? translatedFaqs.filter(f => f.question.toLowerCase().includes(searchTerm.toLowerCase()) || f.answer.toLowerCase().includes(searchTerm.toLowerCase()))
    : translatedFaqs;

  return (
    <div className="page-container py-8 max-w-3xl mx-auto">
      <h1 className="section-title text-2xl md:text-3xl mb-2 text-center">{t('faq.helpTitle')}</h1>
      <p className="section-subtitle text-center mb-8">{t('faq.helpSubtitle')}</p>

      {/* Search */}
      <div className="relative mb-8">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
        <input type="text" placeholder={t('faq.searchPlaceholder')} value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="glass-input w-full !pl-12 !py-3.5 !text-sm !rounded-2xl" />
      </div>

      {/* FAQ List */}
      {faqCategories.map(cat => {
        const catFaqs = filtered.filter(f => f.category === cat);
        if (catFaqs.length === 0) return null;
        const translatedCat = t(`faq.${categoryKeyMap[cat] || cat}`, cat);
        return (
          <div key={cat} className="mb-8">
            <h2 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 text-green-400/70">{translatedCat}</h2>
            <div className="space-y-2">
              {catFaqs.map(faq => (
                <div key={faq.id} className="glass-card overflow-hidden">
                  <button onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)} className="w-full flex items-center justify-between p-4 text-left">
                    <span className="text-white/80 text-sm font-medium pr-4">{faq.question}</span>
                    <ChevronDown size={16} className={`text-white/30 shrink-0 transition-transform ${openFaq === faq.id ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === faq.id && (
                    <div className="px-4 pb-4 -mt-1">
                      <p className="text-white/50 text-sm leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <p className="text-white/40 mb-4">{t('faq.noResults')}</p>
          <p className="text-white/30 text-sm">{t('faq.noResultsHint')}</p>
        </div>
      )}

      {/* Contact CTA */}
      <div className="glass-card p-6 text-center mt-8">
        <h3 className="text-white font-semibold mb-2">{t('faq.cantFind')}</h3>
        <p className="text-white/40 text-sm mb-4">{t('faq.supportHelp')}</p>
        <div className="flex gap-3 justify-center">
          <a href={`tel:${settings.phone}`} className="btn-outline !py-2.5 !px-6"><Phone size={14} /> {t('faq.call')}</a>
          <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" className="btn-cyan !py-2.5 !px-6"><MessageCircle size={14} /> {t('faq.whatsapp')}</a>
        </div>
      </div>
    </div>
  );
}

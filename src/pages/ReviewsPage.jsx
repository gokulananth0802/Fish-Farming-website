import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Star, ThumbsUp, Plus, Camera, Send } from 'lucide-react';
import { reviews as allReviews, products } from '../data/seedData';

export default function ReviewsPage() {
  const { t, i18n } = useTranslation();
  const [filter, setFilter] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, text: '', product: products[0]?.id || '' });

  const approvedReviews = allReviews.filter(r => r.status === 'approved');
  const filtered = filter > 0 ? approvedReviews.filter(r => r.rating === filter) : approvedReviews;

  const avgRating = approvedReviews.length > 0 ? (approvedReviews.reduce((s, r) => s + r.rating, 0) / approvedReviews.length).toFixed(1) : 0;
  const ratingDistribution = [5, 4, 3, 2, 1].map(r => ({ stars: r, count: approvedReviews.filter(rev => rev.rating === r).length }));

  const getProductName = (product) => {
    if (!product) return '';
    if (i18n.language !== 'en' && product.localName) return product.localName;
    return product.englishName;
  };

  return (
    <div className="page-container py-8">
      <h1 className="section-title text-2xl md:text-3xl mb-8">{t('reviews.title')}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div>
          <div className="glass-card p-6 mb-6">
            <div className="text-center mb-4">
              <p className="text-4xl font-bold text-white">{avgRating}</p>
              <div className="flex items-center justify-center gap-0.5 my-2">
                {[1,2,3,4,5].map(s => <Star key={s} size={18} className={s <= Math.round(avgRating) ? 'text-yellow-400 fill-yellow-400' : 'text-white/15'} />)}
              </div>
              <p className="text-white/40 text-sm">{t('reviews.avgReviews', { count: approvedReviews.length })}</p>
            </div>
            <div className="space-y-2">
              {ratingDistribution.map(({ stars, count }) => (
                <button key={stars} onClick={() => setFilter(filter === stars ? 0 : stars)} className="w-full flex items-center gap-2 group">
                  <span className={`text-xs w-7 ${filter === stars ? 'text-green-400 font-bold' : 'text-white/40'}`}>{stars}★</span>
                  <div className="flex-1 h-2 bg-white/8 rounded-full overflow-hidden">
                    <div className="h-full bg-yellow-400 rounded-full transition-all" style={{ width: `${approvedReviews.length > 0 ? (count/approvedReviews.length)*100 : 0}%` }} />
                  </div>
                  <span className="text-xs text-white/30 w-6 text-right">{count}</span>
                </button>
              ))}
            </div>
          </div>

          <button onClick={() => setShowForm(!showForm)} className="btn-cyan w-full !py-3">
            <Plus size={16} /> {t('reviews.writeReview')}
          </button>

          {showForm && (
            <div className="glass-card p-5 mt-4 space-y-3">
              <select value={newReview.product} onChange={e => setNewReview(p => ({...p, product: e.target.value}))} className="glass-input w-full appearance-none">
                {products.map(p => <option key={p.id} value={p.id} className="bg-navy-900">{getProductName(p)}</option>)}
              </select>
              <div className="flex gap-1">
                {[1,2,3,4,5].map(s => (
                  <button key={s} onClick={() => setNewReview(p => ({...p, rating: s}))}>
                    <Star size={24} className={s <= newReview.rating ? 'text-yellow-400 fill-yellow-400' : 'text-white/15'} />
                  </button>
                ))}
              </div>
              <textarea placeholder={t('reviews.writeYourReview')} value={newReview.text} onChange={e => setNewReview(p => ({...p, text: e.target.value}))} className="glass-input w-full min-h-[80px] resize-none" />
              <div className="flex gap-2">
                <button className="btn-outline !py-2 !px-3 !text-xs"><Camera size={14} /> {t('reviews.photo')}</button>
                <button className="btn-cyan flex-1 !py-2 !text-sm"><Send size={14} /> {t('reviews.submit')}</button>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-2 space-y-4">
          {filter > 0 && (
            <div className="flex items-center justify-between mb-2">
              <p className="text-white/50 text-sm">{t('reviews.showingStarReviews', { star: filter })}</p>
              <button onClick={() => setFilter(0)} className="text-green-400 text-sm hover:underline">{t('reviews.clearFilter')}</button>
            </div>
          )}
          {filtered.map(review => {
            const product = products.find(p => p.id === review.productId);
            return (
              <div key={review.id} className="glass-card p-5">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(s => <Star key={s} size={14} className={s <= review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-white/15'} />)}
                    </div>
                    {review.verified && <span className="text-green-400 text-[0.65rem] font-semibold">{t('reviews.verified')}</span>}
                  </div>
                  <span className="text-white/30 text-xs">{review.createdAt}</span>
                </div>
                <p className="text-white font-semibold text-sm mb-1">{review.reviewerName}</p>
                {product && <p className="text-green-400 text-xs mb-2">{t('reviews.on')} {getProductName(product)}</p>}
                <p className="text-white/60 text-sm leading-relaxed">{review.reviewText}</p>
                {review.imageUrls?.length > 0 && (
                  <div className="flex gap-2 mt-3">
                    {review.imageUrls.map((url, i) => (
                      <div key={i} className="w-16 h-16 rounded-lg overflow-hidden border border-white/8"><img src={url} alt="" className="w-full h-full object-cover" /></div>
                    ))}
                  </div>
                )}
                <button className="flex items-center gap-1 text-white/30 text-xs mt-3 hover:text-white/50 transition-colors">
                  <ThumbsUp size={12} /> {review.helpfulCount || 0} {t('reviews.helpful')}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

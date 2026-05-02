import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Clock, User, BookOpen, Tag, Search } from 'lucide-react';
import { blogPosts } from '../data/seedData';

const tagKeyMap = {
  'Health Tips': 'tagHealthTips',
  'Farm Story': 'tagFarmStory',
  'Transparency': 'tagTransparency',
  'Business': 'tagBusiness',
  'Bulk Orders': 'tagBulkOrders',
  'Seasonal': 'tagSeasonal',
};

const postKeyMap = {
  'blog-1': { title: 'post1Title', summary: 'post1Summary' },
  'blog-2': { title: 'post2Title', summary: 'post2Summary' },
  'blog-3': { title: 'post3Title', summary: 'post3Summary' },
  'blog-4': { title: 'post4Title', summary: 'post4Summary' },
};

export default function BlogPage() {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTag, setActiveTag] = useState('');

  const allTags = [...new Set(blogPosts.flatMap(p => p.tags))];

  const translatedPosts = blogPosts.map(post => {
    const keys = postKeyMap[post.id];
    return {
      ...post,
      translatedTitle: keys ? t(`blog.${keys.title}`, post.title) : post.title,
      translatedSummary: keys ? t(`blog.${keys.summary}`, post.summary) : post.summary,
      translatedTags: post.tags.map(tag => t(`blog.${tagKeyMap[tag] || tag}`, tag)),
    };
  });

  const filtered = translatedPosts.filter(p => {
    const matchSearch = !searchTerm || p.translatedTitle.toLowerCase().includes(searchTerm.toLowerCase()) || p.translatedSummary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchTag = !activeTag || p.tags.includes(activeTag);
    return matchSearch && matchTag;
  });

  return (
    <div className="page-container py-12">
      <h1 className="section-title text-2xl md:text-3xl mb-2">{t('blog.title')}</h1>
      <p className="section-subtitle mb-8">{t('blog.subtitle')}</p>

      {/* Search + Tags */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
          <input type="text" placeholder={t('blog.searchPlaceholder')} value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="glass-input w-full !pl-11" />
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setActiveTag('')} className={`weight-pill !py-1.5 !px-3 !text-xs ${!activeTag ? 'active' : ''}`}>{t('blog.all')}</button>
          {allTags.map(tag => (
            <button key={tag} onClick={() => setActiveTag(activeTag === tag ? '' : tag)} className={`weight-pill !py-1.5 !px-3 !text-xs ${activeTag === tag ? 'active' : ''}`}>{t(`blog.${tagKeyMap[tag] || tag}`, tag)}</button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(post => (
            <article key={post.id} className="glass-card-hover overflow-hidden group">
              <div className="h-48 overflow-hidden">
                <img src={post.featuredImage} alt={post.translatedTitle} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {post.translatedTags.slice(0, 2).map(tag => (
                    <span key={tag} className="text-[0.65rem] font-semibold px-2 py-0.5 rounded-md bg-green-400/10 text-green-400 border border-green-400/20">{tag}</span>
                  ))}
                </div>
                <h2 className="text-white font-semibold text-sm mb-2 group-hover:text-green-400 transition-colors leading-snug">{post.translatedTitle}</h2>
                <p className="text-white/40 text-xs leading-relaxed line-clamp-2 mb-3">{post.translatedSummary}</p>
                <div className="flex items-center justify-between text-white/30 text-[0.65rem]">
                  <div className="flex items-center gap-1"><User size={10} />{post.author}</div>
                  <div className="flex items-center gap-1"><Clock size={10} />{post.readTime}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="text-center py-16"><p className="text-white/40">{t('blog.noArticles')}</p></div>
      )}
    </div>
  );
}

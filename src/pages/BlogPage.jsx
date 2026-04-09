import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, User, BookOpen, Tag, Search } from 'lucide-react';
import { blogPosts } from '../data/seedData';

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTag, setActiveTag] = useState('');

  const allTags = [...new Set(blogPosts.flatMap(p => p.tags))];
  const filtered = blogPosts.filter(p => {
    const matchSearch = !searchTerm || p.title.toLowerCase().includes(searchTerm.toLowerCase()) || p.summary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchTag = !activeTag || p.tags.includes(activeTag);
    return matchSearch && matchTag;
  });

  return (
    <div className="page-container py-8">
      <h1 className="section-title text-2xl md:text-3xl mb-2">Fresh Catch Blog</h1>
      <p className="section-subtitle mb-8">Recipes, health tips, and stories from the sea.</p>

      {/* Search + Tags */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
          <input type="text" placeholder="Search articles..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="glass-input w-full !pl-11" />
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setActiveTag('')} className={`weight-pill !py-1.5 !px-3 !text-xs ${!activeTag ? 'active' : ''}`}>All</button>
          {allTags.map(tag => (
            <button key={tag} onClick={() => setActiveTag(activeTag === tag ? '' : tag)} className={`weight-pill !py-1.5 !px-3 !text-xs ${activeTag === tag ? 'active' : ''}`}>{tag}</button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(post => (
            <article key={post.id} className="glass-card-hover overflow-hidden group">
              <div className="h-48 overflow-hidden">
                <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {post.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="text-[0.65rem] font-semibold px-2 py-0.5 rounded-md bg-cyan-400/10 text-cyan-400 border border-cyan-400/20">{tag}</span>
                  ))}
                </div>
                <h2 className="text-white font-semibold text-sm mb-2 group-hover:text-cyan-400 transition-colors leading-snug">{post.title}</h2>
                <p className="text-white/40 text-xs leading-relaxed line-clamp-2 mb-3">{post.summary}</p>
                <div className="flex items-center justify-between text-white/30 text-[0.65rem]">
                  <div className="flex items-center gap-1"><User size={10} />{post.author}</div>
                  <div className="flex items-center gap-1"><Clock size={10} />{post.readTime}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="text-center py-16"><p className="text-white/40">No articles found.</p></div>
      )}
    </div>
  );
}

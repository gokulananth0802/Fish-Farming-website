import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, User } from 'lucide-react';
import { blogPosts } from '../data/seedData';

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="page-container py-20 text-center">
        <h1 className="text-2xl font-bold text-white mb-4">Post Not Found</h1>
        <Link to="/blog" className="btn-cyan">Back to Blog</Link>
      </div>
    );
  }

  return (
    <div className="page-container py-8 max-w-3xl mx-auto">
      <Link to="/blog" className="inline-flex items-center gap-2 text-white/50 text-sm hover:text-cyan-400 transition-colors mb-6">
        <ArrowLeft size={16} /> Back to Blog
      </Link>

      <article>
        <div className="rounded-2xl overflow-hidden border border-white/8 mb-6 h-64 md:h-80">
          <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover" />
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {(post.tags || [post.category]).map(tag => (
            <span key={tag} className="text-[0.7rem] font-semibold px-3 py-1 rounded-lg bg-cyan-400/10 text-cyan-400 border border-cyan-400/20">{tag}</span>
          ))}
        </div>

        <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-4">{post.title}</h1>

        <div className="flex items-center gap-4 text-white/40 text-sm mb-8">
          <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
          <span className="flex items-center gap-1"><Clock size={14} /> {post.readTime}</span>
          <span>{post.publishedAt}</span>
        </div>

        <div className="prose prose-invert max-w-none">
          {post.content.split('\n').map((line, i) => {
            if (line.startsWith('# ')) return <h1 key={i} className="text-2xl font-bold text-white mb-4 mt-8">{line.substring(2)}</h1>;
            if (line.startsWith('## ')) return <h2 key={i} className="text-xl font-semibold text-white mb-3 mt-6">{line.substring(3)}</h2>;
            if (line.startsWith('- ')) return <li key={i} className="text-white/60 text-sm leading-relaxed ml-4 mb-1">• {line.substring(2)}</li>;
            if (line.trim() === '') return <br key={i} />;
            return <p key={i} className="text-white/60 text-sm leading-relaxed mb-3">{line}</p>;
          })}
        </div>
      </article>
    </div>
  );
}

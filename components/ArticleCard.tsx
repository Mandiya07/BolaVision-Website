import React from 'react';
import { Link } from 'react-router-dom';
// Fix: Corrected import path for types.
import { Article } from '../types';
import { AUTHORS } from '../constants';

interface ArticleCardProps {
  article: Article;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  const author = AUTHORS.find(a => a.id === article.authorId);
  return (
    <Link to={`/news/${article.id}`} className="block bg-bolavision-grey rounded-lg overflow-hidden group shadow-lg transition-transform hover:-translate-y-2 duration-300">
      <div className="relative">
        <img src={article.imageUrl} alt={article.title} className="w-full h-48 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        {article.isSponsored && (
          <div className="absolute top-2 right-2 bg-bolavision-gold text-bolavision-black text-xs font-bold uppercase px-2 py-1 rounded-sm">
            Sponsored
          </div>
        )}
      </div>
      <div className="p-6">
        <p className="text-bolavision-gold text-sm font-semibold mb-2">{article.category}</p>
        <h3 className="text-xl font-bold mb-3 group-hover:text-bolavision-gold transition-colors duration-300 h-14">{article.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed h-20 overflow-hidden">{article.excerpt}</p>
        {author && (
            <div className="text-xs text-gray-500 mt-2">
                By <Link to={`/author/${author.id}`} className="text-gray-400 hover:text-bolavision-gold hover:underline" onClick={(e) => e.stopPropagation()}>{author.name}</Link>
            </div>
        )}
        <span className="mt-4 inline-block font-semibold text-sm text-bolavision-gold group-hover:underline">Read More &rarr;</span>
      </div>
    </Link>
  );
};

export default React.memo(ArticleCard);
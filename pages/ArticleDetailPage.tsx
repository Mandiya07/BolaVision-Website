import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ARTICLES, AUTHORS, ADS } from '../constants';
import ShareButtons from '../components/ShareButtons';
import { Author } from '../types';
import { LinkIcon } from '../components/icons/LinkIcon';
import AdBanner from '../components/AdBanner';

const ArticleDetailPage: React.FC = () => {
  const { articleId } = useParams();
  const article = ARTICLES.find(a => a.id === Number(articleId));
  const author = article ? AUTHORS.find(a => a.id === article.authorId) : null;

  if (!article || !author) {
    return (
      <div className="text-center py-20 container mx-auto">
        <h1 className="text-3xl font-bold text-red-500 mb-4">Article Not Found</h1>
        <p className="text-gray-400">The article you are looking for does not exist.</p>
        <Link to="/news" className="mt-6 inline-block bg-bolavision-gold text-black font-bold py-2 px-6 rounded-full hover:bg-yellow-300">
          Back to News
        </Link>
      </div>
    );
  }
  
  const Byline: React.FC<{ author: Author }> = ({ author }) => {
    const content = `By ${author.name}`;
    return (
      <Link to={`/author/${author.id}`} className="text-gray-300 hover:text-bolavision-gold">
        {content}
      </Link>
    );
  };

  const paragraphs = article.content?.split('\\n').filter(p => p.trim()) || [];
  const insertionPoint = Math.ceil(paragraphs.length / 2);
  const firstHalf = paragraphs.slice(0, insertionPoint);
  const secondHalf = paragraphs.slice(insertionPoint);

  return (
    <div>
      <div className="relative h-64 md:h-96">
        <img src={article.imageUrl} alt={article.title} className="absolute w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-bolavision-black via-bolavision-black/50 to-transparent"></div>
        <div className="absolute inset-0 flex items-end">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <p className="text-bolavision-gold font-semibold mb-2">{article.category}</p>
                <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">{article.title}</h1>
                <p className="text-lg mt-2"><Byline author={author}/></p>
            </div>
        </div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-3xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-8 gap-4">
              <Link to="/news" className="text-bolavision-gold hover:underline">&larr; Back to all articles</Link>
              <ShareButtons shareUrl={window.location.href} title={article.title} />
            </div>

            {/* Sponsored Content Notice */}
            {article.isSponsored && article.sponsor && (
              <div className="mb-8 p-4 border border-bolavision-gold/30 rounded-lg bg-bolavision-gold/10 flex items-center gap-4">
                <img src={article.sponsor.logoUrl} alt={article.sponsor.name} className="h-12 object-contain flex-shrink-0 bg-white/10 p-1 rounded" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-bolavision-gold">Sponsored Content</p>
                  <p className="text-sm text-gray-300">
                    This article was created in partnership with <span className="font-bold">{article.sponsor.name}</span>.
                  </p>
                </div>
              </div>
            )}

            <div className="prose prose-invert prose-lg max-w-none text-gray-300 leading-relaxed space-y-6">
                <p className="font-semibold text-xl">{article.excerpt}</p>
                
                {firstHalf.map((p, i) => <p key={`first-${i}`}>{p}</p>)}

                {/* In-article Ad */}
                <div className="not-prose my-8">
                    <AdBanner ad={ADS[2]} />
                </div>
                
                {secondHalf.map((p, i) => <p key={`second-${i}`}>{p}</p>)}
            </div>
            
            {/* Affiliate Links Section */}
            {article.affiliateLinks && article.affiliateLinks.length > 0 && (
              <div className="mt-12 bg-bolavision-grey p-6 rounded-lg">
                <h3 className="text-xl font-bold text-bolavision-gold mb-4 flex items-center gap-2">
                  <LinkIcon className="w-6 h-6" />
                  Featured in this Article
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {article.affiliateLinks.map((link, index) => (
                    <a href={link.url} key={index} target="_blank" rel="noopener noreferrer" className="bg-black p-3 rounded-md flex items-center gap-4 hover:bg-gray-800 transition-colors">
                      <img src={link.imageUrl} alt={link.title} className="w-16 h-16 object-cover rounded" />
                      <div>
                        <p className="font-semibold text-sm">{link.title}</p>
                        <span className="text-xs text-bolavision-gold hover:underline">Shop now &rarr;</span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default ArticleDetailPage;
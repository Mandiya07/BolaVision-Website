import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { AUTHORS, ARTICLES } from '../constants';
import ArticleCard from '../components/ArticleCard';
import { TwitterIcon } from '../components/icons/TwitterIcon';
import { GlobeIcon } from '../components/icons/GlobeIcon';

const AuthorProfilePage: React.FC = () => {
    const { authorId } = useParams();
    const author = AUTHORS.find(a => a.id === Number(authorId));
    
    const authorArticles = author 
        ? ARTICLES.filter(article => article.authorId === author.id)
        : [];

    if (!author) {
        return (
            <div className="text-center py-20 container mx-auto">
                <h1 className="text-3xl font-bold text-red-500 mb-4">Author Not Found</h1>
                <p className="text-gray-400">The author you are looking for does not exist.</p>
                <Link to="/news" className="mt-6 inline-block bg-bolavision-gold text-black font-bold py-2 px-6 rounded-full hover:bg-yellow-300">
                    Back to News
                </Link>
            </div>
        );
    }
    
    return (
        <div>
            <div className="relative bg-bolavision-grey py-16">
                 {author.isPro && author.bannerImageUrl && (
                    <>
                        <img src={author.bannerImageUrl} alt={`${author.name}'s banner`} className="absolute inset-0 w-full h-full object-cover opacity-20" />
                        <div className="absolute inset-0 bg-gradient-to-t from-bolavision-grey via-bolavision-grey/80 to-transparent"></div>
                    </>
                )}
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center">
                        <h1 className="text-5xl font-black tracking-tight">{author.name}</h1>
                        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-300">{author.bio}</p>
                        <div className="mt-6 flex justify-center items-center gap-6">
                            {author.socialLinks?.twitter && (
                                <a href={author.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                                    <TwitterIcon className="w-6 h-6" />
                                </a>
                            )}
                             {author.profileUrl && author.profileUrl !== '#' && (
                                <a href={author.profileUrl} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                                    <GlobeIcon className="w-6 h-6" />
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>

             <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h2 className="text-3xl font-bold mb-8">Articles by {author.name}</h2>
                 {authorArticles.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {authorArticles.map(article => (
                           <ArticleCard key={article.id} article={article} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16 bg-bolavision-grey rounded-lg">
                        <p className="text-gray-400">This author has not published any articles yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AuthorProfilePage;
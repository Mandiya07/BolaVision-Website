import React, { useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { ARTICLES, AUTHORS } from '../constants';
import { Link } from 'react-router-dom';
import { SparklesIcon } from '../components/icons/SparklesIcon';

const ArticleAnalyticsPage: React.FC = () => {
    const { user } = useAuth();

    const author = useMemo(() => {
        if (!user || user.role !== 'photo_journo') return null;
        return AUTHORS.find(a => a.user.email === user.email);
    }, [user]);

    const authorArticles = useMemo(() => {
        if (!author) return [];
        return ARTICLES.filter(article => article.authorId === author.id);
    }, [author]);

    const totalViews = useMemo(() => authorArticles.reduce((sum, a) => sum + (a.analytics?.views || 0), 0), [authorArticles]);
    const totalReads = useMemo(() => authorArticles.reduce((sum, a) => sum + (a.analytics?.reads || 0), 0), [authorArticles]);
    const totalEngagement = useMemo(() => authorArticles.reduce((sum, a) => sum + (a.analytics?.engagement || 0), 0), [authorArticles]);

    if (!user || user.role !== 'photo_journo') {
        return <div className="p-8 text-center text-red-500">Access Denied.</div>
    }

    if (user.subscriptionTier !== 'pro') {
        return (
            <div className="container mx-auto px-4 py-12">
                <div className="bg-bolavision-grey border-2 border-dashed border-gray-700 rounded-lg p-12 text-center max-w-2xl mx-auto">
                    <SparklesIcon className="w-12 h-12 text-bolavision-gold mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-white">Unlock Your Analytics Dashboard</h3>
                    <p className="text-gray-400 mt-2">
                        Upgrade to a Pro account to access detailed analytics on your article performance, including views, read-through rates, and audience demographics.
                    </p>
                    <Link to="/dashboard/subscription" className="mt-6 inline-block bg-bolavision-gold text-black font-bold py-2 px-6 rounded-full hover:bg-yellow-300">
                        Upgrade to Pro
                    </Link>
                </div>
            </div>
        );
    }
    
    return (
        <div>
            <h1 className="text-4xl font-black tracking-tight mb-2">Article Analytics</h1>
            <p className="text-gray-400 mb-8">Track the performance and reach of your published content.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-bolavision-grey p-6 rounded-lg">
                    <h3 className="text-sm font-semibold text-gray-400">Total Views</h3>
                    <p className="text-4xl font-bold mt-2">{totalViews.toLocaleString()}</p>
                </div>
                 <div className="bg-bolavision-grey p-6 rounded-lg">
                    <h3 className="text-sm font-semibold text-gray-400">Total Reads</h3>
                    <p className="text-4xl font-bold mt-2">{totalReads.toLocaleString()}</p>
                </div>
                 <div className="bg-bolavision-grey p-6 rounded-lg">
                    <h3 className="text-sm font-semibold text-gray-400">Total Engagement</h3>
                    <p className="text-4xl font-bold mt-2">{totalEngagement.toLocaleString()}</p>
                </div>
            </div>

            <div className="bg-bolavision-grey p-6 rounded-lg">
                <h2 className="text-2xl font-bold text-bolavision-gold mb-4">Performance by Article</h2>
                 <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[600px]">
                        <thead className="bg-black/50">
                            <tr>
                                <th className="p-3 font-semibold">Article</th>
                                <th className="p-3 font-semibold text-right">Views</th>
                                <th className="p-3 font-semibold text-right">Reads</th>
                                <th className="p-3 font-semibold text-right">Read Ratio</th>
                                <th className="p-3 font-semibold text-right">Engagement</th>
                            </tr>
                        </thead>
                        <tbody>
                            {authorArticles.map(article => {
                                const stats = article.analytics;
                                const readRatio = stats && stats.views > 0 ? ((stats.reads / stats.views) * 100).toFixed(1) + '%' : '0%';
                                return (
                                <tr key={article.id} className="border-t border-gray-800">
                                    <td className="p-3 font-semibold truncate max-w-xs">
                                        <Link to={`/news/${article.id}`} className="hover:text-bolavision-gold hover:underline">
                                            {article.title}
                                        </Link>
                                    </td>
                                    <td className="p-3 text-right">{stats?.views.toLocaleString() || 0}</td>
                                    <td className="p-3 text-right">{stats?.reads.toLocaleString() || 0}</td>
                                    <td className="p-3 text-right">{readRatio}</td>
                                    <td className="p-3 text-right">{stats?.engagement.toLocaleString() || 0}</td>
                                </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
};

export default ArticleAnalyticsPage;
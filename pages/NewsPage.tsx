import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { ARTICLES } from '../constants';
import ArticleCard from '../components/ArticleCard';
import { SparklesIcon } from '../components/icons/SparklesIcon';
import { SpinnerIcon } from '../components/icons/SpinnerIcon';

const NewsPage: React.FC = () => {
  const [briefing, setBriefing] = useState<string>('');
  const [sources, setSources] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleGenerateBriefing = async () => {
    setIsLoading(true);
    setError('');
    setBriefing('');
    setSources([]);

    const prompt = `
      You are a sports news AI for BolaVision.
      Summarize the top 3-4 most important and recent football news stories from across the African continent.
      Provide a concise summary for each story in a single block of text, formatted as markdown with '###' headings for each story title.
    `;

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                tools: [{ googleSearch: {} }],
            },
        });

        const text = response.text;
        setBriefing(text);
        
        const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
        // Deduplicate sources based on URI
        const uniqueSources = Array.from(new Map(groundingChunks.map(item => [item.web.uri, item])).values());
        setSources(uniqueSources);

    } catch (err) {
        console.error(err);
        setError('Failed to generate news briefing. The AI service may be temporarily unavailable.');
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-black tracking-tight mb-8">News & Analysis</h1>

      {/* AI News Briefing Section */}
      <section className="mb-16">
        <div className="bg-bolavision-grey p-8 rounded-lg shadow-xl">
            <div className="text-center">
                <SparklesIcon className="w-12 h-12 text-bolavision-gold mx-auto mb-4" />
                <h2 className="text-3xl font-bold tracking-tight mb-2">Daily News Briefing</h2>
                <p className="text-gray-400 mb-6 max-w-2xl mx-auto">Get the latest football headlines from across Africa, summarized by AI.</p>
                
                {!briefing && !isLoading && (
                    <button 
                        onClick={handleGenerateBriefing} 
                        className="bg-bolavision-gold text-black font-bold py-3 px-8 rounded-full hover:bg-yellow-300 transition-colors duration-300 text-lg"
                    >
                        Get Today's Top Stories
                    </button>
                )}
            </div>

            {isLoading && (
                <div className="flex items-center justify-center gap-4 py-4">
                    <SpinnerIcon className="w-8 h-8"/>
                    <p className="text-xl text-gray-300">Generating your briefing...</p>
                </div>
            )}
            
            {error && <p className="text-red-400 text-sm mt-4 text-center">{error}</p>}

            {briefing && !isLoading && (
                <div className="mt-6 text-left bg-black/50 p-6 rounded-lg border border-gray-700">
                     <div className="prose prose-invert prose-lg max-w-none text-gray-300 leading-relaxed space-y-4">
                        {briefing.split('\n').map((paragraph, index) => {
                            const trimmed = paragraph.trim();
                            if (!trimmed) return null;
                            if (trimmed.startsWith('###')) {
                                return <h3 key={index} className="!text-xl !font-bold !text-bolavision-gold !mt-6 !mb-2">{trimmed.replace(/#/g, '').trim()}</h3>;
                            }
                            if (trimmed.startsWith('* ')) {
                                return <li key={index} className="ml-4">{trimmed.substring(2).trim()}</li>;
                            }
                            return <p key={index}>{trimmed}</p>;
                        })}
                    </div>

                    {sources.length > 0 && (
                        <div className="mt-8 border-t border-gray-700 pt-4">
                            <h4 className="text-sm font-semibold text-gray-400 mb-2">Sources:</h4>
                            <div className="flex flex-wrap gap-2">
                                {sources.map((source, index) => (
                                    source.web && <a href={source.web.uri} key={index} target="_blank" rel="noopener noreferrer" className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded-md hover:bg-gray-600 hover:text-white truncate max-w-xs">
                                        {source.web.title || source.web.uri}
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}
                     <button 
                        onClick={handleGenerateBriefing} 
                        disabled={isLoading}
                        className="mt-6 bg-gray-700 text-white font-bold py-2 px-6 rounded-full hover:bg-gray-600 transition-colors duration-300 text-sm disabled:opacity-50"
                     >
                        {isLoading ? 'Refreshing...' : 'Refresh Briefing'}
                    </button>
                </div>
            )}
        </div>
      </section>

      {/* From the BolaVision Blog Section */}
      <section>
          <h2 className="text-3xl font-bold tracking-tight mb-8">From the BolaVision Blog</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ARTICLES.map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
      </section>
    </div>
  );
};

export default NewsPage;

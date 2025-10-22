

import React, { useState, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
// Fix: Corrected import paths for constants and types.
import { MATCHES, ARTICLES, TEAMS } from '../constants';
import { Match, Player, Article } from '../types';
import { GoogleGenAI } from '@google/genai';
import { inputClasses, selectClasses } from '../components/ui/formStyles';
import { SpinnerIcon } from '../components/icons/SpinnerIcon';

const GenerateArticlePage: React.FC = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [selectedMatchId, setSelectedMatchId] = useState<string>('');
    const [articleTone, setArticleTone] = useState<string>('Excited & Passionate');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [generatedContent, setGeneratedContent] = useState<string>('');
    const [finalTitle, setFinalTitle] = useState<string>('');
    const [error, setError] = useState<string>('');

    const userTeamMatches = useMemo(() => {
        if (!user || !user.clubId) return [];
        // Fix: Correctly filter matches based on the user's clubId, not a non-existent teamId.
        const clubTeamIds = TEAMS.filter(t => t.clubId === user.clubId).map(t => t.id);
        return MATCHES.filter(m => (clubTeamIds.includes(m.homeTeam.id) || clubTeamIds.includes(m.awayTeam.id)) && m.status === 'FINISHED')
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }, [user]);

    const getPlayerOfTheMatch = (match: Match): Player | null => {
        // Simple logic: find highest scorer in the match. Could be more complex.
        const allPlayers = [...match.homeTeam.players, ...match.awayTeam.players];
        let topPlayer: Player | null = null;
        let maxGoals = -1;

        for (const player of allPlayers) {
            const stats = player.seasonStats.find(s => s.season === '2023/2024'); // Assuming current season
            if (stats && stats.goals > maxGoals) {
                maxGoals = stats.goals;
                topPlayer = player;
            }
        }
        return topPlayer;
    };

    const handleGenerate = async () => {
        if (!selectedMatchId) {
            setError('Please select a match to generate a report.');
            return;
        }
        setIsLoading(true);
        setError('');
        setGeneratedContent('');

        const match = MATCHES.find(m => m.id === parseInt(selectedMatchId));
        if (!match) {
            setError('Selected match not found.');
            setIsLoading(false);
            return;
        }
        
        const playerOfTheMatch = getPlayerOfTheMatch(match);

        const prompt = `
            You are a sports journalist for BolaVision, a platform covering African football. 
            Your writing style should be: ${articleTone}.
            Write a compelling match report based on the following data. Make it engaging for fans. 
            Do not just list the stats, create a narrative of the game.
            If there is a player of the match, highlight their performance.

            Match Data:
            - Home Team: ${match.homeTeam.name}
            - Away Team: ${match.awayTeam.name}
            - Final Score: ${match.homeScore} - ${match.awayScore}
            - Date: ${match.date}
            - Competition: ${match.leagueId === 5 ? 'CAF Champions League' : 'League Match'}
            - Key Player / Player of the Match: ${playerOfTheMatch ? playerOfTheMatch.name : 'N/A'}

            Generate the article body content now.
        `;

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
            });
            
            setGeneratedContent(response.text);
            setFinalTitle(`Match Report: ${match.homeTeam.name} vs ${match.awayTeam.name}`);
        } catch (err) {
            console.error(err);
            setError('Failed to generate article. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const handlePublish = () => {
        if (!user || !generatedContent || !finalTitle) return;
        
        const nextId = Math.max(...ARTICLES.map(a => a.id)) + 1;
        
        // Fix: Added missing 'authorId' and 'analytics' properties to conform to the Article type.
        const newArticle: Article = {
            id: nextId,
            authorId: 1, // Mock author ID
            title: finalTitle,
            excerpt: generatedContent.substring(0, 150) + '...',
            imageUrl: `https://picsum.photos/seed/a${nextId}/400/225`,
            category: 'Match Reports',
            content: generatedContent,
            analytics: { views: 0, reads: 0, engagement: 0, viewsByDay: [] },
        };
        
        ARTICLES.unshift(newArticle);
        navigate(`/news/${nextId}`);
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-4xl font-black tracking-tight mb-2">AI Content Assistant</h1>
                <p className="text-gray-400 mb-8">Generate a professional match report in seconds. Select a match, choose a tone, and let the AI do the heavy lifting.</p>
            
                <div className="bg-bolavision-grey p-8 rounded-lg shadow-xl space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">1. Select a Finished Match</label>
                         <select value={selectedMatchId} onChange={e => setSelectedMatchId(e.target.value)} className={selectClasses}>
                            <option value="">-- Choose a match --</option>
                            {userTeamMatches.map(match => (
                                <option key={match.id} value={match.id}>
                                    {match.date}: {match.homeTeam.name} vs {match.awayTeam.name} ({match.homeScore}-{match.awayScore})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                         <label className="block text-sm font-medium text-gray-300 mb-1">2. Select Article Tone</label>
                         <select value={articleTone} onChange={e => setArticleTone(e.target.value)} className={selectClasses}>
                            <option>Excited & Passionate</option>
                            <option>Formal & Analytical</option>
                            <option>Community Update</option>
                        </select>
                    </div>
                    
                    <button onClick={handleGenerate} disabled={isLoading || !selectedMatchId} className="w-full bg-bolavision-gold text-black font-bold py-3 px-4 rounded-lg hover:bg-yellow-300 transition-colors duration-300 text-lg disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center space-x-2">
                        {isLoading && <SpinnerIcon className="h-5 w-5" />}
                        <span>{isLoading ? 'Generating...' : 'Generate Draft'}</span>
                    </button>

                    {error && <p className="text-red-500 text-sm">{error}</p>}

                    {generatedContent && (
                        <div className="border-t border-gray-700 pt-6 space-y-4">
                            <h2 className="text-2xl font-bold text-bolavision-gold">3. Review and Publish</h2>
                             <div>
                                <label htmlFor="finalTitle" className="block text-sm font-medium text-gray-300 mb-1">Article Title</label>
                                <input type="text" id="finalTitle" value={finalTitle} onChange={e => setFinalTitle(e.target.value)} className={inputClasses} />
                             </div>
                             <div>
                                <label htmlFor="content" className="block text-sm font-medium text-gray-300 mb-1">Article Body</label>
                                <textarea id="content" value={generatedContent} onChange={e => setGeneratedContent(e.target.value)} rows={15} className={inputClasses}></textarea>
                             </div>
                             <div className="flex space-x-4">
                                <button onClick={handlePublish} className="flex-1 bg-bolavision-green text-white font-bold py-3 rounded-lg hover:bg-green-700">Publish Article</button>
                                <button onClick={() => setGeneratedContent('')} className="flex-1 bg-gray-700 text-white font-bold py-3 rounded-lg hover:bg-gray-600">Discard Draft</button>
                             </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default GenerateArticlePage;
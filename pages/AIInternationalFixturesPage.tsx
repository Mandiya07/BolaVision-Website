import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { SpinnerIcon } from '../components/icons/SpinnerIcon';
import { SearchIcon } from '../components/icons/SearchIcon';
import { inputClasses } from '../components/ui/formStyles';
import { LEAGUES, TEAMS, MATCHES } from '../constants';
import { League, Team, Match } from '../types';

interface ParsedMatch {
    leagueName: string;
    country: string;
    homeTeamName: string;
    awayTeamName: string;
    homeScore: string;
    awayScore: string;
    date: string;
    time: string;
    status: 'UPCOMING' | 'LIVE' | 'FINISHED';
    importStatus: 'new' | 'imported' | 'exists';
}

const AIInternationalFixturesPage: React.FC = () => {
    const [query, setQuery] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [results, setResults] = useState<ParsedMatch[]>([]);
    const [sources, setSources] = useState<any[]>([]);
    const [error, setError] = useState('');

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        setIsLoading(true);
        setError('');
        setResults([]);
        setSources([]);

        const prompt = `You are an AI assistant for a football news website. Your task is to find football match information using Google Search. The user will provide a query for a specific football league. You must find the information and return it as a list of matches in the following format, with each match on a new line:
[LEAGUE_NAME]|[COUNTRY]|[HOME_TEAM_NAME]|[AWAY_TEAM_NAME]|[HOME_SCORE]|[AWAY_SCORE]|[DATE_YYYY-MM-DD]|[TIME_HH:MM_24H_UTC]|[STATUS]

- LEAGUE_NAME should be the official name of the competition (e.g., 'English Premier League').
- COUNTRY should be the primary country of the league (e.g., 'England').
- HOME_SCORE and AWAY_SCORE should be numbers. For upcoming or live matches where the final score is not known, use 'null'.
- DATE must be in YYYY-MM-DD format.
- TIME must be in 24-hour UTC format (HH:MM).
- STATUS must be one of: 'UPCOMING', 'LIVE', 'FINISHED'.
- If you cannot find specific information for a field, use 'null'. Do not make up information.

User query: "${query}"`;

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
            const parsedMatches = text.trim().split('\n').map(line => {
                const parts = line.split('|');
                if (parts.length < 9) return null;
                return {
                    leagueName: parts[0].trim(),
                    country: parts[1].trim(),
                    homeTeamName: parts[2].trim(),
                    awayTeamName: parts[3].trim(),
                    homeScore: parts[4].trim(),
                    awayScore: parts[5].trim(),
                    date: parts[6].trim(),
                    time: parts[7].trim(),
                    status: parts[8].trim() as ParsedMatch['status'],
                    importStatus: 'new' as const,
                };
            }).filter((m): m is ParsedMatch => m !== null && m.homeTeamName !== 'null' && m.awayTeamName !== 'null' && m.date !== 'null' && m.status !== 'null');
            
            setResults(parsedMatches);
            setSources(response.candidates?.[0]?.groundingMetadata?.groundingChunks || []);
        } catch (err) {
            console.error(err);
            setError('An error occurred while fetching data. The AI may be unavailable.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const findOrCreateLeague = (name: string, country: string): League => {
        const leagueIndex = LEAGUES.findIndex(l => l.name.toLowerCase() === name.toLowerCase());
        if (leagueIndex === -1) {
            const newId = LEAGUES.length > 0 ? Math.max(...LEAGUES.map(l => l.id)) + 1 : 1;
            const newLeague: League = { id: newId, name, country, isInternational: true };
            LEAGUES.push(newLeague);
            return newLeague;
        } else {
            // If league exists, ensure it's marked as international
            LEAGUES[leagueIndex].isInternational = true;
            return LEAGUES[leagueIndex];
        }
    };
    
    const findOrCreateTeam = (name: string, leagueId: number): Team => {
        let team = TEAMS.find(t => t.name.toLowerCase() === name.toLowerCase() && t.leagueId === leagueId);
        if(!team) {
            const newId = TEAMS.length > 0 ? Math.max(...TEAMS.map(t => t.id)) + 1 : 1;
            team = {
                id: newId, name, leagueId,
                logoUrl: `https://picsum.photos/seed/${name.replace(/\s+/g, '-')}/48.svg`,
                players: [], stadium: 'N/A', city: 'N/A'
            };
            TEAMS.push(team);
        }
        return team;
    };

    const handleImport = (index: number) => {
        const matchToImport = results[index];

        const league = findOrCreateLeague(matchToImport.leagueName, matchToImport.country);
        const homeTeam = findOrCreateTeam(matchToImport.homeTeamName, league.id);
        const awayTeam = findOrCreateTeam(matchToImport.awayTeamName, league.id);
        
        const alreadyExists = MATCHES.some(m => m.homeTeam.id === homeTeam.id && m.awayTeam.id === awayTeam.id && m.date === matchToImport.date);
        
        if (alreadyExists) {
            setResults(prev => prev.map((r, i) => i === index ? { ...r, importStatus: 'exists' } : r));
            return;
        }

        const newMatchId = MATCHES.length > 0 ? Math.max(...MATCHES.map(m => m.id)) + 1 : 1;
        const newMatch: Match = {
            id: newMatchId,
            homeTeam: homeTeam,
            awayTeam: awayTeam,
            homeScore: matchToImport.homeScore !== 'null' ? parseInt(matchToImport.homeScore) : undefined,
            awayScore: matchToImport.awayScore !== 'null' ? parseInt(matchToImport.awayScore) : undefined,
            status: matchToImport.status,
            date: matchToImport.date,
            time: matchToImport.time,
            leagueId: league.id,
        };
        
        MATCHES.unshift(newMatch);
        setResults(prev => prev.map((r, i) => i === index ? { ...r, importStatus: 'imported' } : r));
    };

    return (
        <div>
            <h1 className="text-4xl font-black tracking-tight mb-2">AI Fixtures Importer</h1>
            <p className="text-gray-400 mb-8">Search for international fixtures and results to add to the site.</p>
            
            <div className="bg-bolavision-grey p-6 rounded-lg shadow-xl">
                <form onSubmit={handleSearch} className="flex items-center gap-4">
                    <div className="relative flex-grow">
                        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                        <input 
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="e.g., English Premier League fixtures for next week"
                            className={`${inputClasses} pl-10`}
                        />
                    </div>
                    <button type="submit" disabled={isLoading} className="bg-bolavision-gold text-black font-bold py-2 px-6 rounded-lg hover:bg-yellow-300 disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center gap-2">
                        {isLoading ? <SpinnerIcon className="w-5 h-5"/> : 'Search'}
                    </button>
                </form>
            </div>
            
            {error && <div className="bg-red-900/50 text-red-300 p-4 rounded-lg mt-6">{error}</div>}
            
            {results.length > 0 && (
                <div className="mt-8">
                    <h2 className="text-2xl font-bold mb-4">Found {results.length} Matches</h2>
                    <div className="bg-bolavision-grey rounded-lg shadow-xl overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-black/50">
                                <tr>
                                    <th className="p-3">League</th>
                                    <th className="p-3">Match</th>
                                    <th className="p-3">Date & Time (UTC)</th>
                                    <th className="p-3 text-center">Status</th>
                                    <th className="p-3 text-center">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {results.map((match, index) => (
                                    <tr key={index} className="border-t border-gray-800">
                                        <td className="p-3">{match.leagueName} <span className="text-gray-400">({match.country})</span></td>
                                        <td className="p-3 font-semibold">{match.homeTeamName} vs {match.awayTeamName}</td>
                                        <td className="p-3">{match.date} @ {match.time}</td>
                                        <td className="p-3 text-center">
                                            <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${match.status === 'FINISHED' ? 'bg-gray-600' : match.status === 'UPCOMING' ? 'bg-blue-600' : 'bg-red-600'}`}>
                                                {match.status}
                                            </span>
                                        </td>
                                        <td className="p-3 text-center">
                                            <button 
                                                onClick={() => handleImport(index)} 
                                                disabled={match.importStatus !== 'new'}
                                                className={`font-bold py-1 px-4 rounded-full text-xs ${
                                                    match.importStatus === 'new' ? 'bg-bolavision-gold text-black hover:bg-yellow-300' : 
                                                    match.importStatus === 'imported' ? 'bg-bolavision-green text-white cursor-not-allowed' : 
                                                    'bg-gray-500 text-gray-300 cursor-not-allowed'
                                                }`}
                                            >
                                                {match.importStatus === 'new' ? 'Import' : match.importStatus === 'imported' ? 'Imported' : 'Exists'}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                     {sources.length > 0 && (
                        <div className="mt-6">
                            <h3 className="text-lg font-semibold text-gray-400 mb-2">Sources</h3>
                            <div className="flex flex-wrap gap-2">
                                {sources.map((source, index) => (
                                    <a href={source.web.uri} key={index} target="_blank" rel="noopener noreferrer" className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded-md hover:bg-gray-600 hover:text-white">
                                        {source.web.title}
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default AIInternationalFixturesPage;
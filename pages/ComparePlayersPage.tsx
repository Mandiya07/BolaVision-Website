
import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { TEAMS } from '../constants';
import { Player } from '../types';
import { selectClasses } from '../components/ui/formStyles';
import PlayerComparisonCard from '../components/PlayerComparisonCard';
import { UsersIcon } from '../components/icons/UsersIcon';
import { GoogleGenAI } from '@google/genai';
import { SparklesIcon } from '../components/icons/SparklesIcon';
import { SpinnerIcon } from '../components/icons/SpinnerIcon';
import AIAnalysisDisplay from '../components/AIAnalysisDisplay';


const ComparePlayersPage: React.FC = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [isLoading, setIsLoading] = useState(false);
    const [analysis, setAnalysis] = useState('');
    const [error, setError] = useState('');

    const player1Id = searchParams.get('player1');
    const player2Id = searchParams.get('player2');

    const allPlayers: (Player & { teamName: string })[] = useMemo(() => {
        return TEAMS.flatMap(team =>
            team.players.map(player => ({ ...player, teamName: team.name }))
        );
    }, []);

    const [player1, player2] = useMemo(() => {
        const p1 = player1Id ? allPlayers.find(p => p.id === Number(player1Id)) : null;
        const p2 = player2Id ? allPlayers.find(p => p.id === Number(player2Id)) : null;
        return [p1, p2];
    }, [player1Id, player2Id, allPlayers]);


    const handlePlayerSelect = (playerNumber: '1' | '2', playerId: string) => {
        setAnalysis(''); // Reset analysis when selection changes
        setError('');
        const newParams = new URLSearchParams(searchParams);
        if (playerId === 'none') {
            newParams.delete(`player${playerNumber}`);
        } else {
            newParams.set(`player${playerNumber}`, playerId);
        }
        setSearchParams(newParams);
    };

    const handleGenerateComparison = async () => {
        if (!player1 || !player2) return;
        
        setIsLoading(true);
        setAnalysis('');
        setError('');

        const getCareerStats = (player: Player) => player.seasonStats.reduce((acc, season) => {
            Object.keys(acc).forEach(key => {
                if (key !== 'season') {
                    (acc as any)[key] += (season as any)[key];
                }
            });
            return acc;
        }, { season: 'Career', matches: 0, goals: 0, assists: 0, shots: 0, shotsOnTarget: 0, yellowCards: 0, redCards: 0, tackles: 0, interceptions: 0 });

        const player1Stats = getCareerStats(player1);
        const player2Stats = getCareerStats(player2);

        const prompt = `
            You are an expert football analyst known as 'The BolaVision Pundit'.
            Compare the following two players based on their career stats and provide a detailed, insightful breakdown of their strengths and weaknesses. 
            Format your response in clear paragraphs. Start with an introduction, then analyze their attacking and defensive contributions, and conclude with a final verdict on who might be considered the better player overall and in what context.
            Your tone should be professional yet engaging for football fans.

            Player 1: ${player1.name}
            - Position: ${player1.position}
            - Career Matches: ${player1Stats.matches}
            - Career Goals: ${player1Stats.goals}
            - Career Assists: ${player1Stats.assists}
            - Career Tackles: ${player1Stats.tackles}
            - Career Interceptions: ${player1Stats.interceptions}

            Player 2: ${player2.name}
            - Position: ${player2.position}
            - Career Matches: ${player2Stats.matches}
            - Career Goals: ${player2Stats.goals}
            - Career Assists: ${player2Stats.assists}
            - Career Tackles: ${player2Stats.tackles}
            - Career Interceptions: ${player2Stats.interceptions}
        `;

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
            });
            setAnalysis(response.text);
        } catch (err) {
            console.error(err);
            setError('Sorry, our AI Pundit is unavailable at the moment. Please try again later.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const canCompare = player1Id && player2Id && player1Id !== player2Id;

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-8">
                <UsersIcon className="mx-auto h-12 w-12 text-bolavision-gold" />
                <h1 className="text-4xl font-black tracking-tight mt-4">Compare Players</h1>
                <p className="mt-2 text-lg text-gray-400 max-w-2xl mx-auto">
                    Select two players to see how their stats stack up against each other.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Player 1 Selection */}
                <div className="bg-bolavision-grey p-6 rounded-lg">
                    <label htmlFor="player1-select" className="block text-sm font-medium text-gray-300 mb-2">
                        Select Player 1
                    </label>
                    <select
                        id="player1-select"
                        value={player1Id || 'none'}
                        onChange={(e) => handlePlayerSelect('1', e.target.value)}
                        className={selectClasses}
                    >
                        <option value="none">-- Choose a Player --</option>
                        {allPlayers.map(p => (
                            <option key={`p1-${p.id}`} value={p.id} disabled={p.id.toString() === player2Id}>
                                {p.name} ({p.teamName})
                            </option>
                        ))}
                    </select>
                </div>

                {/* Player 2 Selection */}
                 <div className="bg-bolavision-grey p-6 rounded-lg">
                    <label htmlFor="player2-select" className="block text-sm font-medium text-gray-300 mb-2">
                        Select Player 2
                    </label>
                    <select
                        id="player2-select"
                        value={player2Id || 'none'}
                        onChange={(e) => handlePlayerSelect('2', e.target.value)}
                        className={selectClasses}
                    >
                        <option value="none">-- Choose a Player --</option>
                        {allPlayers.map(p => (
                             <option key={`p2-${p.id}`} value={p.id} disabled={p.id.toString() === player1Id}>
                                {p.name} ({p.teamName})
                            </option>
                        ))}
                    </select>
                </div>
            </div>
            
            <div className="mt-8 text-center">
                <button 
                    onClick={handleGenerateComparison}
                    disabled={!canCompare || isLoading}
                    className="bg-bolavision-gold text-black font-bold py-3 px-8 rounded-full hover:bg-yellow-300 transition-all duration-300 text-lg disabled:bg-gray-600 disabled:cursor-not-allowed disabled:text-gray-400 inline-flex items-center gap-3 transform hover:scale-105"
                >
                    <SparklesIcon className="w-6 h-6" />
                    {isLoading ? 'Analyzing...' : 'Generate AI Comparison'}
                </button>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                 <PlayerComparisonCard playerId={player1Id ? Number(player1Id) : null} />
                 <PlayerComparisonCard playerId={player2Id ? Number(player2Id) : null} />
            </div>

            <div className="mt-12">
                {isLoading && (
                    <div className="bg-bolavision-grey p-8 rounded-lg text-center">
                        <SpinnerIcon className="h-10 w-10 mx-auto text-bolavision-gold" />
                        <p className="mt-4 text-lg font-semibold">Our AI Pundit is analyzing the players...</p>
                    </div>
                )}
                {error && (
                    <div className="bg-red-900/50 border border-red-700 text-red-300 p-6 rounded-lg text-center">
                        <p className="font-bold">An Error Occurred</p>
                        <p>{error}</p>
                    </div>
                )}
                {analysis && !isLoading && !error && (
                    <AIAnalysisDisplay text={analysis} />
                )}
            </div>

        </div>
    );
};

export default ComparePlayersPage;

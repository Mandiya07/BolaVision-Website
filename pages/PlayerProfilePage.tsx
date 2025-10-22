

import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
// Fix: Corrected import paths for constants and types.
import { TEAMS } from '../constants';
import { PlayerSeasonStats } from '../types';
import { selectClasses } from '../components/ui/formStyles';
import PlayerStatsChart from '../components/PlayerStatsChart';
import { UsersIcon } from '../components/icons/UsersIcon';

const getAge = (dateString: string) => {
    const today = new Date();
    const birthDate = new Date(dateString);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
};

const PlayerProfilePage: React.FC = () => {
    const { playerId } = useParams();
    
    const [player, team] = useMemo(() => {
        for (const t of TEAMS) {
            const p = t.players.find(pl => pl.id === Number(playerId));
            if (p) {
                return [p, t];
            }
        }
        return [undefined, undefined];
    }, [playerId]);

    const [selectedSeason, setSelectedSeason] = useState<string>('Career');

    const careerTotals: PlayerSeasonStats | null = useMemo(() => {
        if (!player) return null;
        return player.seasonStats.reduce((acc, season) => {
            acc.matches += season.matches;
            acc.goals += season.goals;
            acc.assists += season.assists;
            acc.shots += season.shots;
            acc.shotsOnTarget += season.shotsOnTarget;
            acc.yellowCards += season.yellowCards;
            acc.redCards += season.redCards;
            acc.tackles += season.tackles;
            acc.interceptions += season.interceptions;
            return acc;
        }, {
            season: 'Career', matches: 0, goals: 0, assists: 0, shots: 0,
            shotsOnTarget: 0, yellowCards: 0, redCards: 0, tackles: 0, interceptions: 0
        });
    }, [player]);

    const statsToDisplay = useMemo(() => {
        if (!player) return null;
        if (selectedSeason === 'Career') {
            return careerTotals;
        }
        return player.seasonStats.find(s => s.season === selectedSeason);
    }, [player, selectedSeason, careerTotals]);


    if (!player || !team) {
        return <div className="text-center py-20">Player not found. <Link to="/teams" className="text-bolavision-gold hover:underline">Go back to teams</Link></div>;
    }

    const seasons = ['Career', ...player.seasonStats.map(s => s.season)];

    return (
        <div>
            <div className="bg-bolavision-grey relative pt-16">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-8 flex flex-col md:flex-row items-center gap-8">
                    <img 
                        src={player.imageUrl} 
                        alt={player.name} 
                        className="w-48 h-48 rounded-full object-cover border-8 border-black shadow-lg -mt-24 md:-mt-12"
                    />
                    <div className="text-center md:text-left flex-grow">
                        <h1 className="text-5xl font-black tracking-tight flex items-center justify-center md:justify-start gap-4">
                            {player.name}
                            <span className="text-6xl font-black text-bolavision-gold/50">#{player.number}</span>
                        </h1>
                        <div className="flex items-center justify-center md:justify-start gap-4 mt-2 text-lg text-gray-300">
                             <Link to={`/teams/${team.id}`} className="flex items-center gap-2 hover:text-bolavision-gold">
                                <img src={team.logoUrl} alt={team.name} className="w-6 h-6" />
                                <span className="font-semibold">{team.name}</span>
                            </Link>
                            <span>&bull;</span>
                            <span>{player.position}</span>
                        </div>
                    </div>
                     <Link 
                        to={`/compare-players?player1=${player.id}`}
                        className="bg-bolavision-grey border border-gray-700 text-white font-bold py-2 px-4 rounded-full hover:bg-gray-700 transition-colors duration-300 text-sm flex items-center gap-2 self-center md:self-end"
                    >
                        <UsersIcon className="w-5 h-5" />
                        Compare Player
                    </Link>
                </div>
            </div>
            
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-1 bg-bolavision-grey p-6 rounded-lg self-start">
                    <h2 className="text-2xl font-bold mb-4 text-bolavision-gold">Player Info</h2>
                    <div className="space-y-3 text-gray-300">
                        <div className="flex justify-between"><span>Nationality:</span> <span className="font-semibold">{player.nationality}</span></div>
                        <div className="flex justify-between"><span>Date of Birth:</span> <span className="font-semibold">{player.dateOfBirth} ({getAge(player.dateOfBirth)} years)</span></div>
                        <div className="flex justify-between"><span>Height:</span> <span className="font-semibold">{player.height} cm</span></div>
                    </div>
                     <h3 className="text-xl font-bold mt-8 mb-2 text-bolavision-gold">Biography</h3>
                     <p className="text-gray-400 text-sm leading-relaxed">{player.bio}</p>
                </div>

                <div className="lg:col-span-2">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-3xl font-bold">Statistics</h2>
                        <select 
                            value={selectedSeason} 
                            onChange={(e) => setSelectedSeason(e.target.value)}
                            className={selectClasses}
                        >
                            {seasons.map(season => <option key={season} value={season}>{season}</option>)}
                        </select>
                    </div>

                    {statsToDisplay ? (
                        <div className="space-y-8">
                            <div className="bg-bolavision-grey rounded-lg overflow-hidden shadow-xl">
                                <table className="w-full text-left">
                                    <thead className="bg-black/50">
                                        <tr>
                                            <th className="p-4 font-semibold">Statistic</th>
                                            <th className="p-4 font-semibold text-right">Value</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr className="border-t border-gray-800"><td className="p-3">Matches Played</td><td className="p-3 text-right font-bold text-lg">{statsToDisplay.matches}</td></tr>
                                        <tr className="border-t border-gray-800 bg-black/20"><td className="p-3">Goals</td><td className="p-3 text-right font-bold text-lg">{statsToDisplay.goals}</td></tr>
                                        <tr className="border-t border-gray-800"><td className="p-3">Assists</td><td className="p-3 text-right font-bold text-lg">{statsToDisplay.assists}</td></tr>
                                        <tr className="border-t border-gray-800 bg-black/20"><td className="p-3">Shots</td><td className="p-3 text-right font-bold text-lg">{statsToDisplay.shots}</td></tr>
                                        <tr className="border-t border-gray-800"><td className="p-3">Shots on Target</td><td className="p-3 text-right font-bold text-lg">{statsToDisplay.shotsOnTarget}</td></tr>
                                        <tr className="border-t border-gray-800 bg-black/20"><td className="p-3">Tackles</td><td className="p-3 text-right font-bold text-lg">{statsToDisplay.tackles}</td></tr>
                                        <tr className="border-t border-gray-800"><td className="p-3">Interceptions</td><td className="p-3 text-right font-bold text-lg">{statsToDisplay.interceptions}</td></tr>
                                        <tr className="border-t border-gray-800 bg-black/20"><td className="p-3 text-yellow-400">Yellow Cards</td><td className="p-3 text-right font-bold text-lg text-yellow-400">{statsToDisplay.yellowCards}</td></tr>
                                        <tr className="border-t border-gray-800"><td className="p-3 text-red-500">Red Cards</td><td className="p-3 text-right font-bold text-lg text-red-500">{statsToDisplay.redCards}</td></tr>
                                    </tbody>
                                </table>
                            </div>
                            <PlayerStatsChart stats={statsToDisplay} position={player.position} />
                        </div>
                    ) : (
                        <div className="text-center py-16 bg-bolavision-grey rounded-lg">
                            <p className="text-gray-400">No statistics available for this season.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PlayerProfilePage;
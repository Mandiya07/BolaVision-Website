

import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { TEAMS } from '../constants';
import { PlayerSeasonStats } from '../types';
import PlayerStatsChart from './PlayerStatsChart';
import { UsersIcon } from './icons/UsersIcon';

interface PlayerComparisonCardProps {
  playerId: number | null;
}

const PlayerComparisonCard: React.FC<PlayerComparisonCardProps> = ({ playerId }) => {
    
    const [player, team] = useMemo(() => {
        if (!playerId) return [null, null];
        for (const t of TEAMS) {
            const p = t.players.find(pl => pl.id === playerId);
            if (p) {
                return [p, t];
            }
        }
        return [null, null];
    }, [playerId]);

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


    if (!playerId || !player || !team || !careerTotals) {
        return (
            <div className="bg-bolavision-grey border-2 border-dashed border-gray-700 rounded-lg h-full flex flex-col items-center justify-center p-8 min-h-[400px]">
                <UsersIcon className="w-12 h-12 text-gray-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-400">Select a Player</h3>
                <p className="text-gray-500">Choose a player from the list above to see their stats.</p>
            </div>
        );
    }
    
    return (
        <div className="bg-bolavision-grey p-6 rounded-lg shadow-xl">
             <div className="flex items-center gap-4 mb-6">
                <img 
                    src={player.imageUrl} 
                    alt={player.name} 
                    className="w-24 h-24 rounded-full object-cover border-4 border-black"
                />
                <div>
                    <h2 className="text-3xl font-black tracking-tight">{player.name}</h2>
                    <Link to={`/teams/${team.id}`} className="flex items-center gap-2 mt-1 text-md text-gray-300 hover:text-bolavision-gold">
                        <img src={team.logoUrl} alt={team.name} className="w-5 h-5" />
                        <span className="font-semibold">{team.name}</span>
                    </Link>
                </div>
            </div>

            <PlayerStatsChart stats={careerTotals} position={player.position} />

            <div className="mt-4 border-t border-gray-700 pt-4">
                <Link to={`/players/${player.id}`} className="text-bolavision-gold hover:underline font-semibold text-sm text-center block">
                    View Full Profile &rarr;
                </Link>
            </div>
        </div>
    );
};

export default PlayerComparisonCard;
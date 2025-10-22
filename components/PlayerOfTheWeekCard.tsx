import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { TEAMS } from '../constants';
import { TrophyIcon } from './icons/TrophyIcon';

interface PlayerOfTheWeekCardProps {
  playerId: number;
}

const PlayerOfTheWeekCard: React.FC<PlayerOfTheWeekCardProps> = ({ playerId }) => {
    
    const [player, team] = useMemo(() => {
        for (const t of TEAMS) {
            const p = t.players.find(pl => pl.id === playerId);
            if (p) return [p, t];
        }
        return [null, null];
    }, [playerId]);

    if (!player || !team) {
        return (
            <div className="bg-bolavision-grey p-8 rounded-lg text-center">
                <p className="text-gray-400">Player of the Week data is currently unavailable.</p>
            </div>
        );
    }
    
    const latestStats = player.seasonStats[0];

    return (
        <div className="bg-bolavision-grey rounded-lg shadow-2xl overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-1/3 relative">
                 <img 
                    src={player.imageUrl} 
                    alt={player.name} 
                    className="w-full h-full object-cover object-top"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-bolavision-grey to-transparent"></div>
            </div>
            <div className="md:w-2/3 p-8 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-2">
                    <TrophyIcon className="w-8 h-8 text-bolavision-gold"/>
                    <h3 className="text-sm font-bold text-bolavision-gold uppercase tracking-widest">Player of the Week</h3>
                </div>
                <h2 className="text-5xl font-black tracking-tight">{player.name}</h2>
                <div className="flex items-center gap-2 mt-2 text-lg text-gray-300">
                    <img src={team.logoUrl} alt={team.name} className="w-6 h-6" />
                    <span className="font-semibold">{team.name}</span>
                </div>

                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center border-t border-gray-700 pt-6">
                    <div>
                        <p className="text-3xl font-bold">{latestStats.goals}</p>
                        <p className="text-sm text-gray-400">Goals</p>
                    </div>
                     <div>
                        <p className="text-3xl font-bold">{latestStats.assists}</p>
                        <p className="text-sm text-gray-400">Assists</p>
                    </div>
                     <div>
                        <p className="text-3xl font-bold">{latestStats.shots}</p>
                        <p className="text-sm text-gray-400">Shots</p>
                    </div>
                     <div>
                        <p className="text-3xl font-bold">{player.votes.toLocaleString()}</p>
                        <p className="text-sm text-gray-400">Fan Votes</p>
                    </div>
                </div>
                
                 <div className="mt-8">
                    <Link to="/player-of-the-week" className="bg-bolavision-gold text-bolavision-black font-bold py-3 px-6 rounded-full hover:bg-yellow-300 transition-colors duration-300">
                        Vote for Next Week's Winner &rarr;
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PlayerOfTheWeekCard;
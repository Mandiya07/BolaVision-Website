
import React from 'react';
import { PlayerSeasonStats } from '../types';

interface PlayerStatsChartProps {
  stats: PlayerSeasonStats;
  position: 'GK' | 'DEF' | 'MID' | 'FWD';
}

interface StatItem {
    label: string;
    value: number;
    color: string;
}

const PlayerStatsChart: React.FC<PlayerStatsChartProps> = ({ stats, position }) => {
    const attackingStats: StatItem[] = [
        { label: 'Goals', value: stats.goals, color: 'bg-bolavision-gold' },
        { label: 'Assists', value: stats.assists, color: 'bg-bolavision-green' },
        { label: 'Shots', value: stats.shots, color: 'bg-blue-500' },
    ];

    const defendingStats: StatItem[] = [
        { label: 'Tackles', value: stats.tackles, color: 'bg-red-500' },
        { label: 'Intercepts', value: stats.interceptions, color: 'bg-purple-500' },
    ];
    
    let statsToShow: StatItem[];

    switch(position) {
        case 'FWD':
            statsToShow = attackingStats;
            break;
        case 'MID':
             statsToShow = [...attackingStats, ...defendingStats].slice(0, 4);
            break;
        case 'DEF':
             statsToShow = defendingStats;
            break;
        case 'GK':
            // Goalkeepers might have different key stats, for now we show defending
            statsToShow = defendingStats; 
            break;
        default:
            statsToShow = [];
    }
    
    // Find the max value to scale the bars correctly
    const maxStatValue = Math.max(...statsToShow.map(s => s.value), 1);


    return (
        <div className="bg-bolavision-grey p-6 rounded-lg shadow-xl">
            <h3 className="text-xl font-bold mb-4">Key Stats ({stats.season})</h3>
            <div className="space-y-4">
                {statsToShow.map(stat => (
                    <div key={stat.label} className="grid grid-cols-4 items-center gap-4">
                        <span className="text-sm font-semibold text-gray-300 col-span-1">{stat.label}</span>
                        <div className="col-span-3 flex items-center">
                            <div className="w-full bg-black rounded-full h-4 mr-4">
                               <div
                                  className={`${stat.color} h-4 rounded-full transition-all duration-500 ease-out`}
                                  style={{ width: `${(stat.value / maxStatValue) * 100}%` }}
                               ></div>
                            </div>
                            <span className="font-bold text-lg w-10 text-right">{stat.value}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PlayerStatsChart;

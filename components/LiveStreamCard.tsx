import React from 'react';
import { Link } from 'react-router-dom';
import { Match } from '../types';
import { LEAGUES } from '../constants';
import { LiveIcon } from './icons/LiveIcon';
import { PlayIcon } from './icons/PlayIcon';

interface LiveStreamCardProps {
  match: Match;
}

const LiveStreamCard: React.FC<LiveStreamCardProps> = ({ match }) => {
    const leagueName = LEAGUES.find(l => l.id === match.leagueId)?.name || 'League';
    const thumbnailUrl = `https://picsum.photos/seed/stream${match.id}/600/337`;

    return (
        <div className="bg-bolavision-grey rounded-lg shadow-lg overflow-hidden flex flex-col">
            <Link to={`/matches/${match.id}`} className="relative group block aspect-video">
                <img src={thumbnailUrl} alt={`Stream thumbnail for ${match.homeTeam.name} vs ${match.awayTeam.name}`} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 transition-opacity duration-300 group-hover:bg-black/60"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-bolavision-gold/90 rounded-full p-3 transition-transform duration-300 group-hover:scale-110 shadow-lg">
                        <PlayIcon className="w-10 h-10 text-black" />
                    </div>
                </div>
                 <div className="absolute top-3 right-3 flex items-center space-x-1 bg-red-600 px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                    <LiveIcon className="h-4 w-4" />
                    <span>LIVE</span>
                </div>
            </Link>
            <div className="p-4">
                 <p className="text-xs text-gray-400 mb-2">{leagueName}</p>
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <img src={match.homeTeam.logoUrl} alt={match.homeTeam.name} className="h-8 w-8" />
                        <span className="font-semibold text-lg">{match.homeTeam.name}</span>
                    </div>
                    <div className="text-2xl font-bold">
                        <span>{match.homeScore ?? 0}</span>
                        <span className="mx-2">-</span>
                        <span>{match.awayScore ?? 0}</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <span className="font-semibold text-lg">{match.awayTeam.name}</span>
                        <img src={match.awayTeam.logoUrl} alt={match.awayTeam.name} className="h-8 w-8" />
                    </div>
                </div>
                <Link to={`/matches/${match.id}`} className="mt-4 block w-full text-center bg-bolavision-gold text-black font-bold py-2 px-4 rounded-lg hover:bg-yellow-300 transition-colors duration-300">
                    Watch Now
                </Link>
            </div>
        </div>
    );
};

export default LiveStreamCard;
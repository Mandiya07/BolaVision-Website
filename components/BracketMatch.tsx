import React from 'react';
import { Link } from 'react-router-dom';
import { Match, Team } from '../types';

interface BracketMatchProps {
    match: Match;
}

const TeamDisplay: React.FC<{ team: Pick<Team, 'id' | 'name' | 'logoUrl' | 'isPlaceholder'>, score?: number, isWinner: boolean }> = ({ team, score, isWinner }) => {
    const content = (
        <div className={`flex items-center justify-between w-full transition-colors ${isWinner ? 'font-bold text-white' : 'text-gray-400'}`}>
            <div className="flex items-center gap-2">
                {!team.isPlaceholder && <img src={team.logoUrl} alt={team.name} className="w-5 h-5" onError={(e) => (e.currentTarget.src = 'https://picsum.photos/seed/placeholder/20')} />}
                <span className="truncate">{team.name}</span>
            </div>
            {score !== undefined && (
                <span className={`px-2 py-0.5 rounded ${isWinner ? 'bg-bolavision-gold text-black' : 'bg-gray-700'}`}>{score}</span>
            )}
        </div>
    );

    return team.isPlaceholder ? content : <Link to={`/teams/${team.id}`} className="hover:opacity-80">{content}</Link>;
};

const BracketMatch: React.FC<BracketMatchProps> = ({ match }) => {
    const isFinished = match.status === 'FINISHED';
    const homeWinner = isFinished && match.homeScore! > match.awayScore!;
    const awayWinner = isFinished && match.awayScore! > match.homeScore!;

    return (
        <div className="bg-black/50 p-3 rounded-lg w-full shadow-md border border-gray-800">
            <div className="space-y-2">
                <TeamDisplay team={match.homeTeam} score={match.homeScore} isWinner={homeWinner} />
                <TeamDisplay team={match.awayTeam} score={match.awayScore} isWinner={awayWinner} />
            </div>
            <div className="mt-2 text-center text-xs text-gray-500 border-t border-gray-700 pt-1">
                {isFinished ? 'Final' : `${match.date.substring(5)} - ${match.time}`}
            </div>
        </div>
    );
};

export default BracketMatch;
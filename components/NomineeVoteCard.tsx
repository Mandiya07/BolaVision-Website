import React from 'react';
import { Player, Team, PlayerOfTheWeekNominee } from '../types';

interface NomineeVoteCardProps {
    nominee: PlayerOfTheWeekNominee;
    player: Player;
    team: Team;
    onVote: (playerId: number) => void;
    totalVotes: number;
    isVotedFor: boolean;
    showResults: boolean;
}

const NomineeVoteCard: React.FC<NomineeVoteCardProps> = ({
    nominee,
    player,
    team,
    onVote,
    totalVotes,
    isVotedFor,
    showResults,
}) => {
    const votePercentage = totalVotes > 0 ? (nominee.votes / totalVotes) * 100 : 0;

    return (
        <div className={`bg-bolavision-grey p-4 rounded-lg transition-all duration-300 ${isVotedFor ? 'ring-2 ring-bolavision-gold shadow-lg' : 'ring-2 ring-transparent'}`}>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4 flex-1">
                    <img src={player.imageUrl} alt={player.name} className="w-16 h-16 rounded-full object-cover" />
                    <div>
                        <h3 className="text-xl font-bold">{player.name}</h3>
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                            <img src={team.logoUrl} alt={team.name} className="w-4 h-4" />
                            <span>{team.name}</span>
                        </div>
                        <p className="text-sm text-gray-300 mt-1 italic">"{nominee.weeklySummary}"</p>
                    </div>
                </div>
                {!showResults && (
                    <button
                        onClick={() => onVote(player.id)}
                        className="bg-bolavision-gold text-black font-bold py-2 px-8 rounded-full text-md hover:bg-yellow-300 transition-colors w-full sm:w-auto"
                    >
                        Vote
                    </button>
                )}
            </div>
            
            {showResults && (
                <div className="mt-4">
                    <div className="flex justify-between items-center mb-1 text-sm">
                        <span className="font-bold text-gray-300">{nominee.votes.toLocaleString()} Votes</span>
                        <span className="font-bold text-bolavision-gold">{votePercentage.toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-black rounded-full h-3">
                        <div
                            className="bg-bolavision-gold h-3 rounded-full transition-all duration-500 ease-out"
                            style={{ width: `${votePercentage}%` }}
                        ></div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default NomineeVoteCard;
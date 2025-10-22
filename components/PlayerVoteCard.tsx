

import React from 'react';
import { Player } from '../types';
import { Team } from '../types';

interface PlayerVoteCardProps {
  player: Player;
  team: Pick<Team, 'name' | 'logoUrl'>;
  onVote: (playerId: number) => void;
  disabled: boolean;
  votedFor: boolean;
}

const PlayerVoteCard: React.FC<PlayerVoteCardProps> = ({ player, team, onVote, disabled, votedFor }) => {
  return (
    <div className={`bg-black/50 p-4 rounded-lg flex items-center justify-between transition-all duration-300 ${votedFor ? 'ring-2 ring-bolavision-gold' : ''}`}>
      <div className="flex items-center gap-4">
        <img src={player.imageUrl} alt={player.name} className="w-12 h-12 rounded-full object-cover" />
        <div>
          <p className="font-bold">{player.name} <span className="text-gray-400">#{player.number}</span></p>
          <div className="flex items-center gap-2 text-sm text-gray-400">
             <img src={team.logoUrl} alt={team.name} className="w-4 h-4" />
             <span>{team.name}</span>
          </div>
        </div>
      </div>
      <button
        onClick={() => onVote(player.id)}
        disabled={disabled}
        className="bg-bolavision-gold text-black font-bold py-2 px-5 rounded-full text-sm hover:bg-yellow-300 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed disabled:text-gray-300"
      >
        {votedFor ? 'Voted' : 'Vote'}
      </button>
    </div>
  );
};

export default React.memo(PlayerVoteCard);
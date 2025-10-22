import React from 'react';
import { Player } from '../types';
import { TrophyIcon } from './icons/TrophyIcon';

interface ManOfTheMatchProps {
  player: Player;
}

const ManOfTheMatch: React.FC<ManOfTheMatchProps> = ({ player }) => {
  return (
    <div className="bg-gradient-to-br from-bolavision-gold to-yellow-600 p-6 rounded-lg text-center text-black shadow-2xl my-8">
      <div className="flex justify-center items-center mb-4">
        <TrophyIcon className="w-8 h-8 mr-2" />
        <h2 className="text-2xl font-black uppercase tracking-wider">Man of the Match</h2>
      </div>
      <img src={player.imageUrl} alt={player.name} className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-black/20" />
      <h3 className="text-3xl font-bold mt-4">{player.name}</h3>
      <p className="font-semibold">#{player.number} &bull; {player.position}</p>
      <p className="mt-2 text-sm font-bold">{player.votes.toLocaleString()} Fan Votes</p>
    </div>
  );
};

export default ManOfTheMatch;
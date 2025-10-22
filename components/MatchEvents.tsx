import React from 'react';
import { MatchEvent } from '../types';
import { TEAMS } from '../constants';
import { SoccerBallIcon } from './icons/SoccerBallIcon';
import { CardIcon } from './icons/CardIcon';

interface MatchEventsProps {
  events: MatchEvent[];
  homeTeamId: number;
  awayTeamId: number;
}

const MatchEvents: React.FC<MatchEventsProps> = ({ events, homeTeamId, awayTeamId }) => {
  const allPlayers = TEAMS.flatMap(t => t.players);

  const getEventIcon = (type: MatchEvent['type']) => {
    switch (type) {
      case 'goal':
        return <SoccerBallIcon className="w-5 h-5 text-bolavision-gold" />;
      case 'yellow_card':
        return <CardIcon className="w-4 h-5 text-yellow-400" />;
      case 'red_card':
        return <CardIcon className="w-4 h-5 text-red-500" />;
      default:
        return null;
    }
  };

  const sortedEvents = [...events].sort((a, b) => a.minute - b.minute);

  if (sortedEvents.length === 0) {
      return (
          <div className="bg-bolavision-grey p-6 rounded-lg shadow-xl text-center">
              <h2 className="text-2xl font-bold text-bolavision-gold mb-2">Match Events</h2>
              <p className="text-gray-400">No key events were recorded for this match.</p>
          </div>
      )
  }

  return (
    <div className="bg-bolavision-grey p-6 rounded-lg shadow-xl">
      <h2 className="text-3xl font-bold text-center mb-6">Match Timeline</h2>
      <div className="space-y-4">
        {sortedEvents.map(event => {
          const player = allPlayers.find(p => p.id === event.playerId);
          const isHomeEvent = event.teamId === homeTeamId;
          const EventRow = (
            <div className="flex items-center gap-4">
              {getEventIcon(event.type)}
              <span className="font-semibold">{player?.name || 'Unknown Player'}</span>
            </div>
          );

          return (
            <div key={event.id} className="flex items-center text-sm">
              <div className="w-1/2 flex justify-end">
                {isHomeEvent && EventRow}
              </div>
              <div className="w-12 flex-shrink-0 text-center font-bold text-gray-400 bg-black rounded-full px-2 py-1 mx-2">
                {event.minute}'
              </div>
              <div className="w-1/2 flex justify-start">
                {!isHomeEvent && EventRow}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MatchEvents;
import React from 'react';
import { Tournament } from '../types';
import BracketMatch from './BracketMatch';

interface TournamentBracketProps {
    tournament: Tournament;
}

const TournamentBracket: React.FC<TournamentBracketProps> = ({ tournament }) => {
    if (!tournament.rounds) return null;

    return (
        <div className="bg-bolavision-grey p-4 md:p-8 rounded-lg shadow-2xl">
            <div className="flex space-x-2 md:space-x-8 overflow-x-auto pb-4">
                {tournament.rounds.map((round, roundIndex) => (
                    <div key={round.name} className="flex flex-col justify-around min-w-[280px]">
                        <h3 className="text-2xl font-bold text-center mb-6 text-bolavision-gold">{round.name}</h3>
                        <div className="flex flex-col h-full">
                            {round.matches.map((match, matchIndex) => (
                                <div key={match.id} className="flex-1 flex items-center relative">
                                    <BracketMatch match={match} />
                                    
                                    {/* Connectors to next round */}
                                    {roundIndex < tournament.rounds!.length - 1 && (
                                        <div className="absolute left-full top-1/2 w-4 md:w-8 h-[2px] bg-gray-600">
                                            {/* Vertical connector part */}
                                            {matchIndex % 2 === 0 ? (
                                                <div className="absolute left-full top-0 w-[2px] h-[calc(50%+1px)] bg-gray-600"></div>
                                            ) : (
                                                <div className="absolute left-full bottom-0 w-[2px] h-[calc(50%+1px)] bg-gray-600"></div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TournamentBracket;

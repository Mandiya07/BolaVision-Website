import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { TOURNAMENTS, MATCHES } from '../constants';
import TournamentBracket from '../components/TournamentBracket';
import { Team } from '../types';
import SponsorsDisplay from '../components/SponsorsDisplay';

const TournamentBracketPage: React.FC = () => {
    const { tournamentId } = useParams();
    
    const tournament = useMemo(() => {
        const foundTournament = TOURNAMENTS.find(t => t.id === Number(tournamentId));
        if (!foundTournament || !foundTournament.rounds) return null;

        // A helper function to get the winner of a match
        const getWinner = (match: any): Team | null => {
            if (match.status !== 'FINISHED' || match.homeScore === match.awayScore) return null; // No winner yet or draw
            return match.homeScore > match.awayScore ? match.homeTeam : match.awayTeam;
        };
        
        // Deep copy to avoid mutating constants
        const processedTournament = JSON.parse(JSON.stringify(foundTournament));

        // Process rounds to fill in winners for subsequent rounds
        for (let i = 0; i < processedTournament.rounds.length - 1; i++) {
            const currentRound = processedTournament.rounds[i];
            const nextRound = processedTournament.rounds[i + 1];

            currentRound.matches.forEach((match: any) => {
                const winner = getWinner(match);
                if (winner && match.nextMatchId) {
                    // Find the next match and the placeholder team to replace
                    const nextMatch = nextRound.matches.find((m: any) => m.id === match.nextMatchId);
                    if (nextMatch) {
                        if (nextMatch.homeTeam.isPlaceholder) {
                            nextMatch.homeTeam = winner;
                        } else if (nextMatch.awayTeam.isPlaceholder) {
                            nextMatch.awayTeam = winner;
                        }
                    }
                }
            });
        }
        
        return processedTournament;

    }, [tournamentId]);


    if (!tournament) {
        return (
            <div className="text-center py-20 container mx-auto">
                <h1 className="text-3xl font-bold text-red-500 mb-4">Tournament Not Found</h1>
                <p className="text-gray-400">The tournament you are looking for does not exist.</p>
                <Link to="/tournaments" className="mt-6 inline-block bg-bolavision-gold text-black font-bold py-2 px-6 rounded-full hover:bg-yellow-300">
                    Back to Tournaments
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-8">
                <h1 className="text-4xl font-black tracking-tight">{tournament.name}</h1>
                <p className="mt-2 text-lg text-gray-400">Follow the path to victory in this knockout competition.</p>
            </div>
            
            <TournamentBracket tournament={tournament} />

            {tournament.sponsors && tournament.sponsors.length > 0 && (
                <SponsorsDisplay sponsors={tournament.sponsors} />
            )}
        </div>
    );
};

export default TournamentBracketPage;
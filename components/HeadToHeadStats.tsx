import React from 'react';
import { MATCHES } from '../constants';
import { Team } from '../types';

interface HeadToHeadStatsProps {
  homeTeam: Pick<Team, 'id' | 'name' | 'logoUrl'>;
  awayTeam: Pick<Team, 'id' | 'name' | 'logoUrl'>;
}

const HeadToHeadStats: React.FC<HeadToHeadStatsProps> = ({ homeTeam, awayTeam }) => {
  const pastMatches = MATCHES.filter(
    m =>
      m.status === 'FINISHED' &&
      ((m.homeTeam.id === homeTeam.id && m.awayTeam.id === awayTeam.id) ||
      (m.homeTeam.id === awayTeam.id && m.awayTeam.id === homeTeam.id))
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (pastMatches.length === 0) {
    return (
      <div className="bg-bolavision-grey p-6 rounded-lg shadow-xl text-center">
        <h2 className="text-2xl font-bold text-bolavision-gold mb-2">Head-to-Head</h2>
        <p className="text-gray-400">This is the first meeting between these two teams.</p>
      </div>
    );
  }

  let homeWins = 0;
  let awayWins = 0;
  let draws = 0;

  pastMatches.forEach(match => {
    if (match.homeScore === match.awayScore) {
      draws++;
    } else if (
      (match.homeTeam.id === homeTeam.id && match.homeScore > match.awayScore) ||
      (match.awayTeam.id === homeTeam.id && match.awayScore > match.homeScore)
    ) {
      homeWins++;
    } else {
      awayWins++;
    }
  });

  const recentResults = pastMatches.slice(0, 5);
  const totalMatches = homeWins + awayWins + draws;
  const homeWinPercentage = totalMatches > 0 ? (homeWins / totalMatches) * 100 : 0;
  const drawPercentage = totalMatches > 0 ? (draws / totalMatches) * 100 : 0;
  const awayWinPercentage = totalMatches > 0 ? (awayWins / totalMatches) * 100 : 0;


  return (
    <div className="bg-bolavision-grey p-6 rounded-lg shadow-xl">
      <h2 className="text-3xl font-bold text-center mb-6">Head-to-Head</h2>
      
      <div className="flex items-center justify-between mb-4">
        <div className="flex flex-col items-center w-1/4 text-center">
          <img src={homeTeam.logoUrl} alt={homeTeam.name} className="h-12 w-12 mb-1" onError={(e) => (e.currentTarget.src = 'https://picsum.photos/seed/teamlogo1/48')} />
          <span className="font-semibold text-sm">{homeTeam.name}</span>
        </div>
        <div className="text-center">
          <p className="text-gray-400 text-sm">Total Matches</p>
          <p className="font-bold text-4xl">{totalMatches}</p>
        </div>
        <div className="flex flex-col items-center w-1/4 text-center">
          <img src={awayTeam.logoUrl} alt={awayTeam.name} className="h-12 w-12 mb-1" onError={(e) => (e.currentTarget.src = 'https://picsum.photos/seed/teamlogo2/48')} />
          <span className="font-semibold text-sm">{awayTeam.name}</span>
        </div>
      </div>

      <div className="flex items-center w-full h-4 rounded-md overflow-hidden bg-gray-700 my-6">
        <div className="bg-bolavision-gold h-full" title={`${homeTeam.name} Wins`} style={{ width: `${homeWinPercentage}%` }}></div>
        <div className="bg-gray-500 h-full" title="Draws" style={{ width: `${drawPercentage}%` }}></div>
        <div className="bg-bolavision-green h-full" title={`${awayTeam.name} Wins`} style={{ width: `${awayWinPercentage}%` }}></div>
      </div>

      <div className="flex justify-between text-center">
        <div>
          <p className="text-2xl font-bold text-bolavision-gold">{homeWins}</p>
          <p className="text-sm text-gray-400">Wins</p>
        </div>
         <div>
          <p className="text-2xl font-bold">{draws}</p>
          <p className="text-sm text-gray-400">Draws</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-bolavision-green">{awayWins}</p>
          <p className="text-sm text-gray-400">Wins</p>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-6 pt-4">
        <h3 className="text-lg font-bold mb-3 text-center">Recent Results</h3>
        <div className="space-y-2">
          {recentResults.map(match => {
            const homeWon = match.homeScore > match.awayScore;
            const awayWon = match.awayScore > match.homeScore;
            const currentHomeTeamWon = (match.homeTeam.id === homeTeam.id && homeWon) || (match.awayTeam.id === homeTeam.id && awayWon);
            const currentAwayTeamWon = (match.homeTeam.id === awayTeam.id && homeWon) || (match.awayTeam.id === awayTeam.id && awayWon);

            return (
              <div key={match.id} className="bg-black/30 p-2 rounded-md flex items-center justify-between text-sm">
                <span className="text-xs text-gray-400">{new Date(match.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                <div className="flex items-center justify-end flex-1">
                    <span className={`text-right w-2/5 truncate ${currentHomeTeamWon ? 'font-bold' : ''}`}>{match.homeTeam.name}</span>
                    <span className="font-bold text-base mx-3 bg-gray-700 px-2 rounded">{match.homeScore} - {match.awayScore}</span>
                    <span className={`text-left w-2/5 truncate ${currentAwayTeamWon ? 'font-bold' : ''}`}>{match.awayTeam.name}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HeadToHeadStats;
import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
// Fix: Corrected import paths for types and constants.
import { Match } from '../types';
import { MATCHES, HIGHLIGHTS, ARTICLES, LEAGUE_STANDINGS, PLAYER_OF_THE_WEEK_WINNERS, TEAMS, ADS } from '../constants';
import MatchCard from '../components/MatchCard';
import ArticleCard from '../components/ArticleCard';
import PlayerOfTheWeekCard from '../components/PlayerOfTheWeekCard';
import { useFavorites } from '../contexts/FavoritesContext';
import AdBanner from '../components/AdBanner';

// Helper component defined outside the main component
const Hero: React.FC<{ liveMatch: Match; onWatchNow: () => void }> = ({ liveMatch, onWatchNow }) => (
    <div className="relative h-[60vh] md:h-[70vh] flex items-center justify-center text-center overflow-hidden">
        <img src={`https://picsum.photos/seed/${liveMatch.id}/1200/800`} alt="Stadium" className="absolute top-0 left-0 w-full h-full object-cover z-0 opacity-20" />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-bolavision-black via-transparent to-bolavision-black z-10"></div>
        <div className="relative z-20 container mx-auto px-4">
            <div className="bg-red-600 inline-flex items-center px-4 py-1 rounded-full text-lg font-bold mb-4 animate-pulse">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16z" clipRule="evenodd"></path></svg>
                LIVE NOW
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4">
                {liveMatch.homeTeam.name} vs {liveMatch.awayTeam.name}
            </h1>
            <p className="text-5xl md:text-7xl font-bold text-bolavision-gold mb-8">{liveMatch.homeScore} - {liveMatch.awayScore}</p>
            <button onClick={onWatchNow} className="bg-bolavision-gold text-bolavision-black font-bold py-3 px-8 rounded-full text-lg hover:bg-yellow-300 transition-colors duration-300 transform hover:scale-105">
                Watch Now
            </button>
        </div>
    </div>
);

const SectionTitle: React.FC<{ children: React.ReactNode, linkTo?: string }> = ({ children, linkTo }) => (
  <div className="flex justify-between items-center mb-6">
    <h2 className="text-3xl font-bold tracking-tight text-white">{children}</h2>
    {linkTo && <Link to={linkTo} className="text-sm font-semibold text-bolavision-gold hover:underline">View All &rarr;</Link>}
  </div>
);

const HomePage: React.FC = () => {
    const [liveMatchIndex, setLiveMatchIndex] = useState(0);
    const liveMatches = MATCHES.filter(m => m.status === 'LIVE');
    const { favoriteTeamId } = useFavorites();
    const navigate = useNavigate();

    const handleWatchNowClick = () => {
        // Navigate to the match detail page for the current live match.
        const liveMatch = liveMatches[liveMatchIndex];
        if (liveMatch) {
            navigate(`/matches/${liveMatch.id}`);
        }
    };


    useEffect(() => {
        if (liveMatches.length > 1) {
            const timer = setInterval(() => {
                setLiveMatchIndex(prevIndex => (prevIndex + 1) % liveMatches.length);
            }, 7000);
            return () => clearInterval(timer);
        }
    }, [liveMatches.length]);
    
    const leagueIdToShow = useMemo(() => {
        if (favoriteTeamId) {
            const favoriteTeam = TEAMS.find(t => t.id === favoriteTeamId);
            if (favoriteTeam && PLAYER_OF_THE_WEEK_WINNERS[favoriteTeam.leagueId]) {
                return favoriteTeam.leagueId;
            }
        }
        // Default to the first available league in the winners object
        const availableLeagues = Object.keys(PLAYER_OF_THE_WEEK_WINNERS);
        return availableLeagues.length > 0 ? Number(availableLeagues[0]) : null;
    }, [favoriteTeamId]);
    
    const winnerPlayerId = leagueIdToShow ? PLAYER_OF_THE_WEEK_WINNERS[leagueIdToShow] : null;
    
    const { upcomingMatches, recentResults, primaryStandings } = useMemo(() => {
        const sortedMatches = [...MATCHES].sort((a, b) => {
            if (favoriteTeamId) {
                const aIsFavorite = a.homeTeam.id === favoriteTeamId || a.awayTeam.id === favoriteTeamId;
                const bIsFavorite = b.homeTeam.id === favoriteTeamId || b.awayTeam.id === favoriteTeamId;
                if (aIsFavorite && !bIsFavorite) return -1;
                if (!aIsFavorite && bIsFavorite) return 1;
            }
            // Fallback to date sort
            return new Date(b.date).getTime() - new Date(a.date).getTime();
        });
        
        const upcoming = sortedMatches.filter(m => m.status === 'UPCOMING').slice(0, 3);
        const recent = sortedMatches.filter(m => m.status === 'FINISHED').slice(0, 3);
        
        let standings = LEAGUE_STANDINGS.length > 0 ? LEAGUE_STANDINGS[0] : null;
        if (favoriteTeamId) {
            const favoriteTeam = TEAMS.find(t => t.id === favoriteTeamId);
            if (favoriteTeam) {
                const favoriteLeagueStandings = LEAGUE_STANDINGS.find(ls => ls.leagueId === favoriteTeam.leagueId);
                if (favoriteLeagueStandings) {
                    standings = favoriteLeagueStandings;
                }
            }
        }

        return {
            upcomingMatches: upcoming,
            recentResults: recent,
            primaryStandings: standings
        };
    }, [favoriteTeamId]);


    return (
        <div>
            {liveMatches.length > 0 && <Hero liveMatch={liveMatches[liveMatchIndex]} onWatchNow={handleWatchNowClick} />}
            
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
                {/* Upcoming Fixtures */}
                <section>
                    <SectionTitle linkTo="/fixtures">Upcoming Fixtures</SectionTitle>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {upcomingMatches.map(match => <MatchCard key={match.id} match={match} />)}
                    </div>
                </section>
                
                {/* Recent Results & Standings */}
                <section className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2">
                        <SectionTitle linkTo="/fixtures">Recent Results</SectionTitle>
                        <div className="space-y-4">
                        {recentResults.map(match => (
                             <div key={match.id} className="bg-bolavision-grey rounded-lg p-4 flex items-center justify-between">
                                <div className="flex items-center space-x-4">
                                    <span className="text-xs text-gray-400">{new Date(match.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}</span>
                                    <img src={match.homeTeam.logoUrl} alt={match.homeTeam.name} className="h-8 w-8" onError={(e) => (e.currentTarget.src = 'https://picsum.photos/seed/teamlogo/32')} />
                                    <span className="font-semibold">{match.homeTeam.name}</span>
                                </div>
                                <div className="font-bold text-lg bg-black px-3 py-1 rounded-md">{match.homeScore} - {match.awayScore}</div>
                                <div className="flex items-center space-x-4">
                                    <span className="font-semibold">{match.awayTeam.name}</span>
                                    <img src={match.awayTeam.logoUrl} alt={match.awayTeam.name} className="h-8 w-8" onError={(e) => (e.currentTarget.src = 'https://picsum.photos/seed/teamlogo2/32')} />
                                </div>
                            </div>
                        ))}
                        </div>
                    </div>
                    <div>
                        <SectionTitle linkTo="/standings">{primaryStandings?.leagueName || 'League Standings'}</SectionTitle>
                        {primaryStandings && (
                            <div className="bg-bolavision-grey rounded-lg overflow-hidden">
                                <table className="w-full text-sm">
                                    <thead className="bg-black/50">
                                        <tr>
                                            <th className="p-3 text-left">#</th>
                                            <th className="p-3 text-left">Team</th>
                                            <th className="p-3 text-center">P</th>
                                            <th className="p-3 text-center">Pts</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {primaryStandings.standings.slice(0, 5).map(s => (
                                            <tr key={s.rank} className="border-t border-gray-800">
                                                <td className="p-3">{s.rank}</td>
                                                <td className="p-3 flex items-center space-x-2">
                                                    <img src={s.team.logoUrl} alt={s.team.name} className="h-5 w-5" onError={(e) => (e.currentTarget.src = 'https://picsum.photos/seed/teamlogo3/20')} />
                                                    <span className="truncate">{s.team.name}</span>
                                                </td>
                                                <td className="p-3 text-center">{s.played}</td>
                                                <td className="p-3 text-center font-bold">{s.points}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </section>
                
                 {/* Player of the Week */}
                 {winnerPlayerId && (
                    <section>
                        <SectionTitle linkTo="/player-of-the-week">Player of the Week</SectionTitle>
                        <PlayerOfTheWeekCard playerId={winnerPlayerId} />
                    </section>
                 )}
                
                {/* Highlights */}
                <section>
                    <SectionTitle linkTo="/highlights">Highlights & Top Plays</SectionTitle>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {HIGHLIGHTS.slice(0, 4).map(h => (
                            <Link to="/highlights" key={h.id} className="block group relative rounded-lg overflow-hidden shadow-lg">
                                <img src={h.thumbnailUrl} alt={h.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                                <div className="absolute inset-0 flex items-end p-4">
                                    <h3 className="text-white font-bold">{h.title}</h3>
                                </div>
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50">
                                  <svg className="w-16 h-16 text-bolavision-gold" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"></path></svg>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
                
                {/* Advertisement */}
                <AdBanner ad={ADS[0]} />

                {/* News */}
                <section>
                    <SectionTitle linkTo="/news">News & Blog</SectionTitle>
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {ARTICLES.slice(0, 3).map(article => (
                           <ArticleCard key={article.id} article={article} />
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default HomePage;
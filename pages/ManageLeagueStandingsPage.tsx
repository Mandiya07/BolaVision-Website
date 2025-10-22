import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { LEAGUE_STANDINGS, MATCHES, TEAMS, LEAGUES } from '../constants';
import { Standing } from '../types';
import EmptyState from '../components/EmptyState';
import { TableIcon } from '../components/icons/TableIcon';
import { inputClasses } from '../components/ui/formStyles';
import { SearchIcon } from '../components/icons/SearchIcon';
import { CloseIcon } from '../components/icons/CloseIcon';


const ManageLeagueStandingsPage: React.FC = () => {
    const { user } = useAuth();
    const [status, setStatus] = useState<{ type: 'idle' | 'success', message: string }>({ type: 'idle', message: '' });

    const [selectedLeagueId, setSelectedLeagueId] = useState<string>(
        user?.role === 'league_admin' ? user.leagueId!.toString() : ''
    );
    
    // Search state for Site Admin
    const [leagueSearch, setLeagueSearch] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(false);
    const searchWrapperRef = useRef<HTMLDivElement>(null);

    const filteredLeagues = useMemo(() => {
        if (!leagueSearch) return [];
        const lowerCaseSearch = leagueSearch.toLowerCase();
        return LEAGUES.filter(league => league.name.toLowerCase().includes(lowerCaseSearch)).slice(0, 5);
    }, [leagueSearch]);

    const selectedLeague = useMemo(() => {
        if (!selectedLeagueId) return null;
        return LEAGUES.find(l => l.id.toString() === selectedLeagueId);
    }, [selectedLeagueId]);

    // Click outside handler
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchWrapperRef.current && !searchWrapperRef.current.contains(event.target as Node)) {
                setShowSuggestions(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const leagueName = selectedLeague?.name;
    
    const leagueStandingsData = useMemo(() => {
        if (!selectedLeagueId) return null;
        return LEAGUE_STANDINGS.find(ls => ls.leagueId.toString() === selectedLeagueId);
    }, [selectedLeagueId]);

    const [currentStandings, setCurrentStandings] = useState(leagueStandingsData?.standings || []);
    
    useEffect(() => {
        setCurrentStandings(leagueStandingsData?.standings || []);
    }, [leagueStandingsData]);


    const handleRecalculate = useCallback(() => {
        if (!user || (user.role !== 'league_admin' && user.role !== 'site_admin') || !selectedLeagueId) return;

        const leagueId = Number(selectedLeagueId);
        const leagueTeams = TEAMS.filter(t => t.leagueId === leagueId);
        
        const teamStats: { [key: number]: Omit<Standing, 'rank' | 'team'> } = {};
        leagueTeams.forEach(team => {
            teamStats[team.id] = { played: 0, wins: 0, draws: 0, losses: 0, points: 0 };
        });

        const finishedMatches = MATCHES.filter(m => m.leagueId === leagueId && m.status === 'FINISHED');

        for (const match of finishedMatches) {
            const homeId = match.homeTeam.id;
            const awayId = match.awayTeam.id;
            const homeScore = match.homeScore ?? 0;
            const awayScore = match.awayScore ?? 0;

            if (teamStats[homeId]) {
                teamStats[homeId].played++;
                if (homeScore > awayScore) {
                    teamStats[homeId].wins++;
                    teamStats[homeId].points += 3;
                } else if (homeScore === awayScore) {
                    teamStats[homeId].draws++;
                    teamStats[homeId].points += 1;
                } else {
                    teamStats[homeId].losses++;
                }
            }

            if (teamStats[awayId]) {
                teamStats[awayId].played++;
                 if (awayScore > homeScore) {
                    teamStats[awayId].wins++;
                    teamStats[awayId].points += 3;
                } else if (homeScore === awayScore) {
                    teamStats[awayId].draws++;
                    teamStats[awayId].points += 1;
                } else {
                    teamStats[awayId].losses++;
                }
            }
        }
        
        const newStandings: Standing[] = leagueTeams
            .map(team => ({
                team,
                ...teamStats[team.id]
            }))
            .sort((a, b) => b.points - a.points)
            .map((s, index) => ({ ...s, rank: index + 1 }));

        // Update the global constant
        const leagueIndex = LEAGUE_STANDINGS.findIndex(ls => ls.leagueId === leagueId);
        if (leagueIndex > -1) {
            LEAGUE_STANDINGS[leagueIndex].standings = newStandings;
        } else {
             LEAGUE_STANDINGS.push({ leagueId: leagueId, leagueName: leagueName || 'New League', standings: newStandings });
        }

        setCurrentStandings(newStandings);
        setStatus({ type: 'success', message: `Standings for ${leagueName} have been recalculated.` });
        setTimeout(() => setStatus({ type: 'idle', message: '' }), 3000);

    }, [user, selectedLeagueId, leagueName]);

    if (!user || (user.role !== 'league_admin' && user.role !== 'site_admin')) {
        return <div className="container mx-auto p-12 text-center text-red-500">Access Denied.</div>;
    }
    
    return (
        <div>
            <h1 className="text-4xl font-black tracking-tight mb-2">Manage League Standings</h1>
            <p className="text-gray-400 mb-8">Recalculate and publish official standings for {user.role === 'site_admin' ? 'any league' : leagueName}.</p>
            
             {user.role === 'site_admin' && (
                <div className="mb-6 bg-bolavision-grey p-4 rounded-lg">
                    <label htmlFor="league-search" className="block text-sm font-medium text-gray-300 mb-2">Select League to Manage</label>
                     {selectedLeague ? (
                        <div className="flex items-center justify-between bg-black p-3 rounded-lg border border-gray-700">
                            <p className="font-bold">{selectedLeague.name}</p>
                            <button type="button" onClick={() => setSelectedLeagueId('')} className="text-gray-400 hover:text-white">
                                <CloseIcon className="w-5 h-5" />
                            </button>
                        </div>
                    ) : (
                        <div className="relative" ref={searchWrapperRef}>
                            <div className="relative">
                                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                                <input
                                    id="league-search"
                                    type="text"
                                    value={leagueSearch}
                                    onChange={e => setLeagueSearch(e.target.value)}
                                    onFocus={() => setShowSuggestions(true)}
                                    placeholder="Search for a league..."
                                    className={`${inputClasses} pl-10`}
                                    autoComplete="off"
                                />
                            </div>
                            {showSuggestions && filteredLeagues.length > 0 && (
                                <ul className="absolute z-10 w-full bg-black border border-gray-700 rounded-md mt-1 max-h-60 overflow-y-auto shadow-lg">
                                    {filteredLeagues.map(league => (
                                        <li
                                            key={league.id}
                                            onClick={() => {
                                                setSelectedLeagueId(league.id.toString());
                                                setLeagueSearch('');
                                                setShowSuggestions(false);
                                            }}
                                            className="p-3 hover:bg-gray-800 cursor-pointer"
                                        >
                                            <p className="font-semibold">{league.name}</p>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    )}
                </div>
            )}

            <div className="bg-bolavision-grey p-6 rounded-lg shadow-xl mb-8 flex flex-col sm:flex-row justify-between items-center gap-4">
                <h2 className="text-2xl font-bold">Current Standings</h2>
                <button onClick={handleRecalculate} disabled={!selectedLeagueId} className="bg-bolavision-gold text-black font-bold py-2 px-6 rounded-lg hover:bg-yellow-300 w-full sm:w-auto disabled:bg-gray-600 disabled:cursor-not-allowed">
                    Recalculate Standings
                </button>
            </div>
            
            {status.type === 'success' && (
                <div className="bg-green-800 text-white p-4 rounded-lg mb-6">{status.message}</div>
            )}

            <div className="bg-bolavision-grey rounded-lg overflow-hidden shadow-xl">
              {!selectedLeagueId && user.role === 'site_admin' ? (
                <div className="text-center py-16">
                    <p className="text-gray-400">Please select a league to view and manage its standings.</p>
                </div>
              ) : currentStandings.length > 0 ? (
                <table className="w-full text-left min-w-[600px]">
                  <thead className="bg-black/50">
                    <tr>
                      <th className="p-4 font-semibold">#</th>
                      <th className="p-4 font-semibold">Team</th>
                      <th className="p-4 font-semibold text-center">P</th>
                      <th className="p-4 font-semibold text-center">W</th>
                      <th className="p-4 font-semibold text-center">D</th>
                      <th className="p-4 font-semibold text-center">L</th>
                      <th className="p-4 font-semibold text-center">Pts</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentStandings.map((s, index) => (
                      <tr key={s.rank} className={`border-t border-gray-800 ${index % 2 === 0 ? 'bg-black/20' : ''}`}>
                        <td className="p-4 font-bold">{s.rank}</td>
                        <td className="p-4">
                          <Link to={`/teams/${s.team.id}`} className="flex items-center space-x-3 group">
                            <img src={s.team.logoUrl} alt={s.team.name} className="h-6 w-6" onError={(e) => (e.currentTarget.src = 'https://picsum.photos/seed/teamlogo-sm/24')} />
                            <span className="font-semibold group-hover:text-bolavision-gold transition-colors">{s.team.name}</span>
                          </Link>
                        </td>
                        <td className="p-4 text-center">{s.played}</td>
                        <td className="p-4 text-center">{s.wins}</td>
                        <td className="p-4 text-center">{s.draws}</td>
                        <td className="p-4 text-center">{s.losses}</td>
                        <td className="p-4 text-center font-bold text-lg text-bolavision-gold">{s.points}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <EmptyState
                    icon={<TableIcon />}
                    title="No Standings Generated"
                    message="The league table is currently empty. Recalculate the standings based on finished match results to generate it."
                >
                    <button onClick={handleRecalculate} disabled={!selectedLeagueId} className="inline-flex items-center bg-bolavision-gold px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-black hover:bg-yellow-300 disabled:bg-gray-600 disabled:cursor-not-allowed">
                        Recalculate Now
                    </button>
                </EmptyState>
              )}
            </div>

        </div>
    );
};
export default ManageLeagueStandingsPage;
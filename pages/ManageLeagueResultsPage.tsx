import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { MATCHES, LEAGUES, TEAMS, LEAGUE_STANDINGS } from '../constants';
import { Match, Standing } from '../types';
import { inputClasses } from '../components/ui/formStyles';
import EmptyState from '../components/EmptyState';
import { ClipboardListIcon } from '../components/icons/ClipboardListIcon';
import { Link } from 'react-router-dom';
import { SearchIcon } from '../components/icons/SearchIcon';
import { CloseIcon } from '../components/icons/CloseIcon';

const recalculateStandingsForLeague = (leagueId: number) => {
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

    const leagueIndex = LEAGUE_STANDINGS.findIndex(ls => ls.leagueId === leagueId);
    if (leagueIndex > -1) {
        LEAGUE_STANDINGS[leagueIndex].standings = newStandings;
    } else {
         const leagueName = LEAGUES.find(l => l.id === leagueId)?.name || 'New League';
         LEAGUE_STANDINGS.push({ leagueId: leagueId, leagueName: leagueName, standings: newStandings });
    }
};


const ManageLeagueResultsPage: React.FC = () => {
    const { user } = useAuth();
    const [scores, setScores] = useState<Record<number, { home: string, away: string }>>({});
    const [successMessage, setSuccessMessage] = useState('');

    const [selectedLeagueId, setSelectedLeagueId] = useState<string>(
        user?.role === 'league_admin' ? user.leagueId!.toString() : ''
    );
    
    // New state for search
    const [leagueSearch, setLeagueSearch] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(false);
    const searchWrapperRef = useRef<HTMLDivElement>(null);

    const selectedLeague = useMemo(() => {
        if (!selectedLeagueId) return null;
        return LEAGUES.find(l => l.id.toString() === selectedLeagueId);
    }, [selectedLeagueId]);
    
    const leagueName = selectedLeague?.name || 'the selected league';
    
    const filteredLeagues = useMemo(() => {
        if (!leagueSearch) return [];
        const lowerCaseSearch = leagueSearch.toLowerCase();
        return LEAGUES.filter(league => league.name.toLowerCase().includes(lowerCaseSearch)).slice(0, 5);
    }, [leagueSearch]);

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


    const leagueMatches = useMemo(() => {
        if (!selectedLeagueId) return [];
        return MATCHES
            .filter(m => m.leagueId.toString() === selectedLeagueId && m.status !== 'FINISHED')
            .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }, [selectedLeagueId]);

    const handleScoreChange = (matchId: number, team: 'home' | 'away', value: string) => {
        setScores(prev => ({
            ...prev,
            [matchId]: {
                ...prev[matchId],
                [team]: value,
            }
        }));
    };

    const handleSubmitScore = (matchId: number) => {
        const matchIndex = MATCHES.findIndex(m => m.id === matchId);
        if (matchIndex === -1) return;

        const matchScores = scores[matchId];
        if (!matchScores || matchScores.home === '' || matchScores.away === '') {
            alert('Please enter both home and away scores.');
            return;
        }

        const updatedMatch = {
            ...MATCHES[matchIndex],
            homeScore: parseInt(matchScores.home, 10),
            awayScore: parseInt(matchScores.away, 10),
            status: 'FINISHED' as const,
        };

        MATCHES[matchIndex] = updatedMatch;

        recalculateStandingsForLeague(updatedMatch.leagueId);
        
        setSuccessMessage(`Result for Match ID ${matchId} has been updated and standings automatically recalculated.`);
        setTimeout(() => setSuccessMessage(''), 3000);
        setScores(prev => {
            const newScores = { ...prev };
            delete newScores[matchId];
            return newScores;
        });
    };

    if (!user || (user.role !== 'league_admin' && user.role !== 'site_admin')) {
        return (
            <div className="container mx-auto px-4 py-12 text-center">
                <p className="text-red-500">Access Denied.</p>
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-4xl font-black tracking-tight mb-2">Manage League Results</h1>
            <p className="text-gray-400 mb-8">Update official results for matches in {user.role === 'site_admin' ? 'any league' : leagueName}.</p>
            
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

             {successMessage && (
                <div className="bg-green-800 text-white p-4 rounded-lg mb-6">
                    {successMessage}
                </div>
            )}

            <div className="bg-bolavision-grey p-6 rounded-lg shadow-xl">
                <div className="space-y-4">
                    {!selectedLeagueId && user.role === 'site_admin' ? (
                         <div className="text-center py-10">
                            <p className="text-gray-400">Please select a league from the dropdown above to begin managing results.</p>
                        </div>
                    ) : leagueMatches.length > 0 ? leagueMatches.map(match => (
                        <div key={match.id} className="bg-black p-4 rounded-lg flex flex-col md:flex-row items-center justify-between gap-4">
                            <div className="flex-1 text-center md:text-left">
                                <p className="text-sm text-gray-400">
                                    {new Date(match.date).toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' })} - {match.time}
                                </p>
                                <p className="font-bold">{match.homeTeam.name} vs {match.awayTeam.name}</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <input
                                    type="number"
                                    min="0"
                                    aria-label={`${match.homeTeam.name} score`}
                                    placeholder="Home"
                                    value={scores[match.id]?.home || ''}
                                    onChange={(e) => handleScoreChange(match.id, 'home', e.target.value)}
                                    className={`${inputClasses.replace('w-full', 'w-20')} text-center`}
                                />
                                <span className="font-bold text-lg">-</span>
                                 <input
                                    type="number"
                                    min="0"
                                    aria-label={`${match.awayTeam.name} score`}
                                    placeholder="Away"
                                    value={scores[match.id]?.away || ''}
                                    onChange={(e) => handleScoreChange(match.id, 'away', e.target.value)}
                                    className={`${inputClasses.replace('w-full', 'w-20')} text-center`}
                                />
                            </div>
                            <button
                                onClick={() => handleSubmitScore(match.id)}
                                className="bg-bolavision-gold text-black font-bold py-2 px-6 rounded-lg hover:bg-yellow-300 transition-colors w-full md:w-auto"
                            >
                                Submit
                            </button>
                        </div>
                    )) : (
                        <EmptyState
                            icon={<ClipboardListIcon />}
                            title="No Matches to Update"
                            message={`There are no upcoming or live matches in ${leagueName}. To add matches, upload a league schedule.`}
                        >
                            <Link to="/dashboard/upload-league-schedule" className="inline-flex items-center bg-bolavision-gold px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-black hover:bg-yellow-300">
                                Upload Schedule
                            </Link>
                        </EmptyState>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ManageLeagueResultsPage;
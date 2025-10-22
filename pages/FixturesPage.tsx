import React, { useState, useMemo } from 'react';
// Fix: Corrected import paths for constants and types.
import { MATCHES, TEAMS, LEAGUES, ADS } from '../constants';
import MatchCard from '../components/MatchCard';
import { useFavorites } from '../contexts/FavoritesContext';
import { useLeagueFilter } from '../hooks/useLeagueFilter';
import { selectClasses } from '../components/ui/formStyles';
import AdBanner from '../components/AdBanner';

const FixturesPage: React.FC = () => {
    const [statusFilter, setStatusFilter] = useState<'ALL' | 'LIVE' | 'UPCOMING' | 'FINISHED'>('ALL');
    const [teamFilter, setTeamFilter] = useState<string>('ALL');
    const [showFavoritesOnly, setShowFavoritesOnly] = useState<boolean>(false);
    const { favoriteTeamId } = useFavorites();
    
    const {
        selectedCountry,
        setSelectedCountry,
        selectedRegion,
        setSelectedRegion,
        selectedLeague,
        setSelectedLeague,
        availableRegions,
        availableLeagues,
        countries,
    } = useLeagueFilter();

    const filteredMatches = useMemo(() => {
        return MATCHES.filter(match => {
            if (showFavoritesOnly && favoriteTeamId) {
                if(match.homeTeam.id !== favoriteTeamId && match.awayTeam.id !== favoriteTeamId) {
                    return false;
                }
            }

            const statusMatch = statusFilter === 'ALL' || match.status === statusFilter;
            const teamMatch = teamFilter === 'ALL' || match.homeTeam.id === parseInt(teamFilter) || match.awayTeam.id === parseInt(teamFilter);
            const leagueMatch = selectedLeague === 'ALL' || match.leagueId === parseInt(selectedLeague);
            
            // Apply country and region filters only if a specific league is not selected
            if (selectedLeague === 'ALL' && selectedCountry !== 'ALL') {
                const league = LEAGUES.find(l => l.id === match.leagueId);
                if (!league || league.country !== selectedCountry) return false;
                if (selectedRegion !== 'ALL' && league.regionId !== parseInt(selectedRegion)) return false;
            }
            
            return statusMatch && teamMatch && leagueMatch;
        });
    }, [statusFilter, teamFilter, selectedCountry, selectedRegion, selectedLeague, showFavoritesOnly, favoriteTeamId]);
    
    const sortedMatches = useMemo(() => {
        return [...filteredMatches].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }, [filteredMatches]);

    const filterButtons: { label: string; value: typeof statusFilter }[] = [
        { label: 'All', value: 'ALL' },
        { label: 'Live', value: 'LIVE' },
        { label: 'Upcoming', value: 'UPCOMING' },
        { label: 'Finished', value: 'FINISHED' },
    ];

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-black tracking-tight mb-8">Fixtures & Results</h1>

            <AdBanner ad={ADS[1]} />

            <div className="bg-bolavision-grey p-4 rounded-lg mb-8 flex flex-col gap-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex items-center space-x-2 bg-black rounded-full p-1 self-start">
                        {filterButtons.map(button => (
                            <button
                                key={button.value}
                                onClick={() => setStatusFilter(button.value)}
                                className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-300 ${statusFilter === button.value ? 'bg-bolavision-gold text-black' : 'text-white hover:bg-gray-700'}`}
                            >
                                {button.label}
                            </button>
                        ))}
                    </div>
                     <select value={teamFilter} onChange={(e) => setTeamFilter(e.target.value)} className={`${selectClasses} md:w-auto`}>
                        <option value="ALL">All Teams</option>
                        {TEAMS.map(team => <option key={team.id} value={team.id}>{team.name}</option>)}
                    </select>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <select value={selectedCountry} onChange={e => setSelectedCountry(e.target.value)} className={selectClasses}>
                        <option value="ALL">All Countries</option>
                        {countries.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                     <select value={selectedRegion} onChange={e => setSelectedRegion(e.target.value)} className={selectClasses} disabled={selectedCountry === 'ALL'}>
                        <option value="ALL">All Regions</option>
                        {availableRegions.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                    </select>
                     <select value={selectedLeague} onChange={e => setSelectedLeague(e.target.value)} className={selectClasses} disabled={selectedCountry === 'ALL'}>
                        <option value="ALL">All Leagues</option>
                        {availableLeagues.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                    </select>
                </div>
                 <div className="border-t border-gray-700 pt-4">
                    <label className="flex items-center space-x-3 cursor-pointer text-white">
                        <input 
                            type="checkbox"
                            checked={showFavoritesOnly}
                            onChange={() => setShowFavoritesOnly(prev => !prev)}
                            disabled={!favoriteTeamId}
                            className="form-checkbox h-5 w-5 rounded bg-black border-gray-600 text-bolavision-gold focus:ring-bolavision-gold disabled:opacity-50"
                        />
                        <span className={`${!favoriteTeamId ? 'text-gray-500' : ''}`}>Show My Favorite Team Only</span>
                    </label>
                    {!favoriteTeamId && <p className="text-xs text-gray-500 mt-1 ml-8">Select a favorite team from their profile page to use this filter.</p>}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedMatches.length > 0 ? (
                    sortedMatches.map(match => (
                        <MatchCard key={match.id} match={match} />
                    ))
                ) : (
                    <div className="col-span-full text-center py-16 bg-bolavision-grey rounded-lg">
                        <p className="text-gray-400">No matches found for the selected filters.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default FixturesPage;
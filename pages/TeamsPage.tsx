import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
// Fix: Corrected import paths for constants and types.
import { TEAMS, LEAGUES } from '../constants';
import { useFavorites } from '../contexts/FavoritesContext';
import { StarIcon } from '../components/icons/StarIcon';
import { useLeagueFilter } from '../hooks/useLeagueFilter';
import { selectClasses } from '../components/ui/formStyles';

const TeamsPage: React.FC = () => {
    const { isFavorite } = useFavorites();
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

    const filteredTeams = useMemo(() => {
        return TEAMS.filter(team => {
            const league = LEAGUES.find(l => l.id === team.leagueId);
            if (!league) return false;

            if (selectedCountry !== 'ALL' && league.country !== selectedCountry) return false;
            if (selectedRegion !== 'ALL' && league.regionId !== parseInt(selectedRegion)) return false;
            if (selectedLeague !== 'ALL' && league.id !== parseInt(selectedLeague)) return false;

            return true;
        });
    }, [selectedCountry, selectedRegion, selectedLeague]);

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-black tracking-tight mb-8">Teams</h1>
            
            <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-bolavision-grey rounded-lg">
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

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredTeams.map(team => {
                    const isTeamFavorite = isFavorite(team.id);
                    return (
                    <Link
                        key={team.id}
                        to={`/teams/${team.id}`}
                        className={`group relative bg-bolavision-grey rounded-lg p-6 flex flex-col items-center justify-center text-center transition-all duration-300 hover:bg-bolavision-gold hover:text-black shadow-lg ${isTeamFavorite ? 'border-2 border-bolavision-gold' : 'border-2 border-transparent'}`}
                    >
                         {isTeamFavorite && (
                            <StarIcon filled className="absolute top-2 right-2 w-6 h-6 text-bolavision-gold" />
                         )}
                        <img
                            src={team.logoUrl}
                            alt={`${team.name} logo`}
                            className="h-20 w-20 mb-4 transition-transform duration-300 group-hover:scale-110"
                            onError={(e) => (e.currentTarget.src = 'https://picsum.photos/seed/teamlogo-lg/80')}
                        />
                        <h2 className="text-lg font-bold">{team.name}</h2>
                        <p className="text-sm text-gray-400 group-hover:text-gray-800">{LEAGUES.find(l => l.id === team.leagueId)?.name}</p>
                    </Link>
                )})}
            </div>
        </div>
    );
};

export default TeamsPage;
import React, { useState, useMemo, useEffect } from 'react';
import { MATCHES, LEAGUES } from '../constants';
import MatchCard from '../components/MatchCard';
import { selectClasses } from '../components/ui/formStyles';

const InternationalFixturesPage: React.FC = () => {
    const [statusFilter, setStatusFilter] = useState<'ALL' | 'LIVE' | 'UPCOMING' | 'FINISHED'>('ALL');
    const [countryFilter, setCountryFilter] = useState<string>('ALL');
    const [leagueFilter, setLeagueFilter] = useState<string>('ALL');

    const internationalLeagues = useMemo(() => LEAGUES.filter(l => l.isInternational), []);
    const internationalLeagueIds = useMemo(() => internationalLeagues.map(l => l.id), [internationalLeagues]);
    const internationalCountries = useMemo(() => [...new Set(internationalLeagues.map(l => l.country))], [internationalLeagues]);

    const availableLeagues = useMemo(() => {
        if (countryFilter === 'ALL') return internationalLeagues;
        return internationalLeagues.filter(l => l.country === countryFilter);
    }, [countryFilter, internationalLeagues]);
    
    // Reset league filter when country changes
    useEffect(() => {
        setLeagueFilter('ALL');
    }, [countryFilter]);

    const filteredMatches = useMemo(() => {
        return MATCHES.filter(match => {
            if (!internationalLeagueIds.includes(match.leagueId)) return false;

            const statusMatch = statusFilter === 'ALL' || match.status === statusFilter;
            const league = LEAGUES.find(l => l.id === match.leagueId);
            if (!league) return false;

            const countryMatch = countryFilter === 'ALL' || league.country === countryFilter;
            const leagueMatch = leagueFilter === 'ALL' || match.leagueId === parseInt(leagueFilter);

            return statusMatch && countryMatch && leagueMatch;
        });
    }, [statusFilter, countryFilter, leagueFilter, internationalLeagueIds]);
    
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
            <h1 className="text-4xl font-black tracking-tight mb-8">International Fixtures & Results</h1>

            <div className="bg-bolavision-grey p-4 rounded-lg mb-8 flex flex-col gap-4">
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
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <select value={countryFilter} onChange={e => setCountryFilter(e.target.value)} className={selectClasses}>
                        <option value="ALL">All Countries</option>
                        {internationalCountries.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                     <select value={leagueFilter} onChange={e => setLeagueFilter(e.target.value)} className={selectClasses} disabled={countryFilter === 'ALL'}>
                        <option value="ALL">All Leagues</option>
                        {availableLeagues.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedMatches.length > 0 ? (
                    sortedMatches.map(match => (
                        <MatchCard key={match.id} match={match} />
                    ))
                ) : (
                    <div className="col-span-full text-center py-16 bg-bolavision-grey rounded-lg">
                        <p className="text-gray-400">No international matches found for the selected filters.</p>
                         <p className="text-gray-400 text-sm mt-2">The AI agent might need to import some first!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default InternationalFixturesPage;
import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
// Fix: Corrected import paths for constants and types.
import { LEAGUE_STANDINGS, LEAGUES, REGIONS, ADS } from '../constants';
import { League, Region } from '../types';
import SponsorsDisplay from '../components/SponsorsDisplay';
import { selectClasses } from '../components/ui/formStyles';
import AdBanner from '../components/AdBanner';

const StandingsPage: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<string>('Eswatini');
  const [selectedRegion, setSelectedRegion] = useState<string>('ALL');
  const [selectedLeagueId, setSelectedLeagueId] = useState<number | null>(null);
  
  const [availableRegions, setAvailableRegions] = useState<Region[]>([]);
  const [availableLeagues, setAvailableLeagues] = useState<League[]>([]);
  
  const countries = useMemo(() => [...new Set(LEAGUES.map(l => l.country))], []);

  // Set initial default league
  useEffect(() => {
    const eswatiniPremier = LEAGUES.find(l => l.country === 'Eswatini' && l.name === 'Premier League');
    if (eswatiniPremier) {
        setSelectedLeagueId(eswatiniPremier.id);
    } else if (LEAGUES.length > 0) {
        setSelectedLeagueId(LEAGUES[0].id)
    }
  }, []);

  // Update regions when country changes
  useEffect(() => {
    if (selectedCountry) {
        const countryRegions = REGIONS.filter(r => r.country === selectedCountry);
        setAvailableRegions(countryRegions);
        setSelectedRegion('ALL');
    } else {
        setAvailableRegions([]);
    }
  }, [selectedCountry]);

  // Update leagues when country or region changes
  useEffect(() => {
    if (selectedCountry) {
        let filteredLeagues = LEAGUES.filter(l => l.country === selectedCountry);
        if (selectedRegion !== 'ALL') {
            filteredLeagues = filteredLeagues.filter(l => l.regionId === parseInt(selectedRegion, 10));
        }
        setAvailableLeagues(filteredLeagues);
        if (filteredLeagues.length > 0 && !filteredLeagues.some(l => l.id === selectedLeagueId)) {
           // If the current selection is not in the new list, select the first one
           setSelectedLeagueId(filteredLeagues[0].id);
        } else if (filteredLeagues.length === 0) {
            setSelectedLeagueId(null);
        }
    } else {
        setAvailableLeagues([]);
    }
  }, [selectedCountry, selectedRegion, selectedLeagueId]);


  const activeLeagueStandings = LEAGUE_STANDINGS.find(ls => ls.leagueId === selectedLeagueId);
  const activeLeague = LEAGUES.find(l => l.id === selectedLeagueId);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-black tracking-tight mb-8">League Standings</h1>
      
      <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-bolavision-grey rounded-lg">
          <select value={selectedCountry} onChange={e => setSelectedCountry(e.target.value)} className={selectClasses}>
              <option value="">Select Country</option>
              {countries.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={selectedRegion} onChange={e => setSelectedRegion(e.target.value)} className={selectClasses} disabled={!selectedCountry || availableRegions.length === 0}>
              <option value="ALL">All Regions / Nationwide</option>
              {availableRegions.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
          <select value={selectedLeagueId ?? ''} onChange={e => setSelectedLeagueId(Number(e.target.value))} className={selectClasses} disabled={availableLeagues.length === 0}>
              <option value="">Select League</option>
              {availableLeagues.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
          </select>
      </div>

      {activeLeagueStandings ? (
        <>
        <div className="bg-bolavision-grey rounded-lg shadow-xl">
          <h2 className="text-2xl font-bold p-4 bg-black/30 rounded-t-lg">{activeLeagueStandings.leagueName}</h2>
          <div className="overflow-x-auto">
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
                {activeLeagueStandings.standings.map((s, index) => (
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
          </div>
        </div>

        <AdBanner ad={ADS[1]} />
        
         {activeLeague?.sponsors && activeLeague.sponsors.length > 0 && (
            <SponsorsDisplay sponsors={activeLeague.sponsors} />
        )}
        </>
      ) : (
        <div className="text-center py-16 bg-bolavision-grey rounded-lg">
            <p className="text-gray-400">Please select a league to view standings.</p>
        </div>
      )}
    </div>
  );
};

export default StandingsPage;
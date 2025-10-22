
import { useState, useMemo, useEffect } from 'react';
import { LEAGUES, REGIONS } from '../constants';
import { League, Region } from '../types';

export const useLeagueFilter = (initialCountry: string = 'ALL') => {
    const [selectedCountry, setSelectedCountry] = useState<string>(initialCountry);
    const [selectedRegion, setSelectedRegion] = useState<string>('ALL');
    const [selectedLeague, setSelectedLeague] = useState<string>('ALL');

    const [availableRegions, setAvailableRegions] = useState<Region[]>([]);
    const [availableLeagues, setAvailableLeagues] = useState<League[]>([]);
    
    const countries = useMemo(() => [...new Set(LEAGUES.map(l => l.country))], []);

    useEffect(() => {
        if (selectedCountry === 'ALL') {
            setAvailableRegions([]);
            setAvailableLeagues([]);
            setSelectedRegion('ALL');
            setSelectedLeague('ALL');
        } else {
            const regions = REGIONS.filter(r => r.country === selectedCountry);
            setAvailableRegions(regions);
            const leagues = LEAGUES.filter(l => l.country === selectedCountry);
            setAvailableLeagues(leagues);
            setSelectedRegion('ALL');
            setSelectedLeague('ALL');
        }
    }, [selectedCountry]);

     useEffect(() => {
        if (selectedCountry !== 'ALL') {
            let leagues = LEAGUES.filter(l => l.country === selectedCountry);
            if (selectedRegion !== 'ALL') {
                leagues = leagues.filter(l => l.regionId === parseInt(selectedRegion));
            }
            setAvailableLeagues(leagues);
            setSelectedLeague('ALL');
        }
    }, [selectedRegion, selectedCountry]);

    return {
        selectedCountry,
        setSelectedCountry,
        selectedRegion,
        setSelectedRegion,
        selectedLeague,
        setSelectedLeague,
        availableRegions,
        availableLeagues,
        countries,
    };
};

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { LEAGUES, REGIONS, LEAGUE_STANDINGS } from '../constants';
import { Sponsor, Region } from '../types';
import { inputClasses, selectClasses } from '../components/ui/formStyles';
import { SearchIcon } from '../components/icons/SearchIcon';
import { CloseIcon } from '../components/icons/CloseIcon';

const ManageLeaguePage: React.FC = () => {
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
    
    const leagueIndex = useMemo(() => {
        if (!selectedLeagueId) return -1;
        return LEAGUES.findIndex(l => l.id.toString() === selectedLeagueId);
    }, [selectedLeagueId]);

    const league = leagueIndex > -1 ? LEAGUES[leagueIndex] : null;

    const [formData, setFormData] = useState({
        name: '',
        country: '',
        regionId: 'ALL',
    });
    
    useEffect(() => {
        setFormData({
            name: league?.name || '',
            country: league?.country || '',
            regionId: league?.regionId?.toString() || 'ALL',
        })
    }, [league]);


    const countries = useMemo(() => [...new Set(LEAGUES.map(l => l.country).filter(c => c !== 'Africa'))], []);
    const [availableRegions, setAvailableRegions] = useState<Region[]>([]);

    useEffect(() => {
        if (formData.country) {
            setAvailableRegions(REGIONS.filter(r => r.country === formData.country));
        } else {
            setAvailableRegions([]);
        }
    }, [formData.country]);
    
    const [newSponsorName, setNewSponsorName] = useState('');
    const newSponsorLogoRef = useRef<HTMLInputElement>(null);
    const [logoPreview, setLogoPreview] = useState<string | null>(null);

    const handleDetailsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => {
            const newState = { ...prev, [name]: value };
            if (name === 'country') {
                newState.regionId = 'ALL';
            }
            return newState;
        });
    };

    const handleDetailsSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (leagueIndex === -1 || !user) return;
        
        LEAGUES[leagueIndex] = {
            ...LEAGUES[leagueIndex],
            name: formData.name,
            country: formData.country,
            regionId: formData.regionId !== 'ALL' ? parseInt(formData.regionId) : undefined,
        };
        
        const standingsIndex = LEAGUE_STANDINGS.findIndex(ls => ls.leagueId.toString() === selectedLeagueId);
        if (standingsIndex > -1) {
            LEAGUE_STANDINGS[standingsIndex].leagueName = formData.name;
        }

        setStatus({ type: 'success', message: 'League details updated successfully.' });
        setTimeout(() => setStatus({ type: 'idle', message: '' }), 3000);
    };

    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const previewUrl = URL.createObjectURL(file);
            if (logoPreview) URL.revokeObjectURL(logoPreview);
            setLogoPreview(previewUrl);
        } else {
            if (logoPreview) URL.revokeObjectURL(logoPreview);
            setLogoPreview(null);
        }
    }

    const handleAddSponsor = (e: React.FormEvent) => {
        e.preventDefault();
        if (leagueIndex === -1 || !newSponsorName || !logoPreview) {
            alert("Please provide a sponsor name and logo.");
            return;
        }

        const newSponsor: Sponsor = {
            name: newSponsorName,
            logoUrl: logoPreview
        };

        if (!LEAGUES[leagueIndex].sponsors) {
            LEAGUES[leagueIndex].sponsors = [];
        }
        LEAGUES[leagueIndex].sponsors?.push(newSponsor);
        
        setNewSponsorName('');
        setLogoPreview(null);
        if (newSponsorLogoRef.current) newSponsorLogoRef.current.value = '';

        setStatus({ type: 'success', message: `Sponsor "${newSponsorName}" added.` });
        setTimeout(() => setStatus({ type: 'idle', message: '' }), 3000);
    };
    
    const handleRemoveSponsor = (sponsorIndex: number) => {
        if (leagueIndex === -1 || !LEAGUES[leagueIndex].sponsors) return;
        
        const sponsorToRemove = LEAGUES[leagueIndex].sponsors?.[sponsorIndex];
        if(sponsorToRemove?.logoUrl.startsWith('blob:')){
            URL.revokeObjectURL(sponsorToRemove.logoUrl);
        }

        LEAGUES[leagueIndex].sponsors = LEAGUES[leagueIndex].sponsors?.filter((_, i) => i !== sponsorIndex);
        
        setStatus({ type: 'success', message: 'Sponsor removed.' });
        setTimeout(() => setStatus({ type: 'idle', message: '' }), 3000);
    };

    if (!user || (user.role !== 'league_admin' && user.role !== 'site_admin')) {
        return <div className="container mx-auto p-12 text-center text-red-500">Access Denied.</div>;
    }

    return (
        <div>
            <h1 className="text-4xl font-black tracking-tight mb-2">Manage League</h1>
            <p className="text-gray-400 mb-8">Update details and sponsors for {user.role === 'league_admin' ? user.leagueName : 'any selected league'}.</p>
            
            {user.role === 'site_admin' && (
                <div className="mb-6 bg-bolavision-grey p-4 rounded-lg">
                    <label htmlFor="league-search" className="block text-sm font-medium text-gray-300 mb-2">Select League to Manage</label>
                    {league ? (
                        <div className="flex items-center justify-between bg-black p-3 rounded-lg border border-gray-700">
                            <p className="font-bold">{league.name}</p>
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
            
            {status.type === 'success' && (
                <div className="bg-green-800 text-white p-4 rounded-lg mb-6">{status.message}</div>
            )}

            {!league ? (
                 <div className="text-center py-16 bg-bolavision-grey rounded-lg">
                    <p className="text-gray-400">
                        {user.role === 'site_admin' ? "Please select a league to begin." : "League data could not be found."}
                    </p>
                </div>
            ) : (
                <div className="bg-bolavision-grey p-8 rounded-lg shadow-xl space-y-12">
                    <form onSubmit={handleDetailsSubmit}>
                         <h2 className="text-2xl font-bold text-bolavision-gold mb-4">League Information</h2>
                         <div className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">League Name</label>
                                <input id="name" name="name" type="text" value={formData.name} onChange={handleDetailsChange} className={inputClasses} required />
                            </div>
                            <div>
                                <label htmlFor="country" className="block text-sm font-medium text-gray-300 mb-1">Country</label>
                                 <select name="country" id="country" required value={formData.country} onChange={handleDetailsChange} className={selectClasses}>
                                    <option value="">Select Country</option>
                                    {countries.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                             <div>
                                <label htmlFor="regionId" className="block text-sm font-medium text-gray-300 mb-1">Region</label>
                                <select name="regionId" id="regionId" value={formData.regionId} onChange={handleDetailsChange} className={selectClasses} disabled={availableRegions.length === 0}>
                                    <option value="ALL">Nationwide League</option>
                                    {availableRegions.map(r => <option key={r.id} value={r.id.toString()}>{r.name}</option>)}
                                </select>
                            </div>
                            <button type="submit" className="w-full bg-bolavision-gold text-black font-bold py-2 px-4 rounded-lg hover:bg-yellow-300">
                                Save League Details
                            </button>
                         </div>
                    </form>

                    <div className="border-t border-gray-700 pt-8">
                        <h2 className="text-2xl font-bold text-bolavision-gold mb-4">Manage Sponsors</h2>
                        
                        <div className="space-y-2 mb-6">
                           <h3 className="text-lg font-semibold text-gray-300">Current Sponsors</h3>
                           {league.sponsors && league.sponsors.length > 0 ? (
                                league.sponsors.map((sponsor, index) => (
                                    <div key={index} className="flex items-center justify-between bg-black p-2 rounded-md">
                                        <div className="flex items-center gap-4">
                                            <img src={sponsor.logoUrl} alt={sponsor.name} className="w-24 h-12 object-contain bg-white rounded-sm p-1" />
                                            <span>{sponsor.name}</span>
                                        </div>
                                        <button onClick={() => handleRemoveSponsor(index)} className="text-red-500 font-semibold text-sm hover:text-red-400">Remove</button>
                                    </div>
                                ))
                           ) : (
                                <p className="text-gray-400 text-sm">This league currently has no sponsors.</p>
                           )}
                        </div>

                        <form onSubmit={handleAddSponsor}>
                             <h3 className="text-lg font-semibold text-gray-300 mb-2">Add New Sponsor</h3>
                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="newSponsorName" className="block text-sm font-medium text-gray-300 mb-1">Sponsor Name</label>
                                    <input id="newSponsorName" type="text" value={newSponsorName} onChange={e => setNewSponsorName(e.target.value)} className={inputClasses} required />
                                </div>
                                <div>
                                    <label htmlFor="newSponsorLogo" className="block text-sm font-medium text-gray-300 mb-1">Sponsor Logo</label>
                                    <input id="newSponsorLogo" type="file" accept="image/*" ref={newSponsorLogoRef} onChange={handleLogoChange} className={`${inputClasses} file:text-sm file:font-semibold file:bg-bolavision-gold file:text-black hover:file:bg-yellow-300 file:border-0 file:rounded-full file:px-4 file:py-2 file:mr-4`} required />
                                </div>
                                {logoPreview && (
                                    <div>
                                        <p className="text-sm text-gray-400 mb-2">Logo Preview:</p>
                                        <img src={logoPreview} alt="Sponsor logo preview" className="h-16 bg-white p-1 rounded-md" />
                                    </div>
                                )}
                                <button type="submit" className="w-full bg-bolavision-gold text-black font-bold py-2 px-4 rounded-lg hover:bg-yellow-300">
                                    Add Sponsor
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageLeaguePage;
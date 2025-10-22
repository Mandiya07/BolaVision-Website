import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { TEAMS, LEAGUES, CLUBS } from '../constants';
import { Team } from '../types';
import RequestLeagueModal from '../components/RequestLeagueModal';
import { inputClasses, selectClasses } from '../components/ui/formStyles';
import { SearchIcon } from '../components/icons/SearchIcon';
import { CloseIcon } from '../components/icons/CloseIcon';

const CreateTeamPage: React.FC = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const preselectedLeagueId = location.state?.leagueId;

    const [selectedClubId, setSelectedClubId] = useState(user?.role === 'club_admin' ? user.clubId!.toString() : '');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        division: 'Senior',
        leagueId: preselectedLeagueId?.toString() || '',
        clubId: user?.role === 'club_admin' ? user.clubId!.toString() : '',
    });
    const [customDivision, setCustomDivision] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [showLeagueRequestSuccess, setShowLeagueRequestSuccess] = useState(false);
    
    // Search state for Site Admin
    const [clubSearch, setClubSearch] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(false);
    const searchWrapperRef = useRef<HTMLDivElement>(null);

    const filteredClubs = useMemo(() => {
        if (!clubSearch) return [];
        const lowerCaseSearch = clubSearch.toLowerCase();
        return CLUBS.filter(club => club.name.toLowerCase().includes(lowerCaseSearch)).slice(0, 5);
    }, [clubSearch]);

    const selectedClub = useMemo(() => {
        if (!selectedClubId) return null;
        return CLUBS.find(c => c.id.toString() === selectedClubId);
    }, [selectedClubId]);

    // Click outside handler for search
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchWrapperRef.current && !searchWrapperRef.current.contains(event.target as Node)) {
                setShowSuggestions(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };
    
    // Sync formData when selectedClubId changes
    useEffect(() => {
        setFormData(prev => ({ ...prev, clubId: selectedClubId }));
    }, [selectedClubId]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        
        const clubId = user.role === 'site_admin' ? Number(formData.clubId) : user.clubId;
        if (!clubId) {
            alert('Error: No club selected or associated with your account.');
            return;
        }

        const club = CLUBS.find(c => c.id === clubId);
        if (!club) {
            alert('Error: Could not find the selected club information.');
            return;
        }
        
        const teamDivision = formData.division === 'Other' ? customDivision : formData.division;

        const newTeamId = Math.max(...TEAMS.map(t => t.id)) + 1;
        const newTeam: Team = {
            id: newTeamId,
            name: formData.name,
            division: teamDivision,
            leagueId: parseInt(formData.leagueId),
            clubId: clubId,
            logoUrl: club.logoUrl, // Inherit logo from parent club
            players: [],
            stadium: '', // Can be added later
            city: '',
        };

        TEAMS.push(newTeam);
        setIsSubmitted(true);
    };
    
     const handleLeagueRequestSuccess = () => {
        setIsModalOpen(false);
        setShowLeagueRequestSuccess(true);
    };

    const resetForm = () => {
        setIsSubmitted(false);
        setSelectedClubId(user?.role === 'club_admin' ? user.clubId!.toString() : '');
        setFormData({ name: '', division: 'Senior', leagueId: preselectedLeagueId?.toString() || '', clubId: user?.role === 'club_admin' ? user.clubId!.toString() : '' });
        setCustomDivision('');
    }

    if (isSubmitted) {
        return (
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <div className="max-w-md mx-auto bg-bolavision-grey p-10 rounded-lg">
                    <h2 className="text-3xl font-bold text-bolavision-gold mb-4">Team Created!</h2>
                    <p className="text-gray-300 mb-6">"{formData.name}" has been successfully added.</p>
                    <div className="flex space-x-4">
                        <button onClick={resetForm} className="flex-1 bg-bolavision-gold text-black font-bold py-2 px-6 rounded-full hover:bg-yellow-300">
                            Add Another Team
                        </button>
                        <Link to="/dashboard" className="flex-1 bg-gray-700 text-white font-bold py-2 px-6 rounded-full hover:bg-gray-600 flex items-center justify-center">
                            Back to Dashboard
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="max-w-xl mx-auto">
                <h1 className="text-4xl font-black tracking-tight mb-2">Create a New Team</h1>
                <p className="text-gray-400 mb-8">
                    {user?.role === 'site_admin' ? 'Add a new team to any club.' : `Add a new team to your club, ${user?.clubName}.`}
                </p>
                
                 {showLeagueRequestSuccess && (
                    <div className="bg-green-800 text-white p-4 rounded-lg mb-6 text-center">
                        Your league request has been submitted for review.
                    </div>
                )}

                <form onSubmit={handleSubmit} className="bg-bolavision-grey p-8 rounded-lg space-y-6 shadow-xl">
                    {user?.role === 'site_admin' && (
                         <div>
                            <label htmlFor="club-search" className="block text-sm font-medium text-gray-300 mb-1">Club</label>
                            {selectedClub ? (
                                <div className="flex items-center justify-between bg-black p-3 rounded-lg border border-gray-700">
                                    <p className="font-bold">{selectedClub.name}</p>
                                    <button type="button" onClick={() => setSelectedClubId('')} className="text-gray-400 hover:text-white">
                                        <CloseIcon className="w-5 h-5" />
                                    </button>
                                </div>
                            ) : (
                                <div className="relative" ref={searchWrapperRef}>
                                    <div className="relative">
                                        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                                        <input
                                            id="club-search"
                                            type="text"
                                            value={clubSearch}
                                            onChange={e => setClubSearch(e.target.value)}
                                            onFocus={() => setShowSuggestions(true)}
                                            placeholder="Search for a club..."
                                            className={`${inputClasses} pl-10`}
                                            autoComplete="off"
                                        />
                                    </div>
                                    {showSuggestions && filteredClubs.length > 0 && (
                                        <ul className="absolute z-10 w-full bg-black border border-gray-700 rounded-md mt-1 max-h-60 overflow-y-auto shadow-lg">
                                            {filteredClubs.map(club => (
                                                <li
                                                    key={club.id}
                                                    onClick={() => {
                                                        setSelectedClubId(club.id.toString());
                                                        setClubSearch('');
                                                        setShowSuggestions(false);
                                                    }}
                                                    className="p-3 hover:bg-gray-800 cursor-pointer"
                                                >
                                                    <p className="font-semibold">{club.name}</p>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            )}
                        </div>
                    )}
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Team Name</label>
                        <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className={inputClasses} placeholder="e.g., Kaizer Chiefs U21" />
                    </div>
                    
                    <div>
                        <label htmlFor="division" className="block text-sm font-medium text-gray-300 mb-1">Division / Category</label>
                        <select name="division" id="division" required value={formData.division} onChange={handleChange} className={selectClasses}>
                            <option>Senior</option>
                            <option>U21</option>
                            <option>U19</option>
                            <option>Women's Team</option>
                            <option value="Other">Other...</option>
                        </select>
                    </div>

                    {formData.division === 'Other' && (
                         <div className="pl-2">
                            <label htmlFor="customDivision" className="block text-sm font-medium text-gray-300 mb-1">Custom Division Name</label>
                            <input
                                type="text"
                                name="customDivision"
                                id="customDivision"
                                required
                                value={customDivision}
                                onChange={(e) => setCustomDivision(e.target.value)}
                                className={inputClasses}
                                placeholder="e.g., U17, Academy"
                            />
                        </div>
                    )}
                    
                     <div>
                        <label htmlFor="leagueId" className="block text-sm font-medium text-gray-300 mb-1">League</label>
                        <select name="leagueId" id="leagueId" required value={formData.leagueId} onChange={handleChange} className={selectClasses}>
                            <option value="">Select the league this team plays in</option>
                            {LEAGUES.map(league => (
                                <option key={league.id} value={league.id}>{league.name} ({league.country})</option>
                            ))}
                        </select>
                        <p className="text-xs text-gray-400 mt-2">
                           Don't see the league you're looking for?{' '}
                           <button type="button" onClick={() => setIsModalOpen(true)} className="text-bolavision-gold hover:underline font-semibold">
                               Request to add it.
                           </button>
                        </p>
                    </div>
                    
                     <div className="flex items-center space-x-4 pt-4">
                        <button type="submit" className="w-full bg-bolavision-gold text-black font-bold py-3 px-4 rounded-lg hover:bg-yellow-300 transition-colors duration-300 text-lg">
                            Create Team
                        </button>
                         <Link to="/dashboard" className="w-full text-center bg-gray-700 text-white font-bold py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors duration-300 text-lg">
                            Cancel
                        </Link>
                    </div>
                </form>
            </div>
        </div>
        <RequestLeagueModal 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)}
            onSuccess={handleLeagueRequestSuccess}
        />
        </>
    );
};

export default CreateTeamPage;
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link, useLocation } from 'react-router-dom';
import { TEAMS, CLUBS } from '../constants'; // This will be mutable
import { Player } from '../types';
import { inputClasses, selectClasses } from '../components/ui/formStyles';
import { SearchIcon } from '../components/icons/SearchIcon';
import { CloseIcon } from '../components/icons/CloseIcon';

const AddPlayerPage: React.FC = () => {
    const { user } = useAuth();
    const location = useLocation();
    const preselectedTeamId = location.state?.teamId;

    const [selectedClubId, setSelectedClubId] = useState<string>(
        user?.role === 'club_admin' ? user.clubId!.toString() : ''
    );

    // Search state for Site Admin
    const [clubSearch, setClubSearch] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(false);
    const searchWrapperRef = useRef<HTMLDivElement>(null);

     const clubTeams = useMemo(() => {
        if (!selectedClubId) return [];
        return TEAMS.filter(t => t.clubId === parseInt(selectedClubId));
    }, [selectedClubId]);

    const filteredClubs = useMemo(() => {
        if (!clubSearch) return [];
        const lowerCaseSearch = clubSearch.toLowerCase();
        return CLUBS.filter(club => club.name.toLowerCase().includes(lowerCaseSearch)).slice(0, 5);
    }, [clubSearch]);

    const selectedClub = useMemo(() => {
        if (!selectedClubId) return null;
        return CLUBS.find(c => c.id.toString() === selectedClubId);
    }, [selectedClubId]);


    const [selectedTeamId, setSelectedTeamId] = useState<string>(preselectedTeamId?.toString() || '');
    const selectedTeam = useMemo(() => TEAMS.find(t => t.id.toString() === selectedTeamId), [selectedTeamId]);
    
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        position: 'MID',
        number: '',
        dateOfBirth: '',
        nationality: '',
        height: '',
        bio: '',
    });
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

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


    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            const previewUrl = URL.createObjectURL(file);
            if (imagePreview) {
                URL.revokeObjectURL(imagePreview);
            }
            setImagePreview(previewUrl);
        }
    };

    useEffect(() => {
        return () => {
            if (imagePreview) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [imagePreview]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !selectedTeamId) return;

        const teamIndex = TEAMS.findIndex(t => t.id.toString() === selectedTeamId);
        if (teamIndex === -1) {
            console.error("Team not found");
            return;
        }

        const allPlayers = TEAMS.flatMap(t => t.players);
        const newPlayerId = allPlayers.length > 0 ? Math.max(...allPlayers.map(p => p.id)) + 1 : 1;
        
        const newPlayer: Player = {
            id: newPlayerId,
            name: formData.name,
            position: formData.position as 'GK' | 'DEF' | 'MID' | 'FWD',
            number: parseInt(formData.number, 10) || 0,
            imageUrl: imagePreview || `https://picsum.photos/seed/p${newPlayerId}/200`,
            dateOfBirth: formData.dateOfBirth,
            nationality: formData.nationality,
            height: parseInt(formData.height, 10) || 0,
            bio: formData.bio,
            seasonStats: [],
            votes: 0,
        };

        TEAMS[teamIndex].players.push(newPlayer);
        setIsSubmitted(true);
    };

    const handleAddAnother = () => {
        setFormData({
            name: '',
            position: 'MID',
            number: '',
            dateOfBirth: '',
            nationality: '',
            height: '',
            bio: '',
        });
        setImageFile(null);
        if (imagePreview) {
            URL.revokeObjectURL(imagePreview);
        }
        setImagePreview(null);
        setIsSubmitted(false);
    };

    if (isSubmitted) {
        return (
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <div className="max-w-md mx-auto bg-bolavision-grey p-10 rounded-lg">
                    <h2 className="text-3xl font-bold text-bolavision-gold mb-4">Player Added!</h2>
                    <p className="text-gray-300 mb-6">{formData.name} has been successfully added to {selectedTeam?.name}.</p>
                    <div className="flex space-x-4">
                        <button onClick={handleAddAnother} className="flex-1 bg-bolavision-gold text-black font-bold py-2 px-6 rounded-full hover:bg-yellow-300">
                            Add Another Player
                        </button>
                        <Link to={`/teams/${selectedTeamId}`} className="flex-1 bg-gray-700 text-white font-bold py-2 px-6 rounded-full hover:bg-gray-600 flex items-center justify-center">
                            View Roster
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-4xl font-black tracking-tight mb-2">Add New Player</h1>
                <p className="text-gray-400 mb-8">Fill out the details below to add a new player to your team.</p>

                <form onSubmit={handleSubmit} className="bg-bolavision-grey p-8 rounded-lg space-y-6 shadow-xl">
                    {user?.role === 'site_admin' ? (
                         <div>
                            <label htmlFor="club-search" className="block text-sm font-medium text-gray-300 mb-1">Club</label>
                            {selectedClub ? (
                                <div className="flex items-center justify-between bg-black p-3 rounded-lg border border-gray-700">
                                    <p className="font-bold">{selectedClub.name}</p>
                                    <button type="button" onClick={() => { setSelectedClubId(''); setSelectedTeamId(''); }} className="text-gray-400 hover:text-white">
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
                    ) : null}
                     <div>
                        <label htmlFor="selectedTeamId" className="block text-sm font-medium text-gray-300 mb-1">Team</label>
                        <select name="selectedTeamId" id="selectedTeamId" required value={selectedTeamId} onChange={e => setSelectedTeamId(e.target.value)} className={selectClasses} disabled={!selectedClubId}>
                            <option value="">Select a team</option>
                            {clubTeams.map(team => (
                                <option key={team.id} value={team.id}>{team.name} ({team.division})</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Player Name</label>
                        <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className={inputClasses} disabled={!selectedTeamId} />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="position" className="block text-sm font-medium text-gray-300 mb-1">Position</label>
                            <select name="position" id="position" required value={formData.position} onChange={handleChange} className={selectClasses} disabled={!selectedTeamId}>
                                <option>GK</option>
                                <option>DEF</option>
                                <option>MID</option>
                                <option>FWD</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="number" className="block text-sm font-medium text-gray-300 mb-1">Jersey Number</label>
                            <input type="number" name="number" id="number" required value={formData.number} onChange={handleChange} className={inputClasses} disabled={!selectedTeamId} />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-300 mb-1">Date of Birth</label>
                            <input type="date" name="dateOfBirth" id="dateOfBirth" required value={formData.dateOfBirth} onChange={handleChange} className={inputClasses} disabled={!selectedTeamId} />
                        </div>
                        <div>
                            <label htmlFor="nationality" className="block text-sm font-medium text-gray-300 mb-1">Nationality</label>
                            <input type="text" name="nationality" id="nationality" required value={formData.nationality} onChange={handleChange} className={inputClasses} disabled={!selectedTeamId} />
                        </div>
                    </div>
                    
                    <div>
                        <label htmlFor="height" className="block text-sm font-medium text-gray-300 mb-1">Height (in cm)</label>
                        <input type="number" name="height" id="height" required value={formData.height} onChange={handleChange} className={inputClasses} disabled={!selectedTeamId} />
                    </div>

                    <div>
                        <label htmlFor="bio" className="block text-sm font-medium text-gray-300 mb-1">Biography</label>
                        <textarea name="bio" id="bio" rows={3} required value={formData.bio} onChange={handleChange} className={inputClasses} placeholder="A short bio about the player..." disabled={!selectedTeamId}></textarea>
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-300">Player Image</label>
                        <div className="mt-2 flex items-center space-x-6">
                            <div className="shrink-0">
                                <img 
                                    className="h-20 w-20 object-cover rounded-full border-2 border-gray-600" 
                                    src={imagePreview || `https://ui-avatars.com/api/?name=${formData.name || '?'}&background=1F1F1F&color=FFD700&size=80`} 
                                    alt="Player preview" 
                                />
                            </div>
                            <label className="block">
                                <span className="sr-only">Choose profile photo</span>
                                <input 
                                    type="file" 
                                    name="imageFile"
                                    id="imageFile"
                                    onChange={handleImageChange}
                                    accept="image/png, image/jpeg"
                                    className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-bolavision-gold file:text-black hover:file:bg-yellow-300 cursor-pointer"
                                    disabled={!selectedTeamId}
                                />
                            </label>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">If no image is uploaded, a placeholder will be generated.</p>
                    </div>

                    <div className="flex items-center space-x-4 pt-4">
                        <button type="submit" className="w-full bg-bolavision-gold text-black font-bold py-3 px-4 rounded-lg hover:bg-yellow-300 transition-colors duration-300 text-lg" disabled={!selectedTeamId}>
                            Add Player to Roster
                        </button>
                        <Link to="/dashboard" className="w-full text-center bg-gray-700 text-white font-bold py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors duration-300 text-lg">
                            Cancel
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};
export default AddPlayerPage;
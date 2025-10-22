import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { TEAMS, MATCHES, CLUBS } from '../constants'; // This will be mutable
import { Link, useLocation } from 'react-router-dom';
import { inputClasses, selectClasses } from '../components/ui/formStyles';
import { SearchIcon } from '../components/icons/SearchIcon';
import { CloseIcon } from '../components/icons/CloseIcon';

const SubmitMatchPage: React.FC = () => {
    const { user } = useAuth();
    const location = useLocation();
    const preselectedTeamId = location.state?.teamId;

    const [selectedClubId, setSelectedClubId] = useState<string>(
         user?.role === 'club_admin' ? user.clubId!.toString() : ''
    );
    const [selectedTeamId, setSelectedTeamId] = useState<string>(preselectedTeamId?.toString() || '');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        opponentId: '',
        date: '',
        time: '',
        venue: 'Home',
        streamUrl: ''
    });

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


    const availableOpponents = useMemo(() => {
        if (!selectedTeamId) return [];
        const selectedTeam = TEAMS.find(t => t.id === parseInt(selectedTeamId));
        if (!selectedTeam) return [];
        return TEAMS.filter(t => t.leagueId === selectedTeam.leagueId && t.id !== parseInt(selectedTeamId));
    }, [selectedTeamId]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !selectedTeamId) return;

        const userTeam = TEAMS.find(t => t.id === parseInt(selectedTeamId));
        const opponentTeam = TEAMS.find(t => t.id === parseInt(formData.opponentId, 10));
        if (!userTeam || !opponentTeam) return;

        const homeTeam = formData.venue === 'Home' ? userTeam : opponentTeam;
        const awayTeam = formData.venue === 'Home' ? opponentTeam : userTeam;

        const newMatch = {
            id: Math.max(...MATCHES.map(m => m.id)) + 1,
            homeTeam,
            awayTeam,
            status: 'UPCOMING' as const,
            date: formData.date,
            time: formData.time,
            leagueId: userTeam.leagueId,
        };

        MATCHES.unshift(newMatch);
        setIsSubmitted(true);
    };
    
    const handleAddAnother = () => {
      setFormData({
        opponentId: '',
        date: '',
        time: '',
        venue: 'Home',
        streamUrl: ''
      });
      setIsSubmitted(false);
    }

    if (isSubmitted) {
        return (
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <div className="max-w-md mx-auto bg-bolavision-grey p-10 rounded-lg">
                    <h2 className="text-3xl font-bold text-bolavision-gold mb-4">Match Submitted!</h2>
                    <p className="text-gray-300 mb-6">Your match has been submitted for review. It will appear on the fixtures page once approved.</p>
                     <div className="flex space-x-4">
                        <button onClick={handleAddAnother} className="flex-1 bg-bolavision-gold text-black font-bold py-2 px-6 rounded-full hover:bg-yellow-300">
                           Submit Another Match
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
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="max-w-xl mx-auto">
                <h1 className="text-4xl font-black tracking-tight mb-2">Submit a Match</h1>
                <p className="text-gray-400 mb-8">Provide details for an upcoming match to add it to the schedule and enable streaming.</p>

                <form onSubmit={handleSubmit} className="bg-bolavision-grey p-8 rounded-lg space-y-6 shadow-xl">
                    {user?.role === 'site_admin' && (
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
                    )}
                    
                    <div>
                        <label htmlFor="selectedTeamId" className="block text-sm font-medium text-gray-300 mb-1">Your Team</label>
                        <select name="selectedTeamId" id="selectedTeamId" required value={selectedTeamId} onChange={e => setSelectedTeamId(e.target.value)} className={selectClasses} disabled={!selectedClubId}>
                            <option value="">Select your team</option>
                            {clubTeams.map(team => (
                                <option key={team.id} value={team.id}>{team.name} ({team.division})</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label htmlFor="opponentId" className="block text-sm font-medium text-gray-300 mb-1">Opponent</label>
                        <select name="opponentId" id="opponentId" required value={formData.opponentId} onChange={handleChange} className={selectClasses} disabled={!selectedTeamId}>
                            <option value="">Select an opponent</option>
                            {availableOpponents.map(team => (
                                <option key={team.id} value={team.id}>{team.name}</option>
                            ))}
                        </select>
                         {!selectedTeamId && <p className="text-xs text-gray-500 mt-1">Please select your team first to see available opponents.</p>}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="date" className="block text-sm font-medium text-gray-300 mb-1">Date</label>
                            <input type="date" name="date" id="date" required value={formData.date} onChange={handleChange} className={inputClasses} />
                        </div>
                        <div>
                            <label htmlFor="time" className="block text-sm font-medium text-gray-300 mb-1">Time</label>
                            <input type="time" name="time" id="time" required value={formData.time} onChange={handleChange} className={inputClasses} />
                        </div>
                    </div>
                    
                    <div>
                        <label htmlFor="venue" className="block text-sm font-medium text-gray-300 mb-1">Venue</label>
                        <select name="venue" id="venue" required value={formData.venue} onChange={handleChange} className={selectClasses}>
                            <option>Home</option>
                            <option>Away</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="streamUrl" className="block text-sm font-medium text-gray-300 mb-1">Live Stream URL (Optional)</label>
                        <input type="url" name="streamUrl" id="streamUrl" value={formData.streamUrl} onChange={handleChange} className={inputClasses} placeholder="https://youtube.com/live/..."/>
                        <p className="text-xs text-gray-500 mt-1">Provide a URL if you plan to live stream this match.</p>
                    </div>
                    
                     <div className="flex items-center space-x-4 pt-4">
                        <button type="submit" className="w-full bg-bolavision-gold text-black font-bold py-3 px-4 rounded-lg hover:bg-yellow-300 transition-colors duration-300 text-lg">
                            Submit Match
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

export default SubmitMatchPage;
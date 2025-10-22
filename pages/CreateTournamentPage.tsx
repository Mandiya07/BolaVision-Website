
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { TEAMS, TOURNAMENTS, MATCHES } from '../constants';
import { Team, Tournament, Match, TournamentRound, Sponsor } from '../types';
import { inputClasses, selectClasses } from '../components/ui/formStyles';
import { TrophyIcon } from '../components/icons/TrophyIcon';
import { SearchIcon } from '../components/icons/SearchIcon';

const createPlaceholderTeam = (name: string): Pick<Team, 'id' | 'name' | 'logoUrl' | 'players' | 'isPlaceholder'> => ({
    id: Date.now() + Math.random(),
    name,
    logoUrl: '',
    players: [],
    isPlaceholder: true,
});

const CreateTournamentPage: React.FC = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [tournamentName, setTournamentName] = useState('');
    const [sponsors, setSponsors] = useState<Sponsor[]>([]);
    const [currentSponsorName, setCurrentSponsorName] = useState('');
    const sponsorLogoInputRef = useRef<HTMLInputElement>(null);
    const [selectedTeamIds, setSelectedTeamIds] = useState<Set<number>>(new Set());
    const [teamSearch, setTeamSearch] = useState('');
    const [firstRoundPairs, setFirstRoundPairs] = useState<Array<{ homeTeamId: string; awayTeamId: string; date: string; time: string }>>([]);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [newTournamentId, setNewTournamentId] = useState<number | null>(null);

    const availableTeams = useMemo(() => {
        if (!user) return [];
        if (user.role === 'league_admin') {
            return TEAMS.filter(t => t.leagueId === user.leagueId && !t.isPlaceholder);
        }
        return TEAMS.filter(t => !t.isPlaceholder);
    }, [user]);

    const filteredTeams = useMemo(() => {
        if (!teamSearch) return availableTeams;
        return availableTeams.filter(t => t.name.toLowerCase().includes(teamSearch.toLowerCase()));
    }, [teamSearch, availableTeams]);

    const selectedTeams = useMemo(() => {
        return TEAMS.filter(t => selectedTeamIds.has(t.id));
    }, [selectedTeamIds]);

    const isValidTeamCount = useMemo(() => {
        const count = selectedTeamIds.size;
        return count === 4 || count === 8 || count === 16 || count === 32;
    }, [selectedTeamIds]);

    useEffect(() => {
        if (isValidTeamCount) {
            const numMatches = selectedTeamIds.size / 2;
            setFirstRoundPairs(Array(numMatches).fill({ homeTeamId: '', awayTeamId: '', date: '', time: '' }));
        } else {
            setFirstRoundPairs([]);
        }
    }, [selectedTeamIds, isValidTeamCount]);

    const handleTeamSelect = (teamId: number) => {
        setSelectedTeamIds(prev => {
            const newSet = new Set(prev);
            if (newSet.has(teamId)) {
                newSet.delete(teamId);
            } else {
                newSet.add(teamId);
            }
            return newSet;
        });
    };
    
    const handleCreateAndAddTeam = () => {
        if (!teamSearch.trim()) return;

        const newTeamId = Math.max(...TEAMS.map(t => t.id), 0) + 1;
        const newTeam: Team = {
            id: newTeamId,
            name: teamSearch.trim(),
            logoUrl: `https://picsum.photos/seed/${teamSearch.trim().replace(/\s+/g, '-')}/48.svg`,
            leagueId: 5, // Generic tournament league
            players: [],
            stadium: 'N/A',
            city: 'N/A',
        };

        TEAMS.push(newTeam);

        setSelectedTeamIds(prev => {
            const newSet = new Set(prev);
            newSet.add(newTeamId);
            return newSet;
        });

        setTeamSearch('');
    };

    const handlePairingChange = (index: number, field: 'homeTeamId' | 'awayTeamId' | 'date' | 'time', value: string) => {
        setFirstRoundPairs(prev => prev.map((p, i) => i === index ? { ...p, [field]: value } : p));
    };
    
    const getAvailableTeamsForPairing = (currentIndex: number, currentField: 'homeTeamId' | 'awayTeamId') => {
        const usedIds = new Set<string>();
        firstRoundPairs.forEach((pair, index) => {
            if (index === currentIndex) {
                if (currentField === 'awayTeamId' && pair.homeTeamId) usedIds.add(pair.homeTeamId);
                if (currentField === 'homeTeamId' && pair.awayTeamId) usedIds.add(pair.awayTeamId);
            } else {
                if (pair.homeTeamId) usedIds.add(pair.homeTeamId);
                if (pair.awayTeamId) usedIds.add(pair.awayTeamId);
            }
        });
        return selectedTeams.filter(t => !usedIds.has(t.id.toString()));
    };
    
    const handleAddSponsor = () => {
        const file = sponsorLogoInputRef.current?.files?.[0];
        if (currentSponsorName && file) {
            const logoUrl = URL.createObjectURL(file);
            setSponsors(prev => [...prev, { name: currentSponsorName, logoUrl }]);
            setCurrentSponsorName('');
            if (sponsorLogoInputRef.current) sponsorLogoInputRef.current.value = '';
        } else {
            alert('Please provide a sponsor name and select a logo file.');
        }
    };

    const handleRemoveSponsor = (index: number) => {
        URL.revokeObjectURL(sponsors[index].logoUrl);
        setSponsors(prev => prev.filter((_, i) => i !== index));
    };


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Generate bracket logic
        const roundNames = { 4: 'Semi-finals', 8: 'Quarter-finals', 16: 'Round of 16', 32: 'Round of 32' };
        const totalTeams = selectedTeams.length;
        const totalRounds = Math.log2(totalTeams);

        let nextMatchId = Math.max(...MATCHES.map(m => m.id), 0) + 1;
        
        const allNewMatches: Match[] = [];
        const tournamentRounds: TournamentRound[] = [];

        // 1. Create first round matches
        let lastRoundMatches = firstRoundPairs.map(pair => {
            const homeTeam = TEAMS.find(t => t.id === Number(pair.homeTeamId))!;
            const awayTeam = TEAMS.find(t => t.id === Number(pair.awayTeamId))!;
            const match: Match = {
                id: nextMatchId++,
                homeTeam, awayTeam,
                status: 'UPCOMING',
                date: pair.date,
                time: pair.time,
                leagueId: 5, // Generic tournament league
            };
            allNewMatches.push(match);
            return match;
        });
        tournamentRounds.push({ name: roundNames[totalTeams as keyof typeof roundNames], matches: lastRoundMatches });

        // 2. Create subsequent rounds
        for (let i = 1; i < totalRounds; i++) {
            const currentRoundMatches = [];
            for (let j = 0; j < lastRoundMatches.length; j += 2) {
                const match1 = lastRoundMatches[j];
                const match2 = lastRoundMatches[j+1];
                
                const nextRoundMatch: Match = {
                    id: nextMatchId++,
                    homeTeam: createPlaceholderTeam(`Winner of Match #${match1.id}`),
                    awayTeam: createPlaceholderTeam(`Winner of Match #${match2.id}`),
                    status: 'UPCOMING', date: '', time: '', leagueId: 5,
                };
                
                match1.nextMatchId = nextRoundMatch.id;
                match2.nextMatchId = nextRoundMatch.id;

                currentRoundMatches.push(nextRoundMatch);
                allNewMatches.push(nextRoundMatch);
            }
            
            let roundName;
            const numMatchesInRound = currentRoundMatches.length;
            if (numMatchesInRound === 1) {
                roundName = 'Final';
            } else if (numMatchesInRound === 2) {
                roundName = 'Semi-finals';
            } else if (numMatchesInRound === 4) {
                roundName = 'Quarter-finals';
            } else {
                roundName = `Round of ${numMatchesInRound * 2}`;
            }

            tournamentRounds.push({ name: roundName, matches: currentRoundMatches });
            lastRoundMatches = currentRoundMatches;
        }

        const newTournamentId = Math.max(...TOURNAMENTS.map(t => t.id), 0) + 1;
        const newTournament: Tournament = {
            id: newTournamentId,
            name: tournamentName,
            type: 'Knockout',
            teams: selectedTeams,
            rounds: tournamentRounds,
            sponsors: sponsors,
        };
        
        MATCHES.push(...allNewMatches);
        TOURNAMENTS.push(newTournament);
        
        setNewTournamentId(newTournamentId);
        setIsSubmitted(true);
    };


    if (isSubmitted) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <div className="max-w-md mx-auto bg-bolavision-grey p-10 rounded-lg">
                    <TrophyIcon className="w-16 h-16 mx-auto text-bolavision-gold mb-4" />
                    <h2 className="text-3xl font-bold text-bolavision-gold mb-4">Tournament Created!</h2>
                    <p className="text-gray-300 mb-6">"{tournamentName}" has been successfully created and is now live.</p>
                    <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
                        <Link to={`/tournaments/${newTournamentId}`} className="flex-1 bg-bolavision-gold text-black font-bold py-3 px-6 rounded-full hover:bg-yellow-300 flex items-center justify-center">
                            View Bracket
                        </Link>
                        <Link to="/dashboard" className="flex-1 bg-gray-700 text-white font-bold py-3 px-6 rounded-full hover:bg-gray-600 flex items-center justify-center">
                            Back to Dashboard
                        </Link>
                    </div>
                </div>
            </div>
        );
    }


    return (
        <div>
            <h1 className="text-4xl font-black tracking-tight mb-2">Create a Knockout Tournament</h1>
            <p className="text-gray-400 mb-8">Set up a new single-elimination tournament.</p>
            
            <form onSubmit={handleSubmit} className="space-y-8">
                {/* Step 1: Details */}
                <div className="bg-bolavision-grey p-6 rounded-lg shadow-xl">
                    <h2 className="text-2xl font-bold text-bolavision-gold mb-4">1. Tournament Details</h2>
                    <label htmlFor="tournamentName" className="block text-sm font-medium text-gray-300 mb-1">Tournament Name</label>
                    <input type="text" id="tournamentName" value={tournamentName} onChange={e => setTournamentName(e.target.value)} className={inputClasses} required placeholder="e.g., BolaVision Invitational Cup"/>
                </div>

                {/* Step 2: Sponsors */}
                <div className="bg-bolavision-grey p-6 rounded-lg shadow-xl">
                    <h2 className="text-2xl font-bold text-bolavision-gold mb-4">2. Add Sponsors (Optional)</h2>
                    <div className="space-y-4">
                        <div className="flex flex-col sm:flex-row gap-2">
                            <input type="text" value={currentSponsorName} onChange={e => setCurrentSponsorName(e.target.value)} className={inputClasses} placeholder="Sponsor Name" />
                            <input type="file" ref={sponsorLogoInputRef} accept="image/*" className={`${inputClasses} file:text-sm file:font-semibold file:bg-bolavision-gold file:text-black hover:file:bg-yellow-300 file:border-0 file:rounded-full file:px-4 file:py-2 file:mr-4`} />
                            <button type="button" onClick={handleAddSponsor} className="bg-gray-700 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-600 whitespace-nowrap">Add Sponsor</button>
                        </div>
                        <div className="mt-4 space-y-2">
                            {sponsors.map((sponsor, index) => (
                                <div key={index} className="flex items-center justify-between bg-black p-2 rounded-md">
                                    <div className="flex items-center gap-2">
                                        <img src={sponsor.logoUrl} alt={sponsor.name} className="w-16 h-8 object-contain bg-white rounded-sm" />
                                        <span className="text-sm">{sponsor.name}</span>
                                    </div>
                                    <button type="button" onClick={() => handleRemoveSponsor(index)} className="text-red-500 hover:text-red-400 text-sm">Remove</button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>


                {/* Step 3: Team Selection */}
                <div className="bg-bolavision-grey p-6 rounded-lg shadow-xl">
                    <h2 className="text-2xl font-bold text-bolavision-gold mb-4">3. Select Teams ({selectedTeamIds.size} selected)</h2>
                    <p className="text-sm text-gray-400 mb-4">Choose 4, 8, 16, or 32 teams to participate in the tournament.</p>
                    <div className="relative mb-4">
                        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                        <input type="text" value={teamSearch} onChange={e => setTeamSearch(e.target.value)} className={`${inputClasses} pl-10`} placeholder="Search for teams..."/>
                    </div>
                    <div className="max-h-72 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pr-2">
                        {filteredTeams.map(team => (
                            <label key={team.id} className="flex items-center space-x-3 bg-black p-2 rounded-md cursor-pointer hover:bg-gray-800">
                                <input type="checkbox" checked={selectedTeamIds.has(team.id)} onChange={() => handleTeamSelect(team.id)} className="form-checkbox h-5 w-5 rounded bg-gray-700 border-gray-600 text-bolavision-gold focus:ring-bolavision-gold"/>
                                <img src={team.logoUrl.replace('.svg','.png')} alt={team.name} className="w-6 h-6"/>
                                <span className="text-sm">{team.name}</span>
                            </label>
                        ))}
                    </div>
                     {filteredTeams.length === 0 && teamSearch.trim() && (
                        <div className="mt-4">
                            <button 
                                type="button" 
                                onClick={handleCreateAndAddTeam} 
                                className="w-full text-left bg-bolavision-green/20 text-bolavision-green font-semibold p-3 rounded-lg hover:bg-bolavision-green/30"
                            >
                                + Create and add new team "{teamSearch}"
                            </button>
                        </div>
                    )}
                     {!isValidTeamCount && selectedTeamIds.size > 0 && <p className="text-red-500 text-sm mt-4">Invalid number of teams. Please select 4, 8, 16, or 32 teams.</p>}
                </div>

                {/* Step 4: First Round Matchups */}
                {isValidTeamCount && (
                    <div className="bg-bolavision-grey p-6 rounded-lg shadow-xl">
                        <h2 className="text-2xl font-bold text-bolavision-gold mb-4">4. Setup First Round Matchups</h2>
                        <div className="space-y-4">
                            {firstRoundPairs.map((pair, index) => (
                                <div key={index} className="bg-black p-4 rounded-lg grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                                    <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                                         <select value={pair.homeTeamId} onChange={e => handlePairingChange(index, 'homeTeamId', e.target.value)} className={selectClasses} required>
                                            <option value="">-- Home Team --</option>
                                            {getAvailableTeamsForPairing(index, 'homeTeamId').map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                                        </select>
                                        <div className="text-center font-bold text-gray-500">vs</div>
                                        <select value={pair.awayTeamId} onChange={e => handlePairingChange(index, 'awayTeamId', e.target.value)} className={selectClasses} required>
                                            <option value="">-- Away Team --</option>
                                            {getAvailableTeamsForPairing(index, 'awayTeamId').map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                                        </select>
                                    </div>
                                     <div className="md:col-span-1 grid grid-cols-2 gap-2">
                                         <input type="date" value={pair.date} onChange={e => handlePairingChange(index, 'date', e.target.value)} className={inputClasses} required />
                                         <input type="time" value={pair.time} onChange={e => handlePairingChange(index, 'time', e.target.value)} className={inputClasses} required />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                
                <div className="flex items-center space-x-4 pt-4">
                    <button type="submit" disabled={!isValidTeamCount || !tournamentName} className="w-full bg-bolavision-gold text-black font-bold py-3 px-4 rounded-lg hover:bg-yellow-300 transition-colors duration-300 text-lg disabled:bg-gray-600 disabled:cursor-not-allowed">
                        Create Tournament
                    </button>
                    <Link to="/dashboard" className="w-full text-center bg-gray-700 text-white font-bold py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors duration-300 text-lg">
                        Cancel
                    </Link>
                </div>
            </form>
        </div>
    );
};

export default CreateTournamentPage;

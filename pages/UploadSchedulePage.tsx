

import React, { useState, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { TEAMS, MATCHES, CLUBS } from '../constants'; // Mutable
import { Match, Team } from '../types';
import { selectClasses, inputClasses } from '../components/ui/formStyles';

const normalizeName = (name: string): string => {
    if (!name) return '';
    return name
        .toLowerCase()
        .replace(/\b(fc|f.c|utd|united)\b/g, '') // remove common suffixes
        .replace(/[^a-z0-9]/g, ''); // remove special characters and spaces
};

const findTeamByName = (name: string, leagueId?: number): Team | undefined => {
    const trimmedName = name.trim();
    const normalizedQuery = normalizeName(trimmedName);

    // Prioritize teams from the same league for better matching
    let potentialTeams = leagueId ? TEAMS.filter(t => t.leagueId === leagueId) : TEAMS;
    
    // Fallback to all teams if no league specified or league has no teams
    if (potentialTeams.length === 0) {
      potentialTeams = TEAMS;
    }

    // 1. Exact match on name
    let team = potentialTeams.find(t => t.name.toLowerCase() === trimmedName.toLowerCase());
    if (team) return team;
    
    // 2. Exact match on aliases
    team = potentialTeams.find(t => t.aliases?.some(alias => alias.toLowerCase() === trimmedName.toLowerCase()));
    if (team) return team;

    // 3. Normalized match on name
    team = potentialTeams.find(t => normalizeName(t.name) === normalizedQuery);
    if (team) return team;
    
    // 4. Normalized match on aliases
    team = potentialTeams.find(t => t.aliases?.some(alias => normalizeName(alias) === normalizedQuery));
    if (team) return team;

    // 5. If no matches yet, broaden the search to all teams (if leagueId was specified)
    if (leagueId) {
        // 1. Exact match on name (all teams)
        team = TEAMS.find(t => t.name.toLowerCase() === trimmedName.toLowerCase());
        if (team) return team;
        
        // 2. Exact match on aliases (all teams)
        team = TEAMS.find(t => t.aliases?.some(alias => alias.toLowerCase() === trimmedName.toLowerCase()));
        if (team) return team;

        // 3. Normalized match on name (all teams)
        team = TEAMS.find(t => normalizeName(t.name) === normalizedQuery);
        if (team) return team;
        
        // 4. Normalized match on aliases (all teams)
        team = TEAMS.find(t => t.aliases?.some(alias => normalizeName(alias) === normalizedQuery));
        if (team) return team;
    }


    return undefined;
};


const UploadSchedulePage: React.FC = () => {
    const { user } = useAuth();
    const [csvData, setCsvData] = useState('');
    const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error', message: string }>({ type: 'idle', message: '' });
    
    const [selectedClubId, setSelectedClubId] = useState<string>(
         user?.role === 'club_admin' ? user.clubId!.toString() : ''
    );
    const [selectedTeamId, setSelectedTeamId] = useState<string>('');
    
    const clubTeams = useMemo(() => {
        if (!selectedClubId) return [];
        return TEAMS.filter(t => t.clubId === parseInt(selectedClubId));
    }, [selectedClubId]);


    const csvExample = `Date,Time,Opponent,Venue
2024-08-10,15:00,Nairobi Stars,Home
2024-08-17,18:00,Dakar Sunrisers,Away`;

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setCsvData(event.target?.result as string);
            };
            reader.readAsText(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !csvData || !selectedTeamId) {
            setStatus({ type: 'error', message: 'Please select a team and provide CSV data.' });
            return;
        }
        
        const userTeam = TEAMS.find(t => t.id === parseInt(selectedTeamId));
        if (!userTeam) {
            setStatus({ type: 'error', message: 'Could not find the selected team.' });
            return;
        }
        
        try {
            const lines = csvData.trim().split('\n').slice(1); // remove header
            let newMatchesAdded = 0;
            const newMatchObjects: Match[] = [];

            let nextMatchId = MATCHES.length > 0 ? Math.max(...MATCHES.map(m => m.id)) + 1 : 1;

            for (const line of lines) {
                const [date, time, opponentName, venue] = line.split(',');

                if (!date || !time || !opponentName || !venue) continue;

                const opponentTeam = findTeamByName(opponentName.trim(), userTeam.leagueId);
                if (!opponentTeam) {
                    console.warn(`Opponent "${opponentName}" not found. Skipping match.`);
                    continue;
                }
                
                const homeTeam = venue.trim().toLowerCase() === 'home' ? userTeam : opponentTeam;
                const awayTeam = venue.trim().toLowerCase() === 'home' ? opponentTeam : userTeam;

                const newMatch: Match = {
                    id: nextMatchId++,
                    homeTeam,
                    awayTeam,
                    status: 'UPCOMING',
                    date: date.trim(),
                    time: time.trim(),
                    leagueId: userTeam.leagueId,
                };
                
                newMatchObjects.push(newMatch);
                newMatchesAdded++;
            }
            
            MATCHES.push(...newMatchObjects);
            setStatus({ type: 'success', message: `${newMatchesAdded} matches have been successfully added to the schedule!` });
            setCsvData('');

        } catch (error) {
            setStatus({ type: 'error', message: 'Failed to parse CSV data. Please check the format and try again.' });
            console.error(error);
        }
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-4xl font-black tracking-tight mb-2">Upload Season Schedule</h1>
                <p className="text-gray-400 mb-8">Select a team, then upload a CSV file or paste data to add multiple matches at once.</p>

                <div className="bg-bolavision-grey p-8 rounded-lg shadow-xl">
                    <div className="mb-6 space-y-4">
                        <h2 className="text-xl font-bold text-bolavision-gold">1. Select Team</h2>
                         {user?.role === 'site_admin' && (
                            <div>
                                <label htmlFor="selectedClubId" className="block text-sm font-medium text-gray-300 mb-1">Club</label>
                                <select name="selectedClubId" id="selectedClubId" required value={selectedClubId} onChange={e => { setSelectedClubId(e.target.value); setSelectedTeamId(''); }} className={selectClasses}>
                                    <option value="">Select a club</option>
                                    {CLUBS.map(club => (
                                        <option key={club.id} value={club.id}>{club.name}</option>
                                    ))}
                                </select>
                            </div>
                        )}
                         <select value={selectedTeamId} onChange={e => setSelectedTeamId(e.target.value)} className={selectClasses} required disabled={!selectedClubId}>
                            <option value="">-- Select a Team --</option>
                            {clubTeams.map(team => (
                                <option key={team.id} value={team.id}>{team.name} ({team.division})</option>
                            ))}
                        </select>
                    </div>

                    <div className="mb-6">
                        <h2 className="text-xl font-bold mb-2 text-bolavision-gold">2. Prepare Your CSV</h2>
                        <p className="text-sm text-gray-400 mb-4">Your CSV file must have a header row and columns in this order: <code className="bg-black p-1 rounded-md text-white">Date,Time,Opponent,Venue</code>. The 'Venue' should be either 'Home' or 'Away'.</p>
                        <pre className="bg-black p-4 rounded-md text-sm text-gray-300 overflow-x-auto">
                            <code>
                                {csvExample}
                            </code>
                        </pre>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="csvFile" className="block text-sm font-medium text-gray-300 mb-1">Upload CSV File</label>
                            <input 
                                type="file" 
                                id="csvFile" 
                                accept=".csv" 
                                onChange={handleFileChange} 
                                className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-bolavision-gold file:text-black hover:file:bg-yellow-300" 
                            />
                        </div>
                        
                        <div>
                            <label htmlFor="csvData" className="block text-sm font-medium text-gray-300 mb-1">Or Paste CSV Data</label>
                            <textarea
                                id="csvData"
                                name="csvData"
                                rows={5}
                                value={csvData}
                                onChange={(e) => setCsvData(e.target.value)}
                                className={inputClasses}
                                placeholder={csvExample}
                            ></textarea>
                        </div>

                        {status.type !== 'idle' && (
                            <div className={`p-4 rounded-md text-sm ${status.type === 'success' ? 'bg-green-900 text-green-200' : 'bg-red-900 text-red-200'}`}>
                                {status.message}
                            </div>
                        )}

                        <div className="flex items-center space-x-4 pt-4">
                            <button type="submit" disabled={!selectedTeamId || !csvData} className="flex-1 bg-bolavision-gold text-black font-bold py-3 px-4 rounded-lg hover:bg-yellow-300 transition-colors duration-300 text-lg disabled:bg-gray-600 disabled:cursor-not-allowed">
                                Upload Schedule
                            </button>
                            <Link to="/dashboard" className="flex-1 text-center bg-gray-700 text-white font-bold py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors duration-300 text-lg">
                                Back to Dashboard
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default UploadSchedulePage;
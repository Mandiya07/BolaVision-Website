

import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { TEAMS, MATCHES, LEAGUES } from '../constants'; 
import { Match, Team } from '../types';
import { inputClasses, selectClasses } from '../components/ui/formStyles';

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

const UploadLeagueSchedulePage: React.FC = () => {
    const { user } = useAuth();
    const [csvData, setCsvData] = useState('');
    const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error', message: string }>({ type: 'idle', message: '' });

    const [selectedLeagueId, setSelectedLeagueId] = useState<string>(
        user?.role === 'league_admin' ? user.leagueId!.toString() : ''
    );

    const leagueName = LEAGUES.find(l => l.id.toString() === selectedLeagueId)?.name;

    const csvExample = `Date,Time,Home Team Name,Away Team Name
2024-09-01,15:00,Mbabane Swallows,Manzini Wanderers
2024-09-01,17:30,Kaizer Chiefs,Mamelodi Sundowns`;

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
        if (!user || (user.role !== 'league_admin' && user.role !== 'site_admin') || !csvData || !selectedLeagueId) {
            setStatus({ type: 'error', message: 'Please select a league and provide CSV data to upload.' });
            return;
        }

        try {
            const lines = csvData.trim().split('\n').slice(1); // remove header
            let newMatchesAdded = 0;
            const newMatchObjects: Match[] = [];
            let nextMatchId = MATCHES.length > 0 ? Math.max(...MATCHES.map(m => m.id)) + 1 : 1;
            let errors: string[] = [];

            for (const line of lines) {
                const [date, time, homeTeamName, awayTeamName] = line.split(',');

                if (!date || !time || !homeTeamName || !awayTeamName) continue;

                const homeTeam = findTeamByName(homeTeamName.trim(), Number(selectedLeagueId));
                const awayTeam = findTeamByName(awayTeamName.trim(), Number(selectedLeagueId));


                if (!homeTeam || !awayTeam) {
                    if (!homeTeam) errors.push(`Home team "${homeTeamName.trim()}" not found.`);
                    if (!awayTeam) errors.push(`Away team "${awayTeamName.trim()}" not found.`);
                    continue;
                }
                
                const newMatch: Match = {
                    id: nextMatchId++,
                    homeTeam,
                    awayTeam,
                    status: 'UPCOMING',
                    date: date.trim(),
                    time: time.trim(),
                    leagueId: Number(selectedLeagueId),
                };
                
                newMatchObjects.push(newMatch);
                newMatchesAdded++;
            }
            
            if(errors.length > 0) {
                 setStatus({ type: 'error', message: `Upload failed. The following teams were not found: ${[...new Set(errors)].join(', ')}` });
                 return;
            }

            MATCHES.push(...newMatchObjects);
            setStatus({ type: 'success', message: `${newMatchesAdded} matches have been successfully added to the schedule for ${leagueName}!` });
            setCsvData('');

        } catch (error) {
            setStatus({ type: 'error', message: 'Failed to parse CSV data. Please check the format and try again.' });
            console.error(error);
        }
    };

    return (
        <div>
            <h1 className="text-4xl font-black tracking-tight mb-2">Upload League Schedule</h1>
            <p className="text-gray-400 mb-8">Upload a CSV file for the entire season for {user?.role === 'league_admin' ? user?.leagueName : 'any league'}.</p>

            <div className="bg-bolavision-grey p-8 rounded-lg shadow-xl">
                 {user?.role === 'site_admin' && (
                    <div className="mb-6">
                        <label htmlFor="league-select" className="block text-sm font-medium text-gray-300 mb-2">1. Select League</label>
                        <select id="league-select" value={selectedLeagueId} onChange={e => setSelectedLeagueId(e.target.value)} className={selectClasses} required>
                            <option value="">-- Choose a league --</option>
                            {LEAGUES.map(league => (
                                <option key={league.id} value={league.id}>{league.name}</option>
                            ))}
                        </select>
                    </div>
                 )}
                <div className="mb-6">
                    <h2 className="text-xl font-bold mb-2 text-bolavision-gold">2. CSV Format Instructions</h2>
                    <p className="text-sm text-gray-400 mb-4">Your CSV file must have a header row and columns in this order: <code className="bg-black p-1 rounded-md text-white">Date,Time,Home Team Name,Away Team Name</code>. Team names must match exactly.</p>
                    <pre className="bg-black p-4 rounded-md text-sm text-gray-300 overflow-x-auto">
                        <code>{csvExample}</code>
                    </pre>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="csvFile" className="block text-sm font-medium text-gray-300 mb-1">3. Upload CSV File</label>
                        <input type="file" id="csvFile" accept=".csv" onChange={handleFileChange} className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-bolavision-gold file:text-black hover:file:bg-yellow-300" />
                    </div>
                    
                    <div>
                        <label htmlFor="csvData" className="block text-sm font-medium text-gray-300 mb-1">Or Paste CSV Data</label>
                        <textarea id="csvData" name="csvData" rows={5} value={csvData} onChange={(e) => setCsvData(e.target.value)} className={inputClasses} placeholder={csvExample}></textarea>
                    </div>

                    {status.type !== 'idle' && (
                        <div className={`p-4 rounded-md text-sm ${status.type === 'success' ? 'bg-green-900 text-green-200' : 'bg-red-900 text-red-200'}`}>
                            {status.message}
                        </div>
                    )}

                    <div className="flex items-center space-x-4 pt-4">
                        <button type="submit" disabled={!selectedLeagueId} className="flex-1 bg-bolavision-gold text-black font-bold py-3 px-4 rounded-lg hover:bg-yellow-300 transition-colors duration-300 text-lg disabled:bg-gray-600 disabled:cursor-not-allowed">
                            Upload Schedule
                        </button>
                         <Link to="/dashboard" className="flex-1 text-center bg-gray-700 text-white font-bold py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors duration-300 text-lg">
                            Cancel
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UploadLeagueSchedulePage;
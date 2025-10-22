import React, { useState, useEffect, useMemo } from 'react';
import { PLAYER_OF_THE_WEEK_NOMINEES_BY_LEAGUE, TEAMS, LEAGUES } from '../constants';
import NomineeVoteCard from '../components/NomineeVoteCard';
import { TrophyIcon } from '../components/icons/TrophyIcon';
import { Player } from '../types';
import { selectClasses } from '../components/ui/formStyles';
import { PlayerOfTheWeekLeagueNominees } from '../types';

const PlayerOfTheWeekPage: React.FC = () => {
    
    const leaguesWithNominees = useMemo(() => {
        return LEAGUES.filter(league => 
            PLAYER_OF_THE_WEEK_NOMINEES_BY_LEAGUE.some(group => group.leagueId === league.id)
        );
    }, []);

    const [selectedLeagueId, setSelectedLeagueId] = useState<number>(leaguesWithNominees[0]?.id || 0);

    const [nomineesByLeague, setNomineesByLeague] = useState(() =>
        JSON.parse(JSON.stringify(PLAYER_OF_THE_WEEK_NOMINEES_BY_LEAGUE))
    );

    const [votedIds, setVotedIds] = useState<Record<number, number>>(() => {
        try {
            const item = localStorage.getItem('potw_votes');
            return item ? JSON.parse(item) : {};
        } catch {
            return {};
        }
    });

    const currentLeagueNominees = useMemo(() => {
        return nomineesByLeague.find((group: PlayerOfTheWeekLeagueNominees) => group.leagueId === selectedLeagueId);
    }, [selectedLeagueId, nomineesByLeague]);


    const fullNomineeDetails = useMemo(() => {
        if (!currentLeagueNominees) return [];
        const allPlayers = TEAMS.flatMap(t => t.players.map(p => ({ ...p, team: t })));
        
        return currentLeagueNominees.nominees.map((nom: any) => {
            const playerDetails = allPlayers.find(p => p.id === nom.playerId);
            return {
                ...nom,
                player: playerDetails,
            };
        }).filter((n: any) => n.player);
    }, [currentLeagueNominees]);

    const totalVotes = useMemo(() => {
        if (!currentLeagueNominees) return 0;
        return currentLeagueNominees.nominees.reduce((acc: number, nom: any) => acc + nom.votes, 0);
    }, [currentLeagueNominees]);

    const handleVote = (playerId: number) => {
        if (votedIds[selectedLeagueId]) return; 

        setNomineesByLeague((prevData: PlayerOfTheWeekLeagueNominees[]) => {
            return prevData.map(group => {
                if (group.leagueId === selectedLeagueId) {
                    return {
                        ...group,
                        nominees: group.nominees.map(nom => 
                            nom.playerId === playerId ? { ...nom, votes: nom.votes + 1 } : nom
                        )
                    };
                }
                return group;
            });
        });
        
        const newVotedIds = { ...votedIds, [selectedLeagueId]: playerId };
        setVotedIds(newVotedIds);
        localStorage.setItem('potw_votes', JSON.stringify(newVotedIds));
    };
    
    const votedForPlayerInLeague = votedIds[selectedLeagueId];

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-10">
                <TrophyIcon className="mx-auto h-12 w-12 text-bolavision-gold" />
                <h1 className="text-4xl font-black tracking-tight mt-4">Player of the Week</h1>
                <p className="mt-2 text-lg text-gray-400 max-w-2xl mx-auto">
                    Review the top performances from the past week and cast your vote for the standout player.
                </p>
            </div>
            
             <div className="max-w-3xl mx-auto mb-8">
                <label htmlFor="league-select" className="block text-sm font-medium text-gray-400 mb-2">
                    Select a league to view nominees:
                </label>
                <select 
                    id="league-select"
                    value={selectedLeagueId} 
                    onChange={e => setSelectedLeagueId(Number(e.target.value))}
                    className={selectClasses}
                >
                    {leaguesWithNominees.map(league => (
                        <option key={league.id} value={league.id}>{league.name}</option>
                    ))}
                </select>
            </div>
            
            {votedForPlayerInLeague && (
                <div className="bg-green-800 text-white p-4 rounded-lg mb-8 text-center shadow-lg max-w-3xl mx-auto">
                    <strong>Thank you for voting!</strong> Your vote for this league has been recorded.
                </div>
            )}

            <div className="max-w-3xl mx-auto space-y-4">
                {fullNomineeDetails.length > 0 ? fullNomineeDetails.map((nominee: any) => (
                    <NomineeVoteCard 
                        key={nominee.playerId}
                        nominee={nominee}
                        player={nominee.player as Player}
                        team={nominee.player.team}
                        onVote={handleVote}
                        totalVotes={totalVotes}
                        isVotedFor={votedForPlayerInLeague === nominee.playerId}
                        showResults={!!votedForPlayerInLeague}
                    />
                )) : (
                     <div className="text-center py-16 bg-bolavision-grey rounded-lg">
                        <p className="text-gray-400">No nominees available for this league this week.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PlayerOfTheWeekPage;
import React, { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MATCHES, LEAGUES, TEAMS, MATCH_PHOTOS, MATCH_EVENTS, HIGHLIGHTS } from '../constants';
import { Player } from '../types';
import ManOfTheMatch from '../components/ManOfTheMatch';
import PlayerVoteCard from '../components/PlayerVoteCard';
import HeadToHeadStats from '../components/HeadToHeadStats';
import LiveChat from '../components/LiveChat';
import MatchEvents from '../components/MatchEvents';
import { Tabs, TabList, Tab, TabPanels, TabPanel } from '../components/ui/Tabs';
import VideoPlayer from '../components/VideoPlayer';

const MatchDetailPage: React.FC = () => {
    const { matchId } = useParams();
    const match = MATCHES.find(m => m.id === Number(matchId));
    const [votedPlayerId, setVotedPlayerId] = useState<number | null>(null);

    const manOfTheMatchPlayer = useMemo(() => {
        if (!match || match.status !== 'FINISHED' || !match.manOfTheMatchPlayerId) return null;
        const allPlayers = TEAMS.flatMap(t => t.players);
        return allPlayers.find(p => p.id === match.manOfTheMatchPlayerId) || null;
    }, [match]);

    const playersInMatch = useMemo(() => {
        if (!match) return [];
        return [...match.homeTeam.players, ...match.awayTeam.players];
    }, [match]);
    
    const matchPhotos = useMemo(() => {
        if (!match) return [];
        return MATCH_PHOTOS.filter(p => p.matchId === match.id);
    }, [match]);

    const matchEvents = useMemo(() => {
        if (!match) return [];
        return MATCH_EVENTS.filter(e => e.matchId === match.id);
    }, [match]);
    
    const matchHighlights = useMemo(() => {
        if (!match) return [];
        return HIGHLIGHTS.filter(h => 
            (h.homeTeamId === match.homeTeam.id && h.awayTeamId === match.awayTeam.id) ||
            (h.homeTeamId === match.awayTeam.id && h.awayTeamId === match.homeTeam.id)
        );
    }, [match]);

    const handleVote = (playerId: number) => {
        if (votedPlayerId) return; // Prevent re-voting
        setVotedPlayerId(playerId);
        // In a real app, this would be an API call
        const player = playersInMatch.find(p => p.id === playerId);
        if (player) {
            player.votes = (player.votes || 0) + 1;
        }
    };

    if (!match) {
        return (
            <div className="text-center py-20 container mx-auto">
                <h1 className="text-3xl font-bold text-red-500 mb-4">Match Not Found</h1>
                <p className="text-gray-400">The match you are looking for does not exist.</p>
                <Link to="/fixtures" className="mt-6 inline-block bg-bolavision-gold text-black font-bold py-2 px-6 rounded-full hover:bg-yellow-300">
                    Back to Fixtures
                </Link>
            </div>
        );
    }
    
    const league = LEAGUES.find(l => l.id === match.leagueId);

    return (
        <div>
            {/* Header section */}
            <div className="bg-bolavision-grey py-8">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <p className="text-gray-400 font-semibold">{league?.name}</p>
                    <p className="text-sm text-gray-500">{new Date(match.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    <div className="flex items-center justify-around my-4">
                        <Link to={`/teams/${match.homeTeam.id}`} className="flex flex-col items-center w-1/3 text-center group">
                            <img src={match.homeTeam.logoUrl} alt={match.homeTeam.name} className="h-20 w-20 md:h-28 md:w-28 mb-2 transition-transform group-hover:scale-110" />
                            <span className="font-bold text-lg md:text-2xl group-hover:text-bolavision-gold">{match.homeTeam.name}</span>
                        </Link>
                        <div className="text-4xl md:text-6xl font-black">
                            {match.status === 'UPCOMING' ? (
                                <span className="text-3xl text-gray-400">{match.time}</span>
                            ) : (
                                <span>{match.homeScore} - {match.awayScore}</span>
                            )}
                        </div>
                        <Link to={`/teams/${match.awayTeam.id}`} className="flex flex-col items-center w-1/3 text-center group">
                            <img src={match.awayTeam.logoUrl} alt={match.awayTeam.name} className="h-20 w-20 md:h-28 md:w-28 mb-2 transition-transform group-hover:scale-110" />
                            <span className="font-bold text-lg md:text-2xl group-hover:text-bolavision-gold">{match.awayTeam.name}</span>
                        </Link>
                    </div>
                     <span className={`px-3 py-1 rounded-full text-sm font-bold ${match.status === 'FINISHED' ? 'bg-gray-600' : match.status === 'UPCOMING' ? 'bg-blue-600' : 'bg-red-600 animate-pulse'}`}>
                        {match.status}
                    </span>
                </div>
            </div>

            {/* Live Video Player */}
            {match.status === 'LIVE' && (
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="aspect-video bg-black rounded-lg overflow-hidden shadow-2xl border-4 border-red-500 animate-pulse">
                        <VideoPlayer
                            videoUrl="https://storage.googleapis.com/aistudio-hosting/history/1721245389476/user/3b3341857ea2262d47d06692290b216b.mp4"
                            thumbnailUrl={`https://picsum.photos/seed/stream${match.id}/1200/675`}
                        />
                    </div>
                </div>
            )}

            {/* Content section */}
            <div className={`container mx-auto px-4 sm:px-6 lg:px-8 ${match.status === 'LIVE' ? 'pt-4 pb-12' : 'py-12'}`}>
                <Tabs>
                    <TabList>
                        <Tab index={0}>Summary</Tab>
                        <Tab index={1}>Live Chat</Tab>
                        <Tab index={2}>Photos ({matchPhotos.length})</Tab>
                        <Tab index={3}>Head-to-Head</Tab>
                        {match.status === 'FINISHED' && matchHighlights.length > 0 && <Tab index={4}>Highlights ({matchHighlights.length})</Tab>}
                    </TabList>
                    <TabPanels>
                        <TabPanel>
                            {/* Man of the Match */}
                            {manOfTheMatchPlayer && <ManOfTheMatch player={manOfTheMatchPlayer} />}
                            {/* Match Events */}
                            {matchEvents.length > 0 && <MatchEvents events={matchEvents} homeTeamId={match.homeTeam.id} awayTeamId={match.awayTeam.id} />}
                            {/* Vote for Man of the Match */}
                            {match.status !== 'UPCOMING' && playersInMatch.length > 0 && !manOfTheMatchPlayer && (
                                <div className="mt-8 bg-bolavision-grey p-6 rounded-lg shadow-xl">
                                    <h2 className="text-2xl font-bold text-bolavision-gold mb-4 text-center">Vote for Man of the Match</h2>
                                    {votedPlayerId && <p className="text-center text-green-400 mb-4">Thanks for voting!</p>}
                                    <div className="space-y-3 max-w-lg mx-auto">
                                        {playersInMatch.map(player => (
                                            <PlayerVoteCard 
                                                key={player.id} 
                                                player={player}
                                                team={match.homeTeam.players.some(p => p.id === player.id) ? match.homeTeam : match.awayTeam}
                                                onVote={handleVote}
                                                disabled={!!votedPlayerId}
                                                votedFor={votedPlayerId === player.id}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </TabPanel>
                        <TabPanel>
                             <LiveChat match={match} />
                        </TabPanel>
                        <TabPanel>
                            {matchPhotos.length > 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {matchPhotos.map(photo => (
                                        <div key={photo.id} className="bg-bolavision-grey rounded-lg overflow-hidden">
                                            <img src={photo.imageUrl} alt={photo.caption} className="w-full h-48 object-cover" />
                                            <div className="p-4">
                                                <p className="text-sm text-gray-300">{photo.caption}</p>
                                                <p className="text-xs text-gray-500 mt-1">Photo by: {photo.photographerName}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-16 bg-bolavision-grey rounded-lg">
                                    <p className="text-gray-400">No photos have been uploaded for this match yet.</p>
                                </div>
                            )}
                        </TabPanel>
                        <TabPanel>
                             <HeadToHeadStats homeTeam={match.homeTeam} awayTeam={match.awayTeam} />
                        </TabPanel>
                         {match.status === 'FINISHED' && matchHighlights.length > 0 && (
                            <TabPanel>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {matchHighlights.map(highlight => (
                                        <div key={highlight.id}>
                                            <VideoPlayer videoUrl={highlight.videoUrl} thumbnailUrl={highlight.thumbnailUrl} />
                                            <h3 className="text-lg font-bold mt-3">{highlight.title}</h3>
                                        </div>
                                    ))}
                                </div>
                            </TabPanel>
                        )}
                    </TabPanels>
                </Tabs>
            </div>
        </div>
    );
};

export default MatchDetailPage;
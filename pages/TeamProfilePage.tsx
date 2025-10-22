import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { TEAMS, MATCHES, LEAGUE_STANDINGS, LEAGUES, HIGHLIGHTS, CLUBS } from '../constants';
import MatchCard from '../components/MatchCard';
import ShareButtons from '../components/ShareButtons';
import Honours from '../components/Honours';
import { useFavorites } from '../contexts/FavoritesContext';
import { StarIcon } from '../components/icons/StarIcon';
import VideoPlayer from '../components/VideoPlayer';
import { SparklesIcon } from '../components/icons/SparklesIcon';

const TeamProfilePage: React.FC = () => {
  const { teamId } = useParams();
  const team = TEAMS.find(t => t.id === Number(teamId));
  const { favoriteTeamId, setFavoriteTeam, removeFavoriteTeam, isFavorite } = useFavorites();

  const club = useMemo(() => {
    if (!team || !team.clubId) return null;
    return CLUBS.find(c => c.id === team.clubId);
  }, [team]);

  const leagueStandings = useMemo(() => {
    if (!team) return null;
    return LEAGUE_STANDINGS.find(ls => ls.leagueId === team.leagueId);
  }, [team]);

  const teamStanding = useMemo(() => {
    if (!team || !leagueStandings) return null;
    return leagueStandings.standings.find(s => s.team.id === team.id);
  }, [team, leagueStandings]);

  const league = useMemo(() => {
      if (!team) return null;
      return LEAGUES.find(l => l.id === team.leagueId);
  }, [team]);

  const teamHighlights = useMemo(() => {
    if (!team) return [];
    return HIGHLIGHTS.filter(h => h.homeTeamId === team.id || h.awayTeamId === team.id);
  }, [team]);

  const categorizedLinks = useMemo(() => {
    if (!team || !team.affiliateLinks) return {};
    // Fix: Explicitly typed the accumulator in the reduce function to resolve 'unknown' type error.
    return team.affiliateLinks.reduce((acc: Record<string, { category: string; title: string; url: string; }[]>, link) => {
        if (!acc[link.category]) {
            acc[link.category] = [];
        }
        acc[link.category].push(link);
        return acc;
    }, {});
  }, [team]);


  const handleFavoriteClick = () => {
    if (team) {
      if (isFavorite(team.id)) {
        removeFavoriteTeam();
      } else {
        setFavoriteTeam(team.id);
      }
    }
  };


  if (!team) {
    return (
      <div className="text-center py-20 container mx-auto">
        <h1 className="text-3xl font-bold text-red-500 mb-4">Team Not Found</h1>
        <p className="text-gray-400">The team you are looking for does not exist.</p>
        <Link to="/teams" className="mt-6 inline-block bg-bolavision-gold text-black font-bold py-2 px-6 rounded-full hover:bg-yellow-300">
          Back to Teams
        </Link>
      </div>
    );
  }
  const isTeamFavorite = isFavorite(team.id);

  const teamMatches = MATCHES.filter(m => m.homeTeam.id === team.id || m.awayTeam.id === team.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <div>
      <div className="bg-bolavision-grey py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-8">
          <img src={team.logoUrl} alt={`${team.name} logo`} className="h-32 w-32" />
          <div className="flex-grow">
            <div className="flex items-center gap-4">
              <h1 className="text-5xl font-black tracking-tight">{team.name}</h1>
              <button
                onClick={handleFavoriteClick}
                aria-label={isTeamFavorite ? 'Remove from favorites' : 'Add to favorites'}
                className="text-gray-400 hover:text-bolavision-gold transition-colors duration-200"
                title={isTeamFavorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                <StarIcon className={`w-8 h-8 ${isTeamFavorite ? 'text-bolavision-gold' : 'text-gray-600'}`} filled={isTeamFavorite} />
              </button>
            </div>
            <p className="text-gray-400 text-lg mt-2">{team.stadium}, {team.city}</p>
            
            {teamStanding && league && (
              <div className="mt-4 bg-black/30 p-4 rounded-lg border border-gray-700 inline-block">
                <div className="flex items-center space-x-6">
                  <div>
                    <p className="text-sm text-gray-400">Rank</p>
                    <p className="text-2xl font-bold text-bolavision-gold">#{teamStanding.rank}</p>
                  </div>
                  <div className="border-l border-gray-600 h-10"></div>
                  <div>
                    <Link to="/standings" className="text-sm text-gray-400 hover:text-bolavision-gold hover:underline">{league.name}</Link>
                    <p className="text-lg font-semibold">{teamStanding.points} PTS ({teamStanding.wins}W-{teamStanding.draws}D-{teamStanding.losses}L)</p>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-4">
              <ShareButtons shareUrl={window.location.href} title={`Check out ${team.name} on BolaVision!`} />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Squad List */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Squad</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.players.map(player => (
              <Link to={`/players/${player.id}`} key={player.id} className="bg-bolavision-grey rounded-lg p-4 flex items-center space-x-4 hover:bg-gray-800 transition-colors">
                <img src={player.imageUrl} alt={player.name} className="h-16 w-16 rounded-full object-cover" />
                <div>
                  <p className="font-bold text-lg">{player.name}</p>
                  <p className="text-gray-400">{player.position} | #{player.number}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Affiliate Links Section - Subscription Gated */}
        {team.affiliateLinks && team.affiliateLinks.length > 0 && (
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Fan Engagement & Commerce</h2>
            {club?.subscriptionTier === 'pro' ? (
              <div className="space-y-8">
                 {Object.entries(categorizedLinks).map(([category, links]) => (
                    <div key={category}>
                      <h3 className="text-xl font-semibold text-bolavision-gold mb-4">{category}</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {links.map((link, index) => (
                          <a 
                            key={index}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group bg-bolavision-grey rounded-lg p-6 flex flex-col justify-between hover:bg-gray-800 transition-colors shadow-lg border-2 border-transparent hover:border-bolavision-gold"
                          >
                            <div>
                              <h4 className="font-bold text-lg text-white mb-2">{link.title}</h4>
                            </div>
                            <span className="mt-4 font-semibold text-sm text-bolavision-gold group-hover:underline">
                              Learn More &rarr;
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                 ))}
              </div>
            ) : (
              <div className="bg-bolavision-grey border-2 border-dashed border-gray-700 rounded-lg p-8 text-center">
                <SparklesIcon className="w-12 h-12 text-bolavision-gold mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white">This is a Pro Feature</h3>
                <p className="text-gray-400 mt-2 max-w-md mx-auto">Upgrade to a Pro Club account to display your merchandise store, academy sign-ups, and other affiliate links directly on your team profile.</p>
                <Link to="/dashboard/upgrade" className="mt-6 inline-block bg-bolavision-gold text-black font-bold py-2 px-6 rounded-full hover:bg-yellow-300">
                  Upgrade Now
                </Link>
              </div>
            )}
          </section>
        )}

        {/* Honours & Achievements */}
        {team.achievements && team.achievements.length > 0 && (
          <Honours achievements={team.achievements} />
        )}

        {/* Recent Matches */}
        <section>
          <h2 className="text-3xl font-bold mb-6">Recent & Upcoming Matches</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMatches.map(match => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </section>

        {/* Team Highlights */}
        {teamHighlights.length > 0 && (
          <section className="mt-12">
            <h2 className="text-3xl font-bold mb-6">Team Highlights</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {teamHighlights.map(highlight => (
                <div key={highlight.id}>
                  <VideoPlayer videoUrl={highlight.videoUrl} thumbnailUrl={highlight.thumbnailUrl} />
                  <h3 className="text-lg font-bold mt-3">{highlight.title}</h3>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default TeamProfilePage;

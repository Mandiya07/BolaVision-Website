import React, { useState, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link, useLocation } from 'react-router-dom';
import { TEAMS, CLUBS } from '../constants';
import { Team } from '../types';
import EmptyDashboardState from '../components/EmptyDashboardState';
import { SearchIcon } from '../components/icons/SearchIcon';
import { GlobeIcon } from '../components/icons/GlobeIcon';
import { TrophyIcon } from '../components/icons/TrophyIcon';
import { CreditCardIcon } from '../components/icons/CreditCardIcon';
import { StarIcon } from '../components/icons/StarIcon';
import { SparklesIcon } from '../components/icons/SparklesIcon';
import { DollarSignIcon } from '../components/icons/DollarSignIcon';
import { ChartBarIcon } from '../components/icons/ChartBarIcon';

const ClubAdminDashboard: React.FC<{ user: NonNullable<ReturnType<typeof useAuth>['user']> }> = ({ user }) => {
    const allClubTeams = useMemo(() => TEAMS.filter(team => team.clubId === user.clubId), [user.clubId]);
    const club = useMemo(() => CLUBS.find(c => c.id === user.clubId), [user.clubId]);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredTeams = useMemo(() => {
        if (!searchTerm.trim()) return allClubTeams;
        const lowerCaseSearch = searchTerm.toLowerCase();
        return allClubTeams.filter(team =>
            team.name.toLowerCase().includes(lowerCaseSearch) ||
            team.division?.toLowerCase().includes(lowerCaseSearch)
        );
    }, [allClubTeams, searchTerm]);
    
    const isPro = club?.subscriptionTier === 'pro';

    return (
        <div>
             <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                 <div className="relative w-full sm:w-auto flex-grow">
                    <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                    <input
                        type="text"
                        placeholder="Filter teams by name or division..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-black border border-gray-700 rounded-lg py-2 pl-10 pr-4 focus:ring-bolavision-gold focus:border-bolavision-gold w-full"
                    />
                </div>
                <Link to="/dashboard/create-team" className="bg-bolavision-gold text-black font-bold py-2 px-4 rounded-lg hover:bg-yellow-300 text-sm whitespace-nowrap w-full sm:w-auto text-center">
                    + Add New Team
                </Link>
            </div>
            
            <div className="space-y-4">
                 {allClubTeams.length === 0 ? (
                    <EmptyDashboardState />
                ) : filteredTeams.length > 0 ? (
                    filteredTeams.map(team => (
                        <div key={team.id} className="bg-black p-4 rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="flex items-center gap-4">
                                <img src={team.logoUrl} alt={team.name} className="w-12 h-12" />
                                <div>
                                    <h3 className="font-bold text-lg">{team.name}</h3>
                                    <p className="text-sm text-gray-400">{team.division}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 flex-wrap justify-center">
                                 <Link to={`/teams/${team.id}`} className="font-semibold text-xs text-center py-2 px-3 rounded-full bg-gray-700 hover:bg-gray-600">View Profile</Link>
                                 <Link to={`/submit-match`} state={{ teamId: team.id }} className="font-semibold text-xs text-center py-2 px-3 rounded-full bg-gray-700 hover:bg-gray-600">Submit Match</Link>
                                 <Link to={`/dashboard/add-player`} state={{ teamId: team.id }} className="font-semibold text-xs text-center py-2 px-3 rounded-full bg-gray-700 hover:bg-gray-600">Add Player</Link>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-10 px-6 bg-black rounded-lg">
                        <p className="text-gray-400">No teams found for "{searchTerm}".</p>
                    </div>
                )}
            </div>

            <div className="mt-8 border-t border-gray-700 pt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 <div className="bg-black p-6 rounded-lg">
                    <h2 className="text-2xl font-bold text-bolavision-gold mb-4">Upload Season Schedule</h2>
                    <p className="text-gray-400 mb-6">Easily upload a team's entire season schedule using a CSV file.</p>
                    <Link to="/dashboard/upload-schedule" className="font-semibold text-sm text-bolavision-gold hover:underline">Upload Schedule &rarr;</Link>
                </div>
                <div className="bg-black p-6 rounded-lg">
                    <h2 className="text-2xl font-bold text-bolavision-gold mb-4">AI Content Assistant</h2>
                    <p className="text-gray-400 mb-6">Generate engaging match reports, player spotlights, and news articles for any of your teams.</p>
                    <Link to="/dashboard/generate-article" className="font-semibold text-sm text-bolavision-gold hover:underline">Generate an Article &rarr;</Link>
                </div>
                 <div className="bg-black p-6 rounded-lg flex flex-col">
                    <div className="flex-grow">
                        <h2 className="text-2xl font-bold text-bolavision-gold mb-4 flex items-center gap-3">
                            <SparklesIcon className="w-8 h-8"/>
                           Fan Engagement & Commerce
                        </h2>
                        <p className="text-gray-400 mb-6">Manage your club shop, academy, and partner links. {isPro ? '' : 'This is a Pro feature.'}</p>
                    </div>
                    <Link to="/dashboard/commerce" className="font-semibold text-sm text-bolavision-gold hover:underline self-start mt-auto">Manage Links &rarr;</Link>
                </div>
                 <div className="bg-black p-6 rounded-lg flex flex-col">
                    <div className="flex-grow">
                        <h2 className="text-2xl font-bold text-bolavision-gold mb-4 flex items-center gap-3">
                            <TrophyIcon className="w-8 h-8"/>
                           Create Tournament
                        </h2>
                        <p className="text-gray-400 mb-6">Organize and manage your own knockout cup competitions and invitational tournaments.</p>
                    </div>
                    <Link to="/dashboard/create-tournament" className="font-semibold text-sm text-bolavision-gold hover:underline self-start mt-auto">Create a Tournament &rarr;</Link>
                </div>
                {!isPro && (
                    <div className="bg-bolavision-gold/10 border-2 border-bolavision-gold p-6 rounded-lg flex flex-col items-start">
                         <div className="flex-grow">
                            <h2 className="text-2xl font-bold text-bolavision-gold mb-4 flex items-center gap-3">
                                <SparklesIcon className="w-8 h-8"/>
                                Upgrade to Pro
                            </h2>
                            <p className="text-gray-300 mb-6">Unlock powerful features like Monetization, Advanced Analytics, and more to grow your club's presence.</p>
                        </div>
                        <Link to="/dashboard/upgrade" className="bg-bolavision-gold text-black font-bold py-2 px-6 rounded-full hover:bg-yellow-300 self-start mt-auto">
                            Upgrade Now
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

const LeagueAdminDashboard: React.FC<{ user: NonNullable<ReturnType<typeof useAuth>['user']> }> = ({ user }) => (
     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-black p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-bolavision-gold mb-4">Manage League Results</h2>
            <p className="text-gray-400 mb-6">Update scores for all matches in the {user.leagueName}. Submitted results will be marked as official and reflected across the site.</p>
            <Link to="/dashboard/manage-results" className="font-semibold text-sm text-bolavision-gold hover:underline">Update Match Results &rarr;</Link>
        </div>
         <div className="bg-black p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-bolavision-gold mb-4">Manage League Fixtures</h2>
            <p className="text-gray-400 mb-6">Upload the official fixture list for the entire season for all teams in your league.</p>
            <Link to="/dashboard/upload-league-schedule" className="font-semibold text-sm text-bolavision-gold hover:underline">Upload Schedule &rarr;</Link>
        </div>
        <div className="bg-black p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-bolavision-gold mb-4">Manage League Standings</h2>
            <p className="text-gray-400 mb-6">Recalculate and publish the official league table based on the latest results.</p>
            <Link to="/dashboard/manage-standings" className="font-semibold text-sm text-bolavision-gold hover:underline">Recalculate Standings &rarr;</Link>
        </div>
         <div className="bg-black p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-bolavision-gold mb-4">Manage League Details</h2>
            <p className="text-gray-400 mb-6">Update your league's name, sponsors, and other information.</p>
            <Link to="/dashboard/manage-league" className="font-semibold text-sm text-bolavision-gold hover:underline">Edit League Details &rarr;</Link>
        </div>
        <div className="bg-black p-6 rounded-lg flex flex-col">
            <div className="flex-grow">
                <h2 className="text-2xl font-bold text-bolavision-gold mb-4 flex items-center gap-3">
                    <TrophyIcon className="w-8 h-8"/>
                    Create Tournament
                </h2>
                <p className="text-gray-400 mb-6">Organize special knockout cup competitions for teams within your league.</p>
            </div>
            <Link to="/dashboard/create-tournament" className="font-semibold text-sm text-bolavision-gold hover:underline self-start mt-auto">Create a Tournament &rarr;</Link>
        </div>
    </div>
);

const PhotoJournoDashboard: React.FC<{ user: NonNullable<ReturnType<typeof useAuth>['user']> }> = ({ user }) => (
    <div className="space-y-6">
        {user.subscriptionTier !== 'pro' && (
            <div className="bg-bolavision-gold/10 border-2 border-bolavision-gold p-6 rounded-lg flex flex-col md:flex-row items-center gap-6">
                <SparklesIcon className="w-12 h-12 text-bolavision-gold flex-shrink-0" />
                <div className="flex-grow text-center md:text-left">
                    <h2 className="text-2xl font-bold text-bolavision-gold">Upgrade to Pro Contributor</h2>
                    <p className="text-gray-300 mt-1">Unlock your analytics dashboard, monetization tools, and get priority access to brand partnerships.</p>
                </div>
                <Link to="/journalist-pro" className="bg-bolavision-gold text-black font-bold py-2 px-6 rounded-full hover:bg-yellow-300 whitespace-nowrap">
                    Learn More & Upgrade
                </Link>
            </div>
        )}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-black p-6 rounded-lg">
                <h2 className="text-2xl font-bold text-bolavision-gold mb-4">Upload Match Photos</h2>
                <p className="text-gray-400 mb-6">Contribute your photos from the latest matches to be featured on the match detail pages.</p>
                <Link to="/dashboard/upload-photos" className="font-semibold text-sm text-bolavision-gold hover:underline">Upload Photos &rarr;</Link>
            </div>
             <div className="bg-black p-6 rounded-lg">
                <h2 className="text-2xl font-bold text-bolavision-gold mb-4">Submit an Article</h2>
                <p className="text-gray-400 mb-6">Write and submit your own match reports, analysis, or feature stories for publication.</p>
                <Link to="/dashboard/submit-article" className="font-semibold text-sm text-bolavision-gold hover:underline">Write Article &rarr;</Link>
            </div>
            <div className="bg-black p-6 rounded-lg">
                <h2 className="text-2xl font-bold text-bolavision-gold mb-4 flex items-center gap-2"><ChartBarIcon className="w-7 h-7" /> View Analytics</h2>
                <p className="text-gray-400 mb-6">Track your article performance, including views, reads, and audience engagement.</p>
                <Link to="/dashboard/analytics" className="font-semibold text-sm text-bolavision-gold hover:underline">View Analytics &rarr;</Link>
            </div>
             <div className="bg-black p-6 rounded-lg">
                <h2 className="text-2xl font-bold text-bolavision-gold mb-4 flex items-center gap-2"><DollarSignIcon className="w-7 h-7" /> Partner with Brands</h2>
                {user.subscriptionTier === 'pro' ? (
                    <>
                        <p className="text-gray-400 mb-4">Monetize your content by partnering with brands for sponsored articles. Check out available opportunities below.</p>
                        <div className="space-y-3">
                             <div className="bg-gray-900 p-3 rounded-md border-l-4 border-bolavision-gold">
                                <p className="font-bold flex items-center gap-2">Nike: The Future of Football <StarIcon filled className="w-4 h-4 text-bolavision-gold" /></p>
                                <p className="text-xs text-gray-400">Campaign brief: Write about the next generation of football talent.</p>
                             </div>
                              <div className="bg-gray-900 p-3 rounded-md">
                                <p className="font-bold">Local Eats: Match Day Specials</p>
                                <p className="text-xs text-gray-400">Campaign brief: A story about the best food to eat while watching a game.</p>
                             </div>
                        </div>
                    </>
                ) : (
                    <>
                        <p className="text-gray-400 mb-6">Monetize your content by partnering with brands. Upgrade to Pro for priority access to opportunities.</p>
                        <Link to="/journalist-pro" className="font-semibold text-sm text-bolavision-gold hover:underline">Learn More &rarr;</Link>
                    </>
                )}
            </div>
        </div>
    </div>
);

const SiteAdminDashboard: React.FC<{ user: NonNullable<ReturnType<typeof useAuth>['user']> }> = ({ user }) => (
    <div className="space-y-8">
        {/* League Management Section */}
        <section>
            <h2 className="text-3xl font-bold border-b border-gray-700 pb-2 mb-4">League Management</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Link to="/dashboard/manage-results" className="bg-black p-4 rounded-lg hover:bg-gray-800">
                    <h3 className="font-bold text-bolavision-gold">Manage Results</h3>
                    <p className="text-sm text-gray-400 mt-1">Update scores for any match in any league.</p>
                </Link>
                <Link to="/dashboard/manage-standings" className="bg-black p-4 rounded-lg hover:bg-gray-800">
                    <h3 className="font-bold text-bolavision-gold">Manage Standings</h3>
                    <p className="text-sm text-gray-400 mt-1">Recalculate and publish league tables.</p>
                </Link>
                <Link to="/dashboard/upload-league-schedule" className="bg-black p-4 rounded-lg hover:bg-gray-800">
                    <h3 className="font-bold text-bolavision-gold">Upload League Schedule</h3>
                    <p className="text-sm text-gray-400 mt-1">Bulk upload fixtures for an entire league season.</p>
                </Link>
                <Link to="/dashboard/manage-league" className="bg-black p-4 rounded-lg hover:bg-gray-800">
                    <h3 className="font-bold text-bolavision-gold">Manage League Details</h3>
                    <p className="text-sm text-gray-400 mt-1">Edit names, sponsors, and info for any league.</p>
                </Link>
                 <Link to="/dashboard/create-league" className="bg-black p-4 rounded-lg hover:bg-gray-800">
                    <h3 className="font-bold text-bolavision-gold">Create New League</h3>
                    <p className="text-sm text-gray-400 mt-1">Register a new league and its administrator.</p>
                </Link>
            </div>
        </section>

        {/* Club Management Section */}
        <section>
            <h2 className="text-3xl font-bold border-b border-gray-700 pb-2 mb-4">Club Management</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Link to="/submit-match" className="bg-black p-4 rounded-lg hover:bg-gray-800">
                    <h3 className="font-bold text-bolavision-gold">Submit Match</h3>
                    <p className="text-sm text-gray-400 mt-1">Add a new match for any team.</p>
                </Link>
                <Link to="/dashboard/add-player" className="bg-black p-4 rounded-lg hover:bg-gray-800">
                    <h3 className="font-bold text-bolavision-gold">Add Player</h3>
                    <p className="text-sm text-gray-400 mt-1">Add a new player to any team's roster.</p>
                </Link>
                <Link to="/dashboard/upload-schedule" className="bg-black p-4 rounded-lg hover:bg-gray-800">
                    <h3 className="font-bold text-bolavision-gold">Upload Team Schedule</h3>
                    <p className="text-sm text-gray-400 mt-1">Bulk upload fixtures for a single team.</p>
                </Link>
                <Link to="/dashboard/create-team" className="bg-black p-4 rounded-lg hover:bg-gray-800">
                    <h3 className="font-bold text-bolavision-gold">Create Team</h3>
                    <p className="text-sm text-gray-400 mt-1">Add a new team to any existing club.</p>
                </Link>
                <Link to="/dashboard/generate-article" className="bg-black p-4 rounded-lg hover:bg-gray-800">
                    <h3 className="font-bold text-bolavision-gold">AI Article Generator</h3>
                    <p className="text-sm text-gray-400 mt-1">Generate match reports for any team.</p>
                </Link>
                 <Link to="/dashboard/commerce" className="bg-black p-4 rounded-lg hover:bg-gray-800">
                    <h3 className="font-bold text-bolavision-gold">Fan Engagement & Commerce</h3>
                    <p className="text-sm text-gray-400 mt-1">Add and remove club business links.</p>
                </Link>
            </div>
        </section>

        {/* Content & Site Management */}
        <section>
            <h2 className="text-3xl font-bold border-b border-gray-700 pb-2 mb-4">Content & Site Tools</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Link to="/dashboard/ai-importer" className="bg-black p-4 rounded-lg hover:bg-gray-800">
                    <h3 className="font-bold text-bolavision-gold">AI Fixtures Importer</h3>
                    <p className="text-sm text-gray-400 mt-1">Import international league data.</p>
                </Link>
                 <Link to="/dashboard/upload-photos" className="bg-black p-4 rounded-lg hover:bg-gray-800">
                    <h3 className="font-bold text-bolavision-gold">Upload Photos</h3>
                    <p className="text-sm text-gray-400 mt-1">Add photos to any match gallery.</p>
                </Link>
                 <Link to="/dashboard/submit-article" className="bg-black p-4 rounded-lg hover:bg-gray-800">
                    <h3 className="font-bold text-bolavision-gold">Submit Article</h3>
                    <p className="text-sm text-gray-400 mt-1">Write and publish news articles.</p>
                </Link>
                <Link to="/dashboard/create-tournament" className="bg-black p-4 rounded-lg hover:bg-gray-800">
                    <h3 className="font-bold text-bolavision-gold">Create Tournament</h3>
                    <p className="text-sm text-gray-400 mt-1">Set up a new knockout tournament.</p>
                </Link>
            </div>
        </section>
    </div>
);

const FanDashboard: React.FC<{ user: NonNullable<ReturnType<typeof useAuth>['user']> }> = ({ user }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-black p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-bolavision-gold mb-4 flex items-center gap-3">
                <StarIcon className="w-8 h-8"/>
                My Favorite Team
            </h2>
            <p className="text-gray-400 mb-6">Select your favorite team to get personalized content on your homepage, including standings and upcoming matches.</p>
            <Link to="/teams" className="font-semibold text-sm text-bolavision-gold hover:underline">Browse Teams &rarr;</Link>
        </div>
        <div className="bg-black p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-bolavision-gold mb-4 flex items-center gap-3">
                <CreditCardIcon className="w-8 h-8"/>
                My Subscription
            </h2>
            <p className="text-gray-400 mb-6">You are currently on the <span className="font-bold">{user.subscriptionTier === 'none' ? 'Basic Access' : user.subscriptionTier === 'fan' ? 'Fan Pass' : 'Pro Pass'}</span> plan.</p>
            <Link to="/dashboard/subscription" className="font-semibold text-sm text-bolavision-gold hover:underline">Manage Subscription &rarr;</Link>
        </div>
    </div>
);


const DashboardPage: React.FC = () => {
    const { user } = useAuth();
    const location = useLocation();
    const newLeagueId = location.state?.newLeagueId;


    if (!user) {
        return null; // Should be redirected by ProtectedRoute
    }
    
    const welcomeMessage = user.role === 'club_admin' 
        ? `Welcome, ${user.clubName} Admin!`
        : user.role === 'league_admin'
        ? `Welcome, ${user.leagueName} Admin!`
        : user.role === 'site_admin'
        ? `Welcome, ${user.name}!`
        : user.role === 'fan'
        ? `Welcome, ${user.name}!`
        : `Welcome, ${user.name}!`;

    const renderRoleSpecificDashboard = () => {
        switch (user.role) {
            case 'club_admin': return <ClubAdminDashboard user={user} />;
            case 'league_admin': return <LeagueAdminDashboard user={user} />;
            case 'photo_journo': return <PhotoJournoDashboard user={user} />;
            case 'site_admin': return <SiteAdminDashboard user={user} />;
            case 'fan': return <FanDashboard user={user} />;
            default: return null;
        }
    };


    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
             {newLeagueId && (
                <div className="bg-bolavision-gold text-black p-6 rounded-lg mb-8 shadow-lg max-w-5xl mx-auto">
                    <h2 className="text-2xl font-bold">🎉 League Created Successfully!</h2>
                    <p className="mt-2">Your next step is to add teams to your new league to get started.</p>
                    <Link to="/dashboard/create-team" state={{ leagueId: newLeagueId }} className="mt-4 inline-block bg-black text-white font-bold py-2 px-6 rounded-full hover:bg-gray-800 transition-colors">
                        + Add a Team Now
                    </Link>
                </div>
            )}
            <div className="bg-bolavision-grey p-8 rounded-lg shadow-xl max-w-5xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-700 pb-6 mb-6">
                    <div>
                        <h1 className="text-4xl font-black tracking-tight">{user.role.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())} Dashboard</h1>
                        <p className="text-gray-400 mt-1">{welcomeMessage}</p>
                    </div>
                    <Link
                        to="/"
                        className="mt-4 md:mt-0 bg-gray-700 text-white font-bold py-2 px-4 rounded-full hover:bg-gray-600 transition-colors duration-300 text-sm"
                    >
                        Exit
                    </Link>
                </div>

                <div className="mb-8">
                    {renderRoleSpecificDashboard()}
                </div>

                <div className="border-t border-gray-700 pt-6">
                    <div className="bg-black p-6 rounded-lg">
                        <div className="flex flex-col sm:flex-row items-center gap-6">
                            <CreditCardIcon className="w-10 h-10 text-bolavision-gold flex-shrink-0"/>
                            <div className="flex-grow text-center sm:text-left">
                                <h2 className="text-2xl font-bold text-bolavision-gold">Account & Subscription</h2>
                                <p className="text-gray-400 mt-1">Manage your subscription, view billing history, and update your account details.</p>
                            </div>
                            <Link to="/dashboard/subscription" className="bg-gray-700 text-white font-bold py-2 px-4 rounded-full hover:bg-gray-600 transition-colors duration-300 text-sm whitespace-nowrap">
                                Manage Subscription
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default DashboardPage;
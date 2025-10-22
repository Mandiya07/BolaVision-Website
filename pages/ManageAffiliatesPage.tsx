import React, { useState, useMemo, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { TEAMS, CLUBS } from '../constants';
import { Link } from 'react-router-dom';
import { inputClasses, selectClasses } from '../components/ui/formStyles';
import { SparklesIcon } from '../components/icons/SparklesIcon';
import { CloseIcon } from '../components/icons/CloseIcon';

const LINK_CATEGORIES = [
    'Official Store',
    'Academy Enrollment',
    'Sponsorships & Partners',
    'Ticket Sales',
    'Donations',
];

const ManageCommercePage: React.FC = () => {
    const { user } = useAuth();

    const club = useMemo(() => {
        if (!user || user.role !== 'club_admin') return null;
        return CLUBS.find(c => c.id === user.clubId);
    }, [user]);

    const clubTeams = useMemo(() => {
        if (!club) return [];
        return TEAMS.filter(t => t.clubId === club.id);
    }, [club]);
    
    const [selectedTeamId, setSelectedTeamId] = useState<string>(clubTeams[0]?.id.toString() || '');
    const team = useMemo(() => clubTeams.find(t => t.id.toString() === selectedTeamId), [selectedTeamId, clubTeams]);

    const [links, setLinks] = useState(team?.affiliateLinks || []);
    const [newLink, setNewLink] = useState({ category: LINK_CATEGORIES[0], title: '', url: '' });

    useEffect(() => {
        setLinks(team?.affiliateLinks || []);
    }, [team]);

    const handleAddLink = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newLink.title.trim() || !newLink.url.trim() || !team) return;

        const updatedLinks = [...links, newLink];
        setLinks(updatedLinks);

        // Update the global constant for mock purposes
        const teamIndex = TEAMS.findIndex(t => t.id === team.id);
        if (teamIndex !== -1) {
            TEAMS[teamIndex].affiliateLinks = updatedLinks;
        }

        setNewLink({ category: LINK_CATEGORIES[0], title: '', url: '' });
    };

    const handleDeleteLink = (indexToDelete: number) => {
        if (!team) return;
        const updatedLinks = links.filter((_, index) => index !== indexToDelete);
        setLinks(updatedLinks);

        // Update the global constant
        const teamIndex = TEAMS.findIndex(t => t.id === team.id);
        if (teamIndex !== -1) {
            TEAMS[teamIndex].affiliateLinks = updatedLinks;
        }
    };
    
    const groupedLinks = useMemo(() => {
        // FIX: Explicitly typed the accumulator in the reduce function. This ensures that TypeScript correctly infers the type of `categoryLinks`, preventing the error "'categoryLinks' is of type 'unknown'".
        return links.reduce((acc: Record<string, { category: string; title: string; url: string; }[]>, link) => {
            if (!acc[link.category]) {
                acc[link.category] = [];
            }
            acc[link.category].push(link);
            return acc;
        }, {});
    }, [links]);


    if (!user || user.role !== 'club_admin' || !club) {
        return (
             <div className="container mx-auto p-12 text-center">
                <p className="text-red-500">Access Denied. This page is for Club Administrators.</p>
             </div>
        )
    }

    return (
        <div>
            <h1 className="text-4xl font-black tracking-tight mb-2">Fan Engagement & Commerce</h1>
            <p className="text-gray-400 mb-8">Manage links to your club shop, academy, ticketing, partners, and more.</p>

            <div className="bg-bolavision-grey p-8 rounded-lg shadow-xl">
                {club.subscriptionTier === 'pro' ? (
                    <>
                        <div className="mb-6">
                             <label htmlFor="team-select" className="block text-sm font-medium text-gray-300 mb-1">Select Team to Manage</label>
                             <select id="team-select" value={selectedTeamId} onChange={e => setSelectedTeamId(e.target.value)} className={selectClasses}>
                                {clubTeams.map(t => <option key={t.id} value={t.id}>{t.name} ({t.division})</option>)}
                             </select>
                        </div>
                        
                        <div className="mb-6 border-b border-gray-700 pb-6">
                            <h2 className="text-xl font-bold text-bolavision-gold mb-4">Add New Link</h2>
                            <form onSubmit={handleAddLink} className="space-y-4">
                               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                 <select value={newLink.category} onChange={e => setNewLink({...newLink, category: e.target.value})} className={selectClasses} required>
                                    {LINK_CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                 </select>
                                 <input type="text" value={newLink.title} onChange={e => setNewLink({...newLink, title: e.target.value})} placeholder="Link Title (e.g., Shop Home Kits)" className={`${inputClasses} md:col-span-2`} required />
                               </div>
                                <input type="url" value={newLink.url} onChange={e => setNewLink({...newLink, url: e.target.value})} placeholder="https://..." className={inputClasses} required />
                                <button type="submit" className="bg-bolavision-gold text-black font-bold py-2 px-6 rounded-lg hover:bg-yellow-300">Add Link</button>
                            </form>
                        </div>

                        <div>
                            <h2 className="text-xl font-bold text-white mb-4">Current Links</h2>
                             {Object.keys(groupedLinks).length > 0 ? (
                                <div className="space-y-6">
                                    {Object.entries(groupedLinks).map(([category, categoryLinks]) => (
                                        <div key={category}>
                                            <h3 className="text-lg font-semibold text-gray-300 mb-2">{category}</h3>
                                            <div className="space-y-2">
                                                {categoryLinks.map((link, index) => (
                                                    <div key={index} className="flex items-center justify-between bg-black p-3 rounded-md">
                                                        <div>
                                                            <p className="font-semibold">{link.title}</p>
                                                            <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-sm text-bolavision-gold hover:underline truncate">{link.url}</a>
                                                        </div>
                                                        <button onClick={() => handleDeleteLink(links.indexOf(link))} className="text-red-500 hover:text-red-400 flex-shrink-0 ml-4">
                                                            <CloseIcon className="w-5 h-5" />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-gray-400">No links have been added for this team yet.</p>
                            )}
                        </div>
                    </>
                ) : (
                    <div className="bg-black border-2 border-dashed border-gray-700 rounded-lg p-8 text-center">
                        <SparklesIcon className="w-12 h-12 text-bolavision-gold mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-white">Unlock Your Commerce Hub with a Pro Subscription</h3>
                        <p className="text-gray-400 mt-2 max-w-md mx-auto">
                            Upgrade to a Pro Club account to manage your store, academy sign-ups, partner links, and more directly on your team profile pages.
                        </p>
                        <Link to="/dashboard/upgrade" className="mt-6 inline-block bg-bolavision-gold text-black font-bold py-2 px-6 rounded-full hover:bg-yellow-300">
                            Upgrade Now
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ManageCommercePage;
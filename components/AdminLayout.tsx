

import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ClipboardListIcon } from './icons/ClipboardListIcon';
import { TableIcon } from './icons/TableIcon';
import { CalendarDaysIcon } from './icons/CalendarDaysIcon';
import { CogIcon } from './icons/CogIcon';
import { HomeIcon } from './icons/HomeIcon';
import { GlobeIcon } from './icons/GlobeIcon';


const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { user } = useAuth();
    const location = useLocation();

    if (!user || (user.role !== 'league_admin' && user.role !== 'site_admin')) {
        // This is a safeguard, ProtectedRoute should handle redirection
        return <p>Access Denied</p>;
    }
    
    const leagueAdminNav = [
        { to: '/dashboard/manage-results', text: 'Manage Results', icon: <ClipboardListIcon className="w-5 h-5" /> },
        { to: '/dashboard/manage-standings', text: 'Manage Standings', icon: <TableIcon className="w-5 h-5" /> },
        { to: '/dashboard/upload-league-schedule', text: 'Upload Schedule', icon: <CalendarDaysIcon className="w-5 h-5" /> },
        { to: '/dashboard/manage-league', text: 'League Settings', icon: <CogIcon className="w-5 h-5" /> },
    ];
    
    const siteAdminNav = [
        { to: '/dashboard/ai-importer', text: 'AI Fixtures Importer', icon: <GlobeIcon className="w-5 h-5" /> },
    ];

    const navItems = user.role === 'site_admin' ? [...leagueAdminNav, ...siteAdminNav] : user.role === 'league_admin' ? leagueAdminNav : siteAdminNav;
    const title = user.role === 'league_admin' ? user.leagueName : 'Site Administration';
    
    const getNavLinkClass = (path: string) => {
        const baseClasses = "flex items-center gap-3 rounded-lg px-3 py-2 text-gray-300 transition-all hover:text-white";
        const activeClasses = "bg-bolavision-grey text-white";
        const isActive = location.pathname.startsWith(path);
        return isActive ? `${baseClasses} ${activeClasses}` : baseClasses;
    }

    return (
        <div className="grid min-h-[calc(100vh-80px)] w-full lg:grid-cols-[280px_1fr]">
            <div className="hidden border-r border-gray-800 bg-black lg:block">
                <div className="flex h-full max-h-screen flex-col gap-2 sticky top-20">
                    <div className="flex h-[60px] items-center border-b border-gray-800 px-6">
                        <div className="flex items-center gap-2 font-semibold">
                            <span>{title}</span>
                        </div>
                    </div>
                    <div className="flex-1 overflow-auto py-2">
                        <nav className="grid items-start px-4 text-sm font-medium">
                            <NavLink to="/dashboard" className={getNavLinkClass('/dashboard')} end>
                                <HomeIcon className="w-5 h-5" />
                                Dashboard Home
                            </NavLink>
                            {navItems.map(item => (
                                <NavLink key={item.to} to={item.to} className={getNavLinkClass(item.to)}>
                                    {item.icon}
                                    {item.text}
                                </NavLink>
                            ))}
                        </nav>
                    </div>
                </div>
            </div>
            <div className="flex flex-col">
                 <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
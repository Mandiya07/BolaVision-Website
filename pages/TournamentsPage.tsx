import React from 'react';
import { Link } from 'react-router-dom';
import { TOURNAMENTS } from '../constants';
import { TrophyIcon } from '../components/icons/TrophyIcon';
import { TableIcon } from '../components/icons/TableIcon';

const TournamentsPage: React.FC = () => {
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-black tracking-tight mb-8">Tournaments & Competitions</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {TOURNAMENTS.map(tournament => {
                    const link = tournament.type === 'Knockout' 
                        ? `/tournaments/${tournament.id}` 
                        : `/standings`; // Assuming league tournaments link to the main standings page

                    return (
                        <Link key={tournament.id} to={link} className="block group">
                            <div className="bg-bolavision-grey rounded-lg p-6 shadow-lg h-full transition-all duration-300 hover:shadow-bolavision-gold/20 hover:-translate-y-2 border-2 border-transparent hover:border-bolavision-gold">
                                <div className="flex items-center gap-4 mb-4">
                                    {tournament.type === 'Knockout' ? (
                                        <TrophyIcon className="w-10 h-10 text-bolavision-gold flex-shrink-0" />
                                    ) : (
                                        <TableIcon className="w-10 h-10 text-bolavision-gold flex-shrink-0" />
                                    )}
                                    <div>
                                        <h2 className="text-2xl font-bold group-hover:text-bolavision-gold transition-colors duration-300">{tournament.name}</h2>
                                        <p className="text-sm font-semibold text-gray-400">{tournament.type} Competition</p>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-300">Featuring {tournament.teams.length} of the top teams in the region.</p>
                                <div className="mt-6">
                                    <span className="font-bold text-bolavision-gold group-hover:underline">
                                        {tournament.type === 'Knockout' ? 'View Bracket' : 'View Standings'} &rarr;
                                    </span>
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
};

export default TournamentsPage;

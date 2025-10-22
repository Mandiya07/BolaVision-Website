import React from 'react';
import { Link } from 'react-router-dom';
import { TeamIcon } from './icons/TeamIcon';

const EmptyDashboardState: React.FC = () => {
    return (
        <div className="text-center py-10 px-6 bg-black rounded-lg border-2 border-dashed border-gray-700">
            <TeamIcon className="mx-auto h-12 w-12 text-gray-500" />
            <h3 className="mt-2 text-xl font-semibold text-white">No Teams Found</h3>
            <p className="mt-1 text-sm text-gray-400">Get started by adding your first team to your club.</p>
            <div className="mt-6">
                <Link
                    to="/dashboard/create-team"
                    className="inline-flex items-center bg-bolavision-gold px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-black hover:bg-yellow-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bolavision-grey focus:ring-yellow-400"
                >
                    + Add New Team
                </Link>
            </div>
        </div>
    );
};

export default EmptyDashboardState;

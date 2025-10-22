import React, { useMemo } from 'react';
import { MATCHES, ACTIVE_MAIN_BROADCASTS } from '../constants';
import LiveStreamCard from '../components/LiveStreamCard';
import { SignalIcon } from '../components/icons/SignalIcon';

const LivePage: React.FC = () => {
    const liveMatches = useMemo(() => {
        return MATCHES.filter(match => ACTIVE_MAIN_BROADCASTS.has(match.id));
    }, []);

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center gap-4 mb-8">
                <SignalIcon className="w-10 h-10 text-red-500 animate-pulse" />
                <h1 className="text-4xl font-black tracking-tight">Live Matches</h1>
            </div>

            {liveMatches.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {liveMatches.map(match => (
                        <LiveStreamCard key={match.id} match={match} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-bolavision-grey rounded-lg">
                    <SignalIcon className="mx-auto h-16 w-16 text-gray-500" />
                    <h2 className="mt-4 text-2xl font-bold">No Live Matches Right Now</h2>
                    <p className="mt-2 text-gray-400">Check the fixtures to see what's coming up next.</p>
                </div>
            )}
        </div>
    );
};

export default LivePage;

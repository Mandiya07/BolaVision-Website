import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { DeepLinkMatchData } from '../types';
import { SpinnerIcon } from '../components/icons/SpinnerIcon';
import { SignalIcon } from '../components/icons/SignalIcon';
import { CheckIcon } from '../components/icons/CheckIcon';

const connectingMessages = [
    "Syncing match data...",
    "Calibrating cameras...",
    "Preparing overlays...",
    "Establishing secure connection...",
    "Finalizing setup...",
];

const LiveConnectPage: React.FC = () => {
    const [searchParams] = useSearchParams();
    const [matchData, setMatchData] = useState<DeepLinkMatchData | null>(null);
    const [error, setError] = useState<string>('');
    const [status, setStatus] = useState<'connecting' | 'success'>('connecting');
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const encodedData = searchParams.get('matchData');
        if (!encodedData) {
            setError('No match data provided in the link.');
            return;
        }

        try {
            const decodedJson = atob(encodedData);
            const parsedData: DeepLinkMatchData = JSON.parse(decodedJson);
            setMatchData(parsedData);
        } catch (e) {
            console.error("Failed to parse match data", e);
            setError('The match data in the link is invalid or corrupted.');
        }
    }, [searchParams]);

    useEffect(() => {
        if (status === 'connecting' && matchData) {
            const messageInterval = setInterval(() => {
                setMessageIndex(prev => (prev + 1) % connectingMessages.length);
            }, 1500);
            
            const connectionTimeout = setTimeout(() => {
                setStatus('success');
            }, connectingMessages.length * 1500);

            return () => {
                clearInterval(messageInterval);
                clearTimeout(connectionTimeout);
            };
        }
    }, [status, matchData]);

    if (error) {
        return (
            <div className="text-center py-20 container mx-auto">
                <h1 className="text-3xl font-bold text-red-500 mb-4">Connection Error</h1>
                <p className="text-gray-400">{error}</p>
                <Link to="/fixtures" className="mt-6 inline-block bg-bolavision-gold text-black font-bold py-2 px-6 rounded-full hover:bg-yellow-300">
                    Back to Fixtures
                </Link>
            </div>
        );
    }

    if (!matchData) {
        return (
            <div className="container mx-auto px-4 py-12 flex items-center justify-center" style={{ minHeight: 'calc(100vh - 160px)'}}>
                <div className="flex items-center gap-4">
                    <SpinnerIcon className="w-8 h-8"/>
                    <p className="text-xl text-gray-300">Loading match data...</p>
                </div>
            </div>
        );
    }
    
    const title = matchData.broadcastType === 'main' 
        ? "Connecting to Main Broadcast" 
        : "Connecting Fan Cam";

    return (
        <div className="container mx-auto px-4 py-12 flex items-center justify-center" style={{ minHeight: 'calc(100vh - 160px)'}}>
            <div className="max-w-2xl w-full text-center">
                {status === 'connecting' ? (
                    <>
                        <SignalIcon className="w-16 h-16 mx-auto text-bolavision-gold animate-pulse" />
                        <h1 className="text-4xl font-black tracking-tight mt-4">{title}</h1>
                        <p className="text-lg text-gray-400 mt-2">Preparing your live studio. Please wait.</p>

                        <div className="my-8 bg-bolavision-grey p-6 rounded-lg shadow-lg flex items-center justify-around">
                            <div className="flex flex-col items-center text-center">
                                <img src={matchData.homeTeam.logoUrl.replace('.svg', '.png')} alt={matchData.homeTeam.name} className="h-20 w-20 mb-2" />
                                <span className="font-bold text-lg">{matchData.homeTeam.name}</span>
                            </div>
                            <span className="text-4xl font-bold text-gray-600">vs</span>
                            <div className="flex flex-col items-center text-center">
                                <img src={matchData.awayTeam.logoUrl.replace('.svg', '.png')} alt={matchData.awayTeam.name} className="h-20 w-20 mb-2" />
                                <span className="font-bold text-lg">{matchData.awayTeam.name}</span>
                            </div>
                        </div>
                        
                        <div className="flex items-center justify-center gap-4">
                            <SpinnerIcon className="w-8 h-8"/>
                            <p className="text-xl text-gray-300">{connectingMessages[messageIndex]}</p>
                        </div>
                    </>
                ) : (
                     <>
                        <div className="w-24 h-24 bg-bolavision-green rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckIcon className="w-16 h-16 text-white" />
                        </div>
                        <h1 className="text-4xl font-black tracking-tight mt-4">Connection Successful!</h1>
                        <p className="text-lg text-gray-400 mt-2 max-w-lg mx-auto">Your live studio is ready. In a real scenario, the BolaVision application would now open on your device.</p>
                        <div className="mt-8 flex justify-center gap-4">
                            <Link to="/" className="bg-bolavision-gold text-black font-bold py-3 px-6 rounded-full hover:bg-yellow-300">
                                Return to Homepage
                            </Link>
                             <Link to={`/matches/${matchData.id}`} className="bg-bolavision-grey text-white font-bold py-3 px-6 rounded-full hover:bg-gray-700">
                                View Match Details
                            </Link>
                        </div>
                     </>
                )}
            </div>
        </div>
    );
};

export default LiveConnectPage;
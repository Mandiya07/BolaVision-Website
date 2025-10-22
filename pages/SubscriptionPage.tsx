import React from 'react';
import { Link } from 'react-router-dom';
import { CheckIcon } from '../components/icons/CheckIcon';
import { SparklesIcon } from '../components/icons/SparklesIcon';

const SubscriptionPage: React.FC = () => {

    const features = [
        { name: 'Latest Scores & Results', free: true, fan: true, pro: true },
        { name: 'League Standings', free: true, fan: true, pro: true },
        { name: 'Team & Player Profiles', free: true, fan: true, pro: true },
        { name: 'Limited News Articles', free: true, fan: true, pro: true },
        { name: 'Live Match Streaming', free: true, fan: true, pro: true },
        { name: 'Ad-Free Experience', free: false, fan: true, pro: true },
        { name: 'Favorite Team Notifications', free: false, fan: true, pro: true },
        { name: 'On-Demand Full Match Replays', free: false, fan: false, pro: true },
        { name: 'Advanced Player Analytics', free: false, fan: false, pro: true },
        { name: 'AI Pundit Analysis & Reports', free: false, fan: false, pro: true },
    ];

    const Checkmark: React.FC<{ available: boolean }> = ({ available }) => (
        available ? <CheckIcon className="w-6 h-6 text-bolavision-green" /> : <span className="text-gray-500 text-xl">&ndash;</span>
    );
    
    return (
        <div className="bg-bolavision-black">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-12">
                     <h1 className="text-5xl font-black tracking-tight text-white">Choose Your BolaVision Pass</h1>
                     <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Unlock the full experience and get closer to the action. Cancel anytime.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {/* Fan Pass */}
                    <div className="bg-bolavision-grey border-2 border-gray-700 rounded-2xl p-8 flex flex-col">
                        <h2 className="text-3xl font-bold">Fan Pass</h2>
                        <p className="text-gray-400 mt-2">The essential pass for every dedicated fan.</p>
                        <p className="mt-6">
                            <span className="text-5xl font-black">$4.99</span>
                            <span className="text-lg text-gray-400">/month</span>
                        </p>
                        <Link to="/checkout" state={{ plan: 'fan' }} className="mt-6 w-full text-center bg-white text-black font-bold py-3 px-4 rounded-lg hover:bg-gray-200 transition-colors duration-300">
                            Choose Fan Pass
                        </Link>
                        <ul className="mt-8 space-y-4 text-sm flex-grow">
                             {features.filter(f => f.fan || f.free).map(feature => (
                                <li key={feature.name} className="flex items-center gap-3">
                                    <CheckIcon className="w-5 h-5 text-bolavision-green flex-shrink-0" />
                                    <span>{feature.name}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    
                     {/* Pro Pass */}
                    <div className="bg-bolavision-grey border-2 border-bolavision-gold rounded-2xl p-8 flex flex-col relative overflow-hidden">
                        <div className="absolute top-0 right-0 bg-bolavision-gold text-black text-xs font-bold uppercase px-4 py-1 rounded-bl-lg">Most Popular</div>
                        <h2 className="text-3xl font-bold text-bolavision-gold flex items-center gap-2">
                           <SparklesIcon className="w-7 h-7" /> Pro Pass
                        </h2>
                        <p className="text-gray-400 mt-2">For the ultimate football enthusiast and analyst.</p>
                        <p className="mt-6">
                            <span className="text-5xl font-black">$14.99</span>
                            <span className="text-lg text-gray-400">/month</span>
                        </p>
                         <Link to="/checkout" state={{ plan: 'pro' }} className="mt-6 w-full text-center bg-bolavision-gold text-black font-bold py-3 px-4 rounded-lg hover:bg-yellow-300 transition-colors duration-300">
                            Choose Pro Pass
                        </Link>
                        <ul className="mt-8 space-y-4 text-sm flex-grow">
                             {features.map(feature => (
                                <li key={feature.name} className={`flex items-center gap-3 ${!feature.pro && 'text-gray-500 line-through'}`}>
                                    <CheckIcon className="w-5 h-5 text-bolavision-gold flex-shrink-0" />
                                    <span>{feature.name}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Free Tier */}
                    <div className="bg-bolavision-grey border-2 border-gray-700 rounded-2xl p-8 flex flex-col">
                        <h2 className="text-3xl font-bold">Basic Access</h2>
                        <p className="text-gray-400 mt-2">Follow the action with essential features.</p>
                        <p className="mt-6">
                            <span className="text-5xl font-black">Free</span>
                        </p>
                        <Link to="/register" className="mt-6 w-full text-center bg-gray-700 text-white font-bold py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors duration-300">
                            Sign Up
                        </Link>
                         <ul className="mt-8 space-y-4 text-sm flex-grow">
                             {features.filter(f => f.free).map(feature => (
                                <li key={feature.name} className="flex items-center gap-3">
                                    <CheckIcon className="w-5 h-5 text-bolavision-green flex-shrink-0" />
                                    <span>{feature.name}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default SubscriptionPage;
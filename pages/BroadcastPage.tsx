import React from 'react';
import { Link } from 'react-router-dom';
import { CheckIcon } from '../components/icons/CheckIcon';
import { SparklesIcon } from '../components/icons/SparklesIcon';
import { BroadcastIcon } from '../components/icons/BroadcastIcon';

const featureList = {
    "Core Broadcasting": [
        { name: 'Complete Match Setup', free: true, pro: true, description: 'Configure teams, logos, formations, and full player rosters.' },
        { name: 'Classic Scoreboard', free: true, pro: true, description: 'A clean, default scoreboard to display score and match time.' },
        { name: 'Manual Event Logging', free: true, pro: true, description: 'Log key match events like goals, cards, shots, and more.' },
        { name: 'Substitutions & Match Control', free: true, pro: true, description: 'Manage subs, injury time, and match periods.' },
        { name: 'Live Camera Control', free: true, pro: true, description: 'Start, stop, and switch between any connected cameras.' },
        { name: 'Instant Replay', free: true, pro: true, description: 'Capture and show an instant replay of the last 15 seconds.' },
        { name: 'Full Match Recording (Local)', free: true, pro: true, description: 'Record the entire match and save it to your device.' },
    ],
    "Live Production & Commentary": [
        { name: 'AI-Generated Event Commentary', free: true, pro: true, description: 'AI generates commentary in English for every event you log.' },
        { name: 'Advanced Scoreboard Templates', free: false, pro: true, description: 'Choose from "Minimal" or "Broadcast" style templates.' },
        { name: 'AI Live Commentary', free: false, pro: true, description: 'AI watches your feed and provides continuous, real-time commentary.' },
        { name: 'Multi-Language & Style Commentary', free: false, pro: true, description: 'Commentary in Spanish, French, Swahili, and various styles.' },
    ],
    "AI Broadcast Enhancements": [
        { name: 'Live Win Probability', free: false, pro: true, description: 'Display a real-time graph of each team\'s chance of winning.' },
        { name: 'Dynamic Player Stats', free: false, pro: true, description: 'Automatically show pop-up graphics with player stats.' },
        { name: 'Interactive Polls', free: false, pro: true, description: 'Engage your audience with live polls for "Player of the Match".' },
        { name: 'AI Director (Auto-Cam)', free: false, pro: true, description: 'AI automatically switches camera angles to follow the action.' },
        { name: 'AI Referee (VAR)', free: false, pro: true, description: 'Trigger an AI-powered review of contentious plays.' },
        { name: 'AI Player Spotlight', free: false, pro: true, description: 'Instantly generate an on-screen graphic with AI analysis.' },
        { name: 'Live Tactical Suggestions', free: false, pro: true, description: 'Get real-time tactical advice overlaid on the video feed.' },
    ],
    "Post-Match & Monetization": [
        { name: 'Post-Match Overview', free: true, pro: true, description: 'Review final stats, key events, and match officials.' },
        { name: 'AI Social Media Content', free: true, pro: true, description: 'Generate engaging text and image posts for social media.' },
        { name: 'AI Highlight Reel', free: false, pro: true, description: 'The AI automatically creates a highlight reel of the best moments.' },
        { name: 'AI Full Match Summary', free: false, pro: true, description: 'Generate a complete, narrative-style match report written by the AI.' },
        { name: 'AI Player of the Match Selection', free: false, pro: true, description: 'Let the AI analyze performances and select the top player.' },
        { name: 'Player Heatmaps & Shot Charts', free: false, pro: true, description: 'Generate post-match heatmaps and shot visualizations.' },
        { name: 'Monetization Tools (PPV)', free: false, pro: true, description: 'Enable Pay-Per-View or Subscription models for your stream.' },
        { name: 'Cloud Sync', free: false, pro: true, description: 'Automatically and securely upload recorded matches to the cloud.' },
    ],
};

const FeatureCategory: React.FC<{ title: string; features: typeof featureList[keyof typeof featureList] }> = ({ title, features }) => (
    <div className="bg-black/20 rounded-lg">
        <h3 className="text-xl font-bold p-4 bg-black/30 rounded-t-lg">{title}</h3>
        <div className="divide-y divide-gray-800">
            {features.map(feature => (
                <div key={feature.name} className="p-4 grid grid-cols-5 gap-4 items-start">
                    <div className="col-span-3">
                        <p className="font-semibold text-white">{feature.name}</p>
                        <p className="text-sm text-gray-400">{feature.description}</p>
                    </div>
                    <div className="col-span-1 flex justify-center pt-1">
                        {feature.free ? <CheckIcon className="w-6 h-6 text-bolavision-green" /> : <span className="text-gray-600 font-bold text-xl">&ndash;</span>}
                    </div>
                    <div className="col-span-1 flex justify-center pt-1">
                        {feature.pro ? <SparklesIcon className="w-6 h-6 text-bolavision-gold" /> : <span className="text-gray-600 font-bold text-xl">&ndash;</span>}
                    </div>
                </div>
            ))}
        </div>
    </div>
);


const BroadcastPage: React.FC = () => {
    return (
        <div>
            <div className="relative text-center py-20 md:py-32 overflow-hidden bg-bolavision-grey">
                <div className="absolute inset-0 bg-gradient-to-t from-bolavision-black via-transparent to-bolavision-black opacity-50 z-10"></div>
                <div className="relative z-20 container mx-auto px-4">
                    <BroadcastIcon className="w-16 h-16 mx-auto text-bolavision-gold mb-4" />
                    <h1 className="text-5xl md:text-6xl font-black text-white uppercase tracking-tighter">Broadcast Like a Pro</h1>
                    <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
                        From grassroots to the grand stage, BolaVision gives you the tools to produce professional-quality live football broadcasts for any match.
                    </p>
                    <div className="mt-8 flex justify-center gap-4">
                        <Link to="/register" className="bg-white text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-gray-200 transition-colors duration-300 transform hover:scale-105">
                            Get Started for Free
                        </Link>
                        <Link to="/subscribe" className="bg-bolavision-gold text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-yellow-300 transition-colors duration-300 transform hover:scale-105">
                            Go Pro
                        </Link>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                 <div className="bg-bolavision-grey rounded-lg shadow-2xl p-6">
                    <div className="grid grid-cols-5 gap-4 text-center border-b border-gray-700 pb-4 mb-4 sticky top-20 bg-bolavision-grey z-10">
                        <h2 className="col-span-3 text-left text-2xl font-bold">Feature Breakdown</h2>
                        <h2 className="text-xl font-bold">Free</h2>
                        <h2 className="text-xl font-bold text-bolavision-gold">Pro</h2>
                    </div>
                    <div className="space-y-8">
                        {Object.entries(featureList).map(([title, features]) => (
                            <FeatureCategory key={title} title={title} features={features} />
                        ))}
                    </div>
                </div>
            </div>
            
             <div className="bg-bolavision-grey">
                 <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
                    <h2 className="text-4xl font-black text-white">Ready to Elevate Your Game?</h2>
                    <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
                        Join thousands of clubs and leagues using BolaVision to bring their matches to a global audience.
                    </p>
                     <div className="mt-8">
                         <Link to="/subscribe" className="bg-bolavision-gold text-black font-bold py-4 px-10 rounded-full text-xl hover:bg-yellow-300 transition-colors duration-300 transform hover:scale-105 inline-block">
                            Unlock Pro Features Today
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BroadcastPage;

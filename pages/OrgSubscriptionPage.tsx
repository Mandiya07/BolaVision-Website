import React from 'react';
import { Link } from 'react-router-dom';
import { CheckIcon } from '../components/icons/CheckIcon';
import { SparklesIcon } from '../components/icons/SparklesIcon';

const OrgSubscriptionPage: React.FC = () => {

    const proClubFeatures = [
        'Monetization & Affiliate Links',
        'Advanced Team & Player Analytics',
        'Enhanced Profile Customization Options',
        'Priority Support',
        'Remove BolaVision Branding on Streams',
        'Access to AI Broadcast Enhancements',
    ];
    
    return (
        <div className="bg-bolavision-black">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="max-w-3xl mx-auto">
                     <div className="bg-bolavision-grey border-2 border-bolavision-gold rounded-2xl p-8 flex flex-col relative overflow-hidden">
                        <div className="text-center">
                             <h1 className="text-5xl font-black tracking-tight text-white">Upgrade Your Club to Pro</h1>
                             <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Unlock powerful tools to grow your club's presence, engage fans, and create new revenue streams.</p>
                        </div>
                        
                        <div className="text-center my-8">
                             <p>
                                <span className="text-5xl font-black">$49.99</span>
                                <span className="text-lg text-gray-400">/month per club</span>
                            </p>
                        </div>

                        <Link to="/checkout" state={{ plan: 'pro-club' }} className="w-full text-center bg-bolavision-gold text-black font-bold py-4 px-4 rounded-lg hover:bg-yellow-300 transition-colors duration-300 text-xl">
                            Upgrade to Pro Club
                        </Link>

                        <div className="mt-10">
                            <h3 className="text-xl font-bold text-center mb-6">The Pro Club Pass Includes:</h3>
                            <ul className="space-y-4 text-md grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                                {proClubFeatures.map(feature => (
                                    <li key={feature} className="flex items-start gap-3">
                                        <SparklesIcon className="w-5 h-5 text-bolavision-gold flex-shrink-0 mt-1" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                         <div className="text-center mt-8">
                            <Link to="/dashboard" className="text-sm text-gray-400 hover:text-bolavision-gold hover:underline">
                                Back to Dashboard
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrgSubscriptionPage;

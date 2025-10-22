import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { CreditCardIcon } from '../components/icons/CreditCardIcon';
import { SparklesIcon } from '../components/icons/SparklesIcon';

const ManageSubscriptionPage: React.FC = () => {
    const { user } = useAuth();
    const subscription = user?.subscriptionTier;

    const planDetails = {
        none: { name: 'Basic Access', price: 'Free', description: 'You are currently on the free plan.' },
        fan: { name: 'Fan Pass', price: '$4.99/month', description: 'Your Fan Pass is active.' },
        pro: { name: 'Pro Pass', price: '$14.99/month', description: 'Your Pro Pass is active.' },
    };

    const currentPlan = planDetails[subscription || 'none'];
    
    return (
        <div>
            <h1 className="text-4xl font-black tracking-tight mb-2">Manage Subscription</h1>
            <p className="text-gray-400 mb-8">View your current plan and explore other options.</p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Current Plan */}
                <div className="lg:col-span-2 bg-bolavision-grey p-8 rounded-lg shadow-xl">
                    <h2 className="text-2xl font-bold text-bolavision-gold mb-4">Your Current Plan</h2>
                    <div className="bg-black p-6 rounded-lg border border-gray-700">
                        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                            <div>
                                <h3 className="text-3xl font-bold">{currentPlan.name}</h3>
                                <p className="text-gray-400">{currentPlan.description}</p>
                            </div>
                            <div className="text-2xl font-black text-bolavision-gold sm:text-right">
                                {currentPlan.price}
                            </div>
                        </div>
                        <div className="mt-6 border-t border-gray-700 pt-4 text-sm text-gray-500">
                             <p>Next billing date: August 25, 2024</p>
                             <p>This is a mock interface. To change your plan, please re-select from the subscription page.</p>
                        </div>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-4">
                        <button className="text-sm font-semibold text-gray-400 hover:text-white">Cancel Subscription</button>
                    </div>
                </div>

                {/* Upgrade Option */}
                <div className="lg:col-span-1">
                    {subscription !== 'pro' && (
                        <div className="bg-bolavision-grey p-8 rounded-lg border-2 border-bolavision-gold shadow-lg">
                             <h2 className="text-2xl font-bold text-bolavision-gold mb-4 flex items-center gap-2">
                                <SparklesIcon className="w-6 h-6"/>
                                Go Pro
                            </h2>
                            <p className="text-gray-300 mb-6">Unlock exclusive features like advanced analytics and AI-powered reports.</p>
                            <Link to="/subscribe" className="w-full text-center block bg-bolavision-gold text-black font-bold py-3 rounded-lg hover:bg-yellow-300">
                                View Upgrade Options
                            </Link>
                        </div>
                    )}
                     {subscription === 'pro' && (
                        <div className="bg-bolavision-grey p-8 rounded-lg">
                             <h2 className="text-2xl font-bold text-bolavision-gold mb-4">You have the best!</h2>
                             <p className="text-gray-300">You're on the Pro Pass and have access to all of BolaVision's features.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ManageSubscriptionPage;

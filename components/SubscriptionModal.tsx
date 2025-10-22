import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CloseIcon } from './icons/CloseIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { CheckIcon } from './icons/CheckIcon';
import { useAuth } from '../contexts/AuthContext';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SubscriptionModal: React.FC<SubscriptionModalProps> = ({ isOpen, onClose }) => {
    const navigate = useNavigate();
    const { user } = useAuth();
    
    if (!isOpen) return null;

    const handleChoosePlan = (plan: 'fan' | 'pro') => {
        if (user) {
            navigate('/checkout', { state: { plan } });
        } else {
            navigate('/subscribe');
        }
        onClose();
    };


    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4" onClick={onClose}>
            <div className="relative w-full max-w-lg bg-bolavision-grey rounded-lg shadow-xl p-8" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white">
                    <CloseIcon className="w-6 h-6" />
                </button>
                <div className="text-center">
                    <SparklesIcon className="w-12 h-12 text-bolavision-gold mx-auto mb-4" />
                    <h2 className="text-3xl font-bold text-white mb-2">Upgrade to Watch Live!</h2>
                    <p className="text-gray-400 mb-6">Join BolaVision Pro to stream this match live and unlock more exclusive features.</p>
                </div>

                <div className="space-y-4">
                    <div className="bg-black/50 p-4 rounded-lg text-left">
                        <h3 className="font-bold text-lg">Fan Pass - $4.99/mo</h3>
                        <ul className="text-sm mt-2 space-y-2 text-gray-300">
                            <li className="flex items-center gap-2"><CheckIcon className="w-4 h-4 text-bolavision-green"/> HD Live Match Streaming</li>
                            <li className="flex items-center gap-2"><CheckIcon className="w-4 h-4 text-bolavision-green"/> Ad-Free Experience</li>
                        </ul>
                         <button onClick={() => handleChoosePlan('fan')} className="mt-4 w-full bg-white text-black font-bold py-2 rounded-lg hover:bg-gray-200">
                            Get Fan Pass
                        </button>
                    </div>
                     <div className="bg-black/50 p-4 rounded-lg text-left border border-bolavision-gold">
                        <h3 className="font-bold text-lg text-bolavision-gold">Pro Pass - $14.99/mo</h3>
                        <ul className="text-sm mt-2 space-y-2 text-gray-300">
                            <li className="flex items-center gap-2"><CheckIcon className="w-4 h-4 text-bolavision-gold"/> Everything in Fan Pass, plus:</li>
                            <li className="flex items-center gap-2"><CheckIcon className="w-4 h-4 text-bolavision-gold"/> On-Demand Full Match Replays</li>
                             <li className="flex items-center gap-2"><CheckIcon className="w-4 h-4 text-bolavision-gold"/> AI Pundit Analysis & Reports</li>
                        </ul>
                        <button onClick={() => handleChoosePlan('pro')} className="mt-4 w-full bg-bolavision-gold text-black font-bold py-2 rounded-lg hover:bg-yellow-300">
                            Get Pro Pass
                        </button>
                    </div>
                </div>

                <div className="text-center mt-6">
                    <Link to="/subscribe" onClick={onClose} className="text-sm text-gray-400 hover:text-bolavision-gold hover:underline">
                        See all features
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default SubscriptionModal;

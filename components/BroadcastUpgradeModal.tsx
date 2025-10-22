import React from 'react';
import { Link } from 'react-router-dom';
import { CloseIcon } from './icons/CloseIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface BroadcastUpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BroadcastUpgradeModal: React.FC<BroadcastUpgradeModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4" onClick={onClose}>
            <div className="relative w-full max-w-lg bg-bolavision-grey rounded-lg shadow-xl p-8" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white">
                    <CloseIcon className="w-6 h-6" />
                </button>
                <div className="text-center">
                    <SparklesIcon className="w-12 h-12 text-bolavision-gold mx-auto mb-4" />
                    <h2 className="text-3xl font-bold text-white mb-2">Main Broadcast is a Pro Feature</h2>
                    <p className="text-gray-400 mb-6">
                        Claiming the Main Broadcast requires a Pro Pass. Upgrade now to start your stream and unlock all exclusive features.
                    </p>
                </div>

                <Link to="/subscribe" onClick={onClose} className="block w-full text-center bg-bolavision-gold text-black font-bold py-3 px-4 rounded-lg hover:bg-yellow-300 transition-colors duration-300">
                    Upgrade to Pro
                </Link>

                <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                        <div className="w-full border-t border-gray-600" />
                    </div>
                    <div className="relative flex justify-center">
                        <span className="bg-bolavision-grey px-3 text-sm text-gray-400">OR</span>
                    </div>
                </div>

                <div>
                    <h3 className="text-lg font-semibold text-center">Join with a Fan Cam (Free)</h3>
                    <p className="text-sm text-gray-400 text-center mt-2">
                        Once a Pro user has claimed the Main Broadcast for this match, the "Add Fan Cam" option will appear. This allows any user to stream their unique perspective of the game for free.
                    </p>
                </div>

                <button onClick={onClose} className="mt-6 w-full bg-gray-700 text-white font-bold py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors duration-300">
                    Got It
                </button>
            </div>
        </div>
    );
};

export default BroadcastUpgradeModal;

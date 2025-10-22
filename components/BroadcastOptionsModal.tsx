import React from 'react';
import { CloseIcon } from './icons/CloseIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { BroadcastIcon } from './icons/BroadcastIcon';
import { UsersIcon } from './icons/UsersIcon';

interface BroadcastOptionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectMain: () => void;
  onSelectFan: () => void;
}

const BroadcastOptionsModal: React.FC<BroadcastOptionsModalProps> = ({ isOpen, onClose, onSelectMain, onSelectFan }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div className="relative w-full max-w-md bg-bolavision-grey rounded-lg shadow-xl p-8" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white">
          <CloseIcon className="w-6 h-6" />
        </button>
        <div className="text-center">
          <BroadcastIcon className="w-12 h-12 text-bolavision-gold mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-2">Choose Broadcast Type</h2>
          <p className="text-gray-400 mb-6">Select how you want to stream this match.</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={onSelectMain}
            className="w-full text-left bg-black/50 p-4 rounded-lg border border-bolavision-gold hover:bg-black transition-colors"
          >
            <h3 className="font-bold text-lg text-bolavision-gold flex items-center gap-2">
              <SparklesIcon className="w-5 h-5" />
              Start Main Broadcast (Pro Feature)
            </h3>
            <p className="text-sm text-gray-300 mt-1">Be the official stream for this match. Requires a Pro Pass.</p>
          </button>
          <button
            onClick={onSelectFan}
            className="w-full text-left bg-black/50 p-4 rounded-lg border border-gray-700 hover:bg-black transition-colors"
          >
            <h3 className="font-bold text-lg flex items-center gap-2">
                <UsersIcon className="w-5 h-5" />
                Add Fan Cam (Free)
            </h3>
            <p className="text-sm text-gray-300 mt-1">Stream your unique perspective of the game. Available to all users.</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BroadcastOptionsModal;

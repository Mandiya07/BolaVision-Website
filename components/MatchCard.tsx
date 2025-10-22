import React, { useState } from 'react';
// Fix: Corrected import paths for types and constants.
import { Match, DeepLinkMatchData } from '../types';
import { LiveIcon } from './icons/LiveIcon';
import { LEAGUES, ACTIVE_MAIN_BROADCASTS } from '../constants';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { BroadcastIcon } from './icons/BroadcastIcon';
import BroadcastUpgradeModal from './BroadcastUpgradeModal';
import BroadcastOptionsModal from './BroadcastOptionsModal';

interface MatchCardProps {
  match: Match;
}

const MatchCard: React.FC<MatchCardProps> = ({ match }) => {
  const leagueName = LEAGUES.find(l => l.id === match.leagueId)?.name || 'League';
  const { user } = useAuth();
  const navigate = useNavigate();
  // This state is needed to force re-render when a button is clicked that mutates a constant.
  const [, setForceRender] = useState(0);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [isOptionsModalOpen, setIsOptionsModalOpen] = useState(false);

  const isMainBroadcastTaken = ACTIVE_MAIN_BROADCASTS.has(match.id);

  const createDeepLink = (broadcastType: 'main' | 'fan') => {
    const matchData: DeepLinkMatchData = {
        id: match.id,
        homeTeam: { name: match.homeTeam.name, logoUrl: match.homeTeam.logoUrl },
        awayTeam: { name: match.awayTeam.name, logoUrl: match.awayTeam.logoUrl },
        leagueName,
        date: match.date,
        time: match.time,
        broadcastType,
    };
    const encodedData = btoa(JSON.stringify(matchData));
    return `/live/connect?matchData=${encodedData}`;
  };
  
  const goLive = () => {
      ACTIVE_MAIN_BROADCASTS.add(match.id);
      setForceRender(v => v + 1);
  };
  
  const handleSelectMain = () => {
    setIsOptionsModalOpen(false);
    if (user?.subscriptionTier !== 'pro') {
      setIsUpgradeModalOpen(true);
    } else {
      goLive();
      navigate(createDeepLink('main'));
    }
  };

  const handleSelectFan = () => {
    setIsOptionsModalOpen(false);
    navigate(createDeepLink('fan'));
  };
  
  const renderBroadcastButtons = () => {
    if (!user || match.status !== 'UPCOMING') return null;

    if (isMainBroadcastTaken) {
        return (
            <Link
                to={createDeepLink('fan')}
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1 bg-blue-600 text-white font-bold text-xs px-2 py-1 rounded-md hover:bg-blue-500 transition-colors"
                title="Add Fan Cam"
            >
                <BroadcastIcon className="w-3 h-3" />
                <span>Add Fan Cam</span>
            </Link>
        );
    }
    
    // For ALL users on an UPCOMING match that isn't taken, show the "Go Live" button.
    // This simplifies the logic and removes the confusing, special case for club admins.
    return (
        <button
            onClick={(e) => { e.stopPropagation(); e.preventDefault(); setIsOptionsModalOpen(true); }}
            className="flex items-center gap-1 bg-bolavision-green text-black font-bold text-xs px-2 py-1 rounded-md hover:bg-green-400 transition-colors"
            title="Go Live with BolaVision"
        >
            <BroadcastIcon className="w-3 h-3" />
            <span>Go Live</span>
        </button>
    );
  };


  return (
    <>
      <Link to={`/matches/${match.id}`} className="block transition-transform hover:scale-105 duration-300 h-full">
        <div className="bg-bolavision-grey rounded-lg p-4 shadow-lg h-full flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-gray-400">{leagueName}</span>
              {match.status === 'LIVE' && (
                <div className="flex items-center space-x-1 bg-red-600 px-2 py-0.5 rounded-full text-xs font-bold">
                  <LiveIcon className="h-3 w-3" />
                  <span>LIVE</span>
                </div>
              )}
              {match.status === 'UPCOMING' && (
                <span className="bg-blue-600 px-2 py-0.5 rounded-full text-xs font-bold">{match.status}</span>
              )}
              {match.status === 'FINISHED' && (
                <span className="bg-gray-600 px-2 py-0.5 rounded-full text-xs font-bold">FT</span>
              )}
            </div>
            <div className="flex items-center justify-between my-4">
              <div className="flex flex-col items-center w-1/3 text-center">
                <img src={match.homeTeam.logoUrl} alt={match.homeTeam.name} className="h-10 w-10 md:h-12 md:w-12 mb-1" onError={(e) => (e.currentTarget.src = 'https://picsum.photos/seed/teamlogo/48')} />
                <span className="font-semibold text-sm md:text-base">{match.homeTeam.name}</span>
              </div>
              <div className="text-2xl md:text-3xl font-bold">
                {match.status === 'UPCOMING' ? (
                  <span className="text-lg text-gray-400">{match.time}</span>
                ) : (
                  <span>{match.homeScore} - {match.awayScore}</span>
                )}
              </div>
              <div className="flex flex-col items-center w-1/3 text-center">
                <img src={match.awayTeam.logoUrl} alt={match.awayTeam.name} className="h-10 w-10 md:h-12 md:w-12 mb-1" onError={(e) => (e.currentTarget.src = 'https://picsum.photos/seed/teamlogo2/48')} />
                <span className="font-semibold text-sm md:text-base">{match.awayTeam.name}</span>
              </div>
            </div>
          </div>
          <div className="flex justify-between items-center text-xs text-gray-400 mt-auto pt-2 border-t border-gray-800/50">
              <span>{new Date(match.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
               {renderBroadcastButtons()}
          </div>
        </div>
      </Link>
      <BroadcastUpgradeModal isOpen={isUpgradeModalOpen} onClose={() => setIsUpgradeModalOpen(false)} />
       <BroadcastOptionsModal
        isOpen={isOptionsModalOpen}
        onClose={() => setIsOptionsModalOpen(false)}
        onSelectMain={handleSelectMain}
        onSelectFan={handleSelectFan}
      />
    </>
  );
};

export default React.memo(MatchCard);
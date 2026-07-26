import React from 'react';
import { MapPin, Clock, Wallet, Shield, User, Car } from 'lucide-react';
import { UserRole } from '../../types';

interface MobileBottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  hasActiveRide: boolean;
  role: UserRole;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  setActiveTab,
  hasActiveRide,
  role,
}) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-[#0A0B0D]/95 backdrop-blur-2xl px-2 py-2">
      <div className="flex items-center justify-around">
        <button
          onClick={() => setActiveTab('book')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition ${
            activeTab === 'book' || activeTab === 'landing'
              ? 'text-blue-400 font-bold'
              : 'text-white/40 hover:text-white/80'
          }`}
        >
          <MapPin className="w-5 h-5" />
          <span className="text-[10px]">Ride</span>
        </button>

        {hasActiveRide && (
          <button
            onClick={() => setActiveTab('track')}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl relative transition ${
              activeTab === 'track'
                ? 'text-blue-400 font-bold'
                : 'text-blue-400/80 hover:text-blue-300'
            }`}
          >
            <div className="relative flex">
              <span className="animate-ping absolute -top-1 -right-1 h-2 w-2 rounded-full bg-blue-400 opacity-75"></span>
              <Car className="w-5 h-5 text-blue-400" />
            </div>
            <span className="text-[10px] text-blue-400">Live Ride</span>
          </button>
        )}

        <button
          onClick={() => setActiveTab('history')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition ${
            activeTab === 'history'
              ? 'text-blue-400 font-bold'
              : 'text-white/40 hover:text-white/80'
          }`}
        >
          <Clock className="w-5 h-5" />
          <span className="text-[10px]">Trips</span>
        </button>

        <button
          onClick={() => setActiveTab('wallet')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition ${
            activeTab === 'wallet'
              ? 'text-blue-400 font-bold'
              : 'text-white/40 hover:text-white/80'
          }`}
        >
          <Wallet className="w-5 h-5" />
          <span className="text-[10px]">Wallet</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition ${
            activeTab === 'profile'
              ? 'text-blue-400 font-bold'
              : 'text-white/40 hover:text-white/80'
          }`}
        >
          <User className="w-5 h-5" />
          <span className="text-[10px]">Profile</span>
        </button>
      </div>
    </div>
  );
};

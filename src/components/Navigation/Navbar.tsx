import React from 'react';
import { UserRole } from '../../types';
import { Shield, Wallet, Car, User, Clock, MapPin, Zap } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  role: UserRole;
  setRole: (role: UserRole) => void;
  walletBalance: number;
  onOpenSafetyModal: () => void;
  onOpenAuthModal: () => void;
  userEmail?: string;
  hasActiveRide?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  role,
  setRole,
  walletBalance,
  onOpenSafetyModal,
  onOpenAuthModal,
  userEmail,
  hasActiveRide,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0A0B0D]/90 backdrop-blur-2xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => setActiveTab('landing')}
            className="group flex items-center gap-3 text-left focus:outline-hidden"
          >
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)] group-hover:scale-105 transition-transform">
              <div className="w-4 h-4 bg-white rounded-sm rotate-45"></div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-bold tracking-tighter text-white">
                VELOCITY<span className="text-blue-500 font-normal ml-0.5">DRIVE</span>
              </span>
              <span className="hidden sm:inline-block ml-1 rounded-full bg-blue-500/20 px-2 py-0.5 text-[10px] font-bold text-blue-400 uppercase tracking-widest border border-blue-500/30">
                LUXE
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => setActiveTab('book')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                activeTab === 'book'
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/50 shadow-sm'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              Book Ride
            </button>

            {hasActiveRide && (
              <button
                onClick={() => setActiveTab('track')}
                className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                  activeTab === 'track'
                    ? 'bg-blue-600/25 text-blue-300 border border-blue-500/60 shadow-[0_0_15px_rgba(59,130,246,0.4)]'
                    : 'text-blue-400 bg-blue-600/15 hover:bg-blue-600/25'
                }`}
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                Live Ride
              </button>
            )}

            <button
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                activeTab === 'history'
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/50 shadow-sm'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              History
            </button>

            <button
              onClick={() => setActiveTab('wallet')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                activeTab === 'wallet'
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/50 shadow-sm'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Wallet className="w-3.5 h-3.5" />
              Wallet
            </button>

            <button
              onClick={() => setActiveTab('driver')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                activeTab === 'driver' || role === 'driver'
                  ? 'bg-blue-600/25 text-blue-300 border border-blue-500/50'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Car className="w-3.5 h-3.5" />
              Chauffeur Mode
            </button>
          </nav>
        </div>

        {/* Right Action Toolbar */}
        <div className="flex items-center gap-3">
          {/* Safety Shield Button */}
          <button
            onClick={onOpenSafetyModal}
            className="flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400 hover:bg-emerald-500/20 transition active:scale-95"
            title="Safety Center & Emergency Contacts"
          >
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">Safety</span>
          </button>

          {/* Quick Wallet Balance */}
          <button
            onClick={() => setActiveTab('wallet')}
            className="hidden sm:flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/90 hover:border-white/20 transition"
          >
            <Wallet className="w-3.5 h-3.5 text-blue-400" />
            <span>${walletBalance.toFixed(2)}</span>
          </button>

          {/* Role Toggle Switch */}
          <div className="hidden lg:flex items-center rounded-xl border border-white/10 bg-white/5 p-1">
            <button
              onClick={() => {
                setRole('rider');
                if (activeTab === 'driver') setActiveTab('book');
              }}
              className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition ${
                role === 'rider'
                  ? 'bg-blue-600 text-white shadow-[0_0_10px_rgba(59,130,246,0.5)]'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              RIDER
            </button>
            <button
              onClick={() => {
                setRole('driver');
                setActiveTab('driver');
              }}
              className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition ${
                role === 'driver'
                  ? 'bg-blue-600 text-white shadow-[0_0_10px_rgba(59,130,246,0.5)]'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              DRIVER
            </button>
          </div>

          {/* Profile / Auth Button */}
          <button
            onClick={onOpenAuthModal}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white hover:border-blue-500/50 transition active:scale-95"
          >
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600/30 text-blue-400 font-bold text-[10px] border border-blue-500/40">
              {userEmail ? userEmail.charAt(0).toUpperCase() : <User className="w-3.5 h-3.5" />}
            </div>
            <span className="hidden sm:inline text-xs truncate max-w-[100px]">
              {userEmail ? userEmail.split('@')[0] : 'Account'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

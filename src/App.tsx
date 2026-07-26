/**
 * Velocity Ride-Share - Premium Executive Ride Platform
 */

import React, { useState } from 'react';
import { UserRole, Ride, LocationPoint } from './types';
import { Navbar } from './components/Navigation/Navbar';
import { MobileBottomNav } from './components/Navigation/MobileBottomNav';
import { LandingPage } from './components/Features/LandingPage';
import { BookingFlow } from './components/Features/BookingFlow';
import { LiveTracking } from './components/Features/LiveTracking';
import { DriverDashboard } from './components/Features/DriverDashboard';
import { RideHistory } from './components/Features/RideHistory';
import { WalletView } from './components/Features/WalletView';
import { ProfileSafetyView } from './components/Features/ProfileSafetyView';
import { AuthModal } from './components/Features/AuthModal';
import { ChatModal } from './components/Modals/ChatModal';
import { SafetyModal } from './components/Modals/SafetyModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [role, setRole] = useState<UserRole>('rider');

  const [walletBalance, setWalletBalance] = useState<number>(145.5);
  const [userEmail, setUserEmail] = useState<string>('alex.mercer@velocity.app');

  const [activeRide, setActiveRide] = useState<Ride | null>(null);

  // Initial booking prefill locations
  const [bookingPickup, setBookingPickup] = useState<LocationPoint | null>(null);
  const [bookingDropoff, setBookingDropoff] = useState<LocationPoint | null>(null);

  // Modals state
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isSafetyOpen, setIsSafetyOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const handleStartBooking = (pickup?: LocationPoint, dropoff?: LocationPoint) => {
    if (pickup) setBookingPickup(pickup);
    if (dropoff) setBookingDropoff(dropoff);
    setActiveTab('book');
  };

  const handleConfirmRide = (ride: Ride) => {
    setActiveRide(ride);
    // Deduct fare from wallet if using wallet payment
    if (ride.paymentMethod.includes('Wallet')) {
      setWalletBalance((prev) => Math.max(0, prev - ride.fareBreakdown.total));
    }
    setActiveTab('track');
  };

  const handleRideCompleted = () => {
    setActiveRide(null);
    setActiveTab('history');
  };

  const handleCancelRide = () => {
    setActiveRide(null);
    setActiveTab('book');
  };

  const handleTopUpWallet = (amount: number) => {
    setWalletBalance((prev) => prev + amount);
  };

  const handleRebookRide = (oldRide: Ride) => {
    setBookingPickup(oldRide.pickup);
    setBookingDropoff(oldRide.dropoff);
    setActiveTab('book');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-amber-500 selection:text-zinc-950 pb-16 md:pb-0">
      {/* Top Glassmorphism Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        role={role}
        setRole={setRole}
        walletBalance={walletBalance}
        onOpenSafetyModal={() => setIsSafetyOpen(true)}
        onOpenAuthModal={() => setIsAuthOpen(true)}
        userEmail={userEmail}
        hasActiveRide={Boolean(activeRide)}
      />

      {/* Main Feature View Container */}
      <main className="w-full">
        {role === 'driver' || activeTab === 'driver' ? (
          <DriverDashboard />
        ) : (
          <>
            {activeTab === 'landing' && (
              <LandingPage onStartBooking={handleStartBooking} />
            )}

            {activeTab === 'book' && (
              <BookingFlow
                initialPickup={bookingPickup}
                initialDropoff={bookingDropoff}
                walletBalance={walletBalance}
                onConfirmRide={handleConfirmRide}
                onBackToLanding={() => setActiveTab('landing')}
              />
            )}

            {activeTab === 'track' && activeRide && (
              <LiveTracking
                ride={activeRide}
                onRideCompleted={handleRideCompleted}
                onOpenChatModal={() => setIsChatOpen(true)}
                onOpenSafetyModal={() => setIsSafetyOpen(true)}
                onCancelRide={handleCancelRide}
              />
            )}

            {activeTab === 'history' && (
              <RideHistory onRebookRide={handleRebookRide} />
            )}

            {activeTab === 'wallet' && (
              <WalletView balance={walletBalance} onTopUp={handleTopUpWallet} />
            )}

            {activeTab === 'profile' && <ProfileSafetyView />}
          </>
        )}
      </main>

      {/* Native-feeling Mobile Bottom Bar */}
      <MobileBottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        hasActiveRide={Boolean(activeRide)}
        role={role}
      />

      {/* Interactive Global Modals */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(email) => setUserEmail(email)}
      />

      <SafetyModal
        isOpen={isSafetyOpen}
        onClose={() => setIsSafetyOpen(false)}
      />

      <ChatModal
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        driver={activeRide?.driver}
      />
    </div>
  );
}

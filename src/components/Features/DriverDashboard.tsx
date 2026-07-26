import React, { useState, useEffect } from 'react';
import { Driver, Ride } from '../../types';
import { MOCK_DRIVERS, POPULAR_LOCATIONS, RIDE_TIERS } from '../../data/mockData';
import { MapContainer } from '../Map/MapContainer';
import { Power, DollarSign, Clock, ShieldCheck, CheckCircle2, Navigation, MapPin, X, ArrowUpRight, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DriverDashboardProps {
  driver?: Driver;
}

export const DriverDashboard: React.FC<DriverDashboardProps> = ({
  driver = MOCK_DRIVERS[0],
}) => {
  const [isOnline, setIsOnline] = useState(true);
  const [showSurge, setShowSurge] = useState(true);
  const [earningsToday, setEarningsToday] = useState(284.5);
  const [tripsCompletedToday, setTripsCompletedToday] = useState(7);

  // Incoming Dispatch Request simulation
  const [incomingRequest, setIncomingRequest] = useState<Ride | null>(null);
  const [countdown, setCountdown] = useState(15);
  const [acceptedRide, setAcceptedRide] = useState<Ride | null>(null);
  const [driverStep, setDriverStep] = useState<'heading_to_pickup' | 'arrived' | 'in_trip' | 'completed'>('heading_to_pickup');

  // Trigger simulated incoming ride request every 12 seconds if online and idle
  useEffect(() => {
    if (!isOnline || acceptedRide || incomingRequest) return;

    const timer = setTimeout(() => {
      const mockReq: Ride = {
        id: `dispatch-${Math.floor(1000 + Math.random() * 9000)}`,
        riderId: 'usr-901',
        riderName: 'Victoria Chen',
        riderPhone: '+1 (415) 882-0192',
        pickup: POPULAR_LOCATIONS[3], // Ferry Building
        dropoff: POPULAR_LOCATIONS[2], // Ritz Carlton
        tier: RIDE_TIERS[1],
        status: 'searching',
        fareBreakdown: {
          baseFare: 14.0,
          distanceKm: 4.8,
          distanceFare: 15.36,
          durationMins: 14,
          durationFare: 11.9,
          surgeMultiplier: 1.8,
          discount: 0,
          tip: 0,
          total: 74.26,
        },
        paymentMethod: 'Velocity Black Corporate',
        pinCode: '4821',
        createdAt: new Date().toISOString(),
      };

      setIncomingRequest(mockReq);
      setCountdown(15);
    }, 5000);

    return () => clearTimeout(timer);
  }, [isOnline, acceptedRide, incomingRequest]);

  // Request countdown timer
  useEffect(() => {
    if (!incomingRequest) return;

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setIncomingRequest(null);
          clearInterval(interval);
          return 15;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [incomingRequest]);

  const handleAcceptRide = () => {
    if (!incomingRequest) return;
    setAcceptedRide(incomingRequest);
    setIncomingRequest(null);
    setDriverStep('heading_to_pickup');
  };

  const handleDeclineRide = () => {
    setIncomingRequest(null);
  };

  const handleNextDriverStep = () => {
    if (driverStep === 'heading_to_pickup') {
      setDriverStep('arrived');
    } else if (driverStep === 'arrived') {
      setDriverStep('in_trip');
    } else if (driverStep === 'in_trip') {
      setDriverStep('completed');
      if (acceptedRide) {
        setEarningsToday((prev) => prev + acceptedRide.fareBreakdown.total);
        setTripsCompletedToday((prev) => prev + 1);
      }
      setTimeout(() => {
        setAcceptedRide(null);
        setDriverStep('heading_to_pickup');
      }, 2000);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] bg-[#0A0B0D] text-white flex flex-col md:flex-row overflow-hidden font-sans">
      {/* Map View */}
      <div className="w-full h-[360px] md:h-[calc(100vh-4rem)] md:w-3/5 relative">
        <MapContainer
          pickup={acceptedRide ? acceptedRide.pickup : POPULAR_LOCATIONS[1]}
          dropoff={acceptedRide ? acceptedRide.dropoff : POPULAR_LOCATIONS[0]}
          driver={driver}
          showSurgeHeatmap={showSurge}
        />

        {/* Top Floating Controls */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
          <button
            onClick={() => setIsOnline(!isOnline)}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold shadow-2xl transition active:scale-95 border ${
              isOnline
                ? 'bg-blue-600 text-white border-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.5)]'
                : 'bg-[#14161B] text-white/50 border-white/10'
            }`}
          >
            <Power className="w-4 h-4" />
            <span>{isOnline ? 'CHAUFFEUR ONLINE' : 'GO ONLINE'}</span>
          </button>

          <button
            onClick={() => setShowSurge(!showSurge)}
            className={`flex items-center gap-1.5 rounded-2xl border px-3 py-2.5 text-xs font-bold transition ${
              showSurge
                ? 'border-rose-500/50 bg-rose-500/20 text-rose-300'
                : 'border-white/10 bg-[#14161B]/90 text-white/60'
            }`}
          >
            <Flame className="w-4 h-4 text-rose-400" />
            <span className="hidden sm:inline">Surge Map</span>
          </button>
        </div>
      </div>

      {/* Driver Console Panel */}
      <div className="w-full md:w-2/5 border-t md:border-t-0 md:border-l border-white/10 bg-[#0A0B0D]/95 backdrop-blur-2xl p-4 sm:p-6 overflow-y-auto max-h-[calc(100vh-4rem)] space-y-6">
        {/* Earnings Stats Cards Grid */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Chauffeur Dashboard</h2>
            <span className="text-xs text-blue-400 font-semibold">{driver.vehicle.model}</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="text-xs text-white/50 font-medium">Today's Net Earnings</div>
              <div className="text-2xl font-bold font-mono text-emerald-400 mt-1">
                ${earningsToday.toFixed(2)}
              </div>
              <div className="text-[10px] text-white/40 mt-1">+18.4% vs yesterday</div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="text-xs text-white/50 font-medium">Completed Trips</div>
              <div className="text-2xl font-bold font-mono text-blue-400 mt-1">
                {tripsCompletedToday} Rides
              </div>
              <div className="text-[10px] text-white/40 mt-1">99% Acceptance Rate</div>
            </div>
          </div>
        </div>

        {/* Active Accepted Trip Mode */}
        {acceptedRide ? (
          <div className="rounded-3xl border border-blue-500/40 bg-white/5 p-5 space-y-4 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-3 w-3 rounded-full bg-blue-400 animate-ping"></span>
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
                  {driverStep === 'heading_to_pickup' && 'Heading to Rider Pickup'}
                  {driverStep === 'arrived' && 'Arrived at Pickup - Waiting for Rider'}
                  {driverStep === 'in_trip' && 'Trip in Progress'}
                  {driverStep === 'completed' && 'Trip Completed!'}
                </span>
              </div>
              <span className="font-bold text-white text-base font-mono">
                ${acceptedRide.fareBreakdown.total.toFixed(2)}
              </span>
            </div>

            <div className="rounded-2xl bg-black/40 p-4 space-y-3 border border-white/10">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-sm text-white">{acceptedRide.riderName}</div>
                  <div className="text-xs text-blue-400">{acceptedRide.tier.name}</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-white/40">Rider PIN</div>
                  <div className="font-bold text-blue-400 font-mono text-sm">{acceptedRide.pinCode}</div>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-white/10 text-xs">
                <div className="flex items-start gap-2 text-white/80">
                  <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>{acceptedRide.pickup.name}</span>
                </div>
                <div className="flex items-start gap-2 text-white/80">
                  <Navigation className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <span>{acceptedRide.dropoff.name}</span>
                </div>
              </div>
            </div>

            {/* Navigation Action Control Button */}
            <button
              onClick={handleNextDriverStep}
              className="w-full flex items-center justify-center gap-2 rounded-2xl bg-blue-600 hover:bg-blue-500 py-3.5 font-bold text-white shadow-[0_10px_20px_rgba(37,99,235,0.35)] active:scale-[0.99] transition"
            >
              {driverStep === 'heading_to_pickup' && 'Notify Rider: Arrived at Pickup'}
              {driverStep === 'arrived' && 'Confirm PIN & Start Trip'}
              {driverStep === 'in_trip' && 'Complete Trip & Collect Fare'}
              {driverStep === 'completed' && 'Trip Saved! Returning to Dispatch...'}
            </button>
          </div>
        ) : (
          /* Idle Status Banner */
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 space-y-3 text-center">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
              <Navigation className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">
              {isOnline ? 'Searching for High-Tier Dispatches' : 'Chauffeur Mode Offline'}
            </h3>
            <p className="text-xs text-white/60 max-w-xs mx-auto">
              {isOnline
                ? 'Positioned near San Francisco Financial District. Expecting high surge requests shortly.'
                : 'Toggle online above to start receiving executive ride dispatches.'}
            </p>
          </div>
        )}

        {/* Incoming Dispatch Overlay Modal */}
        <AnimatePresence>
          {incomingRequest && !acceptedRide && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="rounded-3xl border-2 border-blue-500 bg-[#14161B] p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-blue-600/30 px-3 py-1 text-xs font-bold text-blue-300 border border-blue-500/40">
                  ⚡ 1.8x SURGE DISPATCH
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 font-bold font-mono text-white text-sm shadow-[0_0_15px_rgba(59,130,246,0.6)]">
                  {countdown}s
                </span>
              </div>

              <div>
                <div className="text-xs text-white/50">Guaranteed Fare</div>
                <div className="text-3xl font-bold font-mono text-emerald-400">
                  ${incomingRequest.fareBreakdown.total.toFixed(2)}
                </div>
              </div>

              <div className="space-y-2 rounded-2xl bg-white/5 p-3.5 border border-white/10 text-xs">
                <div className="flex items-center justify-between text-white/90">
                  <span>Passenger: <strong>{incomingRequest.riderName}</strong></span>
                  <span className="text-blue-400 font-bold">{incomingRequest.tier.name}</span>
                </div>
                <div className="flex items-start gap-2 text-white/80 pt-1 border-t border-white/10">
                  <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>{incomingRequest.pickup.name}</span>
                </div>
                <div className="flex items-start gap-2 text-white/80">
                  <Navigation className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <span>{incomingRequest.dropoff.name}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleDeclineRide}
                  className="rounded-2xl border border-white/10 bg-white/5 py-3 text-xs font-bold text-white/60 hover:text-white hover:bg-white/10 transition"
                >
                  Decline
                </button>
                <button
                  onClick={handleAcceptRide}
                  className="rounded-2xl bg-blue-600 py-3 text-xs font-bold text-white hover:bg-blue-500 transition shadow-[0_10px_20px_rgba(37,99,235,0.4)]"
                >
                  Accept Dispatch
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

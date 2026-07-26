import React, { useState, useEffect } from 'react';
import { Ride, RideStatus } from '../../types';
import { MapContainer } from '../Map/MapContainer';
import confetti from 'canvas-confetti';
import {
  Phone,
  MessageSquare,
  Shield,
  Star,
  XCircle,
  CheckCircle2,
  Car,
  Clock,
  MapPin,
  Navigation,
  Key,
  Share2,
  ThumbsUp,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LiveTrackingProps {
  ride: Ride;
  onRideCompleted: () => void;
  onOpenChatModal: () => void;
  onOpenSafetyModal: () => void;
  onCancelRide: () => void;
}

export const LiveTracking: React.FC<LiveTrackingProps> = ({
  ride,
  onRideCompleted,
  onOpenChatModal,
  onOpenSafetyModal,
  onCancelRide,
}) => {
  const [status, setStatus] = useState<RideStatus>(ride.status || 'driver_assigned');
  const [etaMinutes, setEtaMinutes] = useState(3);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  // Driver Location simulation state along route
  const [driverPos, setDriverPos] = useState(
    ride.routePath && ride.routePath.length > 0
      ? { lat: ride.routePath[0][0], lng: ride.routePath[0][1] }
      : { lat: ride.pickup.lat + 0.005, lng: ride.pickup.lng + 0.005 }
  );

  // Rating and Tipping state upon completion
  const [rating, setRating] = useState(5);
  const [selectedTip, setSelectedTip] = useState<number>(5);
  const [feedback, setFeedback] = useState('');
  const [compliments, setCompliments] = useState<string[]>(['Clean Car', 'Smooth Drive']);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Auto progression simulation along route
  useEffect(() => {
    if (status === 'completed' || status === 'cancelled') return;

    const route = ride.routePath || [];
    if (route.length === 0) return;

    const interval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        const nextIdx = prev + 1;

        if (nextIdx < route.length) {
          const point = route[nextIdx];
          setDriverPos({ lat: point[0], lng: point[1] });

          // Progress status based on route step ratio
          const progress = nextIdx / route.length;
          if (progress < 0.2) {
            setStatus('driver_assigned');
            setEtaMinutes(3);
          } else if (progress < 0.4) {
            setStatus('driver_arriving');
            setEtaMinutes(1);
          } else if (progress < 0.95) {
            setStatus('trip_in_progress');
            setEtaMinutes(Math.max(1, Math.round((1 - progress) * 12)));
          } else {
            setStatus('completed');
            confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
          }
          return nextIdx;
        } else {
          setStatus('completed');
          confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
          clearInterval(interval);
          return prev;
        }
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [ride.routePath, status]);

  const toggleCompliment = (label: string) => {
    setCompliments((prev) =>
      prev.includes(label) ? prev.filter((c) => c !== label) : [...prev, label]
    );
  };

  const handleFinishRating = () => {
    setIsSubmitted(true);
    setTimeout(() => {
      onRideCompleted();
    }, 1500);
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] bg-[#0A0B0D] text-white flex flex-col md:flex-row overflow-hidden font-sans">
      {/* Map Section */}
      <div className="w-full h-[360px] md:h-[calc(100vh-4rem)] md:w-3/5 relative">
        <MapContainer
          pickup={ride.pickup}
          dropoff={ride.dropoff}
          driver={ride.driver}
          driverLocation={driverPos}
          routePath={ride.routePath}
          status={status}
        />

        {/* Live Status Overlay Header */}
        <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between rounded-3xl border border-white/10 bg-[#0A0B0D]/90 p-4 backdrop-blur-2xl shadow-2xl">
          <div className="flex items-center gap-3">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
            </span>
            <div>
              <div className="text-xs font-semibold text-white/50 uppercase tracking-wider">
                Trip #{ride.id}
              </div>
              <div className="text-sm font-bold text-white">
                {status === 'driver_assigned' && 'Chauffeur En Route'}
                {status === 'driver_arriving' && 'Chauffeur Arrived at Pickup'}
                {status === 'trip_in_progress' && 'En Route to Destination'}
                {status === 'completed' && 'Arrived at Destination'}
              </div>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs text-white/50">ETA</div>
            <div className="text-lg font-bold font-mono text-blue-400">
              {status === 'completed' ? '0 mins' : `${etaMinutes} mins`}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Side Panel / Rating Bottom Sheet */}
      <div className="w-full md:w-2/5 border-t md:border-t-0 md:border-l border-white/10 bg-[#0A0B0D]/95 backdrop-blur-2xl p-4 sm:p-6 overflow-y-auto max-h-[calc(100vh-4rem)] space-y-6">
        {status !== 'completed' ? (
          <>
            {/* Security PIN Box */}
            <div className="flex items-center justify-between rounded-2xl border border-blue-500/30 bg-blue-600/10 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
                  <Key className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-white/60">Safety PIN</div>
                  <div className="text-xl font-bold tracking-widest font-mono text-white">
                    {ride.pinCode || '8912'}
                  </div>
                </div>
              </div>
              <p className="text-[11px] text-white/50 text-right max-w-[130px]">
                Verify with chauffeur before entry
              </p>
            </div>

            {/* Driver Profile Card */}
            {ride.driver && (
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 space-y-4 shadow-xl backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={ride.driver.avatar}
                      alt={ride.driver.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-blue-500/50"
                    />
                    <div>
                      <h3 className="font-bold text-base text-white">{ride.driver.name}</h3>
                      <div className="flex items-center gap-1.5 text-xs text-blue-400 font-semibold mt-0.5">
                        <Star className="w-3.5 h-3.5 fill-blue-400" />
                        <span>{ride.driver.rating}</span>
                        <span className="text-white/40">• {ride.driver.totalTrips} rides</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="rounded-xl bg-blue-600/20 border border-blue-500/40 px-3 py-1 text-xs font-mono font-bold text-blue-300">
                      {ride.driver.vehicle.plate}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/5 p-3 flex items-center justify-between border border-white/10">
                  <div>
                    <div className="text-xs font-bold text-white">
                      {ride.driver.vehicle.make} {ride.driver.vehicle.model}
                    </div>
                    <div className="text-[11px] text-white/50">{ride.driver.vehicle.color}</div>
                  </div>
                  <span className="text-xs font-bold text-blue-400 bg-blue-600/20 px-2.5 py-1 rounded-lg border border-blue-500/30">
                    {ride.tier.name}
                  </span>
                </div>

                {/* Quick Action Buttons */}
                <div className="grid grid-cols-3 gap-3 pt-2">
                  <button
                    onClick={onOpenChatModal}
                    className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-white/10 bg-white/5 p-3 text-xs font-bold text-white/80 hover:border-blue-500/50 hover:text-blue-400 transition"
                  >
                    <MessageSquare className="w-4 h-4 text-blue-400" />
                    <span>Message</span>
                  </button>

                  <a
                    href={`tel:${ride.driver.phone}`}
                    className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-white/10 bg-white/5 p-3 text-xs font-bold text-white/80 hover:border-blue-500/50 hover:text-blue-400 transition"
                  >
                    <Phone className="w-4 h-4 text-blue-400" />
                    <span>Call</span>
                  </a>

                  <button
                    onClick={onOpenSafetyModal}
                    className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-bold text-emerald-400 hover:bg-emerald-500/20 transition"
                  >
                    <Shield className="w-4 h-4 text-emerald-400" />
                    <span>Safety</span>
                  </button>
                </div>
              </div>
            )}

            {/* Trip Details Card */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 space-y-3">
              <div className="text-xs font-bold text-white/40 uppercase tracking-wider">
                Trip Summary
              </div>

              <div className="space-y-2">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <span className="text-white/50">Pickup: </span>
                    <span className="font-semibold text-white">{ride.pickup.name}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Navigation className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <span className="text-white/50">Dropoff: </span>
                    <span className="font-semibold text-white">{ride.dropoff.name}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-white/50">Payment: <strong className="text-white">{ride.paymentMethod}</strong></span>
                <span className="font-bold text-white text-sm">
                  ${ride.fareBreakdown.total.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Cancel Button */}
            <button
              onClick={onCancelRide}
              className="w-full flex items-center justify-center gap-2 rounded-2xl border border-rose-500/30 bg-rose-500/10 py-3 text-xs font-bold text-rose-400 hover:bg-rose-500/20 transition"
            >
              <XCircle className="w-4 h-4" />
              <span>Cancel Trip</span>
            </button>
          </>
        ) : (
          /* Trip Completed Rating & Tipping View */
          <div className="space-y-6 text-center py-4">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-600/20 text-blue-400 border border-blue-500/40 shadow-xl">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-white">You've Arrived!</h2>
              <p className="text-xs text-white/60">How was your ride with {ride.driver?.name}?</p>
            </div>

            {/* Star Rating Bar */}
            <div className="flex items-center justify-center gap-2 py-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className="p-1 transition transform hover:scale-110 active:scale-95"
                >
                  <Star
                    className={`w-8 h-8 ${
                      star <= rating ? 'fill-blue-400 text-blue-400' : 'text-white/20'
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Compliment Badges */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-white/40">Send a Compliment</div>
              <div className="flex flex-wrap justify-center gap-2">
                {['Clean Car', 'Smooth Drive', 'Great Music', 'Polite Chauffeur', 'On Time'].map(
                  (badge) => (
                    <button
                      key={badge}
                      onClick={() => toggleCompliment(badge)}
                      className={`rounded-xl px-3 py-1.5 text-xs font-semibold border transition ${
                        compliments.includes(badge)
                          ? 'border-blue-500 bg-blue-600/25 text-blue-300'
                          : 'border-white/10 bg-white/5 text-white/60 hover:border-white/20'
                      }`}
                    >
                      {badge}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Add Tip Selector */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-white/40">Add Chauffeur Tip</div>
              <div className="flex justify-center gap-3">
                {[0, 2, 5, 10, 15].map((tip) => (
                  <button
                    key={tip}
                    onClick={() => setSelectedTip(tip)}
                    className={`rounded-xl px-4 py-2 text-xs font-bold border transition ${
                      selectedTip === tip
                        ? 'border-blue-500 bg-blue-600 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]'
                        : 'border-white/10 bg-white/5 text-white/80 hover:border-white/20'
                    }`}
                  >
                    {tip === 0 ? 'No Tip' : `$${tip}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Feedback Input */}
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Leave an optional comment for your driver..."
              className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-xs text-white placeholder-white/40 focus:border-blue-500 focus:outline-hidden"
              rows={2}
            />

            {/* Submit Button */}
            <button
              onClick={handleFinishRating}
              className="w-full rounded-2xl bg-blue-600 hover:bg-blue-500 py-4 font-bold text-white shadow-[0_10px_20px_rgba(37,99,235,0.35)] active:scale-[0.99] transition"
            >
              {isSubmitted ? 'Saved! Thank You' : 'Submit Rating & Complete Trip'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

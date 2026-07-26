import React, { useState, useEffect } from 'react';
import { LocationPoint, Ride, RideTier, SavedPaymentMethod } from '../../types';
import { POPULAR_LOCATIONS, RIDE_TIERS, MOCK_DRIVERS, INITIAL_PAYMENT_METHODS } from '../../data/mockData';
import { calculateFare, generateRoutePoints } from '../../lib/fareCalculator';
import { MapContainer } from '../Map/MapContainer';
import { MapPin, Navigation, Tag, CreditCard, ChevronRight, Sparkles, Check, Clock, User, Shield, AlertCircle, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BookingFlowProps {
  initialPickup?: LocationPoint | null;
  initialDropoff?: LocationPoint | null;
  walletBalance: number;
  onConfirmRide: (ride: Ride) => void;
  onBackToLanding: () => void;
}

export const BookingFlow: React.FC<BookingFlowProps> = ({
  initialPickup,
  initialDropoff,
  walletBalance,
  onConfirmRide,
  onBackToLanding,
}) => {
  const [pickup, setPickup] = useState<LocationPoint>(initialPickup || POPULAR_LOCATIONS[2]);
  const [dropoff, setDropoff] = useState<LocationPoint>(initialDropoff || POPULAR_LOCATIONS[0]);

  const [pickupQuery, setPickupQuery] = useState(pickup.address);
  const [dropoffQuery, setDropoffQuery] = useState(dropoff.address);

  const [selectedTier, setSelectedTier] = useState<RideTier>(RIDE_TIERS[1]); // Velocity Black default
  const [selectedPayment, setSelectedPayment] = useState<SavedPaymentMethod>(INITIAL_PAYMENT_METHODS[0]);

  const [promoCode, setPromoCode] = useState('VELOCITY20');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number } | null>({
    code: 'VELOCITY20',
    discount: 20,
  });
  const [promoError, setPromoError] = useState('');

  const [showPickupSearch, setShowPickupSearch] = useState(false);
  const [showDropoffSearch, setShowDropoffSearch] = useState(false);

  const [isSearchingDriver, setIsSearchingDriver] = useState(false);

  // Compute live fare estimate
  const fareResult = calculateFare(pickup, dropoff, selectedTier, appliedPromo ? appliedPromo.code : '');
  const routePath = generateRoutePoints(pickup, dropoff);

  // Handle Location Suggestions Selection
  const handleSelectPickup = (loc: LocationPoint) => {
    setPickup(loc);
    setPickupQuery(loc.address);
    setShowPickupSearch(false);
  };

  const handleSelectDropoff = (loc: LocationPoint) => {
    setDropoff(loc);
    setDropoffQuery(loc.address);
    setShowDropoffSearch(false);
  };

  const handleApplyPromo = () => {
    setPromoError('');
    const code = promoCode.trim().toUpperCase();
    if (code === 'VELOCITY20') {
      setAppliedPromo({ code, discount: 20 });
    } else if (code === 'FIRSTLUX') {
      setAppliedPromo({ code, discount: 30 });
    } else if (code === 'VIP50') {
      setAppliedPromo({ code, discount: 50 });
    } else {
      setPromoError('Invalid promo code. Try VELOCITY20 or FIRSTLUX');
    }
  };

  const handleRequestRide = () => {
    setIsSearchingDriver(true);

    // Simulate driver matching radar delay
    setTimeout(() => {
      const assignedDriver = MOCK_DRIVERS[0]; // Marcus Vance

      const newRide: Ride = {
        id: `ride-${Math.floor(1000 + Math.random() * 9000)}`,
        riderId: 'usr-me',
        riderName: 'Alex Mercer',
        riderPhone: '+1 (415) 555-0199',
        driver: assignedDriver,
        pickup,
        dropoff,
        tier: selectedTier,
        status: 'driver_assigned',
        fareBreakdown: {
          baseFare: fareResult.baseFare,
          distanceKm: fareResult.distanceKm,
          distanceFare: fareResult.distanceFare,
          durationMins: fareResult.durationMins,
          durationFare: fareResult.durationFare,
          surgeMultiplier: fareResult.surgeMultiplier,
          discount: fareResult.discountAmount,
          tip: 0,
          total: fareResult.total,
        },
        paymentMethod: selectedPayment.type === 'wallet' ? 'Velocity Wallet' : `Card •••• ${selectedPayment.last4 || '4242'}`,
        pinCode: `${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString(),
        routePath,
      };

      setIsSearchingDriver(false);
      onConfirmRide(newRide);
    }, 2800);
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] bg-[#0A0B0D] text-white overflow-hidden flex flex-col md:flex-row font-sans">
      {/* Map Area (Takes full view on mobile, background on desktop) */}
      <div className="w-full h-[340px] md:h-[calc(100vh-4rem)] md:w-3/5 relative">
        <MapContainer
          pickup={pickup}
          dropoff={dropoff}
          routePath={routePath}
          status={isSearchingDriver ? 'searching' : 'idle'}
          nearbyDrivers={MOCK_DRIVERS}
        />

        {/* Back Button on Map */}
        <button
          onClick={onBackToLanding}
          className="absolute top-4 left-4 z-10 flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-[#0A0B0D]/90 text-white shadow-2xl backdrop-blur-md transition hover:bg-white/10 hover:border-blue-500/50"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>

      {/* Floating Panel / Mobile Bottom Sheet */}
      <div className="w-full md:w-2/5 border-t md:border-t-0 md:border-l border-white/10 bg-[#0A0B0D]/95 backdrop-blur-2xl p-4 sm:p-6 overflow-y-auto max-h-[calc(100vh-4rem)] space-y-6">
        {/* Header Title */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">Book Executive Ride</h2>
            <p className="text-xs text-white/60 mt-0.5">Select locations & luxury vehicle tier</p>
          </div>
          <span className="rounded-full bg-blue-500/15 px-3 py-1 text-[11px] font-bold text-blue-400 border border-blue-500/30">
            {MOCK_DRIVERS.length} Chauffeurs Ready
          </span>
        </div>

        {/* Pickup & Dropoff Inputs Block */}
        <div className="relative rounded-3xl border border-white/10 bg-white/5 p-4 space-y-3 shadow-xl">
          {/* Connecting vertical line */}
          <div className="absolute left-[29px] top-9 bottom-9 w-0.5 bg-gradient-to-b from-blue-500 via-blue-400 to-indigo-500"></div>

          {/* Pickup Input */}
          <div className="relative">
            <div className="flex items-center gap-3">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30">
                <MapPin className="w-3.5 h-3.5" />
              </div>
              <input
                type="text"
                value={pickupQuery}
                onChange={(e) => {
                  setPickupQuery(e.target.value);
                  setShowPickupSearch(true);
                }}
                onFocus={() => setShowPickupSearch(true)}
                placeholder="Pickup Location"
                className="w-full bg-transparent text-sm font-semibold text-white placeholder-white/40 focus:outline-hidden"
              />
            </div>

            {/* Pickup Search Suggestions Dropdown */}
            {showPickupSearch && (
              <div className="absolute left-0 right-0 top-11 z-30 max-h-48 overflow-y-auto rounded-2xl border border-white/20 bg-[#14161B] p-2 shadow-2xl space-y-1 backdrop-blur-2xl">
                {POPULAR_LOCATIONS.map((loc) => (
                  <button
                    key={loc.name}
                    type="button"
                    onClick={() => handleSelectPickup(loc)}
                    className="w-full text-left p-2 rounded-xl hover:bg-white/10 flex items-start gap-2.5 transition"
                  >
                    <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-white">{loc.name}</div>
                      <div className="text-[11px] text-white/50 truncate">{loc.address}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-white/10 my-1"></div>

          {/* Dropoff Input */}
          <div className="relative">
            <div className="flex items-center gap-3">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                <Navigation className="w-3.5 h-3.5" />
              </div>
              <input
                type="text"
                value={dropoffQuery}
                onChange={(e) => {
                  setDropoffQuery(e.target.value);
                  setShowDropoffSearch(true);
                }}
                onFocus={() => setShowDropoffSearch(true)}
                placeholder="Where to?"
                className="w-full bg-transparent text-sm font-semibold text-white placeholder-white/40 focus:outline-hidden"
              />
            </div>

            {/* Dropoff Search Suggestions Dropdown */}
            {showDropoffSearch && (
              <div className="absolute left-0 right-0 top-11 z-30 max-h-48 overflow-y-auto rounded-2xl border border-white/20 bg-[#14161B] p-2 shadow-2xl space-y-1 backdrop-blur-2xl">
                {POPULAR_LOCATIONS.map((loc) => (
                  <button
                    key={loc.name}
                    type="button"
                    onClick={() => handleSelectDropoff(loc)}
                    className="w-full text-left p-2 rounded-xl hover:bg-white/10 flex items-start gap-2.5 transition"
                  >
                    <Navigation className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-white">{loc.name}</div>
                      <div className="text-[11px] text-white/50 truncate">{loc.address}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Route Stats Summary */}
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white/70">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-400" />
            <span>Est. Duration: <strong className="text-white">{fareResult.durationMins} mins</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <Navigation className="w-4 h-4 text-indigo-400" />
            <span>Distance: <strong className="text-white">{fareResult.distanceKm} km</strong></span>
          </div>
        </div>

        {/* Ride Tiers Selector */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-white/40 uppercase tracking-wider">
            <span>Select Vehicle Class</span>
            <span>Est. Fare</span>
          </div>

          <div className="space-y-2">
            {RIDE_TIERS.map((tier) => {
              const tierCalc = calculateFare(pickup, dropoff, tier, appliedPromo ? appliedPromo.code : '');
              const isSelected = selectedTier.id === tier.id;

              return (
                <div
                  key={tier.id}
                  onClick={() => setSelectedTier(tier)}
                  className={`group relative flex items-center justify-between p-3.5 rounded-2xl border transition cursor-pointer ${
                    isSelected
                      ? 'border-blue-500 bg-blue-600/20 shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                      : 'border-white/10 bg-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <img
                      src={tier.image}
                      alt={tier.name}
                      className="w-14 h-10 object-cover rounded-xl border border-white/10"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-white">{tier.name}</span>
                        <span className="flex items-center text-[10px] text-white/60 bg-white/10 px-1.5 py-0.5 rounded-md">
                          <User className="w-3 h-3 mr-0.5" /> {tier.capacity}
                        </span>
                      </div>
                      <div className="text-xs text-blue-400 font-medium">
                        {tier.etaMinutes} mins away • {tier.vehicleTypes[0]}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-bold text-base text-white">
                      ${tierCalc.total.toFixed(2)}
                    </div>
                    {tierCalc.discountAmount > 0 && (
                      <div className="text-[10px] text-emerald-400 line-through">
                        ${tierCalc.subtotal.toFixed(2)}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Promo Code Input */}
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 space-y-2">
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4 text-blue-400" />
            <input
              type="text"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              placeholder="Promo Code (e.g. VELOCITY20)"
              className="w-full bg-transparent text-xs font-bold uppercase text-white placeholder-white/40 focus:outline-hidden"
            />
            <button
              onClick={handleApplyPromo}
              className="rounded-xl bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 px-3 py-1.5 text-xs font-bold border border-blue-500/30 transition"
            >
              Apply
            </button>
          </div>
          {appliedPromo && (
            <div className="flex items-center justify-between text-xs text-emerald-400 font-medium">
              <span>Code <strong>{appliedPromo.code}</strong> Applied ({appliedPromo.discount}% Off)</span>
              <span>-${fareResult.discountAmount.toFixed(2)}</span>
            </div>
          )}
          {promoError && <p className="text-xs text-rose-400">{promoError}</p>}
        </div>

        {/* Payment Method Selector */}
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-3.5">
          <div className="flex items-center gap-3">
            <CreditCard className="w-5 h-5 text-blue-400" />
            <div>
              <div className="text-xs font-bold text-white">
                {selectedPayment.type === 'wallet' ? 'Aether Wallet' : `Visa ending in ${selectedPayment.last4}`}
              </div>
              <div className="text-[10px] text-white/50">
                {selectedPayment.type === 'wallet' ? `Balance: $${walletBalance.toFixed(2)}` : 'Default Card'}
              </div>
            </div>
          </div>
          <button
            onClick={() => {
              const nextIdx = (INITIAL_PAYMENT_METHODS.findIndex(p => p.id === selectedPayment.id) + 1) % INITIAL_PAYMENT_METHODS.length;
              setSelectedPayment(INITIAL_PAYMENT_METHODS[nextIdx]);
            }}
            className="text-xs font-bold text-blue-400 hover:underline"
          >
            Change
          </button>
        </div>

        {/* Request Action Button */}
        <button
          disabled={isSearchingDriver}
          onClick={handleRequestRide}
          className="w-full flex items-center justify-center gap-2.5 rounded-2xl bg-blue-600 hover:bg-blue-500 py-4 font-bold text-white shadow-[0_10px_20px_rgba(37,99,235,0.35)] active:scale-[0.99] transition disabled:opacity-50"
        >
          {isSearchingDriver ? (
            <span>Matching Driver...</span>
          ) : (
            <>
              <span>Request {selectedTier.name} • ${fareResult.total.toFixed(2)}</span>
              <ChevronRight className="w-5 h-5" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};

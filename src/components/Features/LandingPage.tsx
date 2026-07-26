import React, { useState } from 'react';
import { LocationPoint, RideTier } from '../../types';
import { RIDE_TIERS, POPULAR_LOCATIONS } from '../../data/mockData';
import { MapPin, Navigation, Shield, Star, Zap, ChevronRight, Clock, Award, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface LandingPageProps {
  onStartBooking: (pickup?: LocationPoint, dropoff?: LocationPoint) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStartBooking }) => {
  const [pickupText, setPickupText] = useState(POPULAR_LOCATIONS[2].address);
  const [dropoffText, setDropoffText] = useState('');
  const [selectedPickupLoc, setSelectedPickupLoc] = useState<LocationPoint>(POPULAR_LOCATIONS[2]);
  const [selectedDropoffLoc, setSelectedDropoffLoc] = useState<LocationPoint | null>(null);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dropoff = selectedDropoffLoc || {
      name: dropoffText || 'San Francisco International Airport (SFO)',
      address: dropoffText || 'Terminal 2, Departure Level, San Francisco, CA',
      lat: 37.6213,
      lng: -122.379,
    };
    onStartBooking(selectedPickupLoc, dropoff);
  };

  return (
    <div className="relative min-h-screen bg-[#0A0B0D] text-white overflow-x-hidden font-sans">
      {/* Sleek Grid & Glowing Blue Background Mesh */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1E293B 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-gradient-to-b from-blue-600/15 via-blue-500/5 to-transparent blur-3xl pointer-events-none" />

      {/* Hero Section */}
      <section className="relative z-10 pt-10 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Text & Search Box */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-bold text-blue-400 tracking-wider uppercase"
            >
              <Zap className="w-3.5 h-3.5 fill-blue-400" />
              <span>San Francisco • Silicon Valley • Executive Fleet</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Where to?{' '}
                <span className="bg-gradient-to-r from-blue-300 via-blue-500 to-indigo-400 bg-clip-text text-transparent">
                  Aether Luxe Rides
                </span>
              </h1>
              <p className="text-base sm:text-lg text-white/60 font-normal leading-relaxed max-w-2xl">
                Next-generation urban mobility. Verified chauffeurs, instant live telemetry tracking, and zero-emission luxury saloons delivered in minutes.
              </p>
            </motion.div>

            {/* Quick "Where To?" Interactive Booking Panel */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col gap-6 shadow-2xl relative overflow-hidden"
            >
              <form onSubmit={handleQuickSubmit} className="space-y-4">
                {/* Search Inputs */}
                <div className="relative flex flex-col gap-3">
                  {/* Vertical Connector Line */}
                  <div className="absolute left-[20px] top-[26px] w-[2px] h-[48px] bg-white/20 z-0"></div>

                  {/* Pickup Input */}
                  <div className="relative z-10 flex items-center">
                    <div className="absolute left-4 w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
                    <input
                      type="text"
                      value={pickupText}
                      onChange={(e) => setPickupText(e.target.value)}
                      placeholder="Pickup Location"
                      className="w-full bg-white/5 border border-white/10 py-3.5 pl-11 pr-4 rounded-xl text-sm font-medium text-white placeholder-white/40 focus:outline-none focus:border-blue-500/80 transition"
                    />
                  </div>

                  {/* Dropoff Input */}
                  <div className="relative z-10 flex items-center">
                    <div className="absolute left-4 w-2.5 h-2.5 rounded-sm bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
                    <input
                      type="text"
                      value={dropoffText}
                      onChange={(e) => setDropoffText(e.target.value)}
                      placeholder="Where to? (e.g. SFO Airport, Salesforce Tower...)"
                      className="w-full bg-white/10 border border-white/20 py-3.5 pl-11 pr-4 rounded-xl text-sm font-medium text-white placeholder-white/40 focus:outline-none focus:border-blue-500 transition"
                    />
                  </div>
                </div>

                {/* Popular Hotspots Quick Selectors */}
                <div className="space-y-2 pt-1">
                  <span className="text-xs font-bold text-white/40 uppercase tracking-widest">
                    Quick Destinations
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {POPULAR_LOCATIONS.slice(0, 4).map((loc) => (
                      <button
                        key={loc.name}
                        type="button"
                        onClick={() => {
                          setSelectedDropoffLoc(loc);
                          setDropoffText(loc.name);
                        }}
                        className={`rounded-xl border px-3.5 py-1.5 text-xs font-medium transition ${
                          selectedDropoffLoc?.name === loc.name
                            ? 'border-blue-500/80 bg-blue-600/25 text-blue-300'
                            : 'border-white/10 bg-white/5 text-white/60 hover:border-white/20 hover:text-white'
                        }`}
                      >
                        {loc.name.split(' ')[0]} {loc.name.includes('SFO') ? 'Airport' : ''}
                      </button>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-2xl font-bold text-white transition-all shadow-[0_10px_20px_rgba(37,99,235,0.35)] flex items-center justify-center gap-2"
                >
                  <span>Request Luxe Ride</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
            </motion.div>

            {/* Trust Metrics Row */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
              <div>
                <div className="flex items-center gap-1 text-blue-400 font-bold text-xl">
                  <Star className="w-5 h-5 fill-blue-400" />
                  <span>4.98</span>
                </div>
                <p className="text-xs text-white/40 mt-1">Chauffeur Rating</p>
              </div>
              <div>
                <div className="font-bold text-xl text-white">&lt; 3 mins</div>
                <p className="text-xs text-white/40 mt-1">Average Dispatch</p>
              </div>
              <div>
                <div className="font-bold text-xl text-white">100%</div>
                <p className="text-xs text-white/40 mt-1">Verified Fleet</p>
              </div>
            </div>
          </div>

          {/* Right Hero Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#14161B]/90 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1000&q=80"
                alt="Executive Black Vehicle"
                className="w-full h-[480px] object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D] via-[#0A0B0D]/30 to-transparent" />

              {/* Floating Live Badge */}
              <div className="absolute top-4 left-4 flex items-center gap-2 rounded-xl border border-white/10 bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                <span>Active Drivers: 1,402 Online</span>
              </div>

              {/* Bottom Feature Card */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl border border-white/10 bg-[#14161B]/90 backdrop-blur-xl space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
                      alt="Driver Marcus"
                      className="w-11 h-11 rounded-full object-cover border-2 border-blue-500/50"
                    />
                    <div>
                      <p className="text-[10px] text-white/40 font-bold uppercase tracking-wider">Your Captain</p>
                      <div className="font-bold text-sm text-white">Julian Vane</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-white/40 font-bold uppercase tracking-wider">ETA</p>
                    <div className="font-mono font-bold text-blue-400 text-sm">3 MINS AWAY</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ride Tiers Showcase */}
      <section className="py-16 bg-white/[0.02] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <p className="text-xs font-bold text-white/40 uppercase tracking-widest">Available Classes</p>
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Curated Luxury Vehicle Tiers
            </h2>
            <p className="text-white/60 text-sm">
              Tailored for executive commutes, airport transfers, group galas, and zero-emission urban travel.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {RIDE_TIERS.map((tier) => (
              <div
                key={tier.id}
                onClick={() => onStartBooking(selectedPickupLoc, selectedDropoffLoc || POPULAR_LOCATIONS[0])}
                className="group relative rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl hover:border-blue-500/50 hover:bg-white/10 transition duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="h-40 rounded-2xl overflow-hidden bg-black/40 relative">
                    <img
                      src={tier.image}
                      alt={tier.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute top-3 right-3 rounded-xl bg-black/80 backdrop-blur-md px-2.5 py-1 text-xs font-mono font-bold text-blue-400 border border-white/10">
                      From ${tier.baseFare.toFixed(2)}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-lg text-white group-hover:text-blue-400 transition">
                      {tier.name}
                    </h3>
                    <p className="text-xs text-white/60 mt-1 line-clamp-2">
                      {tier.tagline}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-white/10">
                    {tier.perks.slice(0, 3).map((perk, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-white/80">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                        <span>{perk}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-blue-400 group-hover:translate-x-1 transition">
                  <span>Select Class</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety & Features Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">4-Digit PIN & Encrypted Sharing</h3>
            <p className="text-sm text-white/60 leading-relaxed">
              Every ride requires a unique 4-digit verification code before starting. Automatically broadcast real-time location & trip details to your emergency contacts.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Top Rated Chauffeurs</h3>
            <p className="text-sm text-white/60 leading-relaxed">
              Our drivers undergo rigorous background checks, defensive driving certifications, and vehicle quality audits to maintain a minimum 4.90 rating threshold.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Guaranteed On-Time Airport Transfers</h3>
            <p className="text-sm text-white/60 leading-relaxed">
              Flight tracking integration automatically adjusts pickup schedules based on live airline delays at SFO, OAK, and SJC airports.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

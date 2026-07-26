import React, { useState } from 'react';
import { Ride } from '../../types';
import { MOCK_RIDE_HISTORY } from '../../data/mockData';
import { MapPin, Navigation, Clock, Receipt, Download, RefreshCw, Star, ChevronRight, X } from 'lucide-react';

interface RideHistoryProps {
  onRebookRide: (ride: Ride) => void;
}

export const RideHistory: React.FC<RideHistoryProps> = ({ onRebookRide }) => {
  const [trips, setTrips] = useState<Ride[]>(MOCK_RIDE_HISTORY);
  const [selectedReceiptRide, setSelectedReceiptRide] = useState<Ride | null>(null);

  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-white py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-8 font-sans">
      {/* Page Title */}
      <div className="flex items-center justify-between border-b border-white/10 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Trip History & Receipts</h1>
          <p className="text-xs text-white/60 mt-1">
            Access past executive trips, download itemized tax receipts, or rebook trips.
          </p>
        </div>
        <div className="rounded-2xl border border-blue-500/30 bg-blue-600/15 px-4 py-2 text-xs font-bold text-blue-400">
          Total Rides: {trips.length}
        </div>
      </div>

      {/* Trips List */}
      <div className="space-y-4">
        {trips.map((ride) => (
          <div
            key={ride.id}
            className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 shadow-xl hover:border-white/20 transition flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            {/* Left Info */}
            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-3">
                <span className="rounded-xl bg-blue-600/20 px-2.5 py-1 text-xs font-bold text-blue-300 border border-blue-500/30">
                  {ride.tier.name}
                </span>
                <span className="text-xs text-white/50">
                  {new Date(ride.createdAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
                <span className="text-xs font-bold text-emerald-400 uppercase">Completed</span>
              </div>

              {/* Locations */}
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center gap-2 text-white/90">
                  <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                  <span className="font-semibold">{ride.pickup.name}</span>
                </div>
                <div className="flex items-center gap-2 text-white/90">
                  <Navigation className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span className="font-semibold">{ride.dropoff.name}</span>
                </div>
              </div>

              {/* Driver info */}
              {ride.driver && (
                <div className="flex items-center gap-2 text-xs text-white/50 pt-1">
                  <span>Chauffeur: <strong className="text-white">{ride.driver.name}</strong></span>
                  <span>• {ride.driver.vehicle.model}</span>
                </div>
              )}
            </div>

            {/* Right Fare & Action Buttons */}
            <div className="flex items-center md:flex-col md:items-end justify-between md:justify-center border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6 space-y-2">
              <div className="text-right">
                <div className="text-2xl font-bold font-mono text-white">
                  ${ride.fareBreakdown.total.toFixed(2)}
                </div>
                <div className="text-[10px] text-white/40">{ride.paymentMethod}</div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedReceiptRide(ride)}
                  className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-bold text-white/80 hover:border-blue-500/50 hover:text-blue-400 transition"
                >
                  <Receipt className="w-3.5 h-3.5 text-blue-400" />
                  <span>Receipt</span>
                </button>

                <button
                  onClick={() => onRebookRide(ride)}
                  className="flex items-center gap-1 rounded-xl bg-blue-600 px-3 py-2 text-xs font-bold text-white hover:bg-blue-500 transition shadow-[0_5px_15px_rgba(37,99,235,0.3)]"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Rebook</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Itemized Digital Receipt Modal */}
      {selectedReceiptRide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#14161B] p-6 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <Receipt className="w-5 h-5 text-blue-400" />
                <h3 className="font-bold text-lg text-white">Official Tax Receipt</h3>
              </div>
              <button
                onClick={() => setSelectedReceiptRide(null)}
                className="rounded-full p-1 text-white/40 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-white/50">
                <span>Trip ID</span>
                <span className="font-bold font-mono text-white">#{selectedReceiptRide.id}</span>
              </div>
              <div className="flex justify-between text-white/50">
                <span>Vehicle Tier</span>
                <span className="font-bold text-blue-400">{selectedReceiptRide.tier.name}</span>
              </div>
              <div className="flex justify-between text-white/50">
                <span>Date & Time</span>
                <span className="font-bold text-white">
                  {new Date(selectedReceiptRide.createdAt).toLocaleString()}
                </span>
              </div>

              <div className="border-t border-white/10 pt-3 space-y-1.5 font-mono">
                <div className="flex justify-between text-white/80">
                  <span className="text-white/50 font-sans">Base Executive Fare</span>
                  <span>${selectedReceiptRide.fareBreakdown.baseFare.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-white/80">
                  <span className="text-white/50 font-sans">
                    Distance ({selectedReceiptRide.fareBreakdown.distanceKm} km)
                  </span>
                  <span>${selectedReceiptRide.fareBreakdown.distanceFare.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-white/80">
                  <span className="text-white/50 font-sans">
                    Time ({selectedReceiptRide.fareBreakdown.durationMins} mins)
                  </span>
                  <span>${selectedReceiptRide.fareBreakdown.durationFare.toFixed(2)}</span>
                </div>
                {selectedReceiptRide.fareBreakdown.discount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span className="font-sans">Promo Discount</span>
                    <span>-${selectedReceiptRide.fareBreakdown.discount.toFixed(2)}</span>
                  </div>
                )}
                {selectedReceiptRide.fareBreakdown.tip > 0 && (
                  <div className="flex justify-between text-blue-400">
                    <span className="font-sans">Driver Tip</span>
                    <span>+${selectedReceiptRide.fareBreakdown.tip.toFixed(2)}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-white/10 pt-3 flex justify-between text-sm font-bold text-white">
                <span>Total Paid</span>
                <span className="text-blue-400 font-mono">
                  ${selectedReceiptRide.fareBreakdown.total.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              onClick={handlePrintReceipt}
              className="w-full flex items-center justify-center gap-2 rounded-2xl bg-blue-600 py-3 font-bold text-white hover:bg-blue-500 transition shadow-[0_10px_20px_rgba(37,99,235,0.35)]"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF / Print</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

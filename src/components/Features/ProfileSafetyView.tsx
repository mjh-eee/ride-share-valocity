import React, { useState } from 'react';
import { EmergencyContact, SavedAddress } from '../../types';
import { INITIAL_EMERGENCY_CONTACTS, INITIAL_SAVED_ADDRESSES } from '../../data/mockData';
import { Shield, Key, User, Phone, MapPin, Award, Lock, Plus, Trash2, CheckCircle2 } from 'lucide-react';

export const ProfileSafetyView: React.FC = () => {
  const [contacts, setContacts] = useState<EmergencyContact[]>(INITIAL_EMERGENCY_CONTACTS);
  const [addresses, setAddresses] = useState<SavedAddress[]>(INITIAL_SAVED_ADDRESSES);

  const [requirePin, setRequirePin] = useState(true);
  const [nightSafety, setNightSafety] = useState(true);
  const [tripRecording, setTripRecording] = useState(false);

  const [newContactName, setNewContactName] = useState('');
  const [newContactPhone, setNewContactPhone] = useState('');

  const handleAddContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContactName || !newContactPhone) return;

    const newC: EmergencyContact = {
      id: `em-${Date.now()}`,
      name: newContactName,
      relation: 'Trusted Contact',
      phone: newContactPhone,
      isAutoShareEnabled: true,
    };

    setContacts([...contacts, newC]);
    setNewContactName('');
    setNewContactPhone('');
  };

  const handleDeleteContact = (id: string) => {
    setContacts(contacts.filter((c) => c.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-white py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-8 font-sans">
      {/* Profile Header */}
      <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 shadow-2xl">
        <img
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
          alt="Alex Mercer"
          className="w-20 h-20 rounded-full object-cover border-2 border-blue-500/60 shadow-xl"
        />

        <div className="space-y-1 text-center sm:text-left flex-1">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">Alex Mercer</h1>
            <span className="rounded-full bg-blue-600/20 px-3 py-1 text-xs font-bold text-blue-300 border border-blue-500/40">
              👑 AETHER BLACK ELITE
            </span>
          </div>
          <p className="text-xs text-white/60">+1 (415) 555-0199 • alex.mercer@aether.app</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Safety & Security Panel */}
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 space-y-6">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-400" />
            <h2 className="font-bold text-lg text-white">Ride Safety Controls</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-2xl border border-white/10 bg-white/5">
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Key className="w-4 h-4 text-blue-400" />
                  <span>4-Digit PIN Code Verification</span>
                </div>
                <p className="text-[11px] text-white/50">
                  Driver must enter code before starting trip
                </p>
              </div>
              <input
                type="checkbox"
                checked={requirePin}
                onChange={(e) => setRequirePin(e.target.checked)}
                className="h-5 w-5 rounded-md border-white/20 bg-white/10 text-blue-600 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl border border-white/10 bg-white/5">
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-white">Night Safety Mode</div>
                <p className="text-[11px] text-white/50">
                  Auto-share live tracking after 9:00 PM
                </p>
              </div>
              <input
                type="checkbox"
                checked={nightSafety}
                onChange={(e) => setNightSafety(e.target.checked)}
                className="h-5 w-5 rounded-md border-white/20 bg-white/10 text-blue-600 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Emergency Contacts Section */}
          <div className="space-y-3 pt-4 border-t border-white/10">
            <h3 className="font-bold text-sm text-white">Emergency Contacts</h3>

            <div className="space-y-2">
              {contacts.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between p-3 rounded-2xl border border-white/10 bg-white/5 text-xs"
                >
                  <div>
                    <div className="font-bold text-white">{c.name}</div>
                    <div className="text-white/50">{c.phone}</div>
                  </div>
                  <button
                    onClick={() => handleDeleteContact(c.id)}
                    className="text-white/40 hover:text-rose-400 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Add Contact Form */}
            <form onSubmit={handleAddContact} className="flex gap-2 pt-2">
              <input
                type="text"
                placeholder="Name"
                value={newContactName}
                onChange={(e) => setNewContactName(e.target.value)}
                className="w-1/2 rounded-xl border border-white/10 bg-white/5 p-2.5 text-xs text-white placeholder-white/40 focus:border-blue-500 focus:outline-hidden"
              />
              <input
                type="text"
                placeholder="Phone"
                value={newContactPhone}
                onChange={(e) => setNewContactPhone(e.target.value)}
                className="w-1/2 rounded-xl border border-white/10 bg-white/5 p-2.5 text-xs text-white placeholder-white/40 focus:border-blue-500 focus:outline-hidden"
              />
              <button
                type="submit"
                className="rounded-xl bg-blue-600 px-3 py-2.5 text-xs font-bold text-white hover:bg-blue-500 transition shadow-[0_5px_15px_rgba(37,99,235,0.3)]"
              >
                Add
              </button>
            </form>
          </div>
        </div>

        {/* Saved Addresses Panel */}
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-400" />
            <h2 className="font-bold text-lg text-white">Saved Favorites</h2>
          </div>

          <div className="space-y-3">
            {addresses.map((addr) => (
              <div
                key={addr.id}
                className="p-4 rounded-2xl border border-white/10 bg-white/5 space-y-1"
              >
                <div className="text-xs font-bold text-blue-400">{addr.label}</div>
                <div className="text-xs text-white/80">{addr.address}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

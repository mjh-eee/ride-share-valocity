import React, { useState } from 'react';
import { SavedPaymentMethod, WalletTransaction } from '../../types';
import { INITIAL_PAYMENT_METHODS, MOCK_WALLET_TRANSACTIONS } from '../../data/mockData';
import { Wallet, Plus, CreditCard, Tag, ArrowUpRight, ArrowDownLeft, ShieldCheck, Check } from 'lucide-react';

interface WalletViewProps {
  balance: number;
  onTopUp: (amount: number) => void;
}

export const WalletView: React.FC<WalletViewProps> = ({ balance, onTopUp }) => {
  const [transactions, setTransactions] = useState<WalletTransaction[]>(MOCK_WALLET_TRANSACTIONS);
  const [paymentMethods, setPaymentMethods] = useState<SavedPaymentMethod[]>(INITIAL_PAYMENT_METHODS);

  const [showTopUpModal, setShowTopUpModal] = useState(false);
  const [topUpAmount, setTopUpAmount] = useState<number>(50);

  const [showAddCardModal, setShowAddCardModal] = useState(false);
  const [newCardLast4, setNewCardLast4] = useState('');

  const handleConfirmTopUp = () => {
    onTopUp(topUpAmount);

    const newTx: WalletTransaction = {
      id: `tx-${Math.floor(100 + Math.random() * 900)}`,
      type: 'topup',
      amount: topUpAmount,
      date: new Date().toISOString(),
      description: 'Wallet Auto Top-Up via Card',
      status: 'completed',
    };

    setTransactions([newTx, ...transactions]);
    setShowTopUpModal(false);
  };

  const handleAddCard = () => {
    if (!newCardLast4) return;

    const newPm: SavedPaymentMethod = {
      id: `pm-${Date.now()}`,
      type: 'card',
      brand: 'visa',
      last4: newCardLast4.slice(-4),
      expiry: '12/28',
      isDefault: false,
    };

    setPaymentMethods([...paymentMethods, newPm]);
    setShowAddCardModal(false);
    setNewCardLast4('');
  };

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-white py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-8 font-sans">
      {/* Wallet Header Card */}
      <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-6 sm:p-8 shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
              <Wallet className="w-4 h-4" />
              <span>Aether Black Wallet</span>
            </div>
            <div className="text-4xl sm:text-5xl font-bold font-mono tracking-tight text-white">
              ${balance.toFixed(2)}
            </div>
            <p className="text-xs text-white/60">
              Instant 1-click checkout for executive rides & tips
            </p>
          </div>

          <button
            onClick={() => setShowTopUpModal(true)}
            className="flex items-center justify-center gap-2 rounded-2xl bg-blue-600 hover:bg-blue-500 px-6 py-4 font-bold text-white shadow-[0_10px_20px_rgba(37,99,235,0.35)] transition active:scale-95"
          >
            <Plus className="w-5 h-5" />
            <span>Top Up Balance</span>
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Saved Payment Methods */}
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-lg text-white">Saved Payment Methods</h3>
            <button
              onClick={() => setShowAddCardModal(true)}
              className="text-xs font-bold text-blue-400 hover:underline flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Card
            </button>
          </div>

          <div className="space-y-3">
            {paymentMethods.map((pm) => (
              <div
                key={pm.id}
                className="flex items-center justify-between p-4 rounded-2xl border border-white/10 bg-white/5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">
                      {pm.type === 'wallet'
                        ? 'Aether Wallet'
                        : `${pm.brand?.toUpperCase() || 'Card'} •••• ${pm.last4}`}
                    </div>
                    <div className="text-[10px] text-white/50">
                      {pm.isDefault ? 'Default Method' : 'Active'}
                    </div>
                  </div>
                </div>

                {pm.isDefault && (
                  <span className="rounded-full bg-blue-500/15 px-2.5 py-1 text-[10px] font-bold text-blue-400 border border-blue-500/30">
                    Default
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 space-y-4">
          <h3 className="font-bold text-lg text-white">Wallet Activity</h3>

          <div className="space-y-3">
            {transactions.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between p-3.5 rounded-2xl border border-white/10 bg-white/5"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                      tx.type === 'topup'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                        : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                    }`}
                  >
                    {tx.type === 'topup' ? (
                      <ArrowDownLeft className="w-4 h-4" />
                    ) : (
                      <ArrowUpRight className="w-4 h-4" />
                    )}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">{tx.description}</div>
                    <div className="text-[10px] text-white/50">
                      {new Date(tx.date).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                <div
                  className={`text-sm font-bold font-mono ${
                    tx.type === 'topup' ? 'text-emerald-400' : 'text-white'
                  }`}
                >
                  {tx.type === 'topup' ? '+' : '-'}${tx.amount.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Up Modal */}
      {showTopUpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="w-full max-w-sm rounded-3xl border border-white/10 bg-[#14161B] p-6 space-y-6 shadow-2xl">
            <h3 className="font-bold text-lg text-white">Top Up Aether Wallet</h3>

            <div className="grid grid-cols-3 gap-2">
              {[25, 50, 100, 200, 500].map((amt) => (
                <button
                  key={amt}
                  onClick={() => setTopUpAmount(amt)}
                  className={`p-3 rounded-2xl font-bold font-mono text-sm border transition ${
                    topUpAmount === amt
                      ? 'border-blue-500 bg-blue-600 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]'
                      : 'border-white/10 bg-white/5 text-white/80 hover:border-white/20'
                  }`}
                >
                  ${amt}
                </button>
              ))}
            </div>

            <div className="flex justify-between gap-3 pt-2">
              <button
                onClick={() => setShowTopUpModal(false)}
                className="w-1/2 py-3 rounded-2xl border border-white/10 bg-white/5 text-xs font-bold text-white/60 hover:text-white hover:bg-white/10 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmTopUp}
                className="w-1/2 py-3 rounded-2xl bg-blue-600 text-xs font-bold text-white hover:bg-blue-500 transition shadow-[0_10px_20px_rgba(37,99,235,0.35)]"
              >
                Confirm ${topUpAmount}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Card Modal */}
      {showAddCardModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="w-full max-w-sm rounded-3xl border border-white/10 bg-[#14161B] p-6 space-y-4 shadow-2xl">
            <h3 className="font-bold text-lg text-white">Add Payment Card</h3>

            <input
              type="text"
              placeholder="Card Number (e.g. 4242...)"
              value={newCardLast4}
              onChange={(e) => setNewCardLast4(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-xs text-white placeholder-white/40 focus:border-blue-500 focus:outline-hidden"
            />

            <div className="flex gap-2">
              <button
                onClick={() => setShowAddCardModal(false)}
                className="w-1/2 py-3 rounded-2xl border border-white/10 bg-white/5 text-xs font-bold text-white/60 hover:text-white hover:bg-white/10 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleAddCard}
                className="w-1/2 py-3 rounded-2xl bg-blue-600 text-xs font-bold text-white hover:bg-blue-500 transition shadow-[0_10px_20px_rgba(37,99,235,0.35)]"
              >
                Save Card
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

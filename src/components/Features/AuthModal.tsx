import React, { useState } from 'react';
import { X, Phone, Lock, ArrowRight, CheckCircle2, Shield } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (email: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [step, setStep] = useState<'phone' | 'otp' | 'success'>('phone');
  const [phone, setPhone] = useState('+1 (415) 555-0199');
  const [otp, setOtp] = useState(['8', '9', '1', '2']);

  if (!isOpen) return null;

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('otp');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('success');
    setTimeout(() => {
      onLoginSuccess('alex.mercer@velocity.app');
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 font-sans">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#14161B] p-6 space-y-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-full p-1.5 text-white/40 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'phone' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight">Sign In or Create Account</h2>
              <p className="text-xs text-white/60 mt-1">
                Enter your mobile number to receive a secure SMS verification code.
              </p>
            </div>

            <form onSubmit={handleSendOtp} className="space-y-4">
              <div className="relative">
                <Phone className="w-5 h-5 text-blue-400 absolute left-4 top-3.5" />
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-sm font-bold text-white placeholder-white/40 focus:border-blue-500 focus:outline-hidden"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 rounded-2xl bg-blue-600 py-3.5 font-bold text-white hover:bg-blue-500 transition shadow-[0_10px_20px_rgba(37,99,235,0.35)]"
              >
                <span>Send SMS Verification Code</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="relative flex items-center justify-center">
              <div className="border-t border-white/10 w-full"></div>
              <span className="bg-[#14161B] px-3 text-[10px] font-bold text-white/40 uppercase">
                Or Continue With
              </span>
            </div>

            <button
              onClick={() => {
                onLoginSuccess('alex.mercer@gmail.com');
                onClose();
              }}
              className="w-full flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 py-3 text-xs font-bold text-white/80 hover:bg-white/10 transition"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#EA4335"
                  d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.1 9 5 12 5z"
                />
                <path
                  fill="#4285F4"
                  d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 10.8 0 12s.7 2.3 1.9 4.7l3.7-2.9z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.1-6.4-5.2L1.9 16c1.8 3.7 5.6 7 10.1 7z"
                />
              </svg>
              <span>Google One-Tap Login</span>
            </button>
          </div>
        )}

        {step === 'otp' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white">Enter 4-Digit Code</h2>
              <p className="text-xs text-white/60 mt-1">Code sent to {phone}</p>
            </div>

            <form onSubmit={handleVerifyOtp} className="space-y-6">
              <div className="flex justify-center gap-3">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => {
                      const copy = [...otp];
                      copy[idx] = e.target.value;
                      setOtp(copy);
                    }}
                    className="w-12 h-14 text-center text-2xl font-bold font-mono rounded-2xl border border-blue-500/50 bg-white/5 text-blue-400 focus:outline-hidden"
                  />
                ))}
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl bg-blue-600 py-3.5 font-bold text-white hover:bg-blue-500 transition shadow-[0_10px_20px_rgba(37,99,235,0.35)]"
              >
                Verify & Login
              </button>
            </form>
          </div>
        )}

        {step === 'success' && (
          <div className="text-center py-6 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h3 className="text-xl font-bold text-white">Authentication Verified</h3>
            <p className="text-xs text-white/60">Welcome to Aether Executive</p>
          </div>
        )}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { X, Shield, Share2, PhoneCall, Mic, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface SafetyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SafetyModal: React.FC<SafetyModalProps> = ({ isOpen, onClose }) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  if (!isOpen) return null;

  const handleShareLink = () => {
    navigator.clipboard?.writeText?.('https://velocity.app/track/trip-8912');
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 font-sans">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#14161B] p-6 space-y-6 shadow-2xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 rounded-full p-1 text-white/40 hover:text-white">
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-white">Emergency Safety Shield</h3>
            <p className="text-xs text-white/60">24/7 Security Assistance & Live Sharing</p>
          </div>
        </div>

        <div className="space-y-3">
          {/* Share Live Tracking */}
          <button
            onClick={handleShareLink}
            className="w-full flex items-center justify-between p-4 rounded-2xl border border-white/10 bg-white/5 hover:border-blue-500/50 transition"
          >
            <div className="flex items-center gap-3">
              <Share2 className="w-5 h-5 text-blue-400" />
              <div className="text-left">
                <div className="text-xs font-bold text-white">
                  {copiedLink ? 'Link Copied to Clipboard!' : 'Share Live Trip Tracking Link'}
                </div>
                <div className="text-[10px] text-white/50">Sends real-time map URL to trusted contacts</div>
              </div>
            </div>
            {copiedLink && <CheckCircle2 className="w-4 h-4 text-blue-400" />}
          </button>

          {/* Audio Safety Recording */}
          <button
            onClick={() => setIsRecording(!isRecording)}
            className={`w-full flex items-center justify-between p-4 rounded-2xl border transition ${
              isRecording
                ? 'border-rose-500/80 bg-rose-500/20 text-rose-300'
                : 'border-white/10 bg-white/5 hover:border-white/20 text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <Mic className="w-5 h-5 text-blue-400" />
              <div className="text-left">
                <div className="text-xs font-bold text-white">
                  {isRecording ? 'Encrypted Audio Recording Active' : 'Start Audio Trip Recording'}
                </div>
                <div className="text-[10px] text-white/50">Recorded encrypted file saved to security vault</div>
              </div>
            </div>
          </button>

          {/* 911 / Priority Safety Line */}
          <a
            href="tel:911"
            className="w-full flex items-center justify-center gap-2 rounded-2xl bg-rose-600 py-3.5 font-bold text-white hover:bg-rose-500 transition shadow-[0_10px_20px_rgba(225,29,72,0.35)]"
          >
            <AlertTriangle className="w-5 h-5" />
            <span>Call Emergency Services (911)</span>
          </a>
        </div>
      </div>
    </div>
  );
};

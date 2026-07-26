import React, { useState } from 'react';
import { X, Send, MessageSquare } from 'lucide-react';
import { ChatMessage, Driver } from '../../types';

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  driver?: Driver;
}

export const ChatModal: React.FC<ChatModalProps> = ({ isOpen, onClose, driver }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'driver',
      text: 'Good day! I am Marcus Vance, your executive chauffeur. I am en route in the Lucid Air Sapphire.',
      timestamp: '11:02 AM',
    },
  ]);
  const [inputText, setInputText] = useState('');

  if (!isOpen) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'rider',
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, userMsg]);
    setInputText('');

    // Simulate chauffeur reply after 1.5s
    setTimeout(() => {
      const autoReply: ChatMessage = {
        id: `msg-reply-${Date.now()}`,
        sender: 'driver',
        text: 'Understood. I am pulling up now by the curb.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, autoReply]);
    }, 1500);
  };

  const sendQuickText = (text: string) => {
    setInputText(text);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 font-sans">
      <div className="w-full max-w-md h-[520px] rounded-3xl border border-white/10 bg-[#14161B] flex flex-col shadow-2xl relative overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <img
              src={driver?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
              alt={driver?.name || 'Driver'}
              className="w-10 h-10 rounded-full object-cover border-2 border-blue-500/50"
            />
            <div>
              <div className="font-bold text-sm text-white">{driver?.name || 'Marcus Vance'}</div>
              <div className="text-[10px] text-blue-400 font-mono">Lucid Air Sapphire • 7VIP88</div>
            </div>
          </div>
          <button onClick={onClose} className="rounded-full p-1 text-white/40 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Log */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col ${m.sender === 'rider' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-2xl ${
                  m.sender === 'rider'
                    ? 'bg-blue-600 text-white font-medium shadow-[0_5px_15px_rgba(37,99,235,0.3)]'
                    : 'bg-white/5 text-white/90 border border-white/10'
                }`}
              >
                {m.text}
              </div>
              <span className="text-[9px] text-white/40 mt-0.5 px-1">{m.timestamp}</span>
            </div>
          ))}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-3 py-2 flex gap-1.5 overflow-x-auto border-t border-white/10 bg-[#0A0B0D]">
          {["I'm at the main doors", "Standing by the glass lobby", "Will be down in 2 mins"].map(
            (chip) => (
              <button
                key={chip}
                onClick={() => sendQuickText(chip)}
                className="whitespace-nowrap rounded-xl border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-white/60 hover:text-blue-400 hover:border-blue-500/50 transition shrink-0"
              >
                {chip}
              </button>
            )
          )}
        </div>

        {/* Form */}
        <form onSubmit={handleSend} className="p-3 border-t border-white/10 flex gap-2 bg-white/5">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type a message to your driver..."
            className="w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-xs text-white placeholder-white/40 focus:border-blue-500 focus:outline-hidden"
          />
          <button
            type="submit"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-500 transition"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

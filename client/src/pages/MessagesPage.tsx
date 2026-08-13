import React, { useState } from 'react';
import { MessageSquare, Send, User, Store } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const MessagesPage: React.FC = () => {
  const { userProfile, role } = useAuth();
  const [messages, setMessages] = useState<any[]>([
    { sender: 'Vendor', text: 'Hello! We can schedule your laptop pickup today between 2-4 PM.', time: '10:30 AM' },
    { sender: 'User', text: 'Great! Address is 45 Anna Nagar, Madurai.', time: '10:32 AM' },
  ]);
  const [inputText, setInputText] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    setMessages([
      ...messages,
      {
        sender: role === 'VENDOR' ? 'Vendor' : 'User',
        text: inputText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setInputText('');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-bold font-display text-white">Direct Pickup Messaging</h1>
        <p className="text-xs text-slate-400">Secure conversation between users and verified collection vendors.</p>
      </div>

      <div className="glass-panel rounded-3xl border border-slate-800 h-[600px] flex overflow-hidden shadow-2xl">
        {/* Sidebar Conversations */}
        <div className="w-1/3 border-r border-slate-800 p-4 space-y-3 bg-slate-950/40">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Active Conversations</span>
          <div className="p-3 rounded-2xl bg-eco-500/20 border border-eco-500/30 text-xs cursor-pointer space-y-1">
            <div className="flex items-center gap-2 font-bold text-white">
              <Store className="w-4 h-4 text-amber-400" /> GreenTech Recycling Hub
            </div>
            <p className="text-[11px] text-slate-400 truncate">MacBook Pro Pickup Inquiry</p>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col justify-between p-6 bg-slate-900/40">
          {/* Header */}
          <div className="pb-4 border-b border-slate-800 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm">GreenTech Recycling Hub</h3>
              <span className="text-[10px] text-eco-400 font-semibold">Verified Partner</span>
            </div>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto space-y-3 py-4 pr-2">
            {messages.map((m, idx) => {
              const isMe = (role === 'VENDOR' && m.sender === 'Vendor') || (role === 'USER' && m.sender === 'User');
              return (
                <div key={idx} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`max-w-[75%] p-3 rounded-2xl text-xs ${
                      isMe ? 'gradient-bg text-slate-950 font-semibold' : 'bg-slate-800 text-slate-200 border border-slate-700'
                    }`}
                  >
                    {m.text}
                  </div>
                  <span className="text-[10px] text-slate-500 mt-1 px-1">{m.time}</span>
                </div>
              );
            })}
          </div>

          {/* Input */}
          <form onSubmit={handleSend} className="pt-3 border-t border-slate-800 flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type message regarding pickup..."
              className="flex-1 px-4 py-2.5 rounded-xl glass-input text-xs"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl gradient-bg text-slate-950 font-bold text-xs hover:scale-105 transition-all flex items-center gap-1.5"
            >
              <Send className="w-4 h-4" /> Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

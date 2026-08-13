import React, { useState } from 'react';
import { RefreshCw, CheckCircle2, Camera, ShieldCheck, Wrench, Gift, Recycle } from 'lucide-react';

export const VendorProcessingPage: React.FC = () => {
  const [status, setStatus] = useState('RECYCLED');
  const [notes, setNotes] = useState('Dismantled components. Gold contacts extracted, plastics shredded for pelletizing.');
  const [updated, setUpdated] = useState(false);

  const handleUpdateProcessing = (e: React.FormEvent) => {
    e.preventDefault();
    setUpdated(true);
    setTimeout(() => setUpdated(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-2xl font-bold font-display text-white">E-Waste Lifecycle Processing</h1>
        <p className="text-xs text-slate-400">Update processing state, mark items as reused, repaired, recycled, or disposed.</p>
      </div>

      {updated && (
        <div className="p-4 rounded-2xl bg-eco-950/80 border border-eco-500 text-eco-300 text-xs font-bold text-center flex items-center justify-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-eco-400" /> Processing Record & User Points Updated Successfully!
        </div>
      )}

      <form onSubmit={handleUpdateProcessing} className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Select E-Waste Item</label>
          <select className="w-full px-4 py-2.5 rounded-xl glass-input text-xs">
            <option value="1" className="bg-slate-900">EWP-2026-001001 — MacBook Pro 13-inch (Aarav Sharma)</option>
            <option value="2" className="bg-slate-900">EWP-2026-001002 — Samsung Galaxy S10 (Priya Sundaram)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">New Processing Status *</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { id: 'RECYCLE', label: '♻️ Recycle', icon: RefreshCw },
              { id: 'REUSE', label: '🔄 Reuse', icon: CheckCircle2 },
              { id: 'REPAIR', label: '🔧 Repair', icon: Wrench },
              { id: 'DONATED', label: '🎁 Donated', icon: Gift },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStatus(opt.id)}
                className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                  status === opt.id
                    ? 'bg-eco-500/20 text-eco-400 border-eco-500 shadow-md'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Processing Audit Notes</label>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Record material extraction details, repair steps, or disposal compliance..."
            className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2">Upload Processing Evidence Photos</label>
          <div className="flex items-center gap-3">
            <label className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer flex items-center gap-2">
              <Camera className="w-4 h-4 text-eco-400" /> Upload Shredding/Dismantling Evidence
              <input type="file" className="hidden" />
            </label>
            <span className="text-[11px] text-slate-500">JPG/PNG up to 10MB</span>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-4 rounded-2xl gradient-bg text-slate-950 font-bold text-xs hover:scale-[1.01] transition-all shadow-xl"
        >
          Commit Lifecycle Record & Grant User Impact Points
        </button>
      </form>
    </div>
  );
};

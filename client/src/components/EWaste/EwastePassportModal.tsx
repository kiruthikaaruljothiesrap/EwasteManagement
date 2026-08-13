import React from 'react';
import { X, QrCode, ShieldCheck, Cpu, Calendar, User, MapPin, DollarSign, CheckCircle2, History } from 'lucide-react';

interface EwastePassportModalProps {
  item: any;
  history?: any[];
  onClose: () => void;
}

export const EwastePassportModal: React.FC<EwastePassportModalProps> = ({ item, history = [], onClose }) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-2xl glass-panel rounded-3xl border border-eco-500/30 overflow-hidden shadow-2xl animate-fade-in max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="p-6 gradient-bg flex justify-between items-center text-slate-950">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-950/20 backdrop-blur-md flex items-center justify-center text-white border border-white/20">
              <QrCode className="w-7 h-7" />
            </div>
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-900">
                Official Digital Chain of Custody
              </div>
              <h3 className="text-xl font-bold font-display text-slate-950">E-Waste Passport</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-950/20 flex items-center justify-center text-slate-950 hover:bg-slate-950/40 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Passport Card Content */}
        <div className="p-6 space-y-6">
          {/* Main ID & Badge */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
            <div>
              <span className="text-xs text-slate-400 block font-mono">DIGITAL ID (PASSPORT NUMBER)</span>
              <span className="text-2xl font-extrabold text-eco-400 font-mono tracking-wider">{item.ewasteIdStr}</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-eco-500/20 border border-eco-500/40 text-eco-400 text-xs font-bold">
              <ShieldCheck className="w-4 h-4" /> VERIFIED PASSPORT
            </div>
          </div>

          {/* Device & Owner Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="glass-card p-4 rounded-xl border border-slate-800 space-y-2">
              <div className="text-xs text-slate-400 uppercase font-bold flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-eco-400" /> Device Specifications
              </div>
              <p className="text-sm font-bold text-white">{item.productName}</p>
              <div className="text-xs text-slate-300 space-y-1">
                <p>Category: <span className="text-white font-semibold">{item.category}</span></p>
                <p>Brand / Model: <span className="text-white font-semibold">{item.brand} ({item.model})</span></p>
                <p>Condition: <span className="text-eco-400 font-semibold">{item.condition}</span></p>
                <p>Weight: <span className="text-white font-semibold">{item.weightKg} kg</span></p>
              </div>
            </div>

            <div className="glass-card p-4 rounded-xl border border-slate-800 space-y-2">
              <div className="text-xs text-slate-400 uppercase font-bold flex items-center gap-1.5">
                <User className="w-4 h-4 text-teal-400" /> Custody Details
              </div>
              <p className="text-sm font-bold text-white">{item.userName || 'Registered Owner'}</p>
              <div className="text-xs text-slate-300 space-y-1">
                <p>Listing Type: <span className="text-amber-400 font-semibold">{item.listingType}</span></p>
                <p>Location: <span className="text-white font-semibold">{item.location?.city || 'Madurai'}</span></p>
                <p>Assigned Vendor: <span className="text-eco-400 font-semibold">{item.assignedVendorName || 'Unassigned'}</span></p>
                <p>Current Status: <span className="text-emerald-400 font-semibold">{item.status}</span></p>
              </div>
            </div>
          </div>

          {/* AI Recommended Classification */}
          <div className="p-4 rounded-2xl bg-eco-950/30 border border-eco-500/30">
            <h4 className="text-xs font-bold uppercase tracking-wider text-eco-400 mb-2">AI Classification & Recommendation</h4>
            <p className="text-xs text-slate-200 font-semibold mb-1">
              Action: <span className="text-eco-300 font-extrabold">{item.classification?.type}</span> ({Math.round((item.classification?.confidence || 0.9) * 100)}% Confidence)
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">{item.classification?.reason}</p>
          </div>

          {/* Chain of Custody Audit Trail */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
              <History className="w-4 h-4 text-eco-400" /> Immutable Chain of Custody Logs
            </h4>
            <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
              {history.length > 0 ? (
                history.map((log: any, idx: number) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex justify-between items-center text-xs">
                    <div>
                      <span className="font-bold text-slate-200">{log.newStatus}</span>
                      <p className="text-[11px] text-slate-400">{log.notes || 'Status updated'}</p>
                    </div>
                    <div className="text-right text-[11px] text-slate-400">
                      <span>{log.updatedBy}</span>
                      <span className="block text-[10px] text-slate-400">{new Date(log.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 text-center">
                  Passport created at submission. Pending status updates.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800/80 flex justify-between items-center bg-slate-900/50">
          <span className="text-[11px] text-slate-400 font-mono">Secured by EcoLoop Digital Ledger</span>
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold rounded-xl gradient-bg text-slate-950 hover:opacity-90"
          >
            Close Passport
          </button>
        </div>
      </div>
    </div>
  );
};

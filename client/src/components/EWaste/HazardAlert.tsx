import React from 'react';
import { AlertTriangle, ShieldAlert, Flame, Ban, CheckCircle } from 'lucide-react';

interface HazardAlertProps {
  hazardLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' | string;
  category: string;
  details?: string[];
}

export const HazardAlert: React.FC<HazardAlertProps> = ({ hazardLevel, category, details }) => {
  if (hazardLevel === 'LOW') return null;

  const isCritical = hazardLevel === 'CRITICAL' || hazardLevel === 'HIGH';

  return (
    <div
      className={`p-5 rounded-2xl border transition-all ${
        isCritical
          ? 'bg-red-950/40 border-red-500/40 text-red-200'
          : 'bg-amber-950/40 border-amber-500/40 text-amber-200'
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`p-2.5 rounded-xl ${
            isCritical ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
          }`}
        >
          <AlertTriangle className="w-6 h-6 animate-pulse" />
        </div>
        <div className="space-y-2 flex-1">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-sm uppercase tracking-wider flex items-center gap-2">
              <span>⚠️ HAZARDOUS E-WASTE ALERT</span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${
                  isCritical ? 'bg-red-500/30 text-red-300 border border-red-400' : 'bg-amber-500/30 text-amber-300 border border-amber-400'
                }`}
              >
                {hazardLevel} RISK
              </span>
            </h4>
          </div>

          <p className="text-xs leading-relaxed opacity-90">
            This {category} contains substances that are toxic to soil, water, and human health if improperly handled.
          </p>

          {/* Safety Directives */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 text-[11px] font-semibold">
            <div className="flex items-center gap-1.5 bg-black/30 px-3 py-2 rounded-lg border border-red-500/20 text-red-300">
              <Flame className="w-4 h-4 text-red-400 shrink-0" />
              <span>DO NOT BURN</span>
            </div>
            <div className="flex items-center gap-1.5 bg-black/30 px-3 py-2 rounded-lg border border-red-500/20 text-red-300">
              <Ban className="w-4 h-4 text-red-400 shrink-0" />
              <span>DO NOT DISMANTE</span>
            </div>
            <div className="flex items-center gap-1.5 bg-black/30 px-3 py-2 rounded-lg border border-eco-500/30 text-eco-300">
              <CheckCircle className="w-4 h-4 text-eco-400 shrink-0" />
              <span>HAND TO RECYCLER</span>
            </div>
          </div>

          {/* Hazard details if present */}
          {details && details.length > 0 && (
            <div className="pt-2 border-t border-red-500/20">
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Identified Hazard Constituents:</span>
              <ul className="list-disc list-inside text-xs space-y-0.5 text-slate-300">
                {details.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

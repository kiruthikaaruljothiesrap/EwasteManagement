import React from 'react';
import {
  CheckCircle2,
  Clock,
  Truck,
  Search,
  Wrench,
  RefreshCw,
  CheckCheck,
} from 'lucide-react';
import type { EwasteStatus } from '../../types';

interface LifecycleTrackerProps {
  currentStatus: EwasteStatus | string;
}

export const LifecycleTracker: React.FC<LifecycleTrackerProps> = ({ currentStatus }) => {
  const steps = [
    { key: 'SUBMITTED', label: 'Submitted', icon: Clock },
    { key: 'MATCHED', label: 'Vendor Matched', icon: Search },
    { key: 'PICKUP_SCHEDULED', label: 'Pickup Scheduled', icon: Truck },
    { key: 'PICKED_UP', label: 'Picked Up', icon: Truck },
    { key: 'INSPECTING', label: 'Inspecting', icon: Wrench },
    { key: 'RECYCLE', label: 'Processed / Recycled', icon: RefreshCw },
    { key: 'COMPLETED', label: 'Completed', icon: CheckCheck },
  ];

  const getStepIndex = (status: string) => {
    switch (status) {
      case 'SUBMITTED':
        return 0;
      case 'MATCHED':
        return 1;
      case 'PICKUP_SCHEDULED':
        return 2;
      case 'PICKED_UP':
        return 3;
      case 'INSPECTING':
        return 4;
      case 'REPAIR':
      case 'REUSE':
      case 'REFURBISH':
      case 'RECYCLE':
      case 'DONATED':
      case 'SOLD':
      case 'DISPOSED':
        return 5;
      case 'COMPLETED':
        return 6;
      default:
        return 0;
    }
  };

  const currentIndex = getStepIndex(currentStatus);

  return (
    <div className="w-full py-6 px-4 glass-card rounded-2xl">
      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-6 flex items-center gap-2">
        <RefreshCw className="w-4 h-4 text-eco-400" /> Digital E-Waste Chain of Custody Timeline
      </div>

      <div className="relative flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Connector Line for Desktop */}
        <div className="hidden md:block absolute top-5 left-8 right-8 h-1 bg-slate-800 -z-0">
          <div
            className="h-full bg-gradient-to-r from-eco-500 to-teal-400 transition-all duration-500"
            style={{ width: `${(currentIndex / (steps.length - 1)) * 100}%` }}
          />
        </div>

        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isDone = idx <= currentIndex;
          const isCurrent = idx === currentIndex;

          return (
            <div key={step.key} className="flex md:flex-col items-center gap-3 md:gap-2 z-10 w-full md:w-auto">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs transition-all ${
                  isCurrent
                    ? 'gradient-bg text-slate-950 shadow-lg shadow-eco-500/30 scale-110 ring-4 ring-eco-500/20'
                    : isDone
                    ? 'bg-eco-500/20 text-eco-400 border border-eco-500/40'
                    : 'bg-slate-800 text-slate-500 border border-slate-700'
                }`}
              >
                {isDone && !isCurrent ? <CheckCircle2 className="w-5 h-5 text-eco-400" /> : <Icon className="w-5 h-5" />}
              </div>
              <div className="text-left md:text-center">
                <span
                  className={`text-xs font-semibold block ${
                    isCurrent ? 'text-eco-400' : isDone ? 'text-slate-200' : 'text-slate-500'
                  }`}
                >
                  {step.label}
                </span>
                {isCurrent && (
                  <span className="inline-block mt-0.5 text-[10px] px-2 py-0.5 rounded-full bg-eco-500/20 text-eco-400 border border-eco-500/30 animate-pulse">
                    Active State
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

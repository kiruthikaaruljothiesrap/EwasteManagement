import React from 'react';
import { GraduationCap, Flame, Trash2, RefreshCw, AlertTriangle, ShieldCheck, ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AwarenessPage: React.FC = () => {
  return (
    <div className="space-y-16 max-w-5xl mx-auto pb-16">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-eco-500/30 text-eco-400 text-xs font-bold uppercase tracking-wider">
          <GraduationCap className="w-4 h-4" /> Environmental Awareness Academy
        </div>
        <h1 className="text-4xl font-extrabold font-display text-white">Why E-Waste Responsible Processing Matters</h1>
        <p className="text-slate-300 text-sm max-w-2xl mx-auto">
          Electronic waste contains toxic heavy metals alongside recoverable gold, silver, and copper. Understand the journey and lifecycle of discarded devices.
        </p>
      </div>

      {/* Interactive Diagram: What Happens If E-Waste Is Improperly Disposed? */}
      <section className="glass-panel p-8 sm:p-12 rounded-3xl border border-slate-800 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold font-display text-white">
            "What Happens If E-Waste Is Improperly Disposed?"
          </h2>
          <p className="text-xs text-slate-400">Comparing toxic open disposal versus EcoLoop certified recycling</p>
        </div>

        {/* Vertical Journey Diagram */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Path 1: Burning E-Waste */}
          <div className="glass-card p-6 rounded-2xl border border-red-500/30 space-y-3 bg-red-950/20">
            <div className="p-3 w-fit rounded-xl bg-red-500/20 text-red-400">
              <Flame className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-red-200">🔥 Uncontrolled Burning</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Open cable burning releases dioxins, furans, and toxic lead fumes directly into ambient air causing severe respiratory damage.
            </p>
          </div>

          {/* Path 2: Landfill */}
          <div className="glass-card p-6 rounded-2xl border border-amber-500/30 space-y-3 bg-amber-950/20">
            <div className="p-3 w-fit rounded-xl bg-amber-500/20 text-amber-400">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-amber-200">🗑️ Municipal Landfill</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Rainwater leaches heavy metals (Mercury, Cadmium) into soil aquifers, permanently contaminating local groundwater drinking sources.
            </p>
          </div>

          {/* Path 3: EcoLoop Circular Recycling */}
          <div className="glass-card p-6 rounded-2xl border border-eco-500/40 space-y-3 bg-eco-950/30">
            <div className="p-3 w-fit rounded-xl bg-eco-500/20 text-eco-400">
              <RefreshCw className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-eco-300">♻️ EcoLoop Recycling</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Certified mechanical shredding isolates plastics, extracts gold/copper contacts, and safely neutralizes battery chemicals.
            </p>
          </div>
        </div>
      </section>

      {/* Hazardous Substance Educational Table */}
      <section className="glass-panel p-8 rounded-3xl border border-slate-800 space-y-4">
        <h2 className="text-xl font-bold font-display text-white flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-400" /> Key Hazardous Toxins in E-Waste
        </h2>

        <div className="space-y-2 text-xs">
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <span className="font-bold text-white">Lead (Pb)</span>
            <span className="text-slate-400">Found in Solder, CRT Glass</span>
            <span className="text-red-400 font-semibold">Causes nervous system damage</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <span className="font-bold text-white">Mercury (Hg)</span>
            <span className="text-slate-400">Found in Switches, Backlights</span>
            <span className="text-red-400 font-semibold">Bioaccumulates in aquatic food chain</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <span className="font-bold text-white">Cadmium (Cd)</span>
            <span className="text-slate-400">Found in Ni-Cd Batteries, Resistors</span>
            <span className="text-red-400 font-semibold">Kidney & bone toxicity</span>
          </div>
        </div>
      </section>
    </div>
  );
};

import React from 'react';
import { Leaf, Award, Recycle, CheckCircle2, ShieldCheck, Heart } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

export const ImpactDashboard: React.FC = () => {
  const pieData = [
    { name: 'Recycled', value: 60, color: '#22c55e' },
    { name: 'Reused / Repaired', value: 25, color: '#0ea5e9' },
    { name: 'Donated', value: 15, color: '#f59e0b' },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="gradient-bg p-8 rounded-3xl text-slate-950 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950/20 text-slate-950 text-xs font-bold uppercase tracking-wider mb-2">
            <Leaf className="w-3.5 h-3.5" /> Personal Ecological Story
          </div>
          <h1 className="text-3xl font-extrabold font-display">My Environmental Impact</h1>
          <p className="text-slate-900 font-medium text-xs sm:text-sm">
            Tracking your contribution to zero-landfill electronic waste recycling.
          </p>
        </div>
      </div>

      {/* Progress Bar 80% Responsibly Managed */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <div className="flex justify-between items-center text-xs font-bold">
          <span className="text-slate-300 uppercase tracking-wider">Your Responsible Processing Rate</span>
          <span className="text-eco-400 font-mono text-sm">80% Managed</span>
        </div>
        <div className="w-full h-4 bg-slate-800 rounded-full overflow-hidden p-0.5">
          <div className="h-full bg-gradient-to-r from-eco-500 to-teal-400 rounded-full transition-all duration-1000 w-[80%]" />
        </div>
        <p className="text-xs text-slate-400">
          🌱 You have responsibly processed 4 out of 5 submitted electronic devices!
        </p>
      </div>

      {/* 4 Impact Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">CO₂ Emissions Prevented</span>
          <span className="text-2xl font-extrabold text-eco-400">34.2 kg</span>
          <span className="text-[11px] text-slate-400 block">Equivalent to planting 2 trees</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Landfill Diverted</span>
          <span className="text-2xl font-extrabold text-teal-400">18.5 kg</span>
          <span className="text-[11px] text-slate-400 block">Zero soil heavy metal contamination</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Water Saved</span>
          <span className="text-2xl font-extrabold text-blue-400">1,420 Liters</span>
          <span className="text-[11px] text-slate-400 block">Mining water conservation</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Precious Gold Recovered</span>
          <span className="text-2xl font-extrabold text-amber-400">0.85 grams</span>
          <span className="text-[11px] text-slate-400 block">From circuit board contacts</span>
        </div>
      </div>

      {/* Pie Chart & Material Recovery Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">Processing Method Distribution</h3>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">Materials Recovered Breakdown</h3>
          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex justify-between items-center">
              <span className="text-slate-300 font-semibold">Copper Wiring & Components</span>
              <span className="text-eco-400 font-extrabold">2.1 kg</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex justify-between items-center">
              <span className="text-slate-300 font-semibold">High-Purity Aluminum Chassis</span>
              <span className="text-teal-400 font-extrabold">3.8 kg</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex justify-between items-center">
              <span className="text-slate-300 font-semibold">Recyclable Polymer Plastics</span>
              <span className="text-amber-400 font-extrabold">5.4 kg</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

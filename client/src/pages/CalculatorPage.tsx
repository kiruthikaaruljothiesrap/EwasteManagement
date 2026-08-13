import React, { useState } from 'react';
import { Calculator, Leaf, DollarSign, AlertTriangle, ShieldCheck, RefreshCw } from 'lucide-react';

export const CalculatorPage: React.FC = () => {
  // Value Calculator State
  const [valCategory, setValCategory] = useState('Laptop');
  const [valAge, setValAge] = useState(3);
  const [valCondition, setValCondition] = useState('PARTIALLY_WORKING');
  const [valWeight, setValWeight] = useState(1.5);
  const [valQty, setValQty] = useState(1);

  // Environmental Impact Calculator State
  const [impCategory, setImpCategory] = useState('Mobile Phone');
  const [impQty, setImpQty] = useState(3);
  const [impWeight, setImpWeight] = useState(0.5);

  // Calculations
  let basePrice = 500;
  if (valCategory === 'Laptop') basePrice = 3500;
  if (valCategory === 'Mobile Phone') basePrice = 2000;
  if (valCategory === 'Computer') basePrice = 2500;
  if (valCategory === 'Television') basePrice = 1800;
  if (valCategory === 'Refrigerator') basePrice = 4000;

  const ageMult = Math.max(0.2, 1 - valAge * 0.1);
  const condMult = valCondition === 'WORKING' ? 1.0 : valCondition === 'PARTIALLY_WORKING' ? 0.7 : 0.3;

  const estimatedMarketMin = Math.round(basePrice * ageMult * condMult * valQty * 0.85);
  const estimatedMarketMax = Math.round(basePrice * ageMult * condMult * valQty * 1.3);
  const scrapValue = Math.round((valWeight * 110 + basePrice * 0.15) * valQty);
  const donationValue = Math.round((estimatedMarketMin + estimatedMarketMax) / 2);

  // Environmental Impact Metrics
  const co2Saved = Math.round(impWeight * impQty * 2.8 * 10) / 10;
  const landfillDiverted = Math.round(impWeight * impQty * 0.95 * 10) / 10;
  const waterSaved = Math.round(impWeight * impQty * 140);
  const copperRecovered = Math.round(impWeight * impQty * 0.15 * 100) / 100;
  const goldRecovered = Math.round(impWeight * impQty * 0.04 * 100) / 100;

  return (
    <div className="space-y-12 max-w-5xl mx-auto pb-12">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold font-display text-white">E-Waste Smart Calculators</h1>
        <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto">
          Estimate resale value, scrap potential, and educational environmental impact metrics.
        </p>
      </div>

      {/* 1. E-Waste Value Calculator */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="p-3 rounded-2xl bg-eco-500/20 text-eco-400">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold font-display text-white">💰 E-Waste Market Value Calculator</h2>
            <p className="text-xs text-slate-400">Estimate market price range, scrap value, and potential donation value.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Controls */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Product Category</label>
              <select
                value={valCategory}
                onChange={(e) => setValCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
              >
                <option value="Laptop" className="bg-slate-900">Laptop</option>
                <option value="Mobile Phone" className="bg-slate-900">Mobile Phone</option>
                <option value="Computer" className="bg-slate-900">Computer / PC</option>
                <option value="Television" className="bg-slate-900">Television</option>
                <option value="Refrigerator" className="bg-slate-900">Refrigerator</option>
                <option value="Battery" className="bg-slate-900">Battery</option>
              </select>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>Product Age</span>
                <span className="text-eco-400">{valAge} Years Old</span>
              </div>
              <input
                type="range"
                min="0"
                max="15"
                value={valAge}
                onChange={(e) => setValAge(Number(e.target.value))}
                className="w-full accent-eco-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Working Condition</label>
              <select
                value={valCondition}
                onChange={(e) => setValCondition(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
              >
                <option value="WORKING" className="bg-slate-900">🟢 Working (Fully Operational)</option>
                <option value="PARTIALLY_WORKING" className="bg-slate-900">🟡 Partially Working</option>
                <option value="NOT_WORKING" className="bg-slate-900">🔴 Not Working / Defective</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  value={valWeight}
                  onChange={(e) => setValWeight(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Quantity</label>
                <input
                  type="number"
                  min="1"
                  value={valQty}
                  onChange={(e) => setValQty(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
                />
              </div>
            </div>
          </div>

          {/* Results Output */}
          <div className="glass-card p-6 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Estimated Value Range</span>
              <div className="p-4 rounded-2xl bg-eco-950/40 border border-eco-500/30 text-center">
                <span className="text-3xl font-extrabold gradient-text">
                  ₹{estimatedMarketMin.toLocaleString()} – ₹{estimatedMarketMax.toLocaleString()}
                </span>
                <span className="text-[11px] text-eco-300 block mt-1 font-semibold">
                  Recommended Action: {valCondition === 'WORKING' ? '🟢 Sell / Refurbish' : '🔴 Scrap Recycling'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase block font-bold">Estimated Scrap Value</span>
                  <span className="text-base font-bold text-white">₹{scrapValue.toLocaleString()}</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase block font-bold">Potential Donation Value</span>
                  <span className="text-base font-bold text-amber-400">₹{donationValue.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 leading-tight">
              ⚠️ Clearly labeled as estimated reference values based on current regional recycling tariffs. Final offer set upon vendor inspection.
            </p>
          </div>
        </div>
      </div>

      {/* 2. Environmental Impact Calculator */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400">
            <Leaf className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold font-display text-white">🌎 "E-Waste Environmental Impact Calculator"</h2>
            <p className="text-xs text-slate-400">Calculate educational estimates of CO₂ savings, landfill diversion, and material recovery opportunity.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">E-Waste Category</label>
              <select
                value={impCategory}
                onChange={(e) => setImpCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
              >
                <option value="Mobile Phone" className="bg-slate-900">Mobile Phone</option>
                <option value="Laptop" className="bg-slate-900">Laptop</option>
                <option value="Battery" className="bg-slate-900">Battery</option>
                <option value="Monitor" className="bg-slate-900">Monitor</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Quantity</label>
                <input
                  type="number"
                  min="1"
                  value={impQty}
                  onChange={(e) => setImpQty(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Total Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  value={impWeight}
                  onChange={(e) => setImpWeight(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
                />
              </div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Estimated Environmental Benefits</span>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30">
                <span className="text-[10px] text-emerald-400 font-bold uppercase block">CO₂ Prevented</span>
                <span className="text-xl font-extrabold text-white">{co2Saved} kg</span>
              </div>
              <div className="p-3 rounded-xl bg-teal-950/30 border border-teal-500/30">
                <span className="text-[10px] text-teal-400 font-bold uppercase block">Landfill Diverted</span>
                <span className="text-xl font-extrabold text-white">{landfillDiverted} kg</span>
              </div>
              <div className="p-3 rounded-xl bg-blue-950/30 border border-blue-500/30">
                <span className="text-[10px] text-blue-400 font-bold uppercase block">Water Saved</span>
                <span className="text-xl font-extrabold text-white">{waterSaved} L</span>
              </div>
              <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/30">
                <span className="text-[10px] text-amber-400 font-bold uppercase block">Copper Recovered</span>
                <span className="text-xl font-extrabold text-white">{copperRecovered} kg</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 leading-tight border-t border-slate-800 pt-3">
              Disclaimer: Environmental impact values are estimates based on UN Global E-Waste Monitor dataset coefficients for awareness purposes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

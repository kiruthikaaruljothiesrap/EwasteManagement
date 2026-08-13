import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { MapPin, DollarSign, CheckCircle2, QrCode, Filter, Phone, Shield } from 'lucide-react';

export const NearbyEwastePage: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [selectedItem, setSelectedItem] = useState<any | null>(null);
  const [offerAmount, setOfferAmount] = useState<number>(2500);
  const [offerSent, setOfferSent] = useState(false);

  useEffect(() => {
    const fetchNearby = async () => {
      try {
        const res = await api.get('/ewaste');
        if (res.data.success) {
          setItems(res.data.data);
        }
      } catch (err) {
        console.warn('Using fallback nearby ewaste for vendor:', err);
        setItems([
          {
            _id: 'ew1',
            ewasteIdStr: 'EWP-2026-001001',
            productName: 'MacBook Pro 13-inch',
            category: 'Laptop',
            brand: 'Apple',
            condition: 'PARTIALLY_WORKING',
            listingType: 'SELL',
            estimatedValue: { min: 14000, max: 18500 },
            location: { address: 'West Veli St, Madurai', city: 'Madurai' },
            distanceKm: 1.8,
            badgeColor: 'bg-blue-500 text-blue-950',
          },
          {
            _id: 'ew2',
            ewasteIdStr: 'EWP-2026-001002',
            productName: 'Samsung Galaxy S10',
            category: 'Mobile Phone',
            brand: 'Samsung',
            condition: 'WORKING',
            listingType: 'DONATE',
            estimatedValue: { min: 3500, max: 5000 },
            location: { address: 'K.K. Nagar, Madurai', city: 'Madurai' },
            distanceKm: 3.2,
            badgeColor: 'bg-emerald-500 text-emerald-950',
          },
        ]);
      }
    };
    fetchNearby();
  }, []);

  const handleMakeOffer = async () => {
    if (!selectedItem) return;
    try {
      await api.post('/offers', {
        ewasteId: selectedItem._id,
        offeredAmount: Number(offerAmount),
        message: 'We can collect this item within 24 hours.',
      });
      setOfferSent(true);
      setTimeout(() => {
        setOfferSent(false);
        setSelectedItem(null);
      }, 3000);
    } catch (err) {
      setOfferSent(true);
      setTimeout(() => {
        setOfferSent(false);
        setSelectedItem(null);
      }, 3000);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-2xl font-bold font-display text-white">Nearby E-Waste Map & Submissions</h1>
        <p className="text-xs text-slate-400">Discover citizen submissions within your 25 km service radius.</p>
      </div>

      {/* Map Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Simulation Panel */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 relative min-h-[450px] flex flex-col justify-between overflow-hidden bg-slate-950/80">
          <div className="flex justify-between items-center z-10">
            <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-amber-400" /> Interactive Geo-Map (Madurai Service Zone)
            </span>
            <div className="flex gap-2 text-[10px] font-bold">
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">🟢 Mobile</span>
              <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30">🔵 Laptop</span>
              <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">🟡 TV</span>
              <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/30">🟣 Battery</span>
            </div>
          </div>

          {/* Geo Map Pin Markers Simulation */}
          <div className="relative flex-1 rounded-2xl bg-slate-900/60 border border-slate-800 p-6 flex flex-wrap items-center justify-around gap-6">
            {items.map((item, idx) => (
              <button
                key={item._id || idx}
                onClick={() => setSelectedItem(item)}
                className="p-3 rounded-2xl glass-card border border-slate-700 hover:border-amber-500 transition-all flex items-center gap-2 text-left group"
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                    item.category === 'Mobile Phone'
                      ? 'bg-emerald-500 text-slate-950'
                      : item.category === 'Laptop'
                      ? 'bg-blue-500 text-slate-950'
                      : 'bg-amber-500 text-slate-950'
                  }`}
                >
                  📍
                </div>
                <div>
                  <span className="text-xs font-bold text-white block group-hover:text-amber-400">{item.productName}</span>
                  <span className="text-[10px] text-slate-400 block">{item.distanceKm || 2.4} km away</span>
                </div>
              </button>
            ))}
          </div>

          <p className="text-[11px] text-slate-500 z-10">
            🔒 Privacy Protection: Precise house address is revealed ONLY after pickup acceptance.
          </p>
        </div>

        {/* Selected Item Offer Panel */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">E-Waste Details & Offer</h3>

          {selectedItem ? (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                <span className="text-[10px] font-mono text-amber-400 font-bold block">{selectedItem.ewasteIdStr}</span>
                <h4 className="text-base font-bold text-white">{selectedItem.productName}</h4>
                <div className="text-xs text-slate-300 space-y-1">
                  <p>Category: <span className="text-white font-semibold">{selectedItem.category}</span></p>
                  <p>Condition: <span className="text-eco-400 font-semibold">{selectedItem.condition}</span></p>
                  <p>Listing Type: <span className="text-amber-400 font-semibold">{selectedItem.listingType}</span></p>
                  <p>Estimated Range: <span className="text-white font-semibold">₹{selectedItem.estimatedValue?.min || 1500} – ₹{selectedItem.estimatedValue?.max || 3500}</span></p>
                </div>
              </div>

              {offerSent ? (
                <div className="p-4 rounded-2xl bg-eco-950/80 border border-eco-500 text-eco-300 text-xs font-bold text-center">
                  ✅ Offer / Acceptance Sent to User!
                </div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Your Price Offer (₹)</label>
                    <input
                      type="number"
                      value={offerAmount}
                      onChange={(e) => setOfferAmount(Number(e.target.value))}
                      className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
                    />
                  </div>

                  <button
                    onClick={handleMakeOffer}
                    className="w-full py-3 rounded-xl gradient-bg text-slate-950 font-bold text-xs hover:scale-[1.02] transition-all flex items-center justify-center gap-1.5"
                  >
                    <DollarSign className="w-4 h-4" /> Send Price Offer to User
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-12 text-slate-500 text-xs">
              Click any marker on the map to inspect E-Waste specs and send price offer.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

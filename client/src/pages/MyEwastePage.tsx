import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { PlusCircle, QrCode, Search, Filter, RefreshCw, CheckCircle2, ShieldCheck } from 'lucide-react';
import { EwastePassportModal } from '../components/EWaste/EwastePassportModal';
import { LifecycleTracker } from '../components/EWaste/LifecycleTracker';

export const MyEwastePage: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [selectedPassportItem, setSelectedPassportItem] = useState<any | null>(null);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await api.get('/ewaste/my');
        if (res.data.success) {
          setItems(res.data.data);
        }
      } catch (err) {
        console.warn('Using fallback ewaste items:', err);
        setItems([
          {
            _id: '1',
            ewasteIdStr: 'EWP-2026-001001',
            productName: 'MacBook Pro 13-inch',
            category: 'Laptop',
            brand: 'Apple',
            condition: 'PARTIALLY_WORKING',
            status: 'SUBMITTED',
            listingType: 'SELL',
            estimatedValue: { min: 14000, max: 18500 },
            weightKg: 1.4,
            createdAt: new Date(),
          },
          {
            _id: '2',
            ewasteIdStr: 'EWP-2026-001002',
            productName: 'Samsung Galaxy S10',
            category: 'Mobile Phone',
            brand: 'Samsung',
            condition: 'WORKING',
            status: 'MATCHED',
            listingType: 'DONATE',
            estimatedValue: { min: 3500, max: 5000 },
            weightKg: 0.16,
            createdAt: new Date(),
          },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  const filteredItems = items.filter((i) => {
    const matchesSearch =
      i.productName.toLowerCase().includes(search.toLowerCase()) ||
      i.ewasteIdStr.toLowerCase().includes(search.toLowerCase());
    const matchesCat = !filterCategory || i.category === filterCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-white">My Submitted E-Waste</h1>
          <p className="text-xs text-slate-400">Track chain of custody passports, pickup progress, and processing status.</p>
        </div>

        <Link
          to="/add-ewaste"
          className="px-5 py-2.5 rounded-xl gradient-bg text-slate-950 font-bold text-xs shadow-lg shadow-eco-500/20 hover:scale-105 transition-all flex items-center gap-2"
        >
          <PlusCircle className="w-4 h-4" /> Add E-Waste
        </Link>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by product name or passport ID..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-xs"
          />
        </div>

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="px-4 py-2.5 rounded-xl glass-input text-xs"
        >
          <option value="" className="bg-slate-900">All Categories</option>
          <option value="Laptop" className="bg-slate-900">Laptop</option>
          <option value="Mobile Phone" className="bg-slate-900">Mobile Phone</option>
          <option value="Television" className="bg-slate-900">Television</option>
        </select>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredItems.map((item) => (
          <div key={item._id} className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono text-eco-400 font-bold block">{item.ewasteIdStr}</span>
                <h3 className="text-lg font-bold text-white">{item.productName}</h3>
                <span className="text-xs text-slate-400">
                  {item.category} • {item.brand} ({item.condition})
                </span>
              </div>
              <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-bold border border-slate-700">
                {item.status}
              </span>
            </div>

            {/* Lifecycle progress bar preview */}
            <LifecycleTracker currentStatus={item.status} />

            <div className="flex justify-between items-center pt-2 border-t border-slate-800">
              <span className="text-xs font-bold text-eco-400">
                {item.listingType === 'DONATE' ? '🎁 Donation' : `₹${item.estimatedValue?.min || 1200} Estimated`}
              </span>

              <button
                onClick={() => setSelectedPassportItem(item)}
                className="px-4 py-1.5 rounded-lg bg-eco-500/20 text-eco-400 border border-eco-500/40 text-xs font-bold hover:bg-eco-500/30 transition-all flex items-center gap-1.5"
              >
                <QrCode className="w-3.5 h-3.5" /> View Passport
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Passport Modal */}
      {selectedPassportItem && (
        <EwastePassportModal item={selectedPassportItem} onClose={() => setSelectedPassportItem(null)} />
      )}
    </div>
  );
};

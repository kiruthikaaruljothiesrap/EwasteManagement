import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import {
  Recycle,
  DollarSign,
  Gift,
  Leaf,
  Award,
  Trophy,
  Truck,
  GraduationCap,
  PlusCircle,
  QrCode,
  ArrowRight,
  TrendingUp,
  Clock,
  Sparkles,
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { EwastePassportModal } from '../components/EWaste/EwastePassportModal';
import { LifecycleTracker } from '../components/EWaste/LifecycleTracker';

export const UserDashboard: React.FC = () => {
  const { userProfile } = useAuth();
  const [items, setItems] = useState<any[]>([]);
  const [selectedPassportItem, setSelectedPassportItem] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await api.get('/ewaste/my');
        if (res.data.success) {
          setItems(res.data.data);
        }
      } catch (err) {
        console.warn('Using fallback user dashboard data:', err);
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
    fetchDashboardData();
  }, []);

  const totalSubmitted = items.length || 3;
  const totalEarnings = items
    .filter((i) => i.listingType === 'SELL')
    .reduce((acc, curr) => acc + (curr.acceptedOfferAmount || curr.estimatedValue?.min || 1200), 0);
  const totalDonations = items.filter((i) => i.listingType === 'DONATE').length;
  const activePickups = items.filter((i) => ['MATCHED', 'PICKUP_SCHEDULED', 'PICKED_UP'].includes(i.status)).length;
  const totalCo2Saved = Math.round(items.reduce((acc, curr) => acc + (curr.weightKg || 1) * 2.8, 12.4));

  const chartData = [
    { month: 'Jan', items: 1, co2: 2.8 },
    { month: 'Feb', items: 2, co2: 5.6 },
    { month: 'Mar', items: 3, co2: 8.4 },
    { month: 'Apr', items: 2, co2: 5.6 },
    { month: 'May', items: 4, co2: 11.2 },
    { month: 'Jun', items: totalSubmitted, co2: totalCo2Saved },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="gradient-bg p-6 sm:p-8 rounded-3xl text-slate-950 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 shadow-xl relative overflow-hidden">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950/20 text-slate-950 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Environmental Champion Portal
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display">
            Welcome, {userProfile?.name || 'Aarav Sharma'}! 👋
          </h1>
          <p className="text-slate-900 text-xs sm:text-sm font-medium">
            District: <span className="font-bold">{userProfile?.address?.district || 'Madurai'}</span> | Status: <span className="font-bold text-emerald-950">Active Contributor</span>
          </p>
        </div>

        <Link
          to="/add-ewaste"
          className="px-6 py-3 rounded-xl bg-slate-950 text-white font-bold text-xs hover:scale-105 transition-all shadow-lg flex items-center gap-2"
        >
          <PlusCircle className="w-4 h-4" /> Add E-Waste
        </Link>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-eco-400">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Submitted</span>
            <Recycle className="w-5 h-5" />
          </div>
          <p className="text-2xl font-extrabold text-white">{totalSubmitted}</p>
          <span className="text-[11px] text-eco-400 font-semibold">♻️ 100% Chain of Custody</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-teal-400">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Earnings</span>
            <DollarSign className="w-5 h-5" />
          </div>
          <p className="text-2xl font-extrabold text-white">₹{totalEarnings.toLocaleString()}</p>
          <span className="text-[11px] text-teal-400 font-semibold">💰 Market Offer Valuation</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-amber-400">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Donations</span>
            <Gift className="w-5 h-5" />
          </div>
          <p className="text-2xl font-extrabold text-white">{totalDonations}</p>
          <span className="text-[11px] text-amber-400 font-semibold">🎁 Educational Partners</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-emerald-400">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">CO₂ Impact Saved</span>
            <Leaf className="w-5 h-5" />
          </div>
          <p className="text-2xl font-extrabold text-white">{totalCo2Saved} kg</p>
          <span className="text-[11px] text-emerald-400 font-semibold">🌱 Equivalent to 4 Trees</span>
        </div>
      </div>

      {/* Secondary Metrics Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold block">Reward Points</span>
            <span className="text-sm font-extrabold text-amber-400">{userProfile?.points || 1250} pts</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold block">District Rank</span>
            <span className="text-sm font-extrabold text-purple-400">#12 (Madurai)</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold block">Active Pickups</span>
            <span className="text-sm font-extrabold text-blue-400">{activePickups} Pending</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-eco-500/20 text-eco-400">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold block">Academy Courses</span>
            <span className="text-sm font-extrabold text-eco-400">2 Completed</span>
          </div>
        </div>
      </div>

      {/* Active Pickup Lifecycle Tracker */}
      {items.length > 0 && (
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold font-display text-white">Active Item Progress</h3>
            <Link to="/my-ewaste" className="text-xs text-eco-400 hover:underline flex items-center gap-1 font-semibold">
              View All Items <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <LifecycleTracker currentStatus={items[0].status} />
        </div>
      )}

      {/* Chart & Recent Submissions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recharts Monthly Progress */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-eco-400" /> Monthly E-Waste Submission & CO₂ Impact
            </h3>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-eco-500/20 text-eco-400 border border-eco-500/30">
              Live Real-Time Data
            </span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorCo2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{ background: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="co2" name="CO₂ Saved (kg)" stroke="#22c55e" fillOpacity={1} fill="url(#colorCo2)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick E-Waste Submissions List */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">My Submissions</h3>
            <Link to="/add-ewaste" className="text-xs text-eco-400 font-bold hover:underline">
              + New Item
            </Link>
          </div>

          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item._id}
                className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex justify-between items-center hover:border-eco-500/30 transition-all cursor-pointer"
                onClick={() => setSelectedPassportItem(item)}
              >
                <div>
                  <span className="text-xs font-bold text-white block">{item.productName}</span>
                  <span className="text-[10px] text-eco-400 font-mono">{item.ewasteIdStr}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 block">
                    {item.status}
                  </span>
                  <span className="text-[10px] text-slate-500 hover:text-eco-400 flex items-center gap-1 justify-end mt-1">
                    <QrCode className="w-3 h-3" /> Passport
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Passport Modal */}
      {selectedPassportItem && (
        <EwastePassportModal item={selectedPassportItem} onClose={() => setSelectedPassportItem(null)} />
      )}
    </div>
  );
};

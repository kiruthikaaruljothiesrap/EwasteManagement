import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import {
  Store,
  Truck,
  CheckCircle,
  TrendingUp,
  Award,
  RefreshCw,
  Star,
  MapPin,
  ShieldCheck,
  BarChart3,
  ArrowRight,
  Package,
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

export const VendorDashboard: React.FC = () => {
  const [analytics, setAnalytics] = useState<any | null>(null);

  useEffect(() => {
    const fetchVendorStats = async () => {
      try {
        const res = await api.get('/analytics/vendor');
        if (res.data.success) {
          setAnalytics(res.data.data);
        }
      } catch (err) {
        console.warn('Using fallback vendor stats:', err);
        setAnalytics({
          vendor: { businessName: 'GreenTech Recycling Hub', rating: 4.9 },
          kpi: {
            totalPickups: 38,
            completedPickups: 32,
            totalAssigned: 42,
            recycledCount: 22,
            reusedCount: 12,
            repairedCount: 4,
            totalProcessedKg: 820,
          },
        });
      }
    };
    fetchVendorStats();
  }, []);

  const chartData = [
    { category: 'Mobile', count: 12 },
    { category: 'Laptop', count: 9 },
    { category: 'TV', count: 4 },
    { category: 'Battery', count: 8 },
    { category: 'Computer', count: 5 },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Vendor Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-amber-900/60 via-slate-900 to-slate-950 border border-amber-500/30 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 shadow-xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-500/40">
            <Store className="w-3.5 h-3.5" /> Verified Recycler Operations
          </div>
          <h1 className="text-3xl font-extrabold font-display">
            {analytics?.vendor?.businessName || 'GreenTech Recycling Hub'}
          </h1>
          <p className="text-xs text-slate-300 flex items-center gap-2 font-medium">
            <ShieldCheck className="w-4 h-4 text-eco-400" /> Authorized Collection Partner | Service Area: Madurai (25 km)
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 font-extrabold text-sm flex items-center gap-1.5">
            <Star className="w-4 h-4 fill-amber-400" /> {analytics?.vendor?.rating || 4.9} Rating
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Assigned E-Waste</span>
          <span className="text-2xl font-extrabold text-white">{analytics?.kpi?.totalAssigned || 42} Items</span>
          <span className="text-[11px] text-eco-400 font-semibold block">📦 Active Queue</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Pending Pickups</span>
          <span className="text-2xl font-extrabold text-amber-400">6 Pending</span>
          <span className="text-[11px] text-amber-400 font-semibold block">🚚 Scheduled Pickups</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Recycled & Processed</span>
          <span className="text-2xl font-extrabold text-teal-400">{analytics?.kpi?.recycledCount || 22} Items</span>
          <span className="text-[11px] text-teal-400 font-semibold block">♻️ Material Recovery</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Total Volume</span>
          <span className="text-2xl font-extrabold text-emerald-400">{analytics?.kpi?.totalProcessedKg || 820} kg</span>
          <span className="text-[11px] text-emerald-400 font-semibold block">🌱 Processed Weight</span>
        </div>
      </div>

      {/* Quick Action Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          to="/vendor/nearby-ewaste"
          className="p-5 rounded-2xl glass-panel border border-slate-800 hover:border-amber-500/40 transition-all flex items-center justify-between group"
        >
          <div className="space-y-1">
            <span className="font-bold text-sm text-white block">Nearby E-Waste Map</span>
            <span className="text-xs text-slate-400">View user submissions on map</span>
          </div>
          <MapPin className="w-6 h-6 text-amber-400 group-hover:scale-110 transition-transform" />
        </Link>

        <Link
          to="/vendor/requests"
          className="p-5 rounded-2xl glass-panel border border-slate-800 hover:border-eco-500/40 transition-all flex items-center justify-between group"
        >
          <div className="space-y-1">
            <span className="font-bold text-sm text-white block">Pickup Requests</span>
            <span className="text-xs text-slate-400">Manage pickup schedules</span>
          </div>
          <Truck className="w-6 h-6 text-eco-400 group-hover:scale-110 transition-transform" />
        </Link>

        <Link
          to="/vendor/processing"
          className="p-5 rounded-2xl glass-panel border border-slate-800 hover:border-teal-500/40 transition-all flex items-center justify-between group"
        >
          <div className="space-y-1">
            <span className="font-bold text-sm text-white block">Lifecycle Processing</span>
            <span className="text-xs text-slate-400">Update item status & evidence</span>
          </div>
          <RefreshCw className="w-6 h-6 text-teal-400 group-hover:scale-110 transition-transform" />
        </Link>
      </div>

      {/* Analytics Chart */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-amber-400" /> Collection Volume by Category
          </h3>
        </div>
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="category" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip contentStyle={{ background: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} />
              <Bar dataKey="count" fill="#f59e0b" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

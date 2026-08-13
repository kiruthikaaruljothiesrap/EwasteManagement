import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import {
  Shield,
  Users,
  Store,
  Package,
  DollarSign,
  CheckCircle,
  AlertTriangle,
  BarChart2,
  GraduationCap,
  Award,
  RefreshCw,
  ArrowRight,
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<any | null>(null);

  useEffect(() => {
    const fetchAdminStats = async () => {
      try {
        const res = await api.get('/analytics/admin');
        if (res.data.success) {
          setStats(res.data.data);
        }
      } catch (err) {
        console.warn('Using fallback admin stats:', err);
        setStats({
          kpi: {
            totalUsers: 540,
            totalVendors: 42,
            totalEwaste: 1240,
            activePickups: 18,
            totalTransactionsAmount: 148500,
            totalCo2SavedKg: 3420,
            totalLandfillDivertedKg: 1820,
          },
          categoryDistribution: [
            { category: 'Mobile Phone', count: 420 },
            { category: 'Laptop', count: 310 },
            { category: 'Computer', count: 180 },
            { category: 'Television', count: 120 },
            { category: 'Battery', count: 210 },
          ],
        });
      }
    };
    fetchAdminStats();
  }, []);

  const pieData = [
    { name: 'Recycled', value: 45, color: '#22c55e' },
    { name: 'Reused', value: 25, color: '#0ea5e9' },
    { name: 'Repaired', value: 15, color: '#f59e0b' },
    { name: 'Donated', value: 10, color: '#a855f7' },
    { name: 'Disposed', value: 5, color: '#ef4444' },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Admin Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-purple-950 via-slate-900 to-slate-950 border border-purple-500/30 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 shadow-xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold uppercase tracking-wider border border-purple-500/40">
            <Shield className="w-3.5 h-3.5" /> Global Platform Governance
          </div>
          <h1 className="text-3xl font-extrabold font-display">Admin Control Center</h1>
          <p className="text-xs text-slate-300 font-medium">
            Monitor Users, Verify Vendors, Audit E-Waste Passports & Platform Transactions
          </p>
        </div>

        <Link
          to="/admin/vendors"
          className="px-5 py-2.5 rounded-xl bg-purple-500 text-white font-bold text-xs hover:bg-purple-600 transition-all flex items-center gap-1.5 shadow-lg"
        >
          <Store className="w-4 h-4" /> Vendor Approvals Queue
        </Link>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Total Citizens</span>
          <span className="text-2xl font-extrabold text-white">{stats?.kpi?.totalUsers || 540}</span>
          <span className="text-[11px] text-eco-400 font-semibold block">👤 Registered Users</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Active Vendors</span>
          <span className="text-2xl font-extrabold text-amber-400">{stats?.kpi?.totalVendors || 42}</span>
          <span className="text-[11px] text-amber-400 font-semibold block">🏪 Verified Recyclers</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Total E-Waste Managed</span>
          <span className="text-2xl font-extrabold text-teal-400">{stats?.kpi?.totalEwaste || 1240} Items</span>
          <span className="text-[11px] text-teal-400 font-semibold block">📦 Digital Passports</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Total Transaction Value</span>
          <span className="text-2xl font-extrabold text-emerald-400">₹{(stats?.kpi?.totalTransactionsAmount || 148500).toLocaleString()}</span>
          <span className="text-[11px] text-emerald-400 font-semibold block">💰 Circular Volume</span>
        </div>
      </div>

      {/* Analytics Recharts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">Category Distribution</h3>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats?.categoryDistribution || []}>
                <XAxis dataKey="category" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ background: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} />
                <Bar dataKey="count" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">E-Waste Final Outcome %</h3>
          <div className="h-60 w-full">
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
      </div>
    </div>
  );
};

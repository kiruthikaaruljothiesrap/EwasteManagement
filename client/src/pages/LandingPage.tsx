import React from 'react';
import { Link } from 'react-router-dom';
import {
  Recycle,
  Sparkles,
  TrendingUp,
  Heart,
  Truck,
  ShieldCheck,
  Award,
  ArrowRight,
  Leaf,
  DollarSign,
  Cpu,
  BarChart2,
  Users,
  CheckCircle2,
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="space-y-24 pb-16">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 overflow-hidden">
        {/* Glowing Ambient Backdrop */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-eco-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-eco-500/30 text-eco-400 text-xs font-bold uppercase tracking-wider animate-fade-in">
              <Sparkles className="w-4 h-4 text-eco-400" />
              <span>Smart E-Waste Circular Economy Platform</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold font-display tracking-tight text-white leading-tight">
              Give Your E-Waste a <span className="gradient-text">Second Life.</span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Sell, donate, repair, reuse, and responsibly recycle your electronic waste while making a measurable environmental impact and earning rewards.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                to="/add-ewaste"
                className="w-full sm:w-auto px-8 py-4 rounded-xl gradient-bg text-slate-950 font-bold text-sm shadow-xl shadow-eco-500/25 hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                <Recycle className="w-5 h-5" /> Manage My E-Waste
              </Link>
              <Link
                to="/awareness"
                className="w-full sm:w-auto px-8 py-4 rounded-xl glass-panel text-white font-semibold text-sm hover:border-eco-500/50 transition-all flex items-center justify-center gap-2"
              >
                📚 Learn E-Waste Impact
              </Link>
            </div>

            {/* Live Ecosystem Counters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12">
              <div className="glass-card p-4 rounded-2xl border border-slate-800 text-center">
                <span className="text-2xl sm:text-3xl font-extrabold gradient-text">10,000+</span>
                <span className="text-xs text-slate-400 block mt-1">Items Processed</span>
              </div>
              <div className="glass-card p-4 rounded-2xl border border-slate-800 text-center">
                <span className="text-2xl sm:text-3xl font-extrabold text-teal-400">500+</span>
                <span className="text-xs text-slate-400 block mt-1">Active Users</span>
              </div>
              <div className="glass-card p-4 rounded-2xl border border-slate-800 text-center">
                <span className="text-2xl sm:text-3xl font-extrabold text-amber-400">100+</span>
                <span className="text-xs text-slate-400 block mt-1">Verified Vendors</span>
              </div>
              <div className="glass-card p-4 rounded-2xl border border-slate-800 text-center">
                <span className="text-2xl sm:text-3xl font-extrabold text-emerald-400">3,400 kg</span>
                <span className="text-xs text-slate-400 block mt-1">CO₂ Prevented</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-3xl font-bold font-display text-white">How EcoLoop Works</h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            A complete 4-step digital chain of custody transforming e-waste into circular value.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="glass-card p-6 rounded-2xl border border-slate-800 relative space-y-4">
            <div className="w-12 h-12 rounded-xl bg-eco-500/20 text-eco-400 flex items-center justify-center font-bold text-lg">
              01
            </div>
            <h3 className="font-bold text-lg text-white">Add E-Waste & AI Scan</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Upload photos. AI automatically classifies category, hazard level, and estimated resale/scrap value.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-slate-800 relative space-y-4">
            <div className="w-12 h-12 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold text-lg">
              02
            </div>
            <h3 className="font-bold text-lg text-white">Sell or Donate</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Choose to list for vendor price offers or donate to educational partners and verified recyclers.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-slate-800 relative space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-lg">
              03
            </div>
            <h3 className="font-bold text-lg text-white">Verified Pickup</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Nearby verified vendors accept pickup requests and collect e-waste safely from your doorstep.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-slate-800 relative space-y-4">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold text-lg">
              04
            </div>
            <h3 className="font-bold text-lg text-white">Track & Earn Rewards</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Track processing status (Reuse/Recycle), view personal CO₂ impact, earn points, and top leaderboards.
            </p>
          </div>
        </div>
      </section>

      {/* Interconnected Portals Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-eco-500/20 relative overflow-hidden">
          <div className="text-center space-y-4 max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-bold font-display text-white">Three Portals. One Ecosystem.</h2>
            <p className="text-slate-400 text-sm">
              Operating on a single Firebase Authentication & MongoDB Atlas database backend.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-3">
              <div className="p-3 w-fit rounded-xl bg-eco-500/20 text-eco-400">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">👤 User Portal</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Submit items, calculate market value, schedule pickup, earn points, learn in awareness courses, and earn certificates.
              </p>
              <Link to="/dashboard" className="text-xs font-semibold text-eco-400 hover:underline inline-flex items-center gap-1">
                Enter User Portal <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-3">
              <div className="p-3 w-fit rounded-xl bg-amber-500/20 text-amber-400">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">🏪 Vendor Portal</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Discover nearby e-waste on an interactive map, make offers, accept pickups, update processing records, and view analytics.
              </p>
              <Link to="/vendor" className="text-xs font-semibold text-amber-400 hover:underline inline-flex items-center gap-1">
                Enter Vendor Portal <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-3">
              <div className="p-3 w-fit rounded-xl bg-purple-500/20 text-purple-400">
                <BarChart2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">👨‍💼 Admin Portal</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Verify vendors, monitor e-waste chain of custody, manage courses, issue certificates, moderate community, and view platform metrics.
              </p>
              <Link to="/admin" className="text-xs font-semibold text-purple-400 hover:underline inline-flex items-center gap-1">
                Enter Admin Portal <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="gradient-bg p-8 sm:p-12 rounded-3xl text-slate-950 flex flex-col md:flex-row justify-between items-center gap-8 shadow-2xl">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-3xl font-extrabold font-display">Ready to Recycle Responsibility?</h2>
            <p className="text-slate-900 font-medium text-sm">
              Join 500+ citizens and verified recyclers building a cleaner, zero-waste future.
            </p>
          </div>
          <Link
            to="/register"
            className="px-8 py-4 rounded-xl bg-slate-950 text-white font-bold text-sm hover:scale-105 transition-all shadow-xl"
          >
            Create Free Account
          </Link>
        </div>
      </section>
    </div>
  );
};

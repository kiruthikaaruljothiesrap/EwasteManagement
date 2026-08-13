import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  PlusCircle,
  Package,
  Calculator,
  MapPin,
  Truck,
  TrendingUp,
  GraduationCap,
  Award,
  Trophy,
  Users,
  MessageSquare,
  BarChart3,
  Shield,
  CheckCircle,
  FileText,
  Settings,
  Leaf,
  Store,
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { role } = useAuth();

  const userLinks = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/my-ewaste', label: 'My E-Waste', icon: Package },
    { to: '/add-ewaste', label: 'Add E-Waste', icon: PlusCircle },
    { to: '/calculator', label: 'Calculators', icon: Calculator },
    { to: '/nearby-vendors', label: 'Nearby Vendors', icon: MapPin },
    { to: '/pickups', label: 'Pickup Tracking', icon: Truck },
    { to: '/transactions', label: 'Transactions', icon: TrendingUp },
    { to: '/impact', label: 'Personal Impact', icon: Leaf },
    { to: '/courses', label: 'Awareness Academy', icon: GraduationCap },
    { to: '/certificates', label: 'My Certificates', icon: Award },
    { to: '/leaderboard', label: 'Leaderboard', icon: Trophy },
    { to: '/community', label: 'Community', icon: Users },
    { to: '/messages', label: 'Messages', icon: MessageSquare },
  ];

  const vendorLinks = [
    { to: '/vendor', label: 'Vendor Dashboard', icon: LayoutDashboard },
    { to: '/vendor/nearby-ewaste', label: 'Nearby E-Waste Map', icon: MapPin },
    { to: '/vendor/requests', label: 'Pickup Requests', icon: Truck },
    { to: '/vendor/offers', label: 'My Offers', icon: TrendingUp },
    { to: '/vendor/processing', label: 'Lifecycle Processing', icon: Package },
    { to: '/vendor/analytics', label: 'Vendor Analytics', icon: BarChart3 },
    { to: '/community', label: 'Community', icon: Users },
    { to: '/messages', label: 'User Messaging', icon: MessageSquare },
  ];

  const adminLinks = [
    { to: '/admin', label: 'Admin Dashboard', icon: LayoutDashboard },
    { to: '/admin/users', label: 'User Management', icon: Users },
    { to: '/admin/vendors', label: 'Vendor Approvals', icon: Store },
    { to: '/admin/ewaste', label: 'E-Waste Monitor', icon: Package },
    { to: '/admin/courses', label: 'Course Manager', icon: GraduationCap },
    { to: '/admin/analytics', label: 'Ecosystem Analytics', icon: BarChart3 },
    { to: '/leaderboard', label: 'Leaderboard Controls', icon: Trophy },
    { to: '/community', label: 'Community Moderation', icon: Shield },
  ];

  const links = role === 'ADMIN' ? adminLinks : role === 'VENDOR' ? vendorLinks : userLinks;

  return (
    <aside className="w-64 glass-panel border-r border-slate-800 min-h-[calc(100vh-4rem)] p-4 flex flex-col justify-between hidden lg:flex">
      <div className="space-y-6">
        <div>
          <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
            {role === 'ADMIN' && <Shield className="w-3.5 h-3.5 text-purple-400" />}
            {role === 'VENDOR' && <Store className="w-3.5 h-3.5 text-amber-400" />}
            {role === 'USER' && <Leaf className="w-3.5 h-3.5 text-eco-400" />}
            <span>{role} Navigation</span>
          </div>

          <nav className="space-y-1">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/dashboard' || link.to === '/vendor' || link.to === '/admin'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-eco-500/20 text-eco-400 border border-eco-500/30 shadow-md shadow-eco-500/10'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mini Ecosystem Status Card */}
      <div className="glass-card p-3 rounded-xl border border-slate-800 text-xs">
        <div className="flex items-center gap-2 text-eco-400 font-bold mb-1">
          <CheckCircle className="w-3.5 h-3.5" /> EcoLoop System Active
        </div>
        <p className="text-[11px] text-slate-400 leading-tight">
          Shared Firebase Auth + MongoDB Atlas backend synced.
        </p>
      </div>
    </aside>
  );
};

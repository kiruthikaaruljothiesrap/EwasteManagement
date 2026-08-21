import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import type { UserRole } from '../../context/AuthContext';

import {
  Recycle,
  Award,
  Bell,
  User as UserIcon,
  LogOut,
  Shield,
  Store,
  Menu,
  X,
  ChevronDown,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { userProfile, role, logout, switchDemoRole } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const handleRoleChange = async (targetRole: UserRole) => {
    await switchDemoRole(targetRole);
    setRoleDropdownOpen(false);
    if (targetRole === 'ADMIN') navigate('/admin');
    else if (targetRole === 'VENDOR') navigate('/vendor');
    else navigate('/dashboard');
  };

  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-lg shadow-eco-500/20 group-hover:scale-105 transition-transform">
              <Recycle className="w-6 h-6 text-slate-950 font-bold" />
            </div>
            <div>
              <span className="text-xl font-bold font-display gradient-text tracking-wide">EcoLoop</span>
              <span className="hidden sm:inline-block ml-2 text-xs px-2 py-0.5 rounded-full bg-eco-500/10 text-eco-400 border border-eco-500/20">
                Circular Platform
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link to="/" className="text-slate-300 hover:text-eco-400 transition-colors">
              Home
            </Link>
            <Link to="/awareness" className="text-slate-300 hover:text-eco-400 transition-colors">
              Awareness Academy
            </Link>
            <Link to="/calculator" className="text-slate-300 hover:text-eco-400 transition-colors">
              Value Calculator
            </Link>
            <Link to="/community" className="text-slate-300 hover:text-eco-400 transition-colors">
              Community
            </Link>
            <Link to="/leaderboard" className="text-slate-300 hover:text-eco-400 transition-colors">
              Leaderboard
            </Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Quick Portal Switcher */}
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-xs font-semibold text-slate-200 hover:border-eco-500/50 transition-all"
                title="Switch Portal Role"
              >
                {role === 'ADMIN' && <Shield className="w-3.5 h-3.5 text-purple-400" />}
                {role === 'VENDOR' && <Store className="w-3.5 h-3.5 text-amber-400" />}
                {role === 'USER' && <UserIcon className="w-3.5 h-3.5 text-eco-400" />}
                <span>{role} PORTAL</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {roleDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl glass-card p-2 border border-slate-700 shadow-2xl z-50">
                  <div className="text-[10px] uppercase font-bold text-slate-400 px-3 py-1">Switch Ecosystem Portal</div>
                  <button
                    onClick={() => handleRoleChange('USER')}
                    className={`w-full text-left px-3 py-2 text-xs rounded-lg flex items-center gap-2 transition-colors ${
                      role === 'USER' ? 'bg-eco-500/20 text-eco-400 font-semibold' : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <UserIcon className="w-4 h-4 text-eco-400" /> User Portal
                  </button>
                  <button
                    onClick={() => handleRoleChange('VENDOR')}
                    className={`w-full text-left px-3 py-2 text-xs rounded-lg flex items-center gap-2 transition-colors ${
                      role === 'VENDOR' ? 'bg-amber-500/20 text-amber-400 font-semibold' : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <Store className="w-4 h-4 text-amber-400" /> Vendor / Recycler Portal
                  </button>
                  <button
                    onClick={() => handleRoleChange('ADMIN')}
                    className={`w-full text-left px-3 py-2 text-xs rounded-lg flex items-center gap-2 transition-colors ${
                      role === 'ADMIN' ? 'bg-purple-500/20 text-purple-400 font-semibold' : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <Shield className="w-4 h-4 text-purple-400" /> Admin Portal
                  </button>
                </div>
              )}
            </div>

            {/* Points Badge */}
            {userProfile && (
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
                <Award className="w-4 h-4 text-amber-400" />
                <span>{userProfile.points || 0} pts</span>
              </div>
            )}

            {/* Notifications */}
            <Link
              to="/notifications"
              className="p-2 rounded-lg bg-slate-800/60 hover:bg-slate-700/80 text-slate-300 transition-colors relative"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-eco-500 animate-pulse" />
            </Link>

            {/* Profile Avatar / Login */}
            {userProfile ? (
              <div className="flex items-center gap-2">
                <Link
                  to={role === 'ADMIN' ? '/admin' : role === 'VENDOR' ? '/vendor' : '/dashboard'}
                  className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-800 transition-colors"
                >
                  <img
                    src={userProfile.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                    alt={userProfile.name}
                    className="w-8 h-8 rounded-full border border-eco-500/50 object-cover"
                  />
                </Link>
                <button
                  onClick={logout}
                  className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="px-4 py-2 text-xs font-semibold rounded-lg gradient-bg text-slate-950 hover:opacity-90 transition-all shadow-md shadow-eco-500/20"
              >
                Sign In
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-400 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-b border-slate-800 px-4 py-4 space-y-3">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm text-slate-300 hover:text-eco-400"
          >
            Home
          </Link>
          <Link
            to="/dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm text-slate-300 hover:text-eco-400"
          >
            User Dashboard
          </Link>
          <Link
            to="/vendor"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm text-slate-300 hover:text-eco-400"
          >
            Vendor Dashboard
          </Link>
          <Link
            to="/admin"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm text-slate-300 hover:text-eco-400"
          >
            Admin Dashboard
          </Link>
          <Link
            to="/calculator"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm text-slate-300 hover:text-eco-400"
          >
            Value Calculator
          </Link>
          <Link
            to="/awareness"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm text-slate-300 hover:text-eco-400"
          >
            Awareness Academy
          </Link>
          <Link
            to="/community"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm text-slate-300 hover:text-eco-400"
          >
            Community Portal
          </Link>
        </div>
      )}
    </nav>
  );
};

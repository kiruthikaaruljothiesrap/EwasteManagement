import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { UserRole } from '../context/AuthContext';
import { Recycle, Mail, Lock, LogIn, Sparkles, Shield, Store, User as UserIcon } from 'lucide-react';
export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, loginWithGoogle, switchDemoRole } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoSwitch = async (role: UserRole) => {
    await switchDemoRole(role);
    if (role === 'ADMIN') navigate('/admin');
    else if (role === 'VENDOR') navigate('/vendor');
    else navigate('/dashboard');
  };

  return (
    <div className="max-w-md mx-auto py-12 px-4">
      <div className="glass-panel p-8 rounded-3xl border border-slate-800 space-y-6 shadow-2xl">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl gradient-bg mx-auto flex items-center justify-center shadow-lg shadow-eco-500/20">
            <Recycle className="w-7 h-7 text-slate-950" />
          </div>
          <h2 className="text-2xl font-bold font-display text-white">Welcome Back to EcoLoop</h2>
          <p className="text-xs text-slate-400">Secure Firebase Role-Based Authentication</p>
        </div>

        {/* Quick Demo Instant Login Buttons */}
        <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
          <div className="text-[10px] uppercase font-extrabold text-eco-400 flex items-center gap-1.5 px-1">
            <Sparkles className="w-3.5 h-3.5" /> Instant 1-Click Portal Demo Login:
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleDemoSwitch('USER')}
              className="px-2 py-2 rounded-xl bg-eco-500/20 text-eco-400 border border-eco-500/30 hover:bg-eco-500/30 text-[11px] font-bold flex flex-col items-center gap-1 transition-all"
            >
              <UserIcon className="w-4 h-4" />
              <span>User</span>
            </button>
            <button
              type="button"
              onClick={() => handleDemoSwitch('VENDOR')}
              className="px-2 py-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 hover:bg-amber-500/30 text-[11px] font-bold flex flex-col items-center gap-1 transition-all"
            >
              <Store className="w-4 h-4" />
              <span>Vendor</span>
            </button>
            <button
              type="button"
              onClick={() => handleDemoSwitch('ADMIN')}
              className="px-2 py-2 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30 hover:bg-purple-500/30 text-[11px] font-bold flex flex-col items-center gap-1 transition-all"
            >
              <Shield className="w-4 h-4" />
              <span>Admin</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-950/50 border border-red-500/40 text-red-300 text-xs text-center font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl glass-input text-xs"
                placeholder="user@ecoloop.org"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl glass-input text-xs"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl gradient-bg text-slate-950 font-bold text-xs shadow-lg shadow-eco-500/20 hover:opacity-90 transition-all flex items-center justify-center gap-2"
          >
            <LogIn className="w-4 h-4" /> Sign In with Firebase
          </button>
        </form>

        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-slate-800"></div>
          <span className="flex-shrink mx-4 text-[10px] text-slate-500 uppercase font-bold">Or Continue With</span>
          <div className="flex-grow border-t border-slate-800"></div>
        </div>

        <button
          type="button"
          onClick={loginWithGoogle}
          className="w-full py-2.5 rounded-xl glass-panel text-slate-200 text-xs font-semibold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-4 h-4" />
          Google Sign-In
        </button>

        <p className="text-center text-xs text-slate-400">
          Don't have an account?{' '}
          <Link to="/register" className="text-eco-400 font-semibold hover:underline">
            Register Here
          </Link>
        </p>
      </div>
    </div>
  );
};

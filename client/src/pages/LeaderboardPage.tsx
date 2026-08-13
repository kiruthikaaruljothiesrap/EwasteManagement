import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Trophy, Award, Medal, MapPin, Search } from 'lucide-react';

export const LeaderboardPage: React.FC = () => {
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [districtFilter, setDistrictFilter] = useState('Madurai');

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await api.get(`/leaderboard?district=${districtFilter}`);
        if (res.data.success) {
          setLeaderboard(res.data.data);
        }
      } catch (err) {
        console.warn('Using fallback leaderboard data:', err);
        setLeaderboard([
          { rank: 1, name: 'Aarav Sharma', points: 2450, city: 'Madurai', district: 'Madurai' },
          { rank: 2, name: 'Priya Sundaram', points: 2210, city: 'Madurai', district: 'Madurai' },
          { rank: 3, name: 'Karthik Raja', points: 1980, city: 'Madurai', district: 'Madurai' },
          { rank: 4, name: 'Ananya Ramesh', points: 1650, city: 'Madurai', district: 'Madurai' },
          { rank: 5, name: 'Suresh Kumar', points: 1420, city: 'Madurai', district: 'Madurai' },
        ]);
      }
    };
    fetchLeaderboard();
  }, [districtFilter]);

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 mx-auto flex items-center justify-center border border-amber-500/30">
          <Trophy className="w-7 h-7" />
        </div>
        <h1 className="text-3xl font-extrabold font-display text-white">Area & District Leaderboards</h1>
        <p className="text-slate-400 text-xs sm:text-sm">
          Citizens earning points for responsible recycling, donations, and awareness completion.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex justify-center gap-3">
        {['Madurai', 'Chennai', 'Coimbatore', 'All Tamil Nadu'].map((area) => (
          <button
            key={area}
            onClick={() => setDistrictFilter(area)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              districtFilter === area
                ? 'gradient-bg text-slate-950 shadow-md'
                : 'glass-panel text-slate-400 hover:text-slate-200'
            }`}
          >
            🏆 {area}
          </button>
        ))}
      </div>

      {/* Leaderboard Table Card */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-3">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider px-4 flex justify-between">
          <span>Rank & Citizen</span>
          <span>Ecosystem Points</span>
        </div>

        <div className="space-y-2">
          {leaderboard.map((user) => (
            <div
              key={user.rank}
              className={`p-4 rounded-2xl border flex justify-between items-center transition-all ${
                user.rank === 1
                  ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
                  : user.rank === 2
                  ? 'bg-slate-800/80 border-slate-700 text-slate-200'
                  : user.rank === 3
                  ? 'bg-amber-900/20 border-amber-800/40 text-amber-200'
                  : 'bg-slate-900/60 border-slate-800 text-slate-300'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full flex items-center justify-center font-extrabold text-xs bg-slate-950/40 border border-slate-700">
                  {user.rank === 1 ? '🥇' : user.rank === 2 ? '🥈' : user.rank === 3 ? '🥉' : `#${user.rank}`}
                </div>
                <div>
                  <span className="font-bold text-sm block text-white">{user.name}</span>
                  <span className="text-[10px] text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-500" /> {user.city}, {user.district}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 font-extrabold text-sm text-amber-400">
                <Award className="w-4 h-4" /> {user.points} pts
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

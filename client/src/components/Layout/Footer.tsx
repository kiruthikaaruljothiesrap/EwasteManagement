import React from 'react';
import { Link } from 'react-router-dom';
import { Recycle, Heart, Shield, Globe, Award } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="glass-panel border-t border-slate-800/80 mt-20 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
                <Recycle className="w-5 h-5 text-slate-950" />
              </div>
              <span className="text-lg font-bold font-display text-white">EcoLoop</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Smart E-Waste Circular Economy Platform empowering individuals, vendors, and organizations to collect, reuse, refurbish, and responsibly recycle e-waste.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">Quick Portals</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/dashboard" className="hover:text-eco-400 transition-colors">
                  👤 User Portal
                </Link>
              </li>
              <li>
                <Link to="/vendor" className="hover:text-eco-400 transition-colors">
                  🏪 Vendor / Recycler Portal
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-eco-400 transition-colors">
                  👨‍💼 Admin Management
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">Calculators & Tools</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/calculator" className="hover:text-eco-400 transition-colors">
                  💰 E-Waste Market Value Calculator
                </Link>
              </li>
              <li>
                <Link to="/calculator" className="hover:text-eco-400 transition-colors">
                  🌎 Environmental Impact Calculator
                </Link>
              </li>
              <li>
                <Link to="/add-ewaste" className="hover:text-eco-400 transition-colors">
                  📷 AI E-Waste Scanner
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">Academy & Community</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/awareness" className="hover:text-eco-400 transition-colors">
                  🎓 E-Waste Awareness Academy
                </Link>
              </li>
              <li>
                <Link to="/leaderboard" className="hover:text-eco-400 transition-colors">
                  🏆 Area & District Leaderboards
                </Link>
              </li>
              <li>
                <Link to="/community" className="hover:text-eco-400 transition-colors">
                  👥 Eco Community Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© 2026 EcoLoop E-Waste Circular Economy Platform. All rights reserved.</p>
          <div className="flex items-center gap-2 text-slate-400">
            <span>Built with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            <span>for Environmental Sustainability</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

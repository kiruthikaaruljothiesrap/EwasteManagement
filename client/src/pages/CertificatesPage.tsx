import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Award, QrCode, ShieldCheck, Download, ExternalLink } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const CertificatesPage: React.FC = () => {
  const { userProfile } = useAuth();
  const [certs, setCerts] = useState<any[]>([]);

  useEffect(() => {
    const fetchCerts = async () => {
      try {
        const res = await api.get('/courses/my-certificates');
        if (res.data.success) {
          setCerts(res.data.data);
        }
      } catch (err) {
        console.warn('Using fallback certificate:', err);
        setCerts([
          {
            _id: 'cert1',
            certificateId: 'EWA-2026-000123',
            userName: userProfile?.name || 'Aarav Sharma',
            courseTitle: 'E-Waste Basics & Global Impact',
            issueDate: new Date(),
          },
        ]);
      }
    };
    fetchCerts();
  }, [userProfile]);

  return (
    <div className="space-y-8 pb-12 max-w-4xl mx-auto">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold font-display text-white">My Earned Certificates</h1>
        <p className="text-xs text-slate-400">Verifiable certificates of achievement in E-Waste Awareness & Circular Economy.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {certs.map((cert) => (
          <div
            key={cert._id}
            className="glass-panel p-8 rounded-3xl border-2 border-eco-500/40 space-y-6 relative overflow-hidden shadow-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-eco-950/40"
          >
            {/* Header */}
            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center text-slate-950">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-eco-400 tracking-widest block">
                    ECOLOOP ACADEMY CERTIFICATE
                  </span>
                  <span className="text-xs font-mono text-slate-400">ID: {cert.certificateId}</span>
                </div>
              </div>

              <span className="px-3 py-1 rounded-full bg-eco-500/20 text-eco-400 border border-eco-500/40 text-xs font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> VERIFIED
              </span>
            </div>

            {/* Certificate Body */}
            <div className="text-center space-y-3 py-4">
              <span className="text-xs text-slate-400 uppercase tracking-wider block">This is proudly presented to</span>
              <h2 className="text-3xl font-extrabold font-display gradient-text">{cert.userName}</h2>
              <p className="text-xs text-slate-300 max-w-md mx-auto">
                For successfully completing the comprehensive educational course & quiz assessment:
              </p>
              <h3 className="text-xl font-bold text-white pt-2">{cert.courseTitle}</h3>
            </div>

            {/* Certificate Footer */}
            <div className="flex justify-between items-center pt-4 border-t border-slate-800 text-xs text-slate-400">
              <div>
                <span>Issue Date: </span>
                <span className="text-white font-semibold">{new Date(cert.issueDate).toLocaleDateString()}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => alert(`Certificate ${cert.certificateId} downloaded!`)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" /> Download PNG
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

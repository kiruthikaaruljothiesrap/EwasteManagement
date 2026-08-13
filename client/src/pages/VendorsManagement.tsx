import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Store, ShieldCheck, Check, X, Phone, MapPin } from 'lucide-react';

export const VendorsManagement: React.FC = () => {
  const [vendors, setVendors] = useState<any[]>([]);

  useEffect(() => {
    const fetchVendors = async () => {
      try {
        const res = await api.get('/vendors/admin/all');
        if (res.data.success) {
          setVendors(res.data.data);
        }
      } catch (err) {
        console.warn('Using fallback admin vendors:', err);
        setVendors([
          {
            _id: 'v1',
            businessName: 'GreenTech Recycling Hub',
            ownerName: 'Suresh Kumar',
            email: 'greentech@ecoloop.org',
            phone: '9443100111',
            verificationStatus: 'VERIFIED',
            licenseNumber: 'TN-EWASTE-2026-88',
            rating: 4.9,
          },
          {
            _id: 'v2',
            businessName: 'EcoCircuit Refurbishers',
            ownerName: 'Meenakshi Sundaram',
            email: 'ecocircuit@ecoloop.org',
            phone: '9443100222',
            verificationStatus: 'PENDING',
            licenseNumber: 'TN-EWASTE-2026-92',
            rating: 4.7,
          },
        ]);
      }
    };
    fetchVendors();
  }, []);

  const handleUpdateStatus = async (id: string, status: string) => {
    try {
      await api.patch(`/vendors/admin/${id}/verify`, { status });
    } catch (e) {}
    setVendors(vendors.map((v) => (v._id === id ? { ...v, verificationStatus: status } : v)));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-2xl font-bold font-display text-white">Vendor Approval & Verification</h1>
        <p className="text-xs text-slate-400">Review recyclers, verify government license documentation, approve or suspend access.</p>
      </div>

      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <div className="space-y-3">
          {vendors.map((vendor) => (
            <div
              key={vendor._id}
              className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-white text-base">{vendor.businessName}</h3>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase border ${
                      vendor.verificationStatus === 'VERIFIED'
                        ? 'bg-eco-500/20 text-eco-400 border-eco-500/30'
                        : 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                    }`}
                  >
                    {vendor.verificationStatus}
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Owner: {vendor.ownerName} | Email: {vendor.email} | Phone: {vendor.phone}
                </p>
                <p className="text-[11px] text-slate-500 font-mono">License No: {vendor.licenseNumber}</p>
              </div>

              <div className="flex items-center gap-2">
                {vendor.verificationStatus !== 'VERIFIED' && (
                  <button
                    onClick={() => handleUpdateStatus(vendor._id, 'VERIFIED')}
                    className="px-4 py-2 rounded-xl bg-eco-500/20 text-eco-400 border border-eco-500/40 text-xs font-bold hover:bg-eco-500/30 flex items-center gap-1 transition-all"
                  >
                    <Check className="w-4 h-4" /> Approve Vendor
                  </button>
                )}
                {vendor.verificationStatus !== 'SUSPENDED' && (
                  <button
                    onClick={() => handleUpdateStatus(vendor._id, 'SUSPENDED')}
                    className="px-4 py-2 rounded-xl bg-red-500/20 text-red-400 border border-red-500/40 text-xs font-bold hover:bg-red-500/30 flex items-center gap-1 transition-all"
                  >
                    <X className="w-4 h-4" /> Suspend
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

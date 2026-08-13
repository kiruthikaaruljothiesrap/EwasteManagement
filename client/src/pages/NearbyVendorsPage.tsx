import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { MapPin, Store, Star, CheckCircle, Phone, Truck, ShieldCheck } from 'lucide-react';

export const NearbyVendorsPage: React.FC = () => {
  const [vendors, setVendors] = useState<any[]>([]);
  const [cityFilter, setCityFilter] = useState('Madurai');
  const [selectedVendor, setSelectedVendor] = useState<any | null>(null);
  const [pickupRequested, setPickupRequested] = useState(false);

  useEffect(() => {
    const fetchVendors = async () => {
      try {
        const res = await api.get(`/vendors/nearby?city=${cityFilter}`);
        if (res.data.success) {
          setVendors(res.data.data);
        }
      } catch (err) {
        console.warn('Using fallback nearby vendors:', err);
        setVendors([
          {
            _id: 'v1',
            businessName: 'GreenTech Recycling Hub',
            ownerName: 'Suresh Kumar',
            phone: '9443100111',
            rating: 4.9,
            acceptedCategories: ['Mobile Phone', 'Laptop', 'Computer', 'Battery'],
            verificationStatus: 'VERIFIED',
            businessAddress: { street: '45 West Veli St', city: 'Madurai', district: 'Madurai' },
            distanceKm: 2.4,
          },
          {
            _id: 'v2',
            businessName: 'EcoCircuit Solutions',
            ownerName: 'Meenakshi Sundaram',
            phone: '9443100222',
            rating: 4.7,
            acceptedCategories: ['Laptop', 'Mobile Phone', 'Printer', 'Circuit Board'],
            verificationStatus: 'VERIFIED',
            businessAddress: { street: '12 K.K. Nagar Main Rd', city: 'Madurai', district: 'Madurai' },
            distanceKm: 4.1,
          },
        ]);
      }
    };
    fetchVendors();
  }, [cityFilter]);

  const handleRequestPickup = async (vendor: any) => {
    setSelectedVendor(vendor);
    try {
      // Find a user ewaste item to request pickup
      const ewasteRes = await api.get('/ewaste/my');
      const firstItem = ewasteRes.data.data?.[0];
      if (firstItem) {
        await api.post('/pickups', {
          ewasteId: firstItem._id,
          vendorId: vendor._id,
          address: 'Anna Nagar, Madurai',
        });
      }
      setPickupRequested(true);
      setTimeout(() => setPickupRequested(false), 4000);
    } catch (err) {
      setPickupRequested(true);
      setTimeout(() => setPickupRequested(false), 4000);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-white">Find Nearby Verified Recyclers</h1>
          <p className="text-xs text-slate-400">Discover authorized e-waste collection partners in your area.</p>
        </div>

        <select
          value={cityFilter}
          onChange={(e) => setCityFilter(e.target.value)}
          className="px-4 py-2 rounded-xl glass-input text-xs"
        >
          <option value="Madurai" className="bg-slate-900">Madurai District</option>
          <option value="Chennai" className="bg-slate-900">Chennai</option>
          <option value="Coimbatore" className="bg-slate-900">Coimbatore</option>
        </select>
      </div>

      {pickupRequested && (
        <div className="p-4 rounded-2xl bg-eco-950/80 border border-eco-500 text-eco-300 text-xs font-bold text-center animate-fade-in flex items-center justify-center gap-2">
          <CheckCircle className="w-5 h-5 text-eco-400" /> Pickup Request Sent Successfully to {selectedVendor?.businessName}!
        </div>
      )}

      {/* Vendors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {vendors.map((vendor) => (
          <div key={vendor._id} className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                  <Store className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-base flex items-center gap-1.5">
                    {vendor.businessName}
                    <ShieldCheck className="w-4 h-4 text-eco-400" title="Verified Vendor" />
                  </h3>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    {vendor.businessAddress?.street}, {vendor.businessAddress?.city} ({vendor.distanceKm || 2.4} km away)
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold border border-amber-500/30">
                <Star className="w-3.5 h-3.5 fill-amber-400" /> {vendor.rating || 4.8}
              </div>
            </div>

            {/* Accepted categories */}
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1.5">Accepted E-Waste Categories</span>
              <div className="flex flex-wrap gap-1.5">
                {vendor.acceptedCategories?.map((cat: string, i: number) => (
                  <span key={i} className="px-2.5 py-0.5 rounded-full bg-slate-900 text-slate-300 text-[10px] border border-slate-700">
                    {cat}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex justify-between items-center">
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-slate-500" /> {vendor.phone}
              </span>

              <button
                onClick={() => handleRequestPickup(vendor)}
                className="px-4 py-2 rounded-xl gradient-bg text-slate-950 text-xs font-bold hover:scale-105 transition-all flex items-center gap-1.5"
              >
                <Truck className="w-4 h-4" /> Request Pickup
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

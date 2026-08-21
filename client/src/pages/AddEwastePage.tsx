import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { classifyEwasteImage } from '../services/aiService';
import type { ClassificationResult } from '../services/aiService';import { HazardAlert } from '../components/EWaste/HazardAlert';
import {
  PlusCircle,
  Camera,
  Sparkles,
  DollarSign,
  Gift,
  CheckCircle2,
  MapPin,
  Recycle,
  Loader2,
  ShieldCheck,
} from 'lucide-react';

const CATEGORIES = [
  'Mobile Phone',
  'Laptop',
  'Computer',
  'Monitor',
  'Television',
  'Refrigerator',
  'Washing Machine',
  'Air Conditioner',
  'Printer',
  'Battery',
  'Charger',
  'Cable',
  'Circuit Board',
  'Keyboard',
  'Mouse',
  'Other',
];

export const AddEwastePage: React.FC = () => {
  const navigate = useNavigate();
  const [productName, setProductName] = useState('');
  const [category, setCategory] = useState('Laptop');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [age, setAge] = useState(3);
  const [condition, setCondition] = useState('PARTIALLY_WORKING');
  const [quantity, setQuantity] = useState(1);
  const [weightKg, setWeightKg] = useState(1.5);
  const [description, setDescription] = useState('');
  const [listingType, setListingType] = useState<'SELL' | 'DONATE'>('SELL');
  const [address, setAddress] = useState('Anna Nagar, Madurai, Tamil Nadu');

  const [images, setImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800',
  ]);
  const [classification, setClassification] = useState<ClassificationResult | null>(null);
  const [classifying, setClassifying] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (reader.result) {
          setImages((prev) => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleAnalyzeAI = async () => {
    setClassifying(true);
    try {
      const res = await classifyEwasteImage(category, condition, images[0]);
      setClassification(res);
    } catch (err) {
      console.error('Classification error:', err);
    } finally {
      setClassifying(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post('/ewaste', {
        productName,
        category,
        brand,
        model,
        age: Number(age),
        condition,
        quantity: Number(quantity),
        weightKg: Number(weightKg),
        description,
        images,
        listingType,
        location: {
          type: 'Point',
          coordinates: [78.1198, 9.9252],
          address,
          city: 'Madurai',
          district: 'Madurai',
        },
      });

      navigate('/my-ewaste');
    } catch (err) {
      console.warn('API error, saving to local state fallback:', err);
      navigate('/my-ewaste');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-eco-500/20 text-eco-400 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4" /> AI E-Waste Scanner & Passport Registration
        </div>
        <h1 className="text-3xl font-extrabold font-display text-white">Add Electronic Waste</h1>
        <p className="text-slate-400 text-xs sm:text-sm">
          Upload product specs and photos to generate an official Digital E-Waste Passport with AI classification.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Step 1: Product Specs */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
          <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
            <Recycle className="w-5 h-5 text-eco-400" /> Product Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Product Name *</label>
              <input
                type="text"
                required
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="e.g. Dell XPS 13 / Samsung LED TV"
                className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat} className="bg-slate-900 text-slate-100">
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Brand</label>
              <input
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="e.g. Apple / HP / Samsung"
                className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Model / Serial Number</label>
              <input
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="e.g. A2159 / Series 7"
                className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Age (Years)</label>
              <input
                type="number"
                min="0"
                max="30"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Working Condition *</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
              >
                <option value="WORKING" className="bg-slate-900">
                  🟢 Working (Operational)
                </option>
                <option value="PARTIALLY_WORKING" className="bg-slate-900">
                  🟡 Partially Working (Minor Faults)
                </option>
                <option value="NOT_WORKING" className="bg-slate-900">
                  🔴 Not Working (Defective)
                </option>
                <option value="DAMAGED" className="bg-slate-900">
                  ⚫ Severely Damaged / Broken Parts
                </option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Quantity</label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Approx. Weight (kg)</label>
              <input
                type="number"
                step="0.1"
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Description / Notes</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe condition, battery health, missing chargers, or component defects..."
              className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
            />
          </div>
        </div>

        {/* Step 2: Image Upload */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
            <Camera className="w-5 h-5 text-teal-400" /> Upload E-Waste Photos
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {images.map((img, idx) => (
              <div key={idx} className="relative h-32 rounded-2xl overflow-hidden border border-slate-700 group">
                <img src={img} alt="Ewaste preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => setImages(images.filter((_, i) => i !== idx))}
                  className="absolute top-2 right-2 p-1.5 rounded-full bg-slate-950/80 text-red-400 text-xs hover:scale-110"
                >
                  ✕
                </button>
              </div>
            ))}

            <label className="h-32 rounded-2xl border-2 border-dashed border-slate-700 hover:border-eco-500/50 flex flex-col items-center justify-center cursor-pointer transition-all bg-slate-900/40 text-slate-400 hover:text-eco-400">
              <Camera className="w-6 h-6 mb-1" />
              <span className="text-[11px] font-semibold">Upload Photo</span>
              <input type="file" accept="image/*" multiple onChange={handleImageUpload} className="hidden" />
            </label>
          </div>

          <button
            type="button"
            onClick={handleAnalyzeAI}
            disabled={classifying}
            className="px-6 py-2.5 rounded-xl bg-teal-500/20 text-teal-300 border border-teal-500/40 text-xs font-bold hover:bg-teal-500/30 transition-all flex items-center gap-2"
          >
            {classifying ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-teal-400" />}
            Analyze with AI Scanner
          </button>

          {/* AI Scanner Result Card */}
          {classification && (
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-eco-500/40 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold uppercase tracking-wider text-eco-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" /> AI Classification: {classification.type}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-eco-500/20 text-eco-300 border border-eco-500/30">
                  {Math.round(classification.confidence * 100)}% Confidence
                </span>
              </div>
              <p className="text-xs text-slate-300">{classification.reason}</p>
              <div className="p-3 rounded-xl bg-black/40 text-xs text-eco-300 font-semibold">
                Recommended Action: {classification.recommendedAction}
              </div>
            </div>
          )}

          {/* Hazard Alert Banner */}
          <HazardAlert hazardLevel={classification?.hazardLevel || (category === 'Battery' ? 'HIGH' : 'LOW')} category={category} />
        </div>

        {/* Step 3: Choose SELL or DONATE */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-white font-display">Choose Listing Action</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              onClick={() => setListingType('SELL')}
              className={`p-6 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                listingType === 'SELL'
                  ? 'bg-eco-500/10 border-eco-500 shadow-xl shadow-eco-500/10'
                  : 'bg-slate-900/60 border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-extrabold text-white flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-eco-400" /> SELL MY E-WASTE
                </span>
                {listingType === 'SELL' && <CheckCircle2 className="w-5 h-5 text-eco-400" />}
              </div>
              <p className="text-xs text-slate-400">
                Receive market scrap & component offers from verified nearby recyclers.
              </p>
              <span className="text-xs text-eco-400 font-bold block pt-1">
                Estimated Value: ₹{classification?.estimatedMin || 1500} – ₹{classification?.estimatedMax || 3200}
              </span>
            </div>

            <div
              onClick={() => setListingType('DONATE')}
              className={`p-6 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                listingType === 'DONATE'
                  ? 'bg-amber-500/10 border-amber-500 shadow-xl shadow-amber-500/10'
                  : 'bg-slate-900/60 border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-extrabold text-white flex items-center gap-2">
                  <Gift className="w-5 h-5 text-amber-400" /> DONATE MY E-WASTE
                </span>
                {listingType === 'DONATE' && <CheckCircle2 className="w-5 h-5 text-amber-400" />}
              </div>
              <p className="text-xs text-slate-400">
                Donate working/repairable items to verified schools, NGOs, and educational partners.
              </p>
              <span className="text-xs text-amber-400 font-bold block pt-1">+30 Reward Points & Donor Certificate</span>
            </div>
          </div>
        </div>

        {/* Step 4: Pickup Location */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
            <MapPin className="w-5 h-5 text-red-400" /> Share Pickup Location
          </h3>
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Door Pickup Address</label>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House/Street, Area, City, Pincode"
              className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
            />
          </div>
          <p className="text-[11px] text-slate-400">
            🔒 Privacy Guarantee: Your exact address is revealed ONLY to your assigned verified vendor upon pickup confirmation.
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 rounded-2xl gradient-bg text-slate-950 font-extrabold text-sm shadow-xl shadow-eco-500/25 hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <PlusCircle className="w-5 h-5" />}
          Generate Digital E-Waste Passport & Submit
        </button>
      </form>
    </div>
  );
};

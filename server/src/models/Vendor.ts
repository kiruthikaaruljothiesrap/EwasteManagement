import mongoose, { Schema, Document } from 'mongoose';

export interface IVendor extends Document {
  firebaseUid: string;
  userId: mongoose.Types.ObjectId;
  businessName: string;
  ownerName: string;
  email: string;
  phone: string;
  businessAddress: {
    street: string;
    city: string;
    district: string;
    state: string;
    pincode: string;
  };
  serviceArea: {
    city: string;
    district: string;
    radiusKm: number;
  };
  location: {
    type: 'Point';
    coordinates: [number, number]; // [lng, lat]
  };
  acceptedCategories: string[];
  verificationStatus: 'PENDING' | 'VERIFIED' | 'REJECTED' | 'SUSPENDED';
  licenseNumber?: string;
  rating: number;
  totalRatings: number;
  totalPickups: number;
  totalProcessedKg: number;
  createdAt: Date;
  updatedAt: Date;
}

const VendorSchema: Schema = new Schema(
  {
    firebaseUid: { type: String, required: true, unique: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    businessName: { type: String, required: true },
    ownerName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    businessAddress: {
      street: { type: String, default: '' },
      city: { type: String, default: 'Madurai' },
      district: { type: String, default: 'Madurai' },
      state: { type: String, default: 'Tamil Nadu' },
      pincode: { type: String, default: '625001' },
    },
    serviceArea: {
      city: { type: String, default: 'Madurai' },
      district: { type: String, default: 'Madurai' },
      radiusKm: { type: Number, default: 25 },
    },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: [78.1198, 9.9252] },
    },
    acceptedCategories: [
      {
        type: String,
      },
    ],
    verificationStatus: {
      type: String,
      enum: ['PENDING', 'VERIFIED', 'REJECTED', 'SUSPENDED'],
      default: 'VERIFIED', // Default verified for demo/seed ease
    },
    licenseNumber: { type: String, default: 'TN-EWASTE-2026-88' },
    rating: { type: Number, default: 4.8 },
    totalRatings: { type: Number, default: 14 },
    totalPickups: { type: Number, default: 42 },
    totalProcessedKg: { type: Number, default: 650 },
  },
  { timestamps: true }
);

VendorSchema.index({ location: '2dsphere' });

export const Vendor = mongoose.model<IVendor>('Vendor', VendorSchema);

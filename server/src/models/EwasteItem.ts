import mongoose, { Schema, Document } from 'mongoose';

export type EwasteStatus =
  | 'SUBMITTED'
  | 'MATCHED'
  | 'PICKUP_SCHEDULED'
  | 'PICKED_UP'
  | 'INSPECTING'
  | 'REPAIR'
  | 'REUSE'
  | 'RECYCLE'
  | 'DONATED'
  | 'SOLD'
  | 'DISPOSED'
  | 'COMPLETED';

export interface IEwasteItem extends Document {
  ewasteIdStr: string; // Unique Passport ID e.g. EWP-2026-001245
  userId: mongoose.Types.ObjectId;
  userName?: string;
  productName: string;
  category: string;
  brand: string;
  model: string;
  age: number;
  condition: 'WORKING' | 'PARTIALLY_WORKING' | 'NOT_WORKING' | 'DAMAGED';
  quantity: number;
  weightKg: number;
  description: string;
  images: string[];
  listingType: 'SELL' | 'DONATE';

  classification: {
    type: 'REUSE' | 'REPAIR' | 'REFURBISH' | 'RECYCLE' | 'SAFE_DISPOSAL' | 'HAZARDOUS';
    confidence: number;
    reason: string;
    recommendedAction: string;
  };

  hazardLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  hazardDetails?: string[];

  estimatedValue: {
    min: number;
    max: number;
    scrapValue: number;
    donationValue: number;
  };

  location: {
    type: 'Point';
    coordinates: [number, number]; // [lng, lat]
    address: string;
    city: string;
    district: string;
  };

  status: EwasteStatus;
  assignedVendorId?: mongoose.Types.ObjectId;
  assignedVendorName?: string;
  acceptedOfferAmount?: number;

  createdAt: Date;
  updatedAt: Date;
}

const EwasteItemSchema: Schema = new Schema(
  {
    ewasteIdStr: { type: String, required: true, unique: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    userName: { type: String },
    productName: { type: String, required: true },
    category: { type: String, required: true },
    brand: { type: String, default: 'Generic' },
    model: { type: String, default: 'Standard' },
    age: { type: Number, default: 2 },
    condition: {
      type: String,
      enum: ['WORKING', 'PARTIALLY_WORKING', 'NOT_WORKING', 'DAMAGED'],
      default: 'PARTIALLY_WORKING',
    },
    quantity: { type: Number, default: 1 },
    weightKg: { type: Number, default: 1.5 },
    description: { type: String, default: '' },
    images: [{ type: String }],
    listingType: { type: String, enum: ['SELL', 'DONATE'], default: 'SELL' },

    classification: {
      type: {
        type: String,
        enum: ['REUSE', 'REPAIR', 'REFURBISH', 'RECYCLE', 'SAFE_DISPOSAL', 'HAZARDOUS'],
        default: 'RECYCLE',
      },
      confidence: { type: Number, default: 0.88 },
      reason: { type: String, default: 'Components contain recyclable precious metals and plastics.' },
      recommendedAction: { type: String, default: 'Send for component extraction & recycling.' },
    },

    hazardLevel: {
      type: String,
      enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
      default: 'LOW',
    },
    hazardDetails: [{ type: String }],

    estimatedValue: {
      min: { type: Number, default: 500 },
      max: { type: Number, default: 1200 },
      scrapValue: { type: Number, default: 350 },
      donationValue: { type: Number, default: 800 },
    },

    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: [78.1198, 9.9252] },
      address: { type: String, default: 'Anna Nagar, Madurai, Tamil Nadu' },
      city: { type: String, default: 'Madurai' },
      district: { type: String, default: 'Madurai' },
    },

    status: {
      type: String,
      enum: [
        'SUBMITTED',
        'MATCHED',
        'PICKUP_SCHEDULED',
        'PICKED_UP',
        'INSPECTING',
        'REPAIR',
        'REUSE',
        'RECYCLE',
        'DONATED',
        'SOLD',
        'DISPOSED',
        'COMPLETED',
      ],
      default: 'SUBMITTED',
    },

    assignedVendorId: { type: Schema.Types.ObjectId, ref: 'Vendor' },
    assignedVendorName: { type: String },
    acceptedOfferAmount: { type: Number },
  },
  { timestamps: true }
);

EwasteItemSchema.index({ location: '2dsphere' });

export const EwasteItem = mongoose.model<IEwasteItem>('EwasteItem', EwasteItemSchema);

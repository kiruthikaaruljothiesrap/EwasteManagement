import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  firebaseUid: string;
  name: string;
  email: string;
  phone?: string;
  role: 'USER' | 'VENDOR' | 'ADMIN';
  avatar?: string;
  address?: {
    street?: string;
    city?: string;
    district?: string;
    state?: string;
    pincode?: string;
    country?: string;
  };
  location?: {
    type: 'Point';
    coordinates: [number, number]; // [lng, lat]
  };
  points: number;
  leaderboardRank?: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    firebaseUid: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    role: { type: String, enum: ['USER', 'VENDOR', 'ADMIN'], default: 'USER' },
    avatar: { type: String, default: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200' },
    address: {
      street: { type: String },
      city: { type: String, default: 'Madurai' },
      district: { type: String, default: 'Madurai' },
      state: { type: String, default: 'Tamil Nadu' },
      pincode: { type: String, default: '625001' },
      country: { type: String, default: 'India' },
    },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: [78.1198, 9.9252] }, // Madurai defaults
    },
    points: { type: Number, default: 0 },
    leaderboardRank: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

UserSchema.index({ location: '2dsphere' });

export const User = mongoose.model<IUser>('User', UserSchema);

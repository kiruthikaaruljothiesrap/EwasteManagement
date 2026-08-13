import mongoose, { Schema, Document } from 'mongoose';

export interface IPickupRequest extends Document {
  ewasteId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  vendorId: mongoose.Types.ObjectId;
  scheduledDate: Date;
  timeSlot: string;
  notes?: string;
  status: 'REQUESTED' | 'ACCEPTED' | 'SCHEDULED' | 'PICKED_UP' | 'CANCELLED' | 'COMPLETED';
  pickupLocation: {
    address: string;
    coordinates: [number, number];
  };
  createdAt: Date;
  updatedAt: Date;
}

const PickupRequestSchema: Schema = new Schema(
  {
    ewasteId: { type: Schema.Types.ObjectId, ref: 'EwasteItem', required: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    vendorId: { type: Schema.Types.ObjectId, ref: 'Vendor', required: true },
    scheduledDate: { type: Date, required: true },
    timeSlot: { type: String, default: '10:00 AM - 02:00 PM' },
    notes: { type: String, default: '' },
    status: {
      type: String,
      enum: ['REQUESTED', 'ACCEPTED', 'SCHEDULED', 'PICKED_UP', 'CANCELLED', 'COMPLETED'],
      default: 'REQUESTED',
    },
    pickupLocation: {
      address: { type: String, required: true },
      coordinates: { type: [Number], required: true },
    },
  },
  { timestamps: true }
);

export const PickupRequest = mongoose.model<IPickupRequest>('PickupRequest', PickupRequestSchema);

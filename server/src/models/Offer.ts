import mongoose, { Schema, Document } from 'mongoose';

export interface IOffer extends Document {
  ewasteId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  vendorId: mongoose.Types.ObjectId;
  vendorName: string;
  offeredAmount: number;
  message?: string;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'EXPIRED';
  createdAt: Date;
  updatedAt: Date;
}

const OfferSchema: Schema = new Schema(
  {
    ewasteId: { type: Schema.Types.ObjectId, ref: 'EwasteItem', required: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    vendorId: { type: Schema.Types.ObjectId, ref: 'Vendor', required: true },
    vendorName: { type: String, required: true },
    offeredAmount: { type: Number, required: true },
    message: { type: String, default: '' },
    status: {
      type: String,
      enum: ['PENDING', 'ACCEPTED', 'REJECTED', 'EXPIRED'],
      default: 'PENDING',
    },
  },
  { timestamps: true }
);

export const Offer = mongoose.model<IOffer>('Offer', OfferSchema);

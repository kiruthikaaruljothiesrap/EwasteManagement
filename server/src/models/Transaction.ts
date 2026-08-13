import mongoose, { Schema, Document } from 'mongoose';

export interface ITransaction extends Document {
  ewasteId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  vendorId: mongoose.Types.ObjectId;
  amount: number;
  transactionType: 'SALE' | 'DONATION';
  status: 'PENDING' | 'COMPLETED' | 'CANCELLED';
  paymentReference?: string;
  createdAt: Date;
  updatedAt: Date;
}

const TransactionSchema: Schema = new Schema(
  {
    ewasteId: { type: Schema.Types.ObjectId, ref: 'EwasteItem', required: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    vendorId: { type: Schema.Types.ObjectId, ref: 'Vendor', required: true },
    amount: { type: Number, required: true },
    transactionType: { type: String, enum: ['SALE', 'DONATION'], required: true },
    status: { type: String, enum: ['PENDING', 'COMPLETED', 'CANCELLED'], default: 'COMPLETED' },
    paymentReference: { type: String, default: 'PAY-ECO-2026-9812' },
  },
  { timestamps: true }
);

export const Transaction = mongoose.model<ITransaction>('Transaction', TransactionSchema);

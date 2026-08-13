import mongoose, { Schema, Document } from 'mongoose';

export interface IPointsTransaction extends Document {
  userId: mongoose.Types.ObjectId;
  points: number;
  reason:
    | 'ADD_EWASTE'
    | 'RESPONSIBLE_RECYCLING'
    | 'COMPLETE_COURSE'
    | 'DONATE_EWASTE'
    | 'SUCCESSFUL_PICKUP'
    | 'COMPLETE_QUIZ'
    | 'COMMUNITY_ENGAGEMENT';
  description: string;
  referenceId?: string;
  createdAt: Date;
}

const PointsTransactionSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    points: { type: Number, required: true },
    reason: {
      type: String,
      enum: [
        'ADD_EWASTE',
        'RESPONSIBLE_RECYCLING',
        'COMPLETE_COURSE',
        'DONATE_EWASTE',
        'SUCCESSFUL_PICKUP',
        'COMPLETE_QUIZ',
        'COMMUNITY_ENGAGEMENT',
      ],
      required: true,
    },
    description: { type: String, required: true },
    referenceId: { type: String },
  },
  { timestamps: true }
);

export const PointsTransaction = mongoose.model<IPointsTransaction>(
  'PointsTransaction',
  PointsTransactionSchema
);

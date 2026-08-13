import mongoose, { Schema, Document } from 'mongoose';

export interface INotification extends Document {
  recipientId: mongoose.Types.ObjectId;
  type:
    | 'PICKUP_ACCEPTED'
    | 'PICKUP_SCHEDULED'
    | 'PICKUP_COMPLETED'
    | 'OFFER_RECEIVED'
    | 'TRANSACTION_COMPLETED'
    | 'COURSE_COMPLETED'
    | 'POINTS_EARNED'
    | 'NEW_MESSAGE'
    | 'VENDOR_VERIFIED';
  title: string;
  message: string;
  referenceId?: string;
  isRead: boolean;
  createdAt: Date;
}

const NotificationSchema: Schema = new Schema(
  {
    recipientId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    type: { type: String, required: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    referenceId: { type: String },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Notification = mongoose.model<INotification>('Notification', NotificationSchema);

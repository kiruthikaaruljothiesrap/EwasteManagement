import mongoose, { Schema, Document } from 'mongoose';

export interface ICertificate extends Document {
  certificateId: string; // EWA-2026-000123
  userId: mongoose.Types.ObjectId;
  userName: string;
  courseId: mongoose.Types.ObjectId;
  courseTitle: string;
  issueDate: Date;
  verificationUrl?: string;
  createdAt: Date;
}

const CertificateSchema: Schema = new Schema(
  {
    certificateId: { type: String, required: true, unique: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    userName: { type: String, required: true },
    courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
    courseTitle: { type: String, required: true },
    issueDate: { type: Date, default: Date.now },
    verificationUrl: { type: String },
  },
  { timestamps: true }
);

export const Certificate = mongoose.model<ICertificate>('Certificate', CertificateSchema);

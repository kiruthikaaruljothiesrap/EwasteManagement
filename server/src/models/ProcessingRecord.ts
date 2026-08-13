import mongoose, { Schema, Document } from 'mongoose';

export interface IProcessingRecord extends Document {
  ewasteId: mongoose.Types.ObjectId;
  vendorId: mongoose.Types.ObjectId;
  previousStatus: string;
  newStatus: string;
  notes?: string;
  evidenceImages?: string[];
  updatedBy: string;
  createdAt: Date;
}

const ProcessingRecordSchema: Schema = new Schema(
  {
    ewasteId: { type: Schema.Types.ObjectId, ref: 'EwasteItem', required: true },
    vendorId: { type: Schema.Types.ObjectId, ref: 'Vendor', required: true },
    previousStatus: { type: String, required: true },
    newStatus: { type: String, required: true },
    notes: { type: String, default: '' },
    evidenceImages: [{ type: String }],
    updatedBy: { type: String, required: true },
  },
  { timestamps: true }
);

export const ProcessingRecord = mongoose.model<IProcessingRecord>('ProcessingRecord', ProcessingRecordSchema);

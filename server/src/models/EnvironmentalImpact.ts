import mongoose, { Schema, Document } from 'mongoose';

export interface IEnvironmentalImpact extends Document {
  ewasteId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  processingMethod: 'RECYCLED' | 'REUSED' | 'REPAIRED' | 'DONATED' | 'DISPOSED';
  metrics: {
    co2SavedKg: number;
    landfillDivertedKg: number;
    waterSavedLiters: number;
    toxicMaterialsPreventedGram: number;
    materialsRecoveredKg: {
      copperKg: number;
      goldGram: number;
      silverGram: number;
      aluminumKg: number;
      plasticKg: number;
    };
  };
  calculationSource: string;
  createdAt: Date;
}

const EnvironmentalImpactSchema: Schema = new Schema(
  {
    ewasteId: { type: Schema.Types.ObjectId, ref: 'EwasteItem', required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    processingMethod: {
      type: String,
      enum: ['RECYCLED', 'REUSED', 'REPAIRED', 'DONATED', 'DISPOSED'],
      default: 'RECYCLED',
    },
    metrics: {
      co2SavedKg: { type: Number, default: 0 },
      landfillDivertedKg: { type: Number, default: 0 },
      waterSavedLiters: { type: Number, default: 0 },
      toxicMaterialsPreventedGram: { type: Number, default: 0 },
      materialsRecoveredKg: {
        copperKg: { type: Number, default: 0 },
        goldGram: { type: Number, default: 0 },
        silverGram: { type: Number, default: 0 },
        aluminumKg: { type: Number, default: 0 },
        plasticKg: { type: Number, default: 0 },
      },
    },
    calculationSource: { type: String, default: 'EPA & Global E-Waste Monitor 2024 Reference Coefficients' },
  },
  { timestamps: true }
);

export const EnvironmentalImpact = mongoose.model<IEnvironmentalImpact>(
  'EnvironmentalImpact',
  EnvironmentalImpactSchema
);

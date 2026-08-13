import mongoose, { Schema, Document } from 'mongoose';

export interface ICourseProgress extends Document {
  userId: mongoose.Types.ObjectId;
  courseId: mongoose.Types.ObjectId;
  completedModules: number[];
  quizScore?: number;
  isCompleted: boolean;
  certificateId?: string;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const CourseProgressSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
    completedModules: [{ type: Number }],
    quizScore: { type: Number, default: 0 },
    isCompleted: { type: Boolean, default: false },
    certificateId: { type: String },
    completedAt: { type: Date },
  },
  { timestamps: true }
);

CourseProgressSchema.index({ userId: 1, courseId: 1 }, { unique: true });

export const CourseProgress = mongoose.model<ICourseProgress>('CourseProgress', CourseProgressSchema);

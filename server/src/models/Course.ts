import mongoose, { Schema, Document } from 'mongoose';

export interface IQuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number; // index of options
  explanation?: string;
}

export interface ICourseModule {
  title: string;
  description: string;
  durationMinutes: number;
  videoUrl?: string;
  contentMarkdown?: string;
}

export interface ICourse extends Document {
  title: string;
  description: string;
  category: string;
  thumbnail: string;
  level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  durationMinutes: number;
  modules: ICourseModule[];
  quiz: IQuizQuestion[];
  rewardPoints: number;
  isPublished: boolean;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

const CourseSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, default: 'E-Waste Basics' },
    thumbnail: { type: String, default: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800' },
    level: { type: String, enum: ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'], default: 'BEGINNER' },
    durationMinutes: { type: Number, default: 20 },
    modules: [
      {
        title: { type: String },
        description: { type: String },
        durationMinutes: { type: Number },
        videoUrl: { type: String },
        contentMarkdown: { type: String },
      },
    ],
    quiz: [
      {
        question: { type: String },
        options: [{ type: String }],
        correctAnswer: { type: Number },
        explanation: { type: String },
      },
    ],
    rewardPoints: { type: Number, default: 25 },
    isPublished: { type: Boolean, default: true },
    createdBy: { type: String, default: 'Admin' },
  },
  { timestamps: true }
);

export const Course = mongoose.model<ICourse>('Course', CourseSchema);

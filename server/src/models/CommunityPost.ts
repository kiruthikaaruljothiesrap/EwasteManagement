import mongoose, { Schema, Document } from 'mongoose';

export interface ICommunityPost extends Document {
  userId: mongoose.Types.ObjectId;
  userName: string;
  userRole: 'USER' | 'VENDOR' | 'ADMIN';
  userAvatar?: string;
  content: string;
  images?: string[];
  likesCount: number;
  likesUserIds: mongoose.Types.ObjectId[];
  commentsCount: number;
  isVerifiedVendor: boolean;
  status: 'PUBLISHED' | 'FLAGGED' | 'REMOVED';
  createdAt: Date;
  updatedAt: Date;
}

const CommunityPostSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    userName: { type: String, required: true },
    userRole: { type: String, enum: ['USER', 'VENDOR', 'ADMIN'], default: 'USER' },
    userAvatar: { type: String },
    content: { type: String, required: true },
    images: [{ type: String }],
    likesCount: { type: Number, default: 0 },
    likesUserIds: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    commentsCount: { type: Number, default: 0 },
    isVerifiedVendor: { type: Boolean, default: false },
    status: { type: String, enum: ['PUBLISHED', 'FLAGGED', 'REMOVED'], default: 'PUBLISHED' },
  },
  { timestamps: true }
);

export const CommunityPost = mongoose.model<ICommunityPost>('CommunityPost', CommunityPostSchema);

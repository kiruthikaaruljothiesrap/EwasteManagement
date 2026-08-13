// Core Types
export type UserRole = 'USER' | 'VENDOR' | 'ADMIN';

export type EwasteStatus =
  | 'SUBMITTED'
  | 'MATCHED'
  | 'PICKUP_SCHEDULED'
  | 'PICKED_UP'
  | 'INSPECTING'
  | 'REPAIR'
  | 'REUSE'
  | 'RECYCLE'
  | 'DONATED'
  | 'SOLD'
  | 'DISPOSED'
  | 'COMPLETED';

export type EwasteCondition = 'WORKING' | 'PARTIALLY_WORKING' | 'NOT_WORKING' | 'DAMAGED';

export type ListingType = 'SELL' | 'DONATE';

export type ClassificationType = 'REUSE' | 'REPAIR' | 'REFURBISH' | 'RECYCLE' | 'SAFE_DISPOSAL' | 'HAZARDOUS';

export type HazardLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type VendorVerificationStatus = 'PENDING' | 'VERIFIED' | 'REJECTED' | 'SUSPENDED';

export type CourseLevel = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';

export type ProcessingMethod = 'REUSED' | 'REPAIRED' | 'REFURBISHED' | 'RECYCLED' | 'DONATED' | 'DISPOSED';

export type PickupStatus = 'REQUESTED' | 'ACCEPTED' | 'SCHEDULED' | 'PICKED_UP' | 'COMPLETED' | 'CANCELLED';

export type OfferStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'EXPIRED';

export type NotificationType = 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR';

// Interfaces
export interface User {
  _id: string;
  firebaseUid: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatar?: string;
  address?: {
    street?: string;
    city?: string;
    district?: string;
    state?: string;
    pincode?: string;
    country?: string;
  };
  location?: {
    type: 'Point';
    coordinates: [number, number];
  };
  points: number;
  leaderboardRank?: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Vendor {
  _id: string;
  firebaseUid: string;
  userId: string;
  businessName: string;
  ownerName: string;
  email: string;
  phone: string;
  businessAddress: {
    street: string;
    city: string;
    district: string;
    state: string;
    pincode: string;
  };
  serviceArea: {
    city: string;
    district: string;
    radiusKm: number;
  };
  location: {
    type: 'Point';
    coordinates: [number, number];
  };
  acceptedCategories: string[];
  verificationStatus: VendorVerificationStatus;
  licenseNumber?: string;
  rating: number;
  totalRatings: number;
  totalPickups: number;
  totalProcessedKg: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface EwasteItem {
  _id: string;
  ewasteIdStr: string;
  userId: string;
  userName?: string;
  productName: string;
  category: string;
  brand: string;
  model: string;
  age: number;
  condition: EwasteCondition;
  quantity: number;
  weightKg: number;
  description: string;
  images: string[];
  listingType: ListingType;
  classification: {
    type: ClassificationType;
    confidence: number;
    reason: string;
    recommendedAction: string;
  };
  hazardLevel: HazardLevel;
  hazardDetails?: string[];
  estimatedValue: {
    min: number;
    max: number;
    scrapValue: number;
    donationValue: number;
  };
  location: {
    type: 'Point';
    coordinates: [number, number];
    address: string;
    city: string;
    district: string;
  };
  status: EwasteStatus;
  assignedVendorId?: string;
  assignedVendorName?: string;
  acceptedOfferAmount?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Course {
  _id: string;
  title: string;
  description: string;
  category: string;
  level: CourseLevel;
  durationMinutes: number;
  thumbnail: string;
  rewardPoints: number;
  isPublished: boolean;
  modules: CourseModule[];
  quiz?: QuizQuestion[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CourseModule {
  title: string;
  description: string;
  durationMinutes: number;
  contentMarkdown?: string;
  videoUrl?: string;
  resources?: { title: string; url: string }[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface CourseProgress {
  _id: string;
  userId: string;
  courseId: string;
  completedModules: number[];
  quizScore?: number;
  isCompleted: boolean;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Certificate {
  _id: string;
  userId: string;
  courseId: string;
  certificateId: string;
  courseName: string;
  userName: string;
  completionDate: Date;
  verificationUrl?: string;
  createdAt: Date;
}

export interface PickupRequest {
  _id: string;
  ewasteId: string;
  userId: string;
  vendorId: string;
  status: PickupStatus;
  scheduledDate?: Date;
  pickupAddress: string;
  pickupLocation: {
    type: 'Point';
    coordinates: [number, number];
  };
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Offer {
  _id: string;
  ewasteId: string;
  vendorId: string;
  userId: string;
  offerAmount: number;
  message?: string;
  status: OfferStatus;
  validUntil: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Transaction {
  _id: string;
  ewasteId: string;
  userId: string;
  vendorId?: string;
  transactionType: 'SALE' | 'DONATION';
  amount?: number;
  processingFee?: number;
  netAmount?: number;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProcessingRecord {
  _id: string;
  ewasteId: string;
  vendorId: string;
  previousStatus: string;
  newStatus: string;
  notes?: string;
  evidenceImages?: string[];
  updatedBy: string;
  createdAt: Date;
}

export interface EnvironmentalImpact {
  _id: string;
  ewasteId: string;
  userId: string;
  processingMethod: ProcessingMethod;
  metrics: {
    co2SavedKg: number;
    landfillDivertedKg: number;
    waterSavedLiters: number;
    toxicMaterialsPreventedGram: number;
    materialsRecoveredKg?: {
      copperKg: number;
      goldGram: number;
      silverGram: number;
      aluminumKg: number;
      plasticKg: number;
    };
  };
  createdAt: Date;
}

export interface CommunityPost {
  _id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  images?: string[];
  category: 'TIPS' | 'QUESTION' | 'SUCCESS_STORY' | 'AWARENESS' | 'GENERAL';
  likes: string[];
  commentsCount: number;
  isReported: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Comment {
  _id: string;
  postId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  createdAt: Date;
}

export interface Notification {
  _id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  link?: string;
  isRead: boolean;
  createdAt: Date;
}

export interface Message {
  _id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  content: string;
  images?: string[];
  isRead: boolean;
  createdAt: Date;
}

export interface Conversation {
  _id: string;
  participants: string[];
  participantDetails: { userId: string; name: string; avatar?: string }[];
  lastMessage?: string;
  lastMessageAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface PointsTransaction {
  _id: string;
  userId: string;
  points: number;
  reason: 'ADD_EWASTE' | 'RESPONSIBLE_RECYCLING' | 'DONATE_EWASTE' | 'COMPLETE_COURSE' | 'QUIZ_PASS' | 'COMMUNITY_POST' | 'REFERRAL';
  description: string;
  referenceId?: string;
  createdAt: Date;
}

export interface LeaderboardEntry {
  _id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  points: number;
  rank: number;
  city?: string;
  district?: string;
  state?: string;
  itemsRecycled: number;
  co2SavedKg: number;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Form Types
export interface EwasteFormData {
  productName: string;
  category: string;
  brand: string;
  model: string;
  age: number;
  condition: EwasteCondition;
  quantity: number;
  weightKg: number;
  description: string;
  images: string[];
  listingType: ListingType;
  location?: {
    type: 'Point';
    coordinates: [number, number];
    address: string;
    city: string;
    district: string;
  };
}

export interface CalculatorInput {
  category: string;
  brand?: string;
  age: number;
  condition: EwasteCondition;
  workingStatus: 'FULLY_WORKING' | 'PARTIALLY_WORKING' | 'NOT_WORKING';
  quantity: number;
  weightKg: number;
}

export interface CalculatorResult {
  estimatedValue: {
    min: number;
    max: number;
    scrapValue: number;
  };
  classification: {
    type: ClassificationType;
    confidence: number;
    recommendedAction: string;
  };
  environmentalImpact: {
    co2SavedKg: number;
    landfillDivertedKg: number;
    waterSavedLiters: number;
  };
  hazardLevel: HazardLevel;
}

"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.EwasteItem = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const EwasteItemSchema = new mongoose_1.Schema({
    ewasteIdStr: { type: String, required: true, unique: true, index: true },
    userId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    userName: { type: String },
    productName: { type: String, required: true },
    category: { type: String, required: true },
    brand: { type: String, default: 'Generic' },
    model: { type: String, default: 'Standard' },
    age: { type: Number, default: 2 },
    condition: {
        type: String,
        enum: ['WORKING', 'PARTIALLY_WORKING', 'NOT_WORKING', 'DAMAGED'],
        default: 'PARTIALLY_WORKING',
    },
    quantity: { type: Number, default: 1 },
    weightKg: { type: Number, default: 1.5 },
    description: { type: String, default: '' },
    images: [{ type: String }],
    listingType: { type: String, enum: ['SELL', 'DONATE'], default: 'SELL' },
    classification: {
        type: {
            type: String,
            enum: ['REUSE', 'REPAIR', 'REFURBISH', 'RECYCLE', 'SAFE_DISPOSAL', 'HAZARDOUS'],
            default: 'RECYCLE',
        },
        confidence: { type: Number, default: 0.88 },
        reason: { type: String, default: 'Components contain recyclable precious metals and plastics.' },
        recommendedAction: { type: String, default: 'Send for component extraction & recycling.' },
    },
    hazardLevel: {
        type: String,
        enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
        default: 'LOW',
    },
    hazardDetails: [{ type: String }],
    estimatedValue: {
        min: { type: Number, default: 500 },
        max: { type: Number, default: 1200 },
        scrapValue: { type: Number, default: 350 },
        donationValue: { type: Number, default: 800 },
    },
    location: {
        type: { type: String, enum: ['Point'], default: 'Point' },
        coordinates: { type: [Number], default: [78.1198, 9.9252] },
        address: { type: String, default: 'Anna Nagar, Madurai, Tamil Nadu' },
        city: { type: String, default: 'Madurai' },
        district: { type: String, default: 'Madurai' },
    },
    status: {
        type: String,
        enum: [
            'SUBMITTED',
            'MATCHED',
            'PICKUP_SCHEDULED',
            'PICKED_UP',
            'INSPECTING',
            'REPAIR',
            'REUSE',
            'RECYCLE',
            'DONATED',
            'SOLD',
            'DISPOSED',
            'COMPLETED',
        ],
        default: 'SUBMITTED',
    },
    assignedVendorId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Vendor' },
    assignedVendorName: { type: String },
    acceptedOfferAmount: { type: Number },
}, { timestamps: true });
EwasteItemSchema.index({ location: '2dsphere' });
exports.EwasteItem = mongoose_1.default.model('EwasteItem', EwasteItemSchema);

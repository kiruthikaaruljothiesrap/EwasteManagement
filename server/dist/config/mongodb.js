"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ecoloop';
const connectDB = async () => {
    try {
        await mongoose_1.default.connect(MONGODB_URI, {
            serverSelectionTimeoutMS: 5000,
        });
        console.log(`🍃 Connected to MongoDB Database successfully at: ${MONGODB_URI.replace(/\/\/.*@/, '//***:***@')}`);
    }
    catch (error) {
        console.error('❌ MongoDB connection error:', error);
        console.warn('⚠️ Proceeding with in-memory state or local DB fallback.');
    }
};
exports.connectDB = connectDB;

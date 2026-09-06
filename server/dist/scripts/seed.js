"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
const User_1 = require("../models/User");
const Vendor_1 = require("../models/Vendor");
const EwasteItem_1 = require("../models/EwasteItem");
const Course_1 = require("../models/Course");
const CommunityPost_1 = require("../models/CommunityPost");
const PickupRequest_1 = require("../models/PickupRequest");
const Transaction_1 = require("../models/Transaction");
const EnvironmentalImpact_1 = require("../models/EnvironmentalImpact");
dotenv_1.default.config();
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ecoloop';
const seedDatabase = async () => {
    try {
        console.log('🌱 Starting EcoLoop Database Seeder...');
        await mongoose_1.default.connect(MONGODB_URI);
        // Clear existing data
        await User_1.User.deleteMany({});
        await Vendor_1.Vendor.deleteMany({});
        await EwasteItem_1.EwasteItem.deleteMany({});
        await Course_1.Course.deleteMany({});
        await CommunityPost_1.CommunityPost.deleteMany({});
        await PickupRequest_1.PickupRequest.deleteMany({});
        await Transaction_1.Transaction.deleteMany({});
        await EnvironmentalImpact_1.EnvironmentalImpact.deleteMany({});
        console.log('🧹 Cleaned existing database collections.');
        // 1. Create Users
        const usersData = [
            {
                firebaseUid: 'demo-user-1',
                name: 'Aarav Sharma',
                email: 'aarav@ecoloop.org',
                role: 'USER',
                phone: '9845012345',
                points: 1250,
                address: { city: 'Madurai', district: 'Madurai', state: 'Tamil Nadu', pincode: '625001' },
            },
            {
                firebaseUid: 'demo-user-2',
                name: 'Priya Sundaram',
                email: 'priya@ecoloop.org',
                role: 'USER',
                phone: '9845012346',
                points: 980,
                address: { city: 'Madurai', district: 'Madurai', state: 'Tamil Nadu', pincode: '625002' },
            },
            {
                firebaseUid: 'demo-user-3',
                name: 'Karthik Raja',
                email: 'karthik@ecoloop.org',
                role: 'USER',
                phone: '9845012347',
                points: 840,
                address: { city: 'Madurai', district: 'Madurai', state: 'Tamil Nadu', pincode: '625020' },
            },
            {
                firebaseUid: 'demo-user-4',
                name: 'Ananya Ramesh',
                email: 'ananya@ecoloop.org',
                role: 'USER',
                phone: '9845012348',
                points: 620,
                address: { city: 'Madurai', district: 'Madurai', state: 'Tamil Nadu', pincode: '625003' },
            },
            {
                firebaseUid: 'demo-vendor-1',
                name: 'GreenTech Recycling Hub',
                email: 'greentech@ecoloop.org',
                role: 'VENDOR',
                phone: '9443100111',
                points: 2100,
                address: { city: 'Madurai', district: 'Madurai', state: 'Tamil Nadu', pincode: '625001' },
            },
            {
                firebaseUid: 'demo-vendor-2',
                name: 'EcoCircuit Solutions',
                email: 'ecocircuit@ecoloop.org',
                role: 'VENDOR',
                phone: '9443100222',
                points: 1750,
                address: { city: 'Madurai', district: 'Madurai', state: 'Tamil Nadu', pincode: '625010' },
            },
            {
                firebaseUid: 'demo-admin-1',
                name: 'Admin Supervisor',
                email: 'admin@ecoloop.org',
                role: 'ADMIN',
                phone: '9000000000',
                points: 5000,
                address: { city: 'Madurai', district: 'Madurai', state: 'Tamil Nadu', pincode: '625001' },
            },
        ];
        const createdUsers = await User_1.User.insertMany(usersData);
        console.log(`✅ Created ${createdUsers.length} users (User, Vendor, Admin).`);
        // 2. Create Vendors
        const vendor1User = createdUsers.find((u) => u.role === 'VENDOR' && u.email === 'greentech@ecoloop.org');
        const vendor2User = createdUsers.find((u) => u.role === 'VENDOR' && u.email === 'ecocircuit@ecoloop.org');
        const vendorsData = [
            {
                firebaseUid: vendor1User.firebaseUid,
                userId: vendor1User._id,
                businessName: 'GreenTech Recycling Hub',
                ownerName: 'Suresh Kumar',
                email: vendor1User.email,
                phone: vendor1User.phone,
                businessAddress: { street: '45 West Veli St', city: 'Madurai', district: 'Madurai', state: 'Tamil Nadu', pincode: '625001' },
                serviceArea: { city: 'Madurai', district: 'Madurai', radiusKm: 25 },
                acceptedCategories: ['Mobile Phone', 'Laptop', 'Computer', 'Battery', 'Television'],
                verificationStatus: 'VERIFIED',
                rating: 4.9,
                totalPickups: 38,
                totalProcessedKg: 820,
            },
            {
                firebaseUid: vendor2User.firebaseUid,
                userId: vendor2User._id,
                businessName: 'EcoCircuit Refurbishers',
                ownerName: 'Meenakshi Sundaram',
                email: vendor2User.email,
                phone: vendor2User.phone,
                businessAddress: { street: '12 K.K. Nagar Main Rd', city: 'Madurai', district: 'Madurai', state: 'Tamil Nadu', pincode: '625020' },
                serviceArea: { city: 'Madurai', district: 'Madurai', radiusKm: 20 },
                acceptedCategories: ['Laptop', 'Mobile Phone', 'Printer', 'Circuit Board', 'Monitor'],
                verificationStatus: 'VERIFIED',
                rating: 4.7,
                totalPickups: 24,
                totalProcessedKg: 490,
            },
        ];
        const createdVendors = await Vendor_1.Vendor.insertMany(vendorsData);
        console.log(`✅ Created ${createdVendors.length} vendor profiles.`);
        // 3. Create Courses
        const coursesData = [
            {
                title: 'E-Waste Basics & Global Impact',
                description: 'Understand what electronic waste is, why it is growing 3x faster than municipal waste, and how circular economy saves our planet.',
                category: 'E-Waste Basics',
                level: 'BEGINNER',
                durationMinutes: 15,
                thumbnail: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800',
                rewardPoints: 25,
                isPublished: true,
                modules: [
                    {
                        title: '1. What is E-Waste?',
                        description: 'Definition, classification, and categories of discarded electronic equipment.',
                        durationMinutes: 5,
                        contentMarkdown: 'E-waste includes any discarded electronic or electrical device containing circuitry or electrical components.',
                    },
                    {
                        title: '2. The Global E-Waste Challenge',
                        description: 'Over 62 million metric tonnes generated globally per year.',
                        durationMinutes: 10,
                        contentMarkdown: 'Only 22.3% of global e-waste is formally documented and recycled.',
                    },
                ],
                quiz: [
                    {
                        question: 'What percentage of global e-waste is currently formally recycled?',
                        options: ['~22%', '~50%', '~75%', '~90%'],
                        correctAnswer: 0,
                        explanation: 'According to the UN Global E-Waste Monitor 2024, only 22.3% is formally documented as recycled.',
                    },
                    {
                        question: 'Which of the following is considered hazardous e-waste?',
                        options: ['Lithium-Ion Batteries', 'Cardboard boxes', 'Glass bottles', 'Clean plastic cups'],
                        correctAnswer: 0,
                        explanation: 'Lithium-ion batteries contain flammable chemicals and heavy metals.',
                    },
                ],
            },
            {
                title: 'Safe Battery Disposal & Handling',
                description: 'Learn how to store, discharge, and responsibly hand over Lithium-Ion and Lead Acid batteries.',
                category: 'Battery Safety',
                level: 'INTERMEDIATE',
                durationMinutes: 20,
                thumbnail: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=800',
                rewardPoints: 30,
                isPublished: true,
                modules: [
                    {
                        title: '1. Battery Chemistry & Thermal Hazards',
                        description: 'Why batteries swell and catch fire if punctured.',
                        durationMinutes: 10,
                    },
                ],
                quiz: [
                    {
                        question: 'What should you NEVER do with swollen Lithium batteries?',
                        options: ['Puncture or incinerate', 'Place in a cool dry area', 'Hand over to authorized recycler', 'Tape the terminals'],
                        correctAnswer: 0,
                        explanation: 'Puncturing a swollen battery triggers thermal runaway and fire.',
                    },
                ],
            },
        ];
        await Course_1.Course.insertMany(coursesData);
        console.log(`✅ Created ${coursesData.length} courses with quizzes.`);
        // 4. Create E-Waste Items
        const normalUser = createdUsers.find((u) => u.email === 'aarav@ecoloop.org');
        const ewasteData = [
            {
                ewasteIdStr: 'EWP-2026-001001',
                userId: normalUser._id,
                userName: normalUser.name,
                productName: 'MacBook Pro 13-inch (2019)',
                category: 'Laptop',
                brand: 'Apple',
                model: 'A2159',
                age: 4,
                condition: 'PARTIALLY_WORKING',
                quantity: 1,
                weightKg: 1.4,
                description: 'Screen working fine, battery backup is weak (30 mins). Keyboard working.',
                images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800'],
                listingType: 'SELL',
                classification: {
                    type: 'REFURBISH',
                    confidence: 0.94,
                    reason: 'Major components fully functional, battery replacement restores high market value.',
                    recommendedAction: 'Send for authorized refurbishment.',
                },
                hazardLevel: 'MEDIUM',
                estimatedValue: { min: 14000, max: 18500, scrapValue: 2200, donationValue: 16000 },
                location: { type: 'Point', coordinates: [78.1198, 9.9252], address: 'Anna Nagar, Madurai', city: 'Madurai', district: 'Madurai' },
                status: 'SUBMITTED',
            },
            {
                ewasteIdStr: 'EWP-2026-001002',
                userId: normalUser._id,
                userName: normalUser.name,
                productName: 'Samsung Galaxy S10',
                category: 'Mobile Phone',
                brand: 'Samsung',
                model: 'SM-G973F',
                age: 5,
                condition: 'WORKING',
                quantity: 1,
                weightKg: 0.16,
                description: 'Fully working phone with minor screen scratches. Donating for student use.',
                images: ['https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&q=80&w=800'],
                listingType: 'DONATE',
                classification: {
                    type: 'REUSE',
                    confidence: 0.96,
                    reason: 'Operational mobile phone suitable for immediate educational donation.',
                    recommendedAction: 'Direct donation to verified educational partner.',
                },
                hazardLevel: 'LOW',
                estimatedValue: { min: 3500, max: 5000, scrapValue: 600, donationValue: 4200 },
                location: { type: 'Point', coordinates: [78.1198, 9.9252], address: 'K.K. Nagar, Madurai', city: 'Madurai', district: 'Madurai' },
                status: 'MATCHED',
                assignedVendorId: createdVendors[0]._id,
                assignedVendorName: createdVendors[0].businessName,
            },
            {
                ewasteIdStr: 'EWP-2026-001003',
                userId: normalUser._id,
                userName: normalUser.name,
                productName: 'Old CRT Television 21-inch',
                category: 'Television',
                brand: 'Onida',
                model: '21-Ultra',
                age: 12,
                condition: 'NOT_WORKING',
                quantity: 1,
                weightKg: 18.5,
                description: 'Heavy old TV, power supply issue. Heavy hazardous components inside.',
                images: ['https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&q=80&w=800'],
                listingType: 'SELL',
                classification: {
                    type: 'HAZARDOUS',
                    confidence: 0.98,
                    reason: 'Contains Lead-glass CRT tube and capillary switches.',
                    recommendedAction: 'Requires dismantling in certified vacuum-de-glassing facility.',
                },
                hazardLevel: 'CRITICAL',
                hazardDetails: ['Contains up to 2.5kg Lead in CRT glass', 'High voltage capacitor danger'],
                estimatedValue: { min: 300, max: 700, scrapValue: 450, donationValue: 500 },
                location: { type: 'Point', coordinates: [78.1198, 9.9252], address: 'West Veli St, Madurai', city: 'Madurai', district: 'Madurai' },
                status: 'RECYCLED',
                assignedVendorId: createdVendors[0]._id,
                assignedVendorName: createdVendors[0].businessName,
            },
        ];
        const createdEwaste = await EwasteItem_1.EwasteItem.insertMany(ewasteData);
        console.log(`✅ Created ${createdEwaste.length} e-waste items with AI classifications.`);
        // 5. Create Community Posts
        const communityData = [
            {
                userId: normalUser._id,
                userName: normalUser.name,
                userRole: 'USER',
                userAvatar: normalUser.avatar,
                content: '🌱 Just handed over 3 old smartphones and 2 laptop batteries to GreenTech Recycling! Earned 60 points and prevented lead contamination.',
                likesCount: 18,
                commentsCount: 3,
                status: 'PUBLISHED',
            },
            {
                userId: vendor1User._id,
                userName: createdVendors[0].businessName,
                userRole: 'VENDOR',
                isVerifiedVendor: true,
                userAvatar: vendor1User.avatar,
                content: '♻️ Vendor Tip: Never dump Li-ion batteries in household dustbins! They press against compactor trucks and cause landfill fires. Bring them to our free collection drop box.',
                likesCount: 34,
                commentsCount: 7,
                status: 'PUBLISHED',
            },
        ];
        await CommunityPost_1.CommunityPost.insertMany(communityData);
        console.log(`✅ Created ${communityData.length} community posts.`);
        console.log('🎉 EcoLoop Database Seed Completed Successfully!');
        process.exit(0);
    }
    catch (err) {
        console.error('❌ Seeding Error:', err);
        process.exit(1);
    }
};
seedDatabase();

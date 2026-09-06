"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.syncUser = exports.getProfile = void 0;
const User_1 = require("../models/User");
const Vendor_1 = require("../models/Vendor");
const getProfile = async (req, res) => {
    try {
        const user = await User_1.User.findById(req.user._id);
        if (!user)
            return res.status(404).json({ success: false, message: 'User not found' });
        let vendorProfile = null;
        if (user.role === 'VENDOR') {
            vendorProfile = await Vendor_1.Vendor.findOne({ userId: user._id });
        }
        res.json({
            success: true,
            data: {
                user,
                vendor: vendorProfile,
            },
        });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.getProfile = getProfile;
const syncUser = async (req, res) => {
    try {
        const { name, email, role, phone, address, businessName, acceptedCategories } = req.body;
        const firebaseUid = req.firebaseUid || req.body.firebaseUid;
        let user = await User_1.User.findOne({ firebaseUid });
        if (!user) {
            user = new User_1.User({
                firebaseUid,
                name: name || 'User',
                email,
                role: role || 'USER',
                phone,
                address,
            });
        }
        else {
            if (name)
                user.name = name;
            if (phone)
                user.phone = phone;
            if (role && ['USER', 'VENDOR', 'ADMIN'].includes(role))
                user.role = role;
            if (address)
                user.address = { ...user.address, ...address };
        }
        await user.save();
        let vendor = null;
        if (user.role === 'VENDOR') {
            vendor = await Vendor_1.Vendor.findOne({ userId: user._id });
            if (!vendor) {
                vendor = await Vendor_1.Vendor.create({
                    firebaseUid: user.firebaseUid,
                    userId: user._id,
                    businessName: businessName || `${user.name} Recycling`,
                    ownerName: user.name,
                    email: user.email,
                    phone: user.phone || '9876543210',
                    acceptedCategories: acceptedCategories || ['Mobile Phone', 'Laptop', 'Computer', 'Battery'],
                    verificationStatus: 'VERIFIED',
                });
            }
        }
        res.json({ success: true, data: { user, vendor } });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.syncUser = syncUser;

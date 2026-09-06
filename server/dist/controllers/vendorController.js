"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateVendorProfile = exports.updateVendorVerification = exports.getAllVendorsAdmin = exports.getNearbyVendors = void 0;
const Vendor_1 = require("../models/Vendor");
const getNearbyVendors = async (req, res) => {
    try {
        const { city, category, lat, lng } = req.query;
        let query = { verificationStatus: 'VERIFIED' };
        if (city)
            query['serviceArea.city'] = new RegExp(String(city), 'i');
        if (category)
            query.acceptedCategories = category;
        let vendors = await Vendor_1.Vendor.find(query).populate('userId', 'name email avatar phone');
        res.json({ success: true, data: vendors });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.getNearbyVendors = getNearbyVendors;
const getAllVendorsAdmin = async (req, res) => {
    try {
        const vendors = await Vendor_1.Vendor.find().populate('userId', 'name email phone avatar createdAt').sort({ createdAt: -1 });
        res.json({ success: true, data: vendors });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.getAllVendorsAdmin = getAllVendorsAdmin;
const updateVendorVerification = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const vendor = await Vendor_1.Vendor.findById(id);
        if (!vendor)
            return res.status(404).json({ success: false, message: 'Vendor not found' });
        vendor.verificationStatus = status;
        await vendor.save();
        res.json({ success: true, data: vendor });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.updateVendorVerification = updateVendorVerification;
const updateVendorProfile = async (req, res) => {
    try {
        let vendor = await Vendor_1.Vendor.findOne({ userId: req.user._id });
        if (!vendor)
            return res.status(404).json({ success: false, message: 'Vendor profile not found' });
        const { businessName, ownerName, phone, businessAddress, serviceArea, acceptedCategories } = req.body;
        if (businessName)
            vendor.businessName = businessName;
        if (ownerName)
            vendor.ownerName = ownerName;
        if (phone)
            vendor.phone = phone;
        if (businessAddress)
            vendor.businessAddress = { ...vendor.businessAddress, ...businessAddress };
        if (serviceArea)
            vendor.serviceArea = { ...vendor.serviceArea, ...serviceArea };
        if (acceptedCategories)
            vendor.acceptedCategories = acceptedCategories;
        await vendor.save();
        res.json({ success: true, data: vendor });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.updateVendorProfile = updateVendorProfile;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMyTransactions = void 0;
const Transaction_1 = require("../models/Transaction");
const Vendor_1 = require("../models/Vendor");
const getMyTransactions = async (req, res) => {
    try {
        let filter = {};
        if (req.user.role === 'USER') {
            filter.userId = req.user._id;
        }
        else if (req.user.role === 'VENDOR') {
            const vendor = await Vendor_1.Vendor.findOne({ userId: req.user._id });
            if (vendor)
                filter.vendorId = vendor._id;
        }
        const txs = await Transaction_1.Transaction.find(filter)
            .populate('ewasteId', 'productName category ewasteIdStr listingType')
            .populate('userId', 'name email')
            .populate('vendorId', 'businessName ownerName')
            .sort({ createdAt: -1 });
        res.json({ success: true, data: txs });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.getMyTransactions = getMyTransactions;

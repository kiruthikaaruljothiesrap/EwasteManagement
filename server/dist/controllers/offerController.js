"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.respondToOffer = exports.getOffersForEwaste = exports.createOffer = void 0;
const Offer_1 = require("../models/Offer");
const Vendor_1 = require("../models/Vendor");
const EwasteItem_1 = require("../models/EwasteItem");
const Notification_1 = require("../models/Notification");
const Transaction_1 = require("../models/Transaction");
const createOffer = async (req, res) => {
    try {
        const { ewasteId, offeredAmount, message } = req.body;
        const vendor = await Vendor_1.Vendor.findOne({ userId: req.user._id });
        if (!vendor)
            return res.status(403).json({ success: false, message: 'Only verified vendors can place offers' });
        const ewaste = await EwasteItem_1.EwasteItem.findById(ewasteId);
        if (!ewaste)
            return res.status(404).json({ success: false, message: 'E-Waste item not found' });
        const offer = new Offer_1.Offer({
            ewasteId,
            userId: ewaste.userId,
            vendorId: vendor._id,
            vendorName: vendor.businessName,
            offeredAmount,
            message,
        });
        await offer.save();
        // Send notification to item owner
        await Notification_1.Notification.create({
            recipientId: ewaste.userId,
            type: 'OFFER_RECEIVED',
            title: 'New Offer Received! 💰',
            message: `${vendor.businessName} offered ₹${offeredAmount} for your ${ewaste.productName}`,
            referenceId: offer._id.toString(),
        });
        res.status(201).json({ success: true, data: offer });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.createOffer = createOffer;
const getOffersForEwaste = async (req, res) => {
    try {
        const { ewasteId } = req.params;
        const offers = await Offer_1.Offer.find({ ewasteId }).populate('vendorId', 'businessName rating ownerName phone');
        res.json({ success: true, data: offers });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.getOffersForEwaste = getOffersForEwaste;
const respondToOffer = async (req, res) => {
    try {
        const { id } = req.params;
        const { action } = req.body; // ACCEPTED or REJECTED
        const offer = await Offer_1.Offer.findById(id).populate('ewasteId');
        if (!offer)
            return res.status(404).json({ success: false, message: 'Offer not found' });
        offer.status = action;
        await offer.save();
        if (action === 'ACCEPTED' && offer.ewasteId) {
            const ewaste = await EwasteItem_1.EwasteItem.findById(offer.ewasteId._id);
            if (ewaste) {
                ewaste.status = 'MATCHED';
                ewaste.assignedVendorId = offer.vendorId;
                ewaste.assignedVendorName = offer.vendorName;
                ewaste.acceptedOfferAmount = offer.offeredAmount;
                await ewaste.save();
                // Create transaction record
                await Transaction_1.Transaction.create({
                    ewasteId: ewaste._id,
                    userId: ewaste.userId,
                    vendorId: offer.vendorId,
                    amount: offer.offeredAmount,
                    transactionType: ewaste.listingType === 'DONATE' ? 'DONATION' : 'SALE',
                    status: 'COMPLETED',
                });
            }
        }
        res.json({ success: true, data: offer });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.respondToOffer = respondToOffer;

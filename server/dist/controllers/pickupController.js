"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updatePickupStatus = exports.getMyPickups = exports.createPickupRequest = void 0;
const PickupRequest_1 = require("../models/PickupRequest");
const EwasteItem_1 = require("../models/EwasteItem");
const Vendor_1 = require("../models/Vendor");
const Notification_1 = require("../models/Notification");
const ProcessingRecord_1 = require("../models/ProcessingRecord");
const createPickupRequest = async (req, res) => {
    try {
        const { ewasteId, vendorId, scheduledDate, timeSlot, notes, address } = req.body;
        const ewaste = await EwasteItem_1.EwasteItem.findById(ewasteId);
        if (!ewaste)
            return res.status(404).json({ success: false, message: 'E-Waste item not found' });
        const vendor = await Vendor_1.Vendor.findById(vendorId);
        if (!vendor)
            return res.status(404).json({ success: false, message: 'Vendor not found' });
        const pickup = new PickupRequest_1.PickupRequest({
            ewasteId,
            userId: req.user._id,
            vendorId: vendor._id,
            scheduledDate: scheduledDate || new Date(Date.now() + 86400000),
            timeSlot: timeSlot || '10:00 AM - 02:00 PM',
            notes,
            pickupLocation: {
                address: address || ewaste.location?.address || 'Madurai',
                coordinates: ewaste.location?.coordinates || [78.1198, 9.9252],
            },
            status: 'ACCEPTED',
        });
        await pickup.save();
        // Update Ewaste status
        ewaste.status = 'PICKUP_SCHEDULED';
        ewaste.assignedVendorId = vendor._id;
        ewaste.assignedVendorName = vendor.businessName;
        await ewaste.save();
        // Create Notification for Vendor
        await Notification_1.Notification.create({
            recipientId: vendor.userId,
            type: 'PICKUP_SCHEDULED',
            title: 'New Pickup Scheduled',
            message: `Pickup scheduled for ${ewaste.productName} (${ewaste.ewasteIdStr})`,
            referenceId: pickup._id.toString(),
        });
        await ProcessingRecord_1.ProcessingRecord.create({
            ewasteId: ewaste._id,
            vendorId: vendor._id,
            previousStatus: 'MATCHED',
            newStatus: 'PICKUP_SCHEDULED',
            notes: `Pickup scheduled with vendor ${vendor.businessName}`,
            updatedBy: req.user.name,
        });
        res.status(201).json({ success: true, data: pickup });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.createPickupRequest = createPickupRequest;
const getMyPickups = async (req, res) => {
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
        const pickups = await PickupRequest_1.PickupRequest.find(filter)
            .populate('ewasteId')
            .populate('userId', 'name email phone avatar')
            .populate('vendorId', 'businessName ownerName phone rating')
            .sort({ createdAt: -1 });
        res.json({ success: true, data: pickups });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.getMyPickups = getMyPickups;
const updatePickupStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const pickup = await PickupRequest_1.PickupRequest.findById(id).populate('ewasteId');
        if (!pickup)
            return res.status(404).json({ success: false, message: 'Pickup request not found' });
        pickup.status = status;
        await pickup.save();
        if (pickup.ewasteId) {
            const ewaste = await EwasteItem_1.EwasteItem.findById(pickup.ewasteId._id);
            if (ewaste) {
                if (status === 'PICKED_UP')
                    ewaste.status = 'PICKED_UP';
                if (status === 'COMPLETED')
                    ewaste.status = 'COMPLETED';
                await ewaste.save();
            }
        }
        res.json({ success: true, data: pickup });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.updatePickupStatus = updatePickupStatus;

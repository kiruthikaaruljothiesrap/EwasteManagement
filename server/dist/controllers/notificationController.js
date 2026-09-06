"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.markAsRead = exports.getNotifications = void 0;
const Notification_1 = require("../models/Notification");
const getNotifications = async (req, res) => {
    try {
        const notifications = await Notification_1.Notification.find({ recipientId: req.user._id }).sort({ createdAt: -1 }).limit(30);
        res.json({ success: true, data: notifications });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.getNotifications = getNotifications;
const markAsRead = async (req, res) => {
    try {
        const { id } = req.params;
        await Notification_1.Notification.findByIdAndUpdate(id, { isRead: true });
        res.json({ success: true, message: 'Notification marked as read' });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.markAsRead = markAsRead;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendMessage = exports.getMessages = exports.getConversations = void 0;
const Conversation_1 = require("../models/Conversation");
const Message_1 = require("../models/Message");
const getConversations = async (req, res) => {
    try {
        const conversations = await Conversation_1.Conversation.find({ participants: req.user._id })
            .populate('participants', 'name email avatar role')
            .populate('ewasteId', 'productName ewasteIdStr')
            .sort({ updatedAt: -1 });
        res.json({ success: true, data: conversations });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.getConversations = getConversations;
const getMessages = async (req, res) => {
    try {
        const { conversationId } = req.params;
        const messages = await Message_1.Message.find({ conversationId }).sort({ createdAt: 1 });
        res.json({ success: true, data: messages });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.getMessages = getMessages;
const sendMessage = async (req, res) => {
    try {
        const { recipientId, ewasteId, messageText } = req.body;
        let conversation = await Conversation_1.Conversation.findOne({
            participants: { $all: [req.user._id, recipientId] },
        });
        if (!conversation) {
            conversation = new Conversation_1.Conversation({
                participants: [req.user._id, recipientId],
                ewasteId: ewasteId || null,
                lastMessage: messageText,
                lastMessageAt: new Date(),
            });
        }
        else {
            conversation.lastMessage = messageText;
            conversation.lastMessageAt = new Date();
        }
        await conversation.save();
        const newMsg = new Message_1.Message({
            conversationId: conversation._id,
            senderId: req.user._id,
            senderName: req.user.name,
            message: messageText,
        });
        await newMsg.save();
        res.status(201).json({ success: true, data: newMsg, conversationId: conversation._id });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.sendMessage = sendMessage;

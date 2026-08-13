import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { Conversation } from '../models/Conversation';
import { Message } from '../models/Message';

export const getConversations = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const conversations = await Conversation.find({ participants: req.user._id })
      .populate('participants', 'name email avatar role')
      .populate('ewasteId', 'productName ewasteIdStr')
      .sort({ updatedAt: -1 });

    res.json({ success: true, data: conversations });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getMessages = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { conversationId } = req.params;
    const messages = await Message.find({ conversationId }).sort({ createdAt: 1 });
    res.json({ success: true, data: messages });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const sendMessage = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { recipientId, ewasteId, messageText } = req.body;

    let conversation = await Conversation.findOne({
      participants: { $all: [req.user._id, recipientId] },
    });

    if (!conversation) {
      conversation = new Conversation({
        participants: [req.user._id, recipientId],
        ewasteId: ewasteId || null,
        lastMessage: messageText,
        lastMessageAt: new Date(),
      });
    } else {
      conversation.lastMessage = messageText;
      conversation.lastMessageAt = new Date();
    }
    await conversation.save();

    const newMsg = new Message({
      conversationId: conversation._id,
      senderId: req.user._id,
      senderName: req.user.name,
      message: messageText,
    });

    await newMsg.save();

    res.status(201).json({ success: true, data: newMsg, conversationId: conversation._id });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

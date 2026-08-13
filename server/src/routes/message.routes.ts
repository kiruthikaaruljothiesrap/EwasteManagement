import { Router } from 'express';
import { getConversations, getMessages, sendMessage } from '../controllers/messageController';
import { verifyAuth } from '../middleware/auth';

const router = Router();

router.get('/conversations', verifyAuth, getConversations);
router.get('/conversations/:conversationId/messages', verifyAuth, getMessages);
router.post('/send', verifyAuth, sendMessage);

export default router;

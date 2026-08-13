import { Router } from 'express';
import { getNotifications, markAsRead } from '../controllers/notificationController';
import { verifyAuth } from '../middleware/auth';

const router = Router();

router.get('/', verifyAuth, getNotifications);
router.patch('/:id/read', verifyAuth, markAsRead);

export default router;

import { Router } from 'express';
import { getProfile, syncUser } from '../controllers/authController';
import { verifyAuth } from '../middleware/auth';

const router = Router();

router.get('/profile', verifyAuth, getProfile);
router.post('/sync', verifyAuth, syncUser);

export default router;

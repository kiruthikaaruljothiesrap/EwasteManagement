import { Router } from 'express';
import { createPickupRequest, getMyPickups, updatePickupStatus } from '../controllers/pickupController';
import { verifyAuth } from '../middleware/auth';

const router = Router();

router.post('/', verifyAuth, createPickupRequest);
router.get('/my', verifyAuth, getMyPickups);
router.patch('/:id/status', verifyAuth, updatePickupStatus);

export default router;

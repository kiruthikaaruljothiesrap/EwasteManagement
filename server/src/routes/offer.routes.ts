import { Router } from 'express';
import { createOffer, getOffersForEwaste, respondToOffer } from '../controllers/offerController';
import { verifyAuth, requireRole } from '../middleware/auth';

const router = Router();

router.post('/', verifyAuth, requireRole(['VENDOR']), createOffer);
router.get('/ewaste/:ewasteId', verifyAuth, getOffersForEwaste);
router.patch('/:id/respond', verifyAuth, respondToOffer);

export default router;

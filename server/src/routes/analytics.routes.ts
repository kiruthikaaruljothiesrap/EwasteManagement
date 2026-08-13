import { Router } from 'express';
import { getAdminAnalytics, getVendorAnalytics } from '../controllers/analyticsController';
import { verifyAuth, requireRole } from '../middleware/auth';

const router = Router();

router.get('/admin', verifyAuth, requireRole(['ADMIN']), getAdminAnalytics);
router.get('/vendor', verifyAuth, requireRole(['VENDOR']), getVendorAnalytics);

export default router;

import { Router } from 'express';
import {
  getNearbyVendors,
  getAllVendorsAdmin,
  updateVendorVerification,
  updateVendorProfile,
} from '../controllers/vendorController';
import { verifyAuth, requireRole } from '../middleware/auth';

const router = Router();

router.get('/nearby', verifyAuth, getNearbyVendors);
router.get('/admin/all', verifyAuth, requireRole(['ADMIN']), getAllVendorsAdmin);
router.patch('/admin/:id/verify', verifyAuth, requireRole(['ADMIN']), updateVendorVerification);
router.patch('/profile', verifyAuth, requireRole(['VENDOR']), updateVendorProfile);

export default router;

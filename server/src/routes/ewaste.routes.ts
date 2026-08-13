import { Router } from 'express';
import {
  createEwasteItem,
  getMyEwasteItems,
  getAllEwasteItems,
  getEwasteById,
  updateEwasteStatus,
} from '../controllers/ewasteController';
import { verifyAuth, requireRole } from '../middleware/auth';

const router = Router();

router.post('/', verifyAuth, requireRole(['USER', 'ADMIN']), createEwasteItem);
router.get('/my', verifyAuth, getMyEwasteItems);
router.get('/', verifyAuth, getAllEwasteItems);
router.get('/:id', verifyAuth, getEwasteById);
router.patch('/:id/status', verifyAuth, requireRole(['VENDOR', 'ADMIN']), updateEwasteStatus);

export default router;

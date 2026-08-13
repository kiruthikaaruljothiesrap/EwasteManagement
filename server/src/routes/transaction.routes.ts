import { Router } from 'express';
import { getMyTransactions } from '../controllers/transactionController';
import { verifyAuth } from '../middleware/auth';

const router = Router();

router.get('/', verifyAuth, getMyTransactions);

export default router;

import { Router } from 'express';
import {
  getCourses,
  getCourseById,
  createCourseAdmin,
  submitCourseQuiz,
  getMyCertificates,
  verifyCertificate,
} from '../controllers/courseController';
import { verifyAuth, requireRole } from '../middleware/auth';

const router = Router();

router.get('/', getCourses);
router.get('/my-certificates', verifyAuth, getMyCertificates);
router.get('/verify/:certId', verifyCertificate);
router.get('/:id', verifyAuth, getCourseById);
router.post('/', verifyAuth, requireRole(['ADMIN']), createCourseAdmin);
router.post('/:courseId/quiz', verifyAuth, submitCourseQuiz);

export default router;
